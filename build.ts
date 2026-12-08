import { build } from "esbuild"
import { fileURLToPath } from "node:url"

type Option = {
	metadata: string
	url: URL | string
}
export const bundleUserScript = async ({ url, metadata }: Option) => {
	const { outputFiles: [{ text }] } = await build({
		entryPoints: [fileURLToPath(url)],
		bundle: true,
		write: false,
		format: "iife",
		target: "esnext",
		charset: "utf8",
		legalComments: "none",
	})

	const output = `\
${metadata}
{
"use strict"
${text}}`

	return output
}
