const toggleBlockButton = document.getElementById('toggle-block');

chrome.storage.local.get({ blockedList: [], isBlocked: false }, (data) => {

});
    const data = chrome.storage.local.get({ blockedList: [] });
    const blockedList = data.blockedList;

    toggleBlockButton.addEventListener('click', async () => {
        let updatedList = await chrome.storage.local.get('blockedList');
        if (isBlocked) {
            updatedList = blockedList.filter(url => url !== currentUrl);
        } else {
            updatedList = [...blockedList, currentUrl];
        }
        await chrome.storage.local.set({ blockedList: updatedList });
    });
});