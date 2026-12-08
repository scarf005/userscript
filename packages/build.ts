import { mkdir } from "node:fs/promises"

import { userscriptPackages } from "./registry.ts"

export const buildUserscripts = async () => {
	await mkdir("./web/dist", { recursive: true })

	for (const userscriptPackage of userscriptPackages) {
		await userscriptPackage.build()
	}
}

if (import.meta.main) {
	await buildUserscripts()
}
