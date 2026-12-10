// ==UserScript==
// @name         YouTube Timeout Bypass
// @namespace    https://mccannex.net
// @version      1.2
// @description  Confirm YouTube’s still-watching prompt on video pages.
// @author       ME
// @match        https://www.youtube.com/*
// @grant        none
// @noframes
// @run-at       document-end
// @updateURL    https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/youtube-timeout-bypass.user.js
// @downloadURL  https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/youtube-timeout-bypass.user.js
// ==/UserScript==


(function () {
    'use strict';

    const prompts = [
        'Video paused. Continue watching?',
        'Still watching? Video will pause soon',
    ];
    const handled = new WeakMap();

    function confirmPlayback() {
        if (location.pathname !== '/watch') return;

        for (const dialog of document.querySelectorAll('yt-confirm-dialog-renderer')) {
            const text = dialog.textContent.replace(/\s+/g, ' ');
            const prompt = prompts.find(message => text.includes(message));
            const button = dialog.querySelector('#confirm-button :is(button, [role="button"]), button#confirm-button');

            if (!prompt || !button || button.matches(':disabled, [aria-disabled="true"]') ||
                !dialog.checkVisibility({ visibilityProperty: true }) ||
                !button.checkVisibility({ visibilityProperty: true })) {
                handled.delete(dialog);
                continue;
            }

            const last = handled.get(dialog);
            if (last?.button === button && last.prompt === prompt) continue;

            handled.set(dialog, { button, prompt });
            button.click();
        }
    }

    let scheduled = false;
    function scheduleCheck() {
        if (scheduled) return;
        scheduled = true;
        setTimeout(() => {
            scheduled = false;
            confirmPlayback();
        }, 100);
    }

    const relevant = 'yt-confirm-dialog-renderer, tp-yt-paper-dialog, ytd-popup-container';
    new MutationObserver(records => {
        if (records.some(record => {
            const target = record.target.nodeType === Node.ELEMENT_NODE
                ? record.target
                : record.target.parentElement;
            return target?.closest(relevant) || Array.from(record.addedNodes).some(node =>
                node.nodeType === Node.ELEMENT_NODE &&
                (node.matches(relevant) || node.querySelector(relevant))
            );
        })) scheduleCheck();
    }).observe(document.documentElement, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['hidden', 'style', 'class', 'disabled', 'aria-hidden', 'aria-disabled', 'open', 'opened'],
    });

    document.addEventListener('yt-navigate-finish', scheduleCheck);
    scheduleCheck();
})();
