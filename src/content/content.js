// 🕸️ Crux - Main Content Script

(function() {
  'use strict';

  console.log('🕸️ Crux: Awakening...');

  let isActive = false;

  // Initialize Crux
  const initCrux = () => {
    if (isActive) {
      console.log('🕸️ Crux: Already active');
      return;
    }

    console.log('🕸️ Crux: Possessing the page...');
    isActive = true;

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startCrux);
    } else {
      startCrux();
    }
  };

  // Start Crux systems
  const startCrux = () => {
    try {
      // Initialize all systems
      AgentManager.init();
      
      console.log('🕸️ Crux: The page is now possessed.');
      console.log('🕸️ Tip: Type exorcise() or press Ctrl+Shift+X to purge');
      
      // Listen for dynamic content
      observeDOMChanges();
    } catch (error) {
      console.error('🕸️ Crux: Failed to possess page:', error);
    }
  };

  // Stop Crux
  const stopCrux = () => {
    if (!isActive) {
      console.log('🕸️ Crux: Already inactive');
      return;
    }

    console.log('🕸️ Crux: Deactivating...');
    isActive = false;

    ExorcismSystem.quickReset();
    AgentManager.stop();

    if (observer) {
      observer.disconnect();
    }

    console.log('🕸️ Crux: Deactivated');
  };

  // Observe DOM changes for dynamic content
  let observer = null;
  const observeDOMChanges = () => {
    observer = new MutationObserver((mutations) => {
      if (!isActive) return;

      // Check if new interactive elements were added
      let hasNewElements = false;
      mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === 1) { // Element node
            const interactiveElements = node.querySelectorAll 
              ? node.querySelectorAll('button, a, input, textarea, select, [role="button"]')
              : [];
            if (interactiveElements.length > 0) {
              hasNewElements = true;
            }
          }
        });
      });

      // Create agents for new elements
      if (hasNewElements && AgentManager.getCount() < 50) {
        setTimeout(() => {
          AgentManager.createAgents();
        }, 1000); // Delay to avoid performance issues
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  };

  // Listen for messages from popup
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'toggle') {
      if (request.enabled) {
        initCrux();
      } else {
        stopCrux();
      }
      sendResponse({ success: true, active: isActive });
    } else if (request.action === 'getStatus') {
      const corruptionStatus = CorruptionSystem.getStatus();
      sendResponse({
        active: isActive,
        agentCount: AgentManager.getCount(),
        corruption: corruptionStatus
      });
    } else if (request.action === 'exorcise') {
      ExorcismSystem.performExorcism();
      sendResponse({ success: true });
    } else if (request.action === 'setCorruption') {
      if (isActive) {
        const newLevel = CorruptionSystem.setLevel(request.level);
        sendResponse({ success: true, level: newLevel });
      } else {
        sendResponse({ success: false, error: 'Extension not active' });
      }
    }
    return true;
  });

  // Check if should auto-start
  chrome.storage.sync.get(['cruxEnabled'], (result) => {
    if (result.cruxEnabled !== false) { // Default: enabled
      initCrux();
    }
  });

})();

