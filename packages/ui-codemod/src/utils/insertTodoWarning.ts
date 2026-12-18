import {type API, type ASTPath} from 'jscodeshift'

type CommentableNode = {
  comments?: {type: string; value: string; leading?: boolean}[] | null
}

/**
 * Finds the node that gets the comment:
 * - an import gets the comment itself;
 * - a JSX opening element gives it to its JSX element;
 * - any other node, for example a function call, gives it to the statement that contains it.
 */
function getCommentTarget(j: API['jscodeshift'], path: ASTPath): CommentableNode | null {
  if (path.node.type === 'ImportDeclaration') {
    return path.node as CommentableNode
  }

  // Check JSX before the statement search, so that the comment stays on the element
  // and does not move up to the statement that contains the whole JSX tree
  if (path.node.type === 'JSXOpeningElement') {
    return path.parent?.node.type === 'JSXElement' ? (path.parent.node as CommentableNode) : null
  }

  let current: ASTPath | null = path

  while (current && !j.Statement.check(current.node)) {
    current = current.parentPath as ASTPath | null
  }

  return current ? (current.node as CommentableNode) : null
}

/**
 * Inserts a `UI-CODEMOD TODO` comment above an import, a JSX element, or the statement
 * that contains any other node (for example a function call).
 * Returns whether the AST was updated.
 */
export function insertTodoWarning(j: API['jscodeshift'], path: ASTPath, warning: string): boolean {
  const target = getCommentTarget(j, path)

  if (!target) {
    return false
  }

  target.comments ??= []

  if (target.comments.some((comment) => comment.value.includes(warning))) {
    return false
  }

  target.comments.unshift(j.commentLine(` UI-CODEMOD TODO: ${warning}`, true))
  return true
}
