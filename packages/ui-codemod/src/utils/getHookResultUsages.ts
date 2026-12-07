import type {API, ASTPath, MemberExpression, Node} from 'jscodeshift'

/** A property read on the hook's result, for example `useToast().push` or `toast.push`. */
export interface HookMemberAccess {
  property: string
  path: ASTPath<MemberExpression>
}

/** A property taken from the hook's result by destructuring, for example `const {push} = useToast()`. */
export interface HookDestructuredProperty {
  property: string
  localName: string
  /** The declarator, for example `{push} = useToast()` */
  declaratorPath: ASTPath
  /** The function (or program) where the local name is in scope */
  scopePath: ASTPath
}

export interface HookResultUsages {
  memberAccesses: HookMemberAccess[]
  destructured: HookDestructuredProperty[]
}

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

/**
 * Finds how the results of calls to a hook are used, for each of the hook's local names:
 * - `hook().prop`
 * - `const result = hook()`, then `result.prop`
 * - `const {prop} = hook()` and `const {prop: alias} = hook()`
 *
 * Other uses, for example passing the result to a function, are not followed.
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

    // hook().prop
    if (j.MemberExpression.check(parent.node) && parent.node.object === callPath.node) {
      const property = getMemberPropertyName(parent.node)

      if (property) {
        usages.memberAccesses.push({property, path: parent as ASTPath<MemberExpression>})
      }

      return
    }

    if (!j.VariableDeclarator.check(parent.node) || parent.node.init !== callPath.node) {
      return
    }

    const scopePath = getScopePath(j, parent)
    const id = parent.node.id

    // const result = hook(), then result.prop
    if (id.type === 'Identifier') {
      j(scopePath)
        .find(j.MemberExpression, {object: {type: 'Identifier', name: id.name}})
        .forEach((memberPath) => {
          const property = getMemberPropertyName(memberPath.node)

          if (property) {
            usages.memberAccesses.push({property, path: memberPath})
          }
        })

      return
    }

    // const {prop, prop: alias} = hook()
    if (id.type === 'ObjectPattern') {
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
          declaratorPath: parent,
          scopePath,
        })
      }
    }
  })

  return usages
}
