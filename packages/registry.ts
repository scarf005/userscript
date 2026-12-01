import { userscriptPackage as dcinsideInfiniteScroll } from "./dcinside-infinite-scroll/build.ts"
import { userscriptPackage as dcinsideOutlinkBypass } from "./dcinside-outlink-bypass/build.ts"
import { userscriptPackage as esmSh } from "./esm.sh/build.ts"
import { userscriptPackage as fuckYouReddit } from "./fuck-you-reddit/build.ts"
import { userscriptPackage as githubYouTubeThumbnail } from "./github-youtube-thumbnail/build.ts"
import { userscriptPackage as isomorph } from "./isomorph/build.ts"
import { userscriptPackage as itchJamGallery } from "./itch-jam-gallery/build.ts"
import { userscriptPackage as roguelikeTag } from "./roguelike-tag/build.ts"
import { userscriptPackage as youtubeTimelineMarker } from "./youtube-timeline-marker/build.ts"
import { userscriptPackage as youtubeSiSubtitles } from "./youtube-si-subtitles/build.ts"

import type { UserscriptPackage } from "./types.ts"

export const userscriptPackages = [
	dcinsideInfiniteScroll,
	dcinsideOutlinkBypass,
	esmSh,
	fuckYouReddit,
	githubYouTubeThumbnail,
	isomorph,
	itchJamGallery,
	roguelikeTag,
	youtubeTimelineMarker,
	youtubeSiSubtitles,
] as const satisfies readonly UserscriptPackage[]

export const findUserscriptPackage = (id: string) => {
	return userscriptPackages.find((userscriptPackage) => userscriptPackage.id === id)
}
