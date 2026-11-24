# YouTube Shorts Blocker

Makes YouTube Shorts disappear. The Shorts shelf on the home page, Shorts in search results and subscriptions, the Shorts tab on channels, the Shorts button in the sidebar, all of it.

If someone sends you a Shorts link, it opens in the normal video player instead, where it's just a video with a pause button and no endless scroll.

There's a switch in the toolbar popup to turn it off and on whenever you like, and it takes effect straight away without reloading the page.

## Install

1. Download or clone this repo.
2. Open `chrome://extensions` and turn on **Developer mode** in the top right.
3. Click **Load unpacked** and select this folder.

That's it. It's on from the start. You need Chrome 105 or newer.

## Usage

Click the icon to get a switch labelled **Block Shorts**. Under it you'll see whether blocking is active or paused, and how many Shorts it has hidden on the YouTube page you're looking at. On any other site the count just shows a dash.

Your choice is saved, so it stays paused or active across browser restarts.

## How it works

It's mostly CSS. `src/blocker.css` has a list of the page elements YouTube uses for Shorts (shelves, video cards that link to `/shorts/`, the channel tab, the filter chip, the sidebar entries) and hides them. It covers both the desktop site and m.youtube.com.

Every rule only applies when the `<html>` tag has the class `ytsb-active`. `src/content.js` adds or removes that class depending on the switch, which is why turning it on and off is instant. The script runs before the page has even started drawing, so you don't see Shorts flash up and then vanish.

The same script handles the redirect. If the address is `/shorts/<id>` while blocking is on, it swaps it for `/watch?v=<id>`. YouTube changes pages without a full reload, so it checks again every time you move to a new page inside YouTube.

For the count in the popup it finds every matching element on the page, but only counts the outermost ones, so a shelf and the Shorts inside it count as one.

## Privacy

The only permission it uses is `storage`, to remember whether the switch is on. There's no background worker, it makes no network requests, it has no dependencies and it only runs on youtube.com.

## When YouTube changes its layout

YouTube renames its page elements every so often, and when it does some Shorts may start showing up again. The fix is to find the new element name with Chrome's inspector and add it to the list.

The list lives in two places: `src/blocker.css` (which does the hiding) and the `SELECTORS` list in `src/content.js` (which does the counting). Chrome doesn't let the script read the CSS file, so they can't share one list. Update both.

## Files

```
manifest.json      extension settings
src/blocker.css    the hiding rules
src/content.js     on/off switch, Shorts redirect, the count
src/popup/         the toolbar popup
icons/
```
