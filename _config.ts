import lume from "@lumeland/lume"
import basePath from "@lumeland/plugin-base-path"
import multilanguage from "@lumeland/plugin-multilanguage"
import pagefind from "@lumeland/plugin-pagefind"
import relativeUrls from "@lumeland/plugin-relative-urls"
import { buildUserscripts } from "./packages/build.ts"

const site = lume({
	src: "./web",
	dest: "./_site",
	location: new URL("https://scarf005.github.io/userscript/"),
})

site.add("assets")
site.add("dist")
site.add("favicon.svg")

site.use(basePath())

site.use(multilanguage({
	languages: ["en", "ko"],
	defaultLanguage: "en",
}))

site.use(pagefind({
	componentUI: { cssFile: "/pagefind-ui.css", jsFile: "/pagefind-ui.js" },
	indexing: {
		rootSelector: "html",
		verbose: false,
	},
}))

const isPackageChange = (file: string) => {
	return file.includes("/packages/") || file.includes("\\packages\\") ||
		file.endsWith("/build.ts") || file.endsWith("\\build.ts") ||
		file.endsWith("/userscript.ts") || file.endsWith("\\userscript.ts") ||
		file.endsWith("/langauge.ts") || file.endsWith("\\langauge.ts")
}

const syncPackages = async () => {
	await buildUserscripts()
}

site.addEventListener("beforeBuild", syncPackages)
site.addEventListener("beforeUpdate", ({ files }) => {
	if (Array.from(files).some(isPackageChange)) {
		return syncPackages()
	}
})

site.use(relativeUrls())

export default site
