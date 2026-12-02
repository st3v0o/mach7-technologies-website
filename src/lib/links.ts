export const APP_STORE_URL = "https://apps.apple.com/app/id6765961667";
// An ad can send people here with ?ct=<campaign> (e.g. /outsidey?ct=meta-va-trout). The App Store buttons then use
// Apple's campaign link, so App Store Connect counts that campaign's downloads (pt is the developer account's number).
const outsideyCampaign = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("ct");
export const OUTSIDEY_APP_STORE_URL =
  outsideyCampaign && /^[a-z0-9-]{1,40}$/.test(outsideyCampaign)
    ? `https://apps.apple.com/app/apple-store/id6816308640?pt=128826029&ct=${outsideyCampaign}&mt=8`
    : "https://apps.apple.com/app/id6816308640";
// True when the visitor came from an ad (the page was opened with a valid ?ct=). The Outsidey page then shows a welcome card.
export const OUTSIDEY_FROM_AD = OUTSIDEY_APP_STORE_URL.includes("&ct=");
export const OUTSIDEY_SITE_URL = "https://outsidey.mach7technologies.com";
