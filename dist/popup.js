const toggleBlockButton = document.getElementById('toggle-block');

const getUrl = async () => {
    const queryOptions = { active: true, lastFocusedWindow: true };
    const [tab] = await chrome.tabs.query(queryOptions);
    const url = new URL(tab.url);
    if (url.origin === chrome.runtime.getURL("").slice(0, -1)) {
        const urlParams = new URLSearchParams(url.search);
        const from = decodeURIComponent(urlParams.get("url"));
        if (from) {
            return from;
        }
    }
    return url.origin;
}

async function initializeButtonState() {
    const { blockedList } = await chrome.storage.local.get({ 'blockedList': [] });
    const currentUrl = await getUrl();
    const urlOrigin = new URL(currentUrl).origin;
    const isBlocked = blockedList.includes(urlOrigin);
    toggleBlockButton.setAttribute('blocked', isBlocked ? 'true' : 'false');
    const toggleBlockText = document.getElementById('toggle-block-text');
    toggleBlockText.textContent = isBlocked ? 'Unblock Site' : 'Block Site';
}

toggleBlockButton.addEventListener('click', async () => {
    let { blockedList } = await chrome.storage.local.get({ 'blockedList': [] });
    const queryOptions = { active: true, lastFocusedWindow: true };
    const [tab] = await chrome.tabs.query(queryOptions);
    const currentUrl = await getUrl();
    const urlOrigin = new URL(currentUrl).origin;
    const isBlocked = blockedList.includes(urlOrigin);
    const currentState = toggleBlockButton.getAttribute('blocked');
    const newState = currentState === 'true' ? 'false' : 'true';
    if (isBlocked) {
        blockedList = blockedList.filter(url => url !== urlOrigin);
    } else {
        blockedList = [...blockedList, urlOrigin];
    }
    const toggleBlockText = document.getElementById('toggle-block-text');
    toggleBlockText.textContent = !isBlocked ? 'Unblock Site' : 'Block Site';
    toggleBlockButton.setAttribute('blocked', newState);
    await chrome.storage.local.set({ blockedList: blockedList });
    if (isBlocked && currentUrl !== tab.url) {
        chrome.tabs.update(tab.id, { url: currentUrl });
    }
});

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete') {
        if (tab.url && tab.url.startsWith('http')) {
            initializeButtonState();
        }
    }
})

initializeButtonState();