import { execFileSync } from "node:child_process"
import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { format, increment, parse, type ReleaseType } from "@std/semver"

import { findUserscriptPackage } from "./registry.ts"

const [packageId, release = "patch"] = process.argv.slice(2)

if (!packageId) {
	throw new Error("usage: pnpm version-up <package-id> [release-type]")
}

const userscriptPackage = findUserscriptPackage(packageId)

if (!userscriptPackage) {
	throw new Error(`unknown package: ${packageId}`)
}

const file = fileURLToPath(userscriptPackage.buildFile)
const source = readFileSync(file, "utf8")
const currentMatch = source.match(/version:\s*"([^"]+)"/u)

if (!currentMatch) {
	throw new Error(`version not found in ${file}`)
}

const currentVersion = parse(currentMatch[1])
const nextVersion = increment(currentVersion, release as ReleaseType)

if (!nextVersion) {
	throw new Error(`unable to increment version for ${packageId}`)
}

writeFileSync(file, source.replace(/version:\s*"([^"]+)"/u, `version: "${format(nextVersion)}"`))

execFileSync("pnpm", ["build"], { stdio: "inherit" })

console.log(`versioned ${packageId} to ${format(nextVersion)}`)
