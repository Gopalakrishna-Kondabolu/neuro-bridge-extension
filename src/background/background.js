// 1. Create the Context Menu Item on Install
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: "neuro-visualize",
        title: "Neuro-Bridge: Visualize this",
        contexts: ["selection"] // Only show when user highlights text
    });
});

// 2. Listen for the Click
chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === "neuro-visualize") {
        // Send a message to the content script on the active tab
        chrome.tabs.sendMessage(tab.id, {
            action: "triggerVisualization",
            selection: info.selectionText
        });
    }
});