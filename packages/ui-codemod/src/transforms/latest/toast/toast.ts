import {
  type API,
  type ASTPath,
  type CallExpression,
  type Collection,
  type FileInfo,
  type ImportSpecifier,
  type JSCodeshift,
  type ObjectExpression,
} from 'jscodeshift'

import type {BaseOptions} from '../../../types/BaseOptions'
import {getComponentLocalNames} from '../../../utils/getComponentLocalNames'
import {getHookResultUsages} from '../../../utils/getHookResultUsages'
import {getMappingValue} from '../../../utils/getMappingValue'
import {getStyledComponentAliases} from '../../../utils/getStyledComponentAliases'
import {insertTodoWarning} from '../../../utils/insertTodoWarning'
import {replaceElement} from '../../../utils/replaceElement'
import {replaceStyledComponent} from '../../../utils/replaceStyledComponent'
import {transformAttributes} from '../../../utils/transformAttributes'
import {transformComponent} from '../../../utils/transformComponent'
import {DEFAULT_UI_PACKAGE, transformImport} from '../../../utils/transformImport'
import {transformStyledComponents} from '../../../utils/transformStyledComponents'
import {TOAST_PROVIDER_MODS, TOAST_STATUS_TO_TONE, TOAST_WARNINGS} from './toast.mods'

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
    if (j.SpreadElement.check(property)) {
      hasSpread = true
      return
    }

    // Only plain keys such as `status: …`. The command parses with Babel ('tsx'), so
    // properties are ObjectProperty nodes. A quoted or computed key is left as it is.
    if (
      !j.ObjectProperty.check(property) ||
      property.computed ||
      property.key.type !== 'Identifier'
    ) {
      return
    }

    const key = property.key.name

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

    if (
      key === 'duration' &&
      j.NumericLiteral.check(property.value) &&
      property.value.value === 0.01
    ) {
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
 * Renames the type import `ToastProviderProps` to `ToasterProps`. Only the imported name
 * changes: a local name `ToastProviderProps` stays, as an alias, so that every use of it in
 * the file stays correct (type references, re-exports, and names that shadow it).
 * Moves the import to `toPackage` if it is still in `fromPackage`, which happens when the
 * import is aliased (`transformImport` matches local names only).
 * Returns whether the AST was updated.
 */
function renameProviderPropsType(
  j: JSCodeshift,
  root: Collection,
  fromPackage: string,
  toPackage: string,
): boolean {
  let hasChanges = false
  const packages = new Set([fromPackage, toPackage])

  root.find(j.ImportDeclaration).forEach((path) => {
    const source = path.node.source.value as string

    if (!packages.has(source)) {
      return
    }

    const moved: ImportSpecifier[] = []
    let keepsOldName = false

    // Replace each specifier with a new node. recast patches changed parts of an
    // existing node in place, and in `{ToastProviderProps}` the imported and the local
    // name share one position, so the alias would be lost.
    path.node.specifiers = (path.node.specifiers ?? []).map((spec) => {
      if (
        spec.type !== 'ImportSpecifier' ||
        spec.imported.type !== 'Identifier' ||
        spec.imported.name !== 'ToastProviderProps'
      ) {
        return spec
      }

      const localName = spec.local?.type === 'Identifier' ? spec.local.name : spec.imported.name
      const renamed = j.importSpecifier(j.identifier('ToasterProps'), j.identifier(localName))

      if ('importKind' in spec && spec.importKind) {
        Object.assign(renamed, {importKind: spec.importKind})
      }

      if (localName === 'ToastProviderProps') {
        keepsOldName = true
      }

      if (source === fromPackage && fromPackage !== toPackage) {
        moved.push(renamed)
      }

      hasChanges = true
      return renamed
    })

    if (moved.length === 0) {
      if (keepsOldName) {
        insertTodoWarning(j, path, TOAST_WARNINGS.providerPropsAlias)
      }

      return
    }

    // Move the specifiers to an import from toPackage
    path.node.specifiers = path.node.specifiers.filter(
      (spec) => !moved.includes(spec as ImportSpecifier),
    )

    const declaration = j.importDeclaration(moved, j.stringLiteral(toPackage))

    if (path.node.importKind === 'type') {
      declaration.importKind = 'type'
    }

    // The TODO comment goes on the new import, next to the moved specifier
    if (keepsOldName) {
      declaration.comments = [
        j.commentLine(` UI-CODEMOD TODO: ${TOAST_WARNINGS.providerPropsAlias}`, true),
      ]
    }

    path.insertAfter(declaration)

    if (path.node.specifiers.length === 0) {
      j(path).remove()
    }
  })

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

    // ToastProvider → Toaster, without the layout props, including styled wrappers
    const providerNames = getComponentLocalNames(j, root, 'ToastProvider', options)
    const providerStyledAliases = getStyledComponentAliases(
      j,
      root,
      'ToastProvider',
      fileInfo.path,
      providerNames,
      options,
    )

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

    if (
      providerNames.size > 0 &&
      replaceStyledComponent(
        j,
        root,
        {element: 'ToastProvider', localNames: providerNames},
        'Toaster',
      )
    ) {
      markChanged()
    }

    if (
      transformStyledComponents(j, root, providerStyledAliases, () => true, {
        callback: (path) =>
          transformAttributes(j, path, TOAST_PROVIDER_MODS, TOAST_WARNINGS.provider),
      })
    ) {
      markChanged()
    }

    // ToastProviderProps → ToasterProps
    if (
      renameProviderPropsType(
        j,
        root,
        fromPackage ?? DEFAULT_UI_PACKAGE,
        toPackage ?? DEFAULT_UI_PACKAGE,
      )
    ) {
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
        for (const reference of binding.references) {
          const parent = reference.parentPath as ASTPath

          if (j.CallExpression.check(parent.node) && parent.node.callee === reference.node) {
            pushCalls.push(parent as ASTPath<CallExpression>)
          }
        }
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
