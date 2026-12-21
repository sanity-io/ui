import {describe, expect, it} from 'vitest'

import {transformModule} from './js.js'
import {createVendorConfig} from './options.js'

const MODULE = `"use client";
import { createPortal } from "react-dom";
import clsx from "clsx";
function getClassName(propDef, bp) {
\treturn \`sui-\${propDef.className}\${bp ? \`-bp-\${bp}\` : ""}\`;
}
function renderPortal(node, mounted, portal) {
\treturn portal ? mounted ? createPortal(node, document.body) : null : node;
}
const anchor = (id) => ({ anchorName: \`--sui-anchor-\${id}\`, className: clsx("sui-Button-abc123", "sui-radius2") });
const onEnd = (event) => event.animationName === "sui-toast-collapse";
const width = { variable: "--sui-width" };
export { anchor, getClassName, onEnd, renderPortal, width };

//# ${'sourceMappingURL'}=index.js.map`

const GLOBAL_NAMES = new Map([['sui-toast-collapse', 'sui-toast-collapse-abc123']])

describe('transformModule', () => {
  it('renders portals into the scoped container, importing it after "use client"', () => {
    const {code, portals} = transformModule(MODULE, createVendorConfig('.a'), GLOBAL_NAMES)
    expect(portals).toBe(1)
    expect(code).toMatch(
      /^"use client";\nimport \{ getPortalContainer as vendoredPortalContainer \} from "\.\/scope\.js";\n/,
    )
    expect(code).toContain('createPortal(node, vendoredPortalContainer())')
    expect(code).not.toContain('document.body')
  })

  it('suffixes keyframe and anchor names without a prefix, keeping class names', () => {
    const config = createVendorConfig('.a')
    const {code} = transformModule(MODULE, config, GLOBAL_NAMES)
    expect(code).toContain('event.animationName === "sui-toast-collapse-abc123"')
    expect(code).toContain(`anchorName: \`--sui-anchor-${config.hash}-\${id}\``)
    expect(code).toContain('clsx("sui-Button-abc123", "sui-radius2")')
    expect(code).toContain('variable: "--sui-width"')
  })

  it('renames every upstream name with a prefix', () => {
    const {code} = transformModule(MODULE, createVendorConfig('.a', 'ui5a'), new Map())
    expect(code).not.toMatch(/sui/)
    expect(code).toContain('return `ui5a-${propDef.className}')
    expect(code).toContain('anchorName: `--ui5a-anchor-${id}`')
    expect(code).toContain('clsx("ui5a-Button-abc123", "ui5a-radius2")')
    expect(code).toContain('event.animationName === "ui5a-toast-collapse"')
    expect(code).toContain('variable: "--ui5a-width"')
  })

  it('drops the source map comment, whose map is not vendored', () => {
    const {code} = transformModule(MODULE, createVendorConfig('.a'), GLOBAL_NAMES)
    expect(code).not.toContain('sourceMappingURL')
    expect(code.endsWith('};\n')).toBe(true)
  })

  it('fails instead of leaving a portal into document.body it cannot rewrite', () => {
    const code = 'createPortal(wrap(node), document.body)'
    expect(() => transformModule(code, createVendorConfig('.a'), new Map())).toThrow(
      /Found 1 createPortal calls but could only point 0/,
    )
  })

  it('leaves modules without portals untouched apart from renames', () => {
    const code = 'import { jsx } from "react/jsx-runtime";\nexport const x = 1;\n'
    expect(transformModule(code, createVendorConfig('.a'), new Map())).toEqual({code, portals: 0})
  })
})
