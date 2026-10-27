# YouTube Shorts Blocker

Chrome extension (Manifest V3) that hides YouTube Shorts. One-click toggle.

## Install (Developer Mode)

1. Open Chrome → `chrome://extensions/`
2. Enable "Developer mode" (top right)
3. Click "Load unpacked" → select this folder
4. Done. The extension is on by default.

Requires Chrome 105+ (uses CSS `:has()`).

## How It Works

- CSS hides Shorts shelves, cards, tabs, chips and sidebar entries on `youtube.com` and `m.youtube.com`
- Opening a `/shorts/<id>` link redirects to the normal `/watch?v=<id>` player
- Toggle from the toolbar icon. It applies instantly, with no reload
- Only the `storage` permission. No background worker, network requests or dependencies

## Files

- `manifest.json`: MV3 manifest
- `src/blocker.css`: hide rules, gated by the `ytsb-active` class on `<html>`
- `src/content.js`: toggles the class, redirects Shorts URLs, counts blocked items for the popup
- `src/popup/`: toolbar popup with the toggle and blocked count
- `icons/`: extension icons

When YouTube changes its markup, update the selector list in **both** `src/blocker.css` and `src/content.js`.
