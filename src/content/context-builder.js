// 🔍 Context Builder - Gather full environmental awareness for AI
// Agents use this to understand their situation completely

const ContextBuilder = (() => {
  
  // Extract identity information from element
  const extractIdentity = (element) => {
    const elementType = element.tagName.toLowerCase();
    let text = '';
    let role = elementType;
    
    // Get text content based on element type
    if (elementType === 'button' || elementType === 'a') {
      text = element.textContent?.trim() || 
             element.getAttribute('aria-label') || 
             element.title || '';
      role = 'clickable action';
    } else if (elementType === 'input') {
      text = element.placeholder || 
             element.getAttribute('aria-label') || 
             element.name || 
             element.type || '';
      role = `${element.type || 'text'} input`;
    } else if (elementType === 'textarea') {
      text = element.placeholder || 'text area';
      role = 'multi-line input';
    } else if (elementType === 'select') {
      text = element.getAttribute('aria-label') || 'dropdown';
      role = 'selection dropdown';
    } else if (elementType === 'img') {
      text = element.alt || 'image';
      role = 'visual content';
    }
    
    // Get position
    const rect = element.getBoundingClientRect();
    const position = {
      x: Math.round(rect.left + rect.width / 2),
      y: Math.round(rect.top + rect.height / 2)
    };
    
    return {
      elementType,
      text: text.substring(0, 50), // Limit length
      role,
      position
    };
  };
  
  // Find and analyze nearby agents with their recent actions
  const findNearbyAgents = (element, maxDistance = 300) => {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const nearbyAgents = [];
    const allAgents = document.querySelectorAll('[data-crux-agent="true"]');
    
    allAgents.forEach(other => {
      if (other === element) return;
      
      const otherRect = other.getBoundingClientRect();
      const otherX = otherRect.left + otherRect.width / 2;
      const otherY = otherRect.top + otherRect.height / 2;
      const distance = Math.sqrt((otherX - centerX) ** 2 + (otherY - centerY) ** 2);
      
      if (distance < maxDistance) {
        // Get toggle states from element
        const activeStates = [];
        if (other.classList.contains('crux-dodgy')) activeStates.push('dodgy');
        if (other.classList.contains('crux-shaking')) activeStates.push('shaking');
        if (other.style.opacity === '0.2') activeStates.push('hidden');
        if (other.classList.contains('crux-glitching')) activeStates.push('glitching');
        
        nearbyAgents.push({
          type: other.tagName.toLowerCase(),
          distance: Math.round(distance),
          state: other.getAttribute('data-crux-state') || 'calm',
          personality: other.getAttribute('data-crux-personality') || 'unknown',
          activeStates: activeStates,
          lastAction: other.getAttribute('data-last-action') || 'none'
        });
      }
    });
    
    // Sort by distance
    nearbyAgents.sort((a, b) => a.distance - b.distance);
    
    return nearbyAgents.slice(0, 5); // Max 5 for context efficiency
  };
  
  // Get recent global events
  const getRecentEvents = () => {
    if (!window.cruxGlobalEvents) {
      window.cruxGlobalEvents = [];
    }
    return window.cruxGlobalEvents.slice(-5); // Last 5 events
  };
  
  // Add event to global history
  const addGlobalEvent = (event) => {
    if (!window.cruxGlobalEvents) {
      window.cruxGlobalEvents = [];
    }
    window.cruxGlobalEvents.push(event);
    if (window.cruxGlobalEvents.length > 20) {
      window.cruxGlobalEvents.shift(); // Keep only last 20
    }
  };
  
  // Get corruption state
  const getCorruptionState = () => {
    if (!window.cruxCorruptionState) {
      window.cruxCorruptionState = {
        level: 0,
        message: "Awakening... You feel strange."
      };
    }
    return window.cruxCorruptionState;
  };
  
  // Build complete context for AI decision
  const buildContext = (element, agentState, triggerInfo) => {
    const identity = extractIdentity(element);
    
    // Add personality if agent has one
    if (agentState.personality) {
      identity.personality = agentState.personality;
    }
    
    const corruption = getCorruptionState();
    
    // Get active toggle states for this element
    const activeStates = [];
    if (element.classList.contains('crux-dodgy')) activeStates.push('dodgy');
    if (element.classList.contains('crux-shaking')) activeStates.push('shaking');
    if (element.style.opacity === '0.2') activeStates.push('hidden');
    if (element.classList.contains('crux-glitching')) activeStates.push('glitching');
    
    const context = {
      identity,
      
      state: {
        mood: agentState.mood || 0,
        memory: agentState.memory || [],
        timesInteracted: agentState.timesInteracted || 0,
        activeStates: activeStates, // Current toggle states
        lastActions: agentState.lastActions || [] // Recent actions taken
      },
      
      page: getPageContext(), // NEW: Full page awareness
      
      environment: {
        corruptionLevel: corruption.level,
        corruptionMessage: corruption.message,
        timeToMaxCorruption: corruption.timeRemaining || '60s', // Countdown
        nearbyAgents: findNearbyAgents(element),
        recentEvents: getRecentEvents(),
        recentGlobalActions: getGlobalActionHistory(), // What other agents did
        recentDialogue: getRecentDialogue(), // What other agents are SAYING
        activeConspirators: window.cruxActiveConspirators ? Array.from(window.cruxActiveConspirators) : [], // Who's plotting
        totalConspirators: window.cruxActiveConspirators ? window.cruxActiveConspirators.size : 0 // How many agents are conspiring
      },
      
      trigger: triggerInfo
    };
    
    return context;
  };
  
  // Get global action history (what other agents have done recently)
  const getGlobalActionHistory = () => {
    if (!window.cruxGlobalActionHistory) {
      window.cruxGlobalActionHistory = [];
    }
    return window.cruxGlobalActionHistory.slice(-10); // Last 10 actions
  };
  
  // Record an action to global history
  const recordGlobalAction = (element, actionName, parameters) => {
    if (!window.cruxGlobalActionHistory) {
      window.cruxGlobalActionHistory = [];
    }
    
    const elementType = element.tagName.toLowerCase();
    const elementText = element.textContent?.trim().substring(0, 20) || element.placeholder?.substring(0, 20) || 'element';
    
    const record = `${elementType} "${elementText}": ${actionName}`;
    window.cruxGlobalActionHistory.push(record);
    
    if (window.cruxGlobalActionHistory.length > 20) {
      window.cruxGlobalActionHistory.shift();
    }
  };
  
  // Get recent dialogue (what agents are SAYING)
  const getRecentDialogue = () => {
    if (!window.cruxDialogueHistory) {
      window.cruxDialogueHistory = [];
    }
    return window.cruxDialogueHistory.slice(-15); // Last 15 dialogue messages (increased for better context)
  };
  
  // Record dialogue to history (so other agents can respond)
  const recordDialogue = (element, message) => {
    if (!window.cruxDialogueHistory) {
      window.cruxDialogueHistory = [];
    }
    
    const elementType = element.tagName.toLowerCase();
    const elementText = element.textContent?.trim().substring(0, 30) || element.placeholder?.substring(0, 30) || element.id || 'unknown';
    const elementId = element.id || element.className?.split(' ')[0] || 'unknown';
    const timestamp = new Date().toLocaleTimeString();
    
    // More detailed agent identification for better addressing
    const agentName = elementText ? `${elementType} "${elementText}"` : `${elementType} #${elementId}`;
    const record = `[${timestamp}] ${agentName}: "${message}"`;
    
    window.cruxDialogueHistory.push(record);
    
    if (window.cruxDialogueHistory.length > 20) {
      window.cruxDialogueHistory.shift();
    }
    
    // Also track active conspirators
    if (!window.cruxActiveConspirators) {
      window.cruxActiveConspirators = new Set();
    }
    window.cruxActiveConspirators.add(agentName);
  };
  
  // Detect what kind of page this is
  const detectPageType = () => {
    const url = window.location.hostname;
    
    if (url.includes('github')) return 'code repository';
    if (url.includes('gmail') || url.includes('mail')) return 'email';
    if (url.includes('reddit')) return 'social media';
    if (url.includes('twitter') || url.includes('facebook')) return 'social media';
    if (url.includes('youtube')) return 'video platform';
    if (url.includes('amazon') || url.includes('shop')) return 'shopping';
    
    // Check for forms
    if (document.querySelectorAll('form').length > 0) return 'form page';
    
    // Check for articles
    if (document.querySelectorAll('article').length > 0) return 'article/content';
    
    return 'web page';
  };
  
  // Get comprehensive page context
  const getPageContext = () => {
    return {
      url: window.location.hostname + window.location.pathname,
      title: document.title.substring(0, 60) || 'Unknown Page',
      type: detectPageType(),
      metadata: {
        hasForm: document.querySelectorAll('form').length > 0,
        hasSearch: document.querySelectorAll('input[type="search"]').length > 0,
        buttonCount: document.querySelectorAll('button').length,
        inputCount: document.querySelectorAll('input').length,
        linkCount: document.querySelectorAll('a').length
      }
    };
  };
  
  // Public API
  return {
    buildContext,
    extractIdentity,
    findNearbyAgents,
    addGlobalEvent,
    getRecentEvents,
    getCorruptionState,
    getPageContext,
    recordGlobalAction,
    getGlobalActionHistory,
    recordDialogue,
    getRecentDialogue
  };
})();

