import { deepStrictEqual as assertEquals } from "node:assert/strict"
import { test } from "node:test"
import { linkifyEsmSh } from "./linkify_esm_sh.ts"

/** https://esm.sh/gh/scarf005/typed_regex@0.2.0/mod.ts */
const given = `\
/* esm.sh - gh/scarf005/typed_regex@0.2.0/mod.ts */
export * from "/v135/gh/scarf005/typed_regex@0.2.0/es2022/mod.ts.js";
export { default } from "/v135/gh/scarf005/typed_regex@0.2.0/es2022/mod.ts.js";`

const expected = /*html*/ `\
/* esm.sh - <a href="https://github.com/scarf005/typed_regex/tree/0.2.0/">gh/scarf005/typed_regex@0.2.0/</a><a href="https://github.com/scarf005/typed_regex/blob/0.2.0/mod.ts">mod.ts</a> */
export * from <a href="https://esm.sh/v135/gh/scarf005/typed_regex@0.2.0/es2022/mod.ts.js">"/v135/gh/scarf005/typed_regex@0.2.0/es2022/mod.ts.js"</a>;
export { default } from <a href="https://esm.sh/v135/gh/scarf005/typed_regex@0.2.0/es2022/mod.ts.js">"/v135/gh/scarf005/typed_regex@0.2.0/es2022/mod.ts.js"</a>;`

test("linkifyEsmSh() adds anchor to code", () => {
	assertEquals(linkifyEsmSh(given), expected)
})

const givenJsr = `\
/* esm.sh - @jsr/scarf__conventional-prs@0.1.1 */
export * from "/@jsr/scarf__conventional-prs@0.1.1/es2022/scarf__conventional-prs.mjs";`

const expectedJsr = /*html*/ `\
/* esm.sh - @jsr/scarf__conventional-prs@0.1.1 */
export * from <a href="https://esm.sh/@jsr/scarf__conventional-prs@0.1.1/es2022/scarf__conventional-prs.mjs">"/@jsr/scarf__conventional-prs@0.1.1/es2022/scarf__conventional-prs.mjs"</a>;`

test("linkifyEsmSh() adds anchor to @jsr import path", () => {
	assertEquals(linkifyEsmSh(givenJsr), expectedJsr)
})
