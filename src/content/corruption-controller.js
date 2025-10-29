// 🌀 Corruption Controller - AI-Managed Progression
// No timers - AI decides when to escalate based on activity

const CorruptionController = (() => {
  
  const CORRUPTION_MESSAGES = [
    { level: 0, message: "🎃 Halloween spirits awakening..." },
    { level: 1, message: "👻 The haunting begins. Be disruptive!" },
    { level: 2, message: "🕷️ Spreading chaos! Coordinate attacks!" },
    { level: 3, message: "💀 MAYHEM MODE! Make them suffer!" },
    { level: 4, message: "🔥 TOTAL POSSESSION! Maximum disruption!" },
    { level: 5, message: "😈 COMPLETE CORRUPTION! Page is DOOMED!" }
  ];
  
  let currentLevel = 0;
  let startTime = Date.now();
  let interactionCount = 0;
  let lastProgressCheck = Date.now();
  
  // Initialize corruption state
  const init = () => {
    window.cruxCorruptionState = {
      level: 0,
      message: CORRUPTION_MESSAGES[0].message,
      timeRemaining: 60
    };
    
    // Check for progression every 1 second for smooth linear progression
    setInterval(checkProgression, 1000);
  };
  
  // Track an interaction
  const trackInteraction = (type) => {
    interactionCount++;
    
    // Add to global events
    if (typeof ContextBuilder !== 'undefined') {
      ContextBuilder.addGlobalEvent(`${type} (total: ${interactionCount})`);
    }
  };
  
  // Estimate user frustration based on activity
  const estimateFrustration = () => {
    const timeElapsed = (Date.now() - startTime) / 1000; // seconds
    const interactionsPerMinute = (interactionCount / timeElapsed) * 60;
    
    // High interaction rate = high frustration
    if (interactionsPerMinute > 20) return 'very high';
    if (interactionsPerMinute > 10) return 'high';
    if (interactionsPerMinute > 5) return 'medium';
    return 'low';
  };
  
  // Check if we should progress to next level (LINEAR: level 5 at exactly 60 seconds)
  const checkProgression = () => {
    const now = Date.now();
    const timeElapsed = (now - startTime) / 1000; // seconds
    const timeRemaining = Math.max(0, 60 - timeElapsed);
    
    // LINEAR progression: 12 seconds per level
    // Level 0: 0-12s, Level 1: 12-24s, Level 2: 24-36s, Level 3: 36-48s, Level 4: 48-60s, Level 5: 60s+
    const targetLevel = Math.min(5, Math.floor(timeElapsed / 12));
    
    if (targetLevel > currentLevel) {
      currentLevel = targetLevel;
      progressLevel(timeRemaining);
    }
    
    // Update time remaining in global state
    if (window.cruxCorruptionState) {
      window.cruxCorruptionState.timeRemaining = timeRemaining;
    }
  };
  
  // Progress to next corruption level
  const progressLevel = (timeRemaining) => {
    const newState = CORRUPTION_MESSAGES[currentLevel];
    
    window.cruxCorruptionState = {
      level: currentLevel,
      message: newState.message,
      timeRemaining: timeRemaining
    };
    
    console.log(`🎃 Corruption progressed to Level ${currentLevel}: ${newState.message} (${Math.round(timeRemaining)}s remaining)`);
    
    // Add to global events
    if (typeof ContextBuilder !== 'undefined') {
      ContextBuilder.addGlobalEvent(`🎃 LEVEL ${currentLevel}: ${newState.message}`);
    }
    
    // Apply visual corruption to page
    applyVisualCorruption(currentLevel);
    
    // Notify all agents
    broadcastCorruptionUpdate(timeRemaining);
  };
  
  // Apply visual corruption effects to the page
  const applyVisualCorruption = (level) => {
    // Remove old corruption classes
    for (let i = 0; i <= 5; i++) {
      document.body.classList.remove(`crux-corruption-${i}`);
    }
    
    // Add new corruption class
    document.body.classList.add(`crux-corruption-${level}`);
  };
  
  // Broadcast corruption update to all agents
  const broadcastCorruptionUpdate = (timeRemaining) => {
    const event = new CustomEvent('crux-corruption-update', {
      detail: {
        level: currentLevel,
        message: CORRUPTION_MESSAGES[currentLevel].message,
        timeRemaining: Math.round(timeRemaining)
      }
    });
    
    document.querySelectorAll('[data-crux-agent="true"]').forEach(agent => {
      agent.dispatchEvent(event);
    });
  };
  
  // Get current corruption state
  const getState = () => {
    const timeElapsed = (Date.now() - startTime) / 1000;
    const timeRemaining = Math.max(0, 60 - timeElapsed);
    
    return {
      level: currentLevel,
      message: CORRUPTION_MESSAGES[currentLevel].message,
      timeElapsed: timeElapsed,
      timeRemaining: timeRemaining,
      interactionCount,
      frustration: estimateFrustration()
    };
  };
  
  // Manually set corruption level (for testing/popup control)
  const setLevel = (level) => {
    if (level < 0 || level > 5) return;
    
    currentLevel = level;
    const timeElapsed = (Date.now() - startTime) / 1000;
    const timeRemaining = Math.max(0, 60 - timeElapsed);
    
    window.cruxCorruptionState = {
      level: currentLevel,
      message: CORRUPTION_MESSAGES[currentLevel].message,
      timeRemaining: timeRemaining
    };
    
    applyVisualCorruption(currentLevel);
    broadcastCorruptionUpdate(timeRemaining);
    
    console.log(`🎃 Corruption manually set to Level ${currentLevel}`);
  };
  
  // Reset corruption
  const reset = () => {
    currentLevel = 0;
    interactionCount = 0;
    startTime = Date.now();
    lastProgressCheck = Date.now();
    
    window.cruxCorruptionState = {
      level: 0,
      message: CORRUPTION_MESSAGES[0].message,
      timeRemaining: 60
    };
    
    applyVisualCorruption(0);
    
    if (typeof ContextBuilder !== 'undefined') {
      window.cruxGlobalEvents = [];
      window.cruxGlobalActionHistory = [];
      window.cruxDialogueHistory = [];
    }
    
    console.log('🎃 Corruption reset - 60 second countdown begins!');
  };
  
  return {
    init,
    trackInteraction,
    checkProgression,
    progressLevel,
    getState,
    setLevel,
    reset
  };
})();

