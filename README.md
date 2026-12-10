# Userscripts

Open an install link in a browser with Tampermonkey, then confirm the install.

| Script | What it does | Install |
| --- | --- | --- |
| Gmail Cleanup | Simplifies the label menu and makes unread messages easier to distinguish. | [Install](https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/gmail-cleanup.user.js) |
| Google Calendar display tweak | Shades the weekend columns in the Monday-first time grid. | [Install](https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/google-calendar-display-tweak.user.js) |
| Google: I'm Feeling Lucky | Follows the displayed destination on Google's English Redirect Notice. | [Install](https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/google-im-feeling-lucky.user.js) |
| YouTube Interface Cleanup | Hides selected sections and links in the expanded sidebar. | [Install](https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/youtube-interface-cleanup.user.js) |
| YouTube Timeout Bypass | Confirms the English still-watching prompt when it appears on a video page. | [Install](https://raw.githubusercontent.com/mccannex/userscripts/main/scripts/youtube-timeout-bypass.user.js) |

The Lucky redirect is inspired by [Qria's userscript](https://greasyfork.org/en/scripts/390770-workaround-for-google-i-m-feeling-lucky-redirect). If you have that version installed, disable it before enabling this one.

## Updates

Each script checks its copy on GitHub's `main` branch for a higher `@version`. To install available updates automatically, enable **Automatic installation** in Tampermonkey's update settings. Use **Check for userscript updates** in the extension menu to check immediately.

Use UTC release timestamps in `YYYY-MM-DD_HH-mm` format. Increase the timestamp on each script you publish.

## Testing edits in Brave

1. Keep a local checkout of this repository and edit the file in `scripts/` with Codex or your editor.
2. In a separate Brave profile with Tampermonkey installed and script sync disabled, open the local userscript using Tampermonkey's local file tracking if your version offers it. Otherwise, enable **Allow access to file URLs** in the extension details and create a test script with the same matching rules and grants, plus a `@require` pointing to the absolute `file://` URL of the checkout file. Leave the GitHub update URLs out of the local test script and disable any installed copy that would also run on the page.
3. Save locally and reload the target tab to test. If the wrapper still runs an older cached copy, save the wrapper again and reload. Update the wrapper's metadata if you change where or when the script runs or what permissions it needs.
4. After testing, increment `@version` before publishing to `main`.

[Local development in Tampermonkey](https://www.tampermonkey.net/faq.php?locale=en&q=Q402) · [Tampermonkey release notes](https://www.tampermonkey.net/changelog.php)
