// 🕸️ Crux Background Service Worker

// Import AI Service
importScripts('ai-service.js');

console.log('🕸️ Crux: Background service worker initialized');

// Handle extension installation
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('🕸️ Crux: Extension installed');
    
    // Set default enabled state and AI settings
    chrome.storage.sync.set({ 
      cruxEnabled: true,
      aiEnabled: false, // AI disabled by default until key is added
      openaiApiKey: null
    });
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
  // Log messages
  if (request.action === 'log') {
    console.log(`🕸️ Crux [${sender.tab?.id}]:`, request.message);
    sendResponse({ success: true });
    return true;
  }
  
  // Test AI connection
  if (request.action === 'testAIConnection') {
    AIService.testConnection()
      .then(result => sendResponse(result))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true; // Will respond asynchronously
  }
  
  // 🆕 Generate AI decision with function calling (v0.3.0)
  if (request.action === 'agentDecision') {
    AIService.generateAgentDecision(request.context)
      .then(decision => {
        console.log('🧠 AI Decision:', decision);
        sendResponse(decision);
      })
      .catch(error => {
        console.error('AI decision failed:', error);
        sendResponse({
          success: false,
          error: error.message,
          fallback: true,
          actions: []
        });
      });
    return true;
  }
  
  // Keep old method for backwards compatibility (deprecated)
  if (request.action === 'generateAIResponse') {
    AIService.generateResponse(request.agentData)
      .then(response => sendResponse({ success: true, response }))
      .catch(error => {
        console.error('AI generation failed:', error);
        const fallback = AIService.getFallbackResponse(
          request.agentData.personality,
          request.agentData.action
        );
        sendResponse({ success: true, response: fallback, usedFallback: true });
      });
    return true;
  }
  
  // Generate collective message
  if (request.action === 'generateCollectiveMessage') {
    AIService.generateCollectiveMessage(request.context)
      .then(message => sendResponse({ success: true, message }))
      .catch(error => {
        console.error('Collective message generation failed:', error);
        sendResponse({ success: true, message: "Watch out!", usedFallback: true });
      });
    return true; // Will respond asynchronously
  }
  
  // Generate leadership strategy
  if (request.action === 'generateLeadershipStrategy') {
    AIService.generateLeadershipStrategy(request.context)
      .then(strategy => sendResponse({ success: true, strategy }))
      .catch(error => {
        console.error('Leadership strategy generation failed:', error);
        sendResponse({ 
          success: true, 
          strategy: { action: 'dodge', message: "Scatter!" },
          usedFallback: true 
        });
      });
    return true; // Will respond asynchronously
  }
  
  // Check if AI is available
  if (request.action === 'checkAIAvailable') {
    AIService.hasAPIKey()
      .then(hasKey => sendResponse({ available: hasKey }))
      .catch(() => sendResponse({ available: false }));
    return true;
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

