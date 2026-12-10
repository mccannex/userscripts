// ==UserScript==
// @name         YouTube Interface Cleanup
// @namespace    https://mccannex.net
// @version      2026-12-10_22-01
// @description  Simplify the expanded YouTube sidebar.
// @author       You
// @match        https://www.youtube.com/*
// @grant        GM_addStyle
// @noframes
// @run-at       document-end
// @updateURL    https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/youtube-interface-cleanup.user.js
// @downloadURL  https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/youtube-interface-cleanup.user.js
// ==/UserScript==


(function () {
    'use strict';

    GM_addStyle(`
/* Identify sections by their contents so reordered sections stay intact. */
ytd-guide-section-renderer:has(ytd-guide-entry-renderer a:is([href="/feed/trending"], [href="/gaming"], [href="/channel/UC-9-kyTW8ZkZNDHQJ6FgpwQ"])),
ytd-guide-section-renderer:has(ytd-guide-entry-renderer a:is([href="/premium"], [href="https://music.youtube.com/"], [href="https://www.youtubekids.com/"])),
ytd-guide-entry-renderer:has(a:is([href^="https://support.google.com/youtube"], [href="https://www.youtube.com/feed/feedback"])),
ytd-guide-entry-renderer:has(a:is([aria-label="Help"], [aria-label="Send feedback"])),
#guide-inner-content #footer {
    display: none;
}

/* Keep the Subscriptions navigation link and hide individual channels. */
ytd-guide-section-renderer:has(a[href="/feed/subscriptions"])
    ytd-guide-entry-renderer:has(a:is([href^="/@"], [href^="/channel/"])) {
    display: none;
}
`);
})();
