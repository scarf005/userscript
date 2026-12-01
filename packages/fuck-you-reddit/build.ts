import { resolve } from "https://deno.land/std@0.220.1/path/resolve.ts"

import { bundleUserScript } from "../../build.ts"
import { metadataBlock } from "../../userscript.ts"
import type { UserscriptPackage } from "../types.ts"

const metadata = metadataBlock({
	entries: {
		name: "fuck you reddit",
		namespace: "https://github.com/scarf005",
		description: 'kill "View in Reddit App" prompts on mobile web reddit',
		"description:ko": '모바일 웹 Reddit에서 "View in Reddit App" 팝업을 숨깁니다.',
		version: "0.1.0",
		icon: new URL("https://www.google.com/s2/favicons?sz=64&domain=reddit.com"),
		homepageURL: new URL("https://github.com/scarf005/userscript"),
		supportURL: new URL(
			"https://github.com/scarf005/userscript/issues?q=is%3Aissue+is%3Aopen+sort%3Aupdated-desc",
		),
		downloadURL: new URL("https://scarf005.github.io/userscript/dist/fuck-you-reddit.user.js"),
		"run-at": "document-start",
	},
	resources: {
		match: ["https://www.reddit.com/*", "https://sh.reddit.com/*"],
		grant: ["GM_addStyle"],
	},
})

const output = resolve(import.meta.dirname!, "../../web/dist/fuck-you-reddit.user.js")

const build = async () => {
	const code = await bundleUserScript({ url: import.meta.resolve("./mod.ts"), metadata })
	await Deno.writeTextFile(output, code)
	return code
}

export const userscriptPackage = {
	id: "fuck-you-reddit",
	buildFile: new URL(import.meta.url),
	output,
	build,
} satisfies UserscriptPackage

if (import.meta.main) {
	await userscriptPackage.build()
}
