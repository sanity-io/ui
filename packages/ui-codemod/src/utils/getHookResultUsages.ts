import type {
  API,
  ASTPath,
  Identifier,
  MemberExpression,
  Node,
  VariableDeclarator,
} from 'jscodeshift'

/** A property read on a variable that holds the hook's result, for example `toast.push`. */
export interface HookMemberAccess {
  property: string
  path: ASTPath<MemberExpression>
}

/**
 * A property taken from the hook's result by destructuring, for example
 * `const {push} = useToast()`, or `const {push} = toast` after `const toast = useToast()`.
 */
export interface HookDestructuredProperty {
  property: string
  localName: string
  /** The declarator, for example `{push} = useToast()` */
  declaratorPath: ASTPath
  /** Every identifier in scope that refers to this binding, not to a shadowing one */
  references: ASTPath<Identifier>[]
}

export interface HookResultUsages {
  memberAccesses: HookMemberAccess[]
  destructured: HookDestructuredProperty[]
}

type Scope = {lookup: (name: string) => Scope | null}

function getMemberPropertyName(node: MemberExpression): string | null {
  const property = node.property as Node & {name?: string; value?: unknown}

  if (!node.computed && property.type === 'Identifier') {
    return property.name ?? null
  }

  if (node.computed && (property.type === 'StringLiteral' || property.type === 'Literal')) {
    return typeof property.value === 'string' ? property.value : null
  }

  return null
}

function getScopePath(j: API['jscodeshift'], path: ASTPath): ASTPath {
  let current: ASTPath | null = path.parentPath as ASTPath | null

  while (current) {
    if (j.Function.check(current.node) || j.Program.check(current.node)) {
      return current
    }

    current = current.parentPath as ASTPath | null
  }

  return path
}

/** The scope that declares `name`, as seen from `path` */
function getDeclaringScope(path: ASTPath, name: string): Scope | null {
  return ((path.scope as Scope | null)?.lookup(name) as Scope | null) ?? null
}

/**
 * Finds the identifiers named `name` below `scopePath` that refer to the binding in
 * `bindingScope`. A nested function that declares its own `name` shadows the binding,
 * so its identifiers are left out.
 */
function findReferences(
  j: API['jscodeshift'],
  scopePath: ASTPath,
  name: string,
  bindingScope: Scope | null,
): ASTPath<Identifier>[] {
  return j(scopePath)
    .find(j.Identifier, {name})
    .filter((path) => getDeclaringScope(path, name) === bindingScope)
    .paths()
}

/** Adds the properties of `{prop, prop: alias} = …` to `usages` */
function addDestructuredProperties(
  j: API['jscodeshift'],
  usages: HookResultUsages,
  declaratorPath: ASTPath<VariableDeclarator>,
) {
  const id = declaratorPath.node.id

  if (id.type !== 'ObjectPattern') {
    return
  }

  const scopePath = getScopePath(j, declaratorPath)

  for (const prop of id.properties) {
    if (prop.type !== 'ObjectProperty' && prop.type !== 'Property') {
      continue
    }

    const key = prop.key as Node & {name?: string}
    const value = prop.value as Node & {name?: string}

    if (key.type !== 'Identifier' || value.type !== 'Identifier' || !key.name || !value.name) {
      continue
    }

    usages.destructured.push({
      property: key.name,
      localName: value.name,
      declaratorPath,
      references: findReferences(
        j,
        scopePath,
        value.name,
        getDeclaringScope(declaratorPath, value.name),
      ),
    })
  }
}

/**
 * Finds how the results of calls to a hook are used, for each of the hook's local names:
 * - `const result = hook()`, then `result.prop`
 * - `const {prop} = hook()` and `const {prop: alias} = hook()`
 * - `const result = hook()`, then `const {prop} = result`
 *
 * Only references to the same binding count: a nested function that declares its own
 * variable with the same name shadows it. Other uses, for example passing the result to
 * a function, or `hook().prop`, are not followed.
 */
export function getHookResultUsages(
  j: API['jscodeshift'],
  root: ReturnType<API['jscodeshift']>,
  hookNames: Set<string>,
): HookResultUsages {
  const usages: HookResultUsages = {memberAccesses: [], destructured: []}

  if (hookNames.size === 0) {
    return usages
  }

  root.find(j.CallExpression).forEach((callPath) => {
    const callee = callPath.node.callee

    if (callee.type !== 'Identifier' || !hookNames.has(callee.name)) {
      return
    }

    const parent = callPath.parentPath as ASTPath

    if (!j.VariableDeclarator.check(parent.node) || parent.node.init !== callPath.node) {
      return
    }

    const declaratorPath = parent as ASTPath<VariableDeclarator>
    const id = declaratorPath.node.id

    // const {prop, prop: alias} = hook()
    if (id.type === 'ObjectPattern') {
      addDestructuredProperties(j, usages, declaratorPath)
      return
    }

    if (id.type !== 'Identifier') {
      return
    }

    const resultName = id.name
    const scopePath = getScopePath(j, declaratorPath)
    const resultScope = getDeclaringScope(declaratorPath, resultName)

    for (const reference of findReferences(j, scopePath, resultName, resultScope)) {
      const referenceParent = reference.parentPath as ASTPath

      // result.prop
      if (
        j.MemberExpression.check(referenceParent.node) &&
        referenceParent.node.object === reference.node
      ) {
        const memberPath = referenceParent as ASTPath<MemberExpression>
        const property = getMemberPropertyName(memberPath.node)

        if (property) {
          usages.memberAccesses.push({property, path: memberPath})
        }

        continue
      }

      // const {prop} = result
      if (
        j.VariableDeclarator.check(referenceParent.node) &&
        referenceParent.node.init === reference.node
      ) {
        addDestructuredProperties(j, usages, referenceParent as ASTPath<VariableDeclarator>)
      }
    }
  })

  return usages
}
