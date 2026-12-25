const BLOCKER_CLASS = 'ytsb-active'
// Keep in sync with blocker.css (manifest-injected CSS isn't readable from JS).
const SELECTORS = [
    'ytd-rich-item-renderer:has(a[href*="/shorts/"])',
    'ytd-rich-section-renderer:has(a[href*="/shorts/"])',
    'ytd-rich-shelf-renderer[is-shorts]',
    'ytd-reel-shelf-renderer',
    'ytd-reel-item-renderer',
    'ytd-video-renderer:has(a[href*="/shorts/"])',
    'ytd-grid-video-renderer:has(a[href*="/shorts/"])',
    'ytd-compact-video-renderer:has(a[href*="/shorts/"])',
    'grid-shelf-view-model:has(a[href*="/shorts/"])',
    'ytm-shorts-lockup-view-model',
    'ytm-shorts-lockup-view-model-v2',
    'yt-tab-shape[tab-title="Shorts"]',
    'yt-chip-cloud-chip-renderer:has(yt-formatted-string[title="Shorts"])',
    'ytd-guide-entry-renderer:has(a[title="Shorts"])',
    'ytd-mini-guide-entry-renderer:has(a[title="Shorts"])',
    'ytd-mini-guide-entry-renderer[aria-label="Shorts"]',
    'ytm-reel-shelf-renderer',
    'ytm-rich-item-renderer:has(a[href*="/shorts/"])',
    'ytm-video-with-context-renderer:has(a[href*="/shorts/"])',
    'ytm-pivot-bar-item-renderer:has(.pivot-shorts)',
].join(',')
const SHORTS_PATH = /^\/shorts\/([\w-]{11})/

let blocked = true

function apply() {
    document.documentElement.classList.toggle(BLOCKER_CLASS, blocked)
    if (!blocked) return
    // Opening a Short directly plays it as a normal video instead.
    const match = location.pathname.match(SHORTS_PATH)
    if (match) location.replace(`/watch?v=${match[1]}`)
}

function countBlocked() {
    // Count only outermost matches so a shelf and the items inside it count once.
    let count = 0
    for (const el of document.querySelectorAll(SELECTORS)) {
        if (!el.parentElement?.closest(SELECTORS)) count++
    }
    return count
}

// Hide right away (on by default); storage then corrects it if the user paused.
// Only hide: redirecting here would also redirect users who paused the blocker.
document.documentElement.classList.add(BLOCKER_CLASS)
chrome.storage.local.get({ blocked: true }, (result) => {
    blocked = result.blocked
    apply()
})

document.addEventListener('yt-navigate-finish', apply)

chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.blocked) {
        blocked = changes.blocked.newValue
        apply()
    }
})

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg?.type === 'GET_COUNT') sendResponse({ count: countBlocked() })
})
