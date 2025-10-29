// 🕸️ Crux Background Service Worker

console.log('🕸️ Crux: Background service worker initialized');

// Handle extension installation
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('🕸️ Crux: Extension installed');
    
    // Set default enabled state
    chrome.storage.sync.set({ cruxEnabled: true });
  } else if (details.reason === 'update') {
    console.log('🕸️ Crux: Extension updated');
  }
  
  // Create context menu item (optional feature)
  try {
    if (chrome.contextMenus) {
      chrome.contextMenus.create({
        id: 'crux-exorcise',
        title: '✨ Exorcise this page',
        contexts: ['page']
      });
    }
  } catch (error) {
    console.log('🕸️ Crux: Context menu not available (optional feature)');
  }
});

// Handle messages from content scripts or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'log') {
    console.log(`🕸️ Crux [${sender.tab?.id}]:`, request.message);
  }
  return true;
});

// Handle context menu clicks (if available)
if (chrome.contextMenus) {
  chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === 'crux-exorcise') {
      chrome.tabs.sendMessage(tab.id, { action: 'exorcise' });
    }
  });
}

