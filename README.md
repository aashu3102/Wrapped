# Year Wrapped — Aashu & Barbie

A warm, editorial, month-by-month animated web gift: a homepage with the
total days spent together this year, 12 monthly slides (Jan–Dec) with photo
galleries, background music, and a secret-message vault at the end.

**Stack:** vanilla HTML5 + CSS3 + JavaScript. No build step, no dependencies.

## Run it locally (recommended: serve the folder)

From this project folder, pick one:

```powershell
# Python (Windows)
python -m http.server 8080
# then open http://localhost:8080

# …or Node
npx serve .
```

Serving over http://localhost is recommended so `localStorage` (the vault
lockout) and audio behave consistently. Opening `index.html` via `file://`
also works, but some browsers restrict storage there.

## Add your media

| What | Where | Notes |
| --- | --- | --- |
| Background song | `audio/song.mp3` | Exact name/path. If missing, music is simply off — nothing breaks. |
| January photos | `images/photos/jan/1.jpg` … `6.jpg` | 5–6 photos per month, same pattern for `feb` … `dec` (72 slots total). |
| Month backgrounds | `images/bg/jan/bg.jpg` (+ optional `bg-mobile.jpg` / `bg-desktop.jpg`) | One per month in `images/bg/<month>/`; missing files hide cleanly. |
| Story / days / moments | `data.js` | Edit each month's `daysTogether`, `story`, `romanticLine`, `keyMoments`, photo `caption`s. |
| Secret vault | `data.js` → `WRAPPED_DATA.vault` | Set `question`, `acceptedAnswers`, `hint`, `secretMessage`. Answers are matched case-insensitively, trimmed. |

Missing photos show a clean dashed frame ("Add photo: ./images/photos/jan/1.jpg")
instead of a broken-image icon. Missing/empty text in `data.js` shows a
small italic "waiting to be written" note — the app never invents content.

## How it works

- **Home** — total days = `computeTotalDays(WRAPPED_DATA)` (sum of all
  12 `months[*].daysTogether`). The CTA *"Let's see our wrapped of this
  year"* starts the slideshow and unlocks the music (`audio.play()` on
  that exact tap, with a gentle fade-in). Music keeps playing across every
  slide; the single top-right audio pill shows **Play Song**/**Playing** —
  tap it while playing to stop and rewind to the beginning, tap again to
  play from the top. Page turns never restart the song.
- **Months (Jan–Dec)** — directional slide transitions, progress bar
  (`1 / 12` … `12 / 12`), Back/Next buttons, `←`/`→` arrow keys
  (blocked while typing in any input). Each month has a swipeable
  scroll-snap photo gallery; tapping a photo opens the shared lightbox
  (`Esc` / arrows navigate, arrows there don't change the month).
- **Vault** — answer check against `WRAPPED_DATA.vault.acceptedAnswers`.
  Empty submissions don't burn an attempt. After 3 wrong attempts the
  vault locks for 1 hour (`3600000` ms) with a live `MM:SS` countdown
  persisted in `localStorage` under `year_wrapped_vault_v1` — refreshing
  mid-lockout keeps the timer, and it auto-resets when it expires.
- **Accessibility** — `prefers-reduced-motion` disables animation;
  all interactive elements are real buttons/inputs with focus styles.

## Reset the vault (dev/testing)

In the browser console on the site:

```js
localStorage.removeItem('year_wrapped_vault_v1');
location.reload();
```

## Files

```
index.html   — screens: home / months / vault / lightbox, <audio id="bg-audio">
style.css    — editorial tokens (--bg, --surface, --ink, --accent, …), responsive
data.js      — ALL editable content + computeTotalDays() + validateWrappedData()
script.js    — slideshow state machine, audio engine, gallery/lightbox, vault logic
audio/       — drop song.mp3 here
images/      — photos/<jan…dec>/ drop 1.jpg … 6.jpg; bg/<jan…dec>/ drop bg.jpg (+ optional bg-mobile/bg-desktop)
PROJECT_STATE.md / TEAM_MEMORY.md — handoff & decision log
```
