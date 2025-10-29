// 🌀 Corruption System - Progressive visual decay

const CorruptionSystem = (() => {
  const CORRUPTION_PHASES = [
    { time: 0, level: 0, description: 'Calm - Normal state' },
    { time: 60000, level: 1, description: 'Subtle - Slight movements' },
    { time: 180000, level: 2, description: 'Unsettling - Color shifts, more activity' },
    { time: 300000, level: 3, description: 'Disturbing - Visible distortion, frequent dialogue' },
    { time: 420000, level: 4, description: 'Chaotic - Heavy effects, constant activity' },
    { time: 600000, level: 5, description: 'Possessed - Maximum corruption' }
  ];

  let corruptionStartTime = Date.now();
  let currentLevel = 0;
  let globalOverlay = null;
  let isPaused = false;

  // Initialize corruption tracking
  const init = () => {
    createGlobalOverlay();
  };

  // Create global corruption overlay
  const createGlobalOverlay = () => {
    globalOverlay = document.createElement('div');
    globalOverlay.className = 'crux-corruption-overlay';
    document.body.appendChild(globalOverlay);
  };

  // Calculate current corruption level based on time
  const getCorruptionLevel = () => {
    if (isPaused) return currentLevel;
    
    const elapsed = Date.now() - corruptionStartTime;
    
    for (let i = CORRUPTION_PHASES.length - 1; i >= 0; i--) {
      if (elapsed >= CORRUPTION_PHASES[i].time) {
        return CORRUPTION_PHASES[i].level;
      }
    }
    
    return 0;
  };

  // Update global corruption effects
  const updateGlobalCorruption = () => {
    const newLevel = getCorruptionLevel();
    
    if (newLevel !== currentLevel) {
      currentLevel = newLevel;
      applyGlobalEffects(currentLevel);
    }
  };

  // Apply global visual effects based on corruption level
  const applyGlobalEffects = (level) => {
    if (!globalOverlay) return;
    
    switch (level) {
      case 0:
        globalOverlay.classList.remove('active');
        globalOverlay.style.background = '';
        break;
      case 1:
        globalOverlay.classList.add('active');
        globalOverlay.style.background = 'radial-gradient(circle, transparent 60%, rgba(0,0,0,0.05) 100%)';
        break;
      case 2:
        globalOverlay.style.background = 'radial-gradient(circle, transparent 50%, rgba(0,0,0,0.1) 100%)';
        break;
      case 3:
        globalOverlay.style.background = `
          radial-gradient(circle, transparent 40%, rgba(0,0,0,0.15) 100%),
          repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)
        `;
        break;
      case 4:
        globalOverlay.style.background = `
          radial-gradient(circle, transparent 30%, rgba(0,0,0,0.25) 100%),
          repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(0,0,0,0.05) 3px, rgba(0,0,0,0.05) 6px)
        `;
        globalOverlay.style.animation = 'crux-flicker 2s ease-in-out infinite';
        break;
      case 5:
        globalOverlay.style.background = `
          radial-gradient(circle, transparent 20%, rgba(0,0,0,0.4) 100%),
          repeating-linear-gradient(90deg, transparent, transparent 1px, rgba(0,0,0,0.08) 1px, rgba(0,0,0,0.08) 2px)
        `;
        globalOverlay.style.animation = 'crux-distort 1s ease-in-out infinite';
        break;
    }
  };

  // Apply corruption to individual agent
  const applyAgentCorruption = (agent) => {
    const level = getCorruptionLevel();
    const element = agent.element;
    
    // Remove all corruption classes
    for (let i = 1; i <= 5; i++) {
      element.classList.remove(`crux-corrupted-${i}`);
    }
    
    // Apply current level class
    if (level > 0) {
      element.classList.add(`crux-corrupted-${level}`);
    }
    
    // Additional effects based on level
    if (level >= 3 && Math.random() < 0.1) {
      // Random distortion at higher levels
      const scale = 1 + (Math.random() - 0.5) * 0.1;
      const rotate = (Math.random() - 0.5) * 2;
      element.style.transform = `scale(${scale}) rotate(${rotate}deg)`;
      
      setTimeout(() => {
        element.style.transform = '';
      }, 500);
    }
  };

  // Get corruption influence on agent behavior
  const getCorruptionMultiplier = () => {
    const level = currentLevel;
    return 1 + (level * 0.3); // 30% increase per level
  };

  // Check if should trigger special corruption events
  const shouldTriggerEvent = (eventType) => {
    const level = currentLevel;
    
    const thresholds = {
      whisper: level >= 1,
      distortion: level >= 2,
      panic: level >= 3,
      chaos: level >= 4,
      possession: level >= 5
    };
    
    return thresholds[eventType] || false;
  };

  // Pause corruption progression
  const pause = () => {
    isPaused = true;
  };

  // Resume corruption progression
  const resume = () => {
    isPaused = false;
  };

  // Reset corruption
  const reset = () => {
    corruptionStartTime = Date.now();
    currentLevel = 0;
    isPaused = false;
    
    if (globalOverlay) {
      globalOverlay.classList.remove('active');
      globalOverlay.style.background = '';
      globalOverlay.style.animation = '';
    }
  };

  // Manually set corruption level (0-5)
  const setLevel = (level) => {
    level = Math.max(0, Math.min(5, Math.floor(level)));
    currentLevel = level;
    
    // Update timestamp to match the level
    const phase = CORRUPTION_PHASES.find(p => p.level === level);
    if (phase) {
      corruptionStartTime = Date.now() - phase.time;
    }
    
    // Apply effects immediately
    applyGlobalEffects(level);
    
    return level;
  };

  // Get time-adjusted level for natural progression
  const getNaturalLevel = () => {
    const elapsed = Date.now() - corruptionStartTime;
    for (let i = CORRUPTION_PHASES.length - 1; i >= 0; i--) {
      if (elapsed >= CORRUPTION_PHASES[i].time) {
        return CORRUPTION_PHASES[i].level;
      }
    }
    return 0;
  };

  // Get corruption status info
  const getStatus = () => {
    const level = getCorruptionLevel();
    const phase = CORRUPTION_PHASES.find(p => p.level === level);
    const elapsed = Date.now() - corruptionStartTime;
    const nextPhase = CORRUPTION_PHASES.find(p => p.time > elapsed);
    
    return {
      level,
      phase: phase?.description || 'Unknown',
      elapsed,
      nextPhaseIn: nextPhase ? nextPhase.time - elapsed : null,
      isPaused
    };
  };

  return {
    init,
    getCorruptionLevel,
    updateGlobalCorruption,
    applyGlobalEffects,
    applyAgentCorruption,
    getCorruptionMultiplier,
    shouldTriggerEvent,
    pause,
    resume,
    reset,
    setLevel,
    getNaturalLevel,
    getStatus
  };
})();

// Initialize
if (typeof window !== 'undefined') {
  CorruptionSystem.init();
}

