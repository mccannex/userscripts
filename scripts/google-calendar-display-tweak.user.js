// ==UserScript==
// @name         Google Calendar display tweak
// @namespace    https://mccannex.net/
// @version      2026-12-10_22-01
// @description  Shade the weekend columns in Google Calendar.
// @author       MCCANNEX
// @match        https://calendar.google.com/calendar/*
// @grant        GM_addStyle
// @noframes
// @run-at       document-end
// @updateURL    https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/google-calendar-display-tweak.user.js
// @downloadURL  https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/google-calendar-display-tweak.user.js
// ==/UserScript==

(function () {
    'use strict';

    GM_addStyle(`
/* Calendar's time grid labels its day columns with these IDs.
   They correspond to Saturday and Sunday in a Monday-first week. */
[aria-labelledby~="tsc-5"],
[aria-labelledby~="tsc-6"] {
    background-color: rgb(127 127 127 / 15%);
}
`);
})();
