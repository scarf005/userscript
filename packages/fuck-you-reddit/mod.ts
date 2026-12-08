// Selectors come from the uBlock Origin, AdGuard Mobile App Banners, and Fanboy's Annoyance lists.
// Elements that cover the page. Unlock the page only while one of these is on it.
const blocking = [
	'slot[name="view-in-app-button"]',
	"#blocking-modal",
	"#nsfw-qr-dialog",
	"xpromo-app-selector",
	"#app-upsell-blocking-bottom-sheet-seo",
	"#app-upsell-blocking-bottom-sheet-direct",
	'[id^="configured-xpromo"]',
	// full-screen prompts have only the configured-xpromo-full-screen class
	'[class*="configured-xpromo"]',
	'div[id*="_xpromo_nsfw_blocking_"]',
	'[data-xpromo-view-san="xpromo|view|blocking_xpromo_nsfw_blocking"]',
	'shreddit-async-loader[bundlename="app_selector"]',
]

const hidden = [
	...blocking.slice(1),
	// banners and buttons that open the app
	"xpromo-top-button",
	'[id^="xpromo-"]',
	'shreddit-async-loader[bundlename="bottom_bar_xpromo"]',
	'shreddit-experience-tree[active-experiences*="app_selector"]',
	"bottom-bar[app-link-params]",
	'[slot="use-app"]',
	'span[data-part="get-app-btn"]',
	"#sticky-community-header-open-app-cta",
]

// Reddit locks scrolling while one of these is open, even after it is hidden.
const modals = ":is(.rpl-bottom-sheet, .rpl-dialog, faceplate-modal)"

GM_addStyle(`
/* "View in Reddit App" prompt and blocking modal */
div.prompt:has(slot[name="view-in-app-button"]),
body > div[style="position: fixed; inset: 0px; backdrop-filter: blur(4px);"],
${hidden.join(",\n")} {
	display: none !important;
}

/* turn scrolling and taps back on */
body:has(${blocking.join(", ")}, ${modals}:is(${hidden.join(", ")})) {
	overflow: auto !important;
	position: static !important;
	pointer-events: auto !important;
	touch-action: auto !important;
}

shreddit-app > div.sidebar-grid {
	filter: none !important;
}
`)
