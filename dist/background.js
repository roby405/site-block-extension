chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete') {
        if (tab.url && tab.url.startsWith('http')) {
            const { blockedList } = await chrome.storage.local.get({ blockedList: [] });
            const isBlocked = blockedList.some(url => tab.url.includes(url));

            if (isBlocked) {
                chrome.tabs.update(tabId, { url: chrome.runtime.getURL("blocked.html") + "?url=" + encodeURIComponent(tab.url) });
            }

        }
    }
})