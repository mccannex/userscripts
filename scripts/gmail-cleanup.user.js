// ==UserScript==
// @name         Gmail Cleanup
// @namespace    https://mccannex.net/
// @version      2026-12-10_22-01
// @description  Improve inbox legibility and simplify the label menu.
// @author       You
// @match        https://mail.google.com/mail/u/*
// @grant        GM_addStyle
// @noframes
// @run-at       document-end
// @updateURL    https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/gmail-cleanup.user.js
// @downloadURL  https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/gmail-cleanup.user.js
// ==/UserScript==


(function() {
    'use strict';

    GM_addStyle(`

/* ==========================================================================
   LABEL DROPDOWN
   ========================================================================== */

/* tidy up label selection */
[role='menu'] div[role='menuitemcheckbox'] {
    padding: 0px 10px 0px 35px;
    border: 0 !important;
}

/* checked = bold */
[role="menu"] div[role="menuitemcheckbox"][aria-checked="true"] {
    font-weight: bold;
}

/* remove unneeded menu items */
[role='menu'] div[role='menuitemcheckbox'][title='Social'],
[role='menu'] div[role='menuitemcheckbox'][title='Updates'],
[role='menu'] div[role='menuitemcheckbox'][title='Forums'],
[role='menu'] div[role='menuitemcheckbox'][title='Promotions'] {
    display: none;
}

/* label search margin */
div[role='menu'] .asc + div {
    margin: 5px 8px 5px 8px;
}

/* Taller label list. Dormant until the list outgrows the cap - it measures
   ~228px at present. The vh term keeps it from overflowing a short window. */
div[role='menu'] .aiL {
    max-height: min(460px, 60vh);
}


/* ==========================================================================
   INBOX LIST - LABEL CHIPS
   ========================================================================== */

/* .av children inherit these, so targeting .au alone is sufficient. */
tr.zA .au {
    font-weight: bold;
    font-size: 14px;
    line-height: 19px;
}


/* ==========================================================================
   INBOX LIST - READ / UNREAD LEGIBILITY
   ==========================================================================
   Gmail marks row state with .zE (unread) and .yO (read). Anchoring on those
   keeps the distinction a single cue away from Gmail's own markup, rather
   than the positional chains this file used previously.

   Weight is the load-bearing cue: it is the one property Dark Reader has no
   ability to alter, so it survives both themes untouched.
   ========================================================================== */

tr.zA span.bog {
    font-weight: 500 !important;
}

tr.zA.zE span.bog {
    font-weight: 700 !important;
    color: #202124 !important;
}

tr.zA.yO span.bog {
    color: #5f6368 !important;
}

tr.zA.zE .yW span {
    font-weight: 700 !important;
}

tr.zA.yO .yW span {
    opacity: 0.82 !important;
}

tr.zA .y2 {
    opacity: 0.55 !important;
}


/* ==========================================================================
   DARK READER OVERRIDES
   ==========================================================================
   Dark Reader dynamic mode remaps these inputs. Keep the measured values
   and use font weight as the primary cue for unread messages.
   ========================================================================== */

html[data-darkreader-scheme="dark"] tr.zA.zE {
    background-color: #383c3f !important;
}

html[data-darkreader-scheme="dark"] tr.zA.zE span.bog {
    color: #000000 !important;
}

html[data-darkreader-scheme="dark"] tr.zA.yO span.bog {
    color: #444444 !important;
}

html[data-darkreader-scheme="dark"] tr.zA.yO .yW span {
    opacity: 0.8 !important;
}

`);

})();
