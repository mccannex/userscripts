// ==UserScript==
// @name         Google: I'm Feeling Lucky
// @namespace    https://mccannex.net/
// @version      2026-12-10_22-01
// @description  Follow the destination shown on Google’s Redirect Notice.
// @author       mccannex
// @match        https://www.google.com/url*
// @grant        none
// @noframes
// @run-at       document-end
// @updateURL    https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/google-im-feeling-lucky.user.js
// @downloadURL  https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/google-im-feeling-lucky.user.js
// ==/UserScript==


(function () {
    'use strict';

    // Only continue from the informational notice and follow its displayed link.
    if (location.pathname !== '/url' || document.title.trim() !== 'Redirect Notice') return;

    const destination = new URLSearchParams(location.search).get('q');
    if (!destination) return;

    let target;
    try {
        target = new URL(destination);
    } catch {
        return;
    }

    if (!['https:', 'http:'].includes(target.protocol) || target.username || target.password) return;
    if (target.origin === location.origin && target.pathname === '/url') return;

    const hasMatchingLink = Array.from(document.links).some(link =>
        link.href === target.href && link.textContent.trim() === destination
    );
    if (hasMatchingLink) location.replace(target.href);
})();
