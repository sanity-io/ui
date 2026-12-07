import {
  type API,
  type ASTPath,
  type CallExpression,
  type Collection,
  type FileInfo,
  type JSCodeshift,
  type Node,
  type ObjectExpression,
} from 'jscodeshift'

import type {AnyExpression} from '../../../types/AnyExpression'
import type {BaseOptions} from '../../../types/BaseOptions'
import {getComponentLocalNames} from '../../../utils/getComponentLocalNames'
import {getHookResultUsages} from '../../../utils/getHookResultUsages'
import {getMappingValue} from '../../../utils/getMappingValue'
import {insertTodoWarning} from '../../../utils/insertTodoWarning'
import {replaceElement} from '../../../utils/replaceElement'
import {transformAttributes} from '../../../utils/transformAttributes'
import {transformComponent} from '../../../utils/transformComponent'
import {DEFAULT_UI_PACKAGE, transformImport} from '../../../utils/transformImport'
import {TOAST_PROVIDER_MODS, TOAST_STATUS_TO_TONE, TOAST_WARNINGS} from './toast.mods'

type PropertyNode = Node & {
  type: 'ObjectProperty' | 'Property'
  key: Node & {name?: string; value?: unknown}
  value: AnyExpression
  computed?: boolean
  shorthand?: boolean
}

function isProperty(node: Node): node is PropertyNode {
  return node.type === 'ObjectProperty' || node.type === 'Property'
}

function getPropertyKey(property: PropertyNode): string | null {
  if (property.computed) {
    return null
  }

  if (property.key.type === 'Identifier') {
    return property.key.name ?? null
  }

  if (property.key.type === 'StringLiteral' || property.key.type === 'Literal') {
    return typeof property.key.value === 'string' ? property.key.value : null
  }

  return null
}

function isNumber(node: Node, value: number): boolean {
  const literal = node as Node & {value?: unknown}

  return (node.type === 'NumericLiteral' || node.type === 'Literal') && literal.value === value
}

/**
 * Applies the v5 changes to the object literal passed to `push()`.
 * Returns whether the AST was updated.
 */
function transformPushArgument(j: JSCodeshift, callPath: ASTPath<CallExpression>): boolean {
  const arg = callPath.node.arguments[0]

  if (!arg) {
    return false
  }

  if (arg.type !== 'ObjectExpression') {
    return insertTodoWarning(j, callPath, TOAST_WARNINGS.pushArgument)
  }

  const objectPath = callPath.get('arguments', 0) as ASTPath<ObjectExpression>
  let hasChanges = false
  let hasSpread = false
  let hasTitle = false

  const warn = (warning: string) => {
    if (insertTodoWarning(j, callPath, warning)) {
      hasChanges = true
    }
  }

  arg.properties.forEach((property, index) => {
    if (property.type === 'SpreadElement' || property.type === 'SpreadProperty') {
      hasSpread = true
      return
    }

    if (!isProperty(property)) {
      return
    }

    const key = getPropertyKey(property)

    if (key === 'status') {
      // `status` is now `tone`, with new values
      property.key = j.identifier('tone')
      property.shorthand = false

      const tone = getMappingValue(TOAST_STATUS_TO_TONE, property.value)

      if (typeof tone === 'string') {
        property.value = j.stringLiteral(tone)
      } else {
        warn(TOAST_WARNINGS.status)
      }

      hasChanges = true
      return
    }

    if (key === 'title' || key === 'description') {
      if (key === 'title') {
        hasTitle = true
      }

      // A value that is JSX, or that contains JSX, is not a string. Other values
      // (variables, function calls) are left to the TypeScript check.
      const valuePath = objectPath.get('properties', index, 'value') as ASTPath
      const isJsx =
        j.JSXElement.check(property.value) ||
        j.JSXFragment.check(property.value) ||
        j(valuePath).find(j.JSXElement).size() > 0 ||
        j(valuePath).find(j.JSXFragment).size() > 0

      if (isJsx) {
        warn(key === 'title' ? TOAST_WARNINGS.title : TOAST_WARNINGS.description)
      }

      return
    }

    if (key === 'duration' && isNumber(property.value, 0.01)) {
      warn(TOAST_WARNINGS.instantDismiss)
    }
  })

  if (hasSpread) {
    warn(TOAST_WARNINGS.pushSpread)
  } else if (!hasTitle) {
    warn(TOAST_WARNINGS.missingTitle)
  }

  return hasChanges
}

/**
 * Renames the type import `ToastProviderProps` to `ToasterProps`, and its uses in the file.
 * Returns whether the AST was updated.
 */
function renameProviderPropsType(j: JSCodeshift, root: Collection, packages: Set<string>): boolean {
  let hasChanges = false
  let renameLocal = false

  root.find(j.ImportDeclaration).forEach((path) => {
    if (!packages.has(path.node.source.value as string)) {
      return
    }

    for (const spec of path.node.specifiers ?? []) {
      if (
        spec.type !== 'ImportSpecifier' ||
        spec.imported.type !== 'Identifier' ||
        spec.imported.name !== 'ToastProviderProps'
      ) {
        continue
      }

      const isAliased =
        spec.local?.type === 'Identifier' && spec.local.name !== 'ToastProviderProps'

      spec.imported = j.identifier('ToasterProps')

      if (!isAliased) {
        spec.local = j.identifier('ToasterProps')
        renameLocal = true
      }

      hasChanges = true
    }
  })

  if (renameLocal) {
    root.find(j.Identifier, {name: 'ToastProviderProps'}).forEach((path) => {
      path.node.name = 'ToasterProps'
    })
  }

  return hasChanges
}

/** @internal */
export default function transform(
  fileInfo: FileInfo,
  api: API,
  options?: BaseOptions,
): string | undefined {
  const {fromPackage, toPackage} = options || {}
  const packages = new Set([fromPackage ?? DEFAULT_UI_PACKAGE, toPackage ?? DEFAULT_UI_PACKAGE])

  return transformComponent(fileInfo, api, ({j, root, markChanged}) => {
    // Imports: move every toast export to the new package
    for (const name of ['ToastProvider', 'Toast', 'useToast', 'ToastParams', 'ToastContextValue']) {
      if (transformImport(j, root, name, fromPackage, toPackage)) {
        markChanged()
      }
    }

    // ToastProvider → Toaster, without the layout props
    const providerNames = getComponentLocalNames(j, root, 'ToastProvider', options)

    if (
      providerNames.size > 0 &&
      replaceElement(
        j,
        root,
        () => true,
        {element: 'ToastProvider', localNames: providerNames},
        {
          element: 'Toaster',
          callback: (path) =>
            transformAttributes(j, path, TOAST_PROVIDER_MODS, TOAST_WARNINGS.provider),
        },
      )
    ) {
      markChanged()
    }

    // ToastProviderProps → ToasterProps
    if (renameProviderPropsType(j, root, packages)) {
      markChanged()
    }

    // <Toast> and ToastProps are not exported in v5
    const toastNames = getComponentLocalNames(j, root, 'Toast', options)

    root.find(j.JSXOpeningElement).forEach((path) => {
      const name = path.node.name

      if (name.type === 'JSXIdentifier' && toastNames.has(name.name)) {
        if (insertTodoWarning(j, path, TOAST_WARNINGS.toastElement)) {
          markChanged()
        }
      }
    })

    root.find(j.ImportDeclaration).forEach((path) => {
      if (!packages.has(path.node.source.value as string)) {
        return
      }

      const importsToastProps = (path.node.specifiers ?? []).some(
        (spec) =>
          spec.type === 'ImportSpecifier' &&
          spec.imported.type === 'Identifier' &&
          spec.imported.name === 'ToastProps',
      )

      if (importsToastProps && insertTodoWarning(j, path, TOAST_WARNINGS.toastPropsType)) {
        markChanged()
      }
    })

    // push() arguments, and reads of `version`
    const hookNames = getComponentLocalNames(j, root, 'useToast', options)
    const {memberAccesses, destructured} = getHookResultUsages(j, root, hookNames)
    const pushCalls: ASTPath<CallExpression>[] = []

    for (const access of memberAccesses) {
      const parent = access.path.parentPath as ASTPath

      if (
        access.property === 'push' &&
        j.CallExpression.check(parent.node) &&
        parent.node.callee === access.path.node
      ) {
        pushCalls.push(parent as ASTPath<CallExpression>)
      }

      if (access.property === 'version') {
        if (insertTodoWarning(j, access.path, TOAST_WARNINGS.version)) {
          markChanged()
        }
      }
    }

    for (const binding of destructured) {
      if (binding.property === 'push') {
        j(binding.scopePath)
          .find(j.CallExpression, {callee: {type: 'Identifier', name: binding.localName}})
          .forEach((path) => {
            pushCalls.push(path)
          })
      }

      if (binding.property === 'version') {
        if (insertTodoWarning(j, binding.declaratorPath, TOAST_WARNINGS.version)) {
          markChanged()
        }
      }
    }

    for (const callPath of pushCalls) {
      if (transformPushArgument(j, callPath)) {
        markChanged()
      }
    }
  })
}
