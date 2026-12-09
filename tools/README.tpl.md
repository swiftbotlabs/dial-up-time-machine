# Dial-Up Time Machine

An internet nostalgia machine that shows **the real web, not a recreation**. Turn the year dial (1996 to 2012), press **Dial in**, and browse that year's famous sites as they actually were: original pages captured at the time by the Internet Archive and served live by its Wayback Machine, inside period browser chrome that changes with the era.

Built for [poidh bounty #1585: build an internet nostalgia machine](https://poidh.xyz/base/bounty/1585).

- Live: LIVE_URL
- Source: REPO_URL

## What it does

- **Year dial.** A radio-tuner dial picks the year. Dialling in plays a real dial-up recording (CC0) with a modem terminal log for 1996-2001, or a short always-on broadband hello for 2002-2012. Sound can be switched off.
- **Real archived pages.** Each year offers 4 to 6 famous sites that existed that year. Each loads a specific capture from that year, chosen from the Wayback Machine's index (`tools/lookup.py`, `tools/cdx_fix.py`). Pages are loaded in a sandboxed iframe in the Wayback Machine's `if_` mode (no archive toolbar), so links inside the page stay inside the archive.
- **Era connection speeds.** The page reveals top to bottom at a simulated connection of its year: 28.8k modem (1996-97), 56k modem (1998-2001), DSL (2002-05), cable (2006-12). Press Stop to skip.
- **Period browsers, drawn in CSS.** A grey mid-90s navigator (1996-99), an early-2000s explorer with a blue title bar (2000-06), and a tabbed browser (2007-12). No logos or copied artwork.
- **Your own memories.** Type any address in the location bar and the machine opens the nearest capture of that site from the dialled year.
- **That year in internet history.** Three facts per year, each linked to its source.
- **Fallback.** Big archived pages start showing after 8 seconds even if images are still arriving. If a page has still not finished after 25 seconds, a notice says that if it stays blank the archive didn't answer, and offers the other sites of that year, a retry and a direct Wayback link.
- **Mobile first.** On phones the archived page is scaled to fit; "Tap to zoom 1:1" shows it at its original size with scrolling.

## Run it

Static files, no build step, no dependencies. Serve the folder with any static server, for example:

```
python3 -m http.server 8890
```

Before deploying, replace `OG_BASE_URL` in `index.html` with the site's public base URL (no trailing slash), and `REPO_URL` / `LIVE_URL` with the real links.

For screenshots and testing, `?autoconnect=YEAR` or `?autoconnect=YEAR,N` opens site N of that year without the handshake.

## Privacy and security

No trackers, no analytics, no cookies of our own. A strict Content-Security-Policy allows only our own files, plus frames from `web.archive.org`. Archived pages run in a sandboxed iframe that cannot navigate the top window or open pop-ups.

## Sources

### Archived pages

Every page shown is an archived copy served by the Internet Archive's Wayback Machine (https://web.archive.org). This project is not affiliated with the Internet Archive. Please support it: https://archive.org/donate

| Year | Sites (link to the capture used, capture date) |
|---|---|
{{SITES}}

Captures were chosen with the Wayback Machine availability API (`https://archive.org/wayback/available`) and the CDX API, closest to 1 July of each year, and only kept when the capture is from that same year.

### Facts

{{FACTS}}

The World Bank series "Individuals using the Internet (% of population)" (IT.NET.USER.ZS) is based on ITU data. It has no worldwide aggregate before 2005, so 1996-2004 show the United States figure and 2005-2012 the world figure.

### Media and fonts

- Modem sound: "Dial up connection (short)", Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Dial_up_connection_(short).oga (from PDSounds), CC0 1.0. See `assets/LICENSE-dialup.txt`.
- Fonts: VT323 (The VT323 Project Authors) and Silkscreen (The Silkscreen Project Authors), SIL Open Font License 1.1, bundled from Google Fonts. See `assets/fonts/OFL.txt`.

## Licence

Code: MIT, see `LICENSE`. Made by Swift Bot Labs.
