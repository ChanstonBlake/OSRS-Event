# Gielinor Gauntlet – OSRS Clan Event Tracker

Each team rolls one endgame challenge at a time and must beat it (or skip it) before rolling the next. Runs for 14 days. Pure HTML/CSS/JS, no build step.

## Files
- `index.html` – the app, plus the rules text (search for "Rules &amp; scoring" to edit the rules list)
- `config.js` – **the file you edit**: challenges, points, team names, skips, bonuses, spotlight weeks and the 14-day plan

## Host it on GitHub Pages
1. Create a new repository on GitHub (e.g. `clan-gauntlet`, public).
2. Upload `index.html`, `config.js` and `README.md` (**Add file → Upload files**), then commit.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
5. After a minute your site is live at `https://YOUR-USERNAME.github.io/clan-gauntlet/`.

To edit later, open `config.js` on GitHub, click the pencil icon, change it, and commit. The site updates in about a minute.

## Things to know
- Progress is saved in each visitor's own browser (localStorage). It is not shared between devices, so have **one scorekeeper** use the site and share screenshots or the "Copy for Discord" text with the clan.
- Don't reorder or delete challenges in `POOL` once the event has started. Progress is saved by position in the list. You can safely add new ones at the end.
- To start a fresh event, change `key` in `config.js` (for example to `gauntlet-2027-v1`).
- If you change `skips`, `skipCost`, `firstBonus` or `spotMult`, also update the matching numbers in the "Rules" list in `index.html`, which is plain text.
- Run it locally by double-clicking `index.html` (keep `config.js` in the same folder).

Old School RuneScape is a trademark of Jagex Ltd. This is an unofficial fan tool.

## Wiki pictures
When a challenge is rolled, the app fetches the boss or item picture from the OSRS Wiki and shows it on the team card (click a picture to open its wiki page). Each challenge in `config.js` has a 4th entry: a list of up to 3 exact wiki page titles, e.g. `["Elder maul","Kodai insignia","Twisted buckler"]`. Use `[]` for no picture.
- Pictures need an internet connection and load from `oldschool.runescape.wiki`. If a title isn't found, that picture is simply skipped.
- Found pictures are cached in the browser so each one is only looked up once.
- Please keep usage reasonable. The wiki is run by volunteers and the images belong to Jagex under the wiki's licence terms.
