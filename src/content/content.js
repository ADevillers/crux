// 🕸️ Crux - Main Content Script (v0.3.0 AI-Native)

(function() {
  'use strict';

  console.log('🕸️ Crux v0.3.0: AI-Native agents awakening...');

  let isActive = false;

  // Initialize Crux
  const initCrux = () => {
    if (isActive) {
      console.log('🕸️ Crux: Already active');
      return;
    }

    console.log('🕸️ Crux: Possessing the page with AI autonomy...');
    isActive = true;

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startCrux);
    } else {
      startCrux();
    }
  };

  // Start all Crux systems
  const startCrux = () => {
    try {
      // Initialize corruption controller
      if (typeof CorruptionController !== 'undefined') {
        CorruptionController.init();
        console.log('✅ Corruption controller initialized');
      }
      
      // Initialize agent manager
      if (typeof AgentManager !== 'undefined') {
        AgentManager.init();
        console.log('✅ Agent manager initialized');
      }
      
      console.log('🕸️ Crux: The page is now possessed by AI agents.');
      console.log('💡 Agents will decide their own actions using OpenAI');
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

    // Quick reset
    if (typeof ExorcismSystem !== 'undefined') {
      ExorcismSystem.quickReset();
    } else {
      // Manual cleanup if exorcism not available
      if (typeof AgentManager !== 'undefined') {
        AgentManager.destroyAll();
      }
      if (typeof CorruptionController !== 'undefined') {
        CorruptionController.reset();
      }
    }

    if (typeof AgentManager !== 'undefined') {
      AgentManager.stop();
    }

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

      let hasNewElements = false;
      mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === 1) {
            const interactiveElements = node.querySelectorAll 
              ? node.querySelectorAll('button, a, input, textarea, select, [role="button"]')
              : [];
            if (interactiveElements.length > 0) {
              hasNewElements = true;
            }
          }
        });
      });

      if (hasNewElements && typeof AgentManager !== 'undefined' && AgentManager.getCount() < 50) {
        setTimeout(() => {
          AgentManager.createAgents();
        }, 1000);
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
    } 
    else if (request.action === 'getStatus') {
      const corruptionStatus = typeof CorruptionController !== 'undefined' 
        ? CorruptionController.getState() 
        : { level: 0, message: 'Unknown' };
      
      sendResponse({
        active: isActive,
        agentCount: typeof AgentManager !== 'undefined' ? AgentManager.getCount() : 0,
        corruption: corruptionStatus
      });
    } 
    else if (request.action === 'exorcise') {
      if (typeof ExorcismSystem !== 'undefined') {
        ExorcismSystem.performExorcism();
      }
      sendResponse({ success: true });
    } 
    else if (request.action === 'setCorruption') {
      if (isActive && typeof CorruptionController !== 'undefined') {
        CorruptionController.setLevel(request.level);
        sendResponse({ success: true, level: request.level });
      } else {
        sendResponse({ success: false, error: 'Extension not active' });
      }
    }
    else if (request.action === 'reloadAI') {
      // Reload AI settings for all agents
      console.log('🔄 Reloading AI settings...');
      sendResponse({ success: true });
    }
    
    return true;
  });

  // Check if should auto-start
  chrome.storage.sync.get(['cruxEnabled'], (result) => {
    if (result.cruxEnabled !== false) {
      initCrux();
    }
  });

})();
