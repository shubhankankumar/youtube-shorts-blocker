const toggle = document.getElementById('toggle')
const statusText = document.getElementById('statusText')
const countEl = document.getElementById('count')

function showStatus(blocked) {
    toggle.checked = blocked
    statusText.textContent = blocked ? 'Active' : 'Paused'
    statusText.className = 'status-text ' + (blocked ? 'active' : 'paused')
}

async function updateCount() {
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
        // Rejects on non-YouTube tabs (no content script there), which lands in catch.
        const resp = await chrome.tabs.sendMessage(tab.id, { type: 'GET_COUNT' })
        countEl.textContent = `${resp.count} blocked`
    } catch {
        countEl.textContent = '—'
    }
}

toggle.addEventListener('change', async () => {
    showStatus(toggle.checked)
    await chrome.storage.local.set({ blocked: toggle.checked })
    updateCount()
})

chrome.storage.local.get({ blocked: true }).then(({ blocked }) => {
    showStatus(blocked)
    updateCount()
})
