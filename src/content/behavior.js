// 🎭 Behavior Engine - Autonomous actions and reactions

const BehaviorEngine = (() => {
  const BEHAVIOR_CONFIG = {
    shy: {
      dodgeSpeed: 0.8,
      dodgeDistance: 20,
      hideChance: 0.3,
      shakeIntensity: 0.5,
      movementFrequency: 0.1
    },
    rebellious: {
      dodgeSpeed: 0.3,
      dodgeDistance: 10,
      hideChance: 0.05,
      shakeIntensity: 1.5,
      movementFrequency: 0.2
    },
    playful: {
      dodgeSpeed: 1.2,
      dodgeDistance: 30,
      hideChance: 0.1,
      shakeIntensity: 0.8,
      movementFrequency: 0.4
    },
    paranoid: {
      dodgeSpeed: 1.5,
      dodgeDistance: 40,
      hideChance: 0.5,
      shakeIntensity: 1.2,
      movementFrequency: 0.3
    }
  };

  const CURSOR_DETECT_DISTANCE = 100; // pixels
  const MOOD_INCREASE_RATE = 0.1; // per second
  const MOOD_DECREASE_RATE = 0.05;

  let cursorX = 0;
  let cursorY = 0;

  // Track cursor
  const init = () => {
    document.addEventListener('mousemove', (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
    });
  };

  // Calculate distance between two points
  const getDistance = (x1, y1, x2, y2) => {
    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
  };

  // Check if cursor is near element
  const isCursorNear = (element, threshold = CURSOR_DETECT_DISTANCE) => {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    return getDistance(centerX, centerY, cursorX, cursorY) < threshold;
  };

  // Dodge behavior - move away from cursor
  const dodge = (agent) => {
    const element = agent.element;
    const config = BEHAVIOR_CONFIG[agent.personality] || BEHAVIOR_CONFIG.shy;
    
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate away direction
    const angle = Math.atan2(centerY - cursorY, centerX - cursorX);
    const distance = config.dodgeDistance * (1 + agent.mood / 100);
    
    const offsetX = Math.cos(angle) * distance;
    const offsetY = Math.sin(angle) * distance;
    
    // Apply dodge
    element.classList.add('dodging');
    element.style.setProperty('--dodge-x', `${offsetX}px`);
    element.style.setProperty('--dodge-y', `${offsetY}px`);
    
    // Reset after duration
    setTimeout(() => {
      element.style.setProperty('--dodge-x', '0');
      element.style.setProperty('--dodge-y', '0');
    }, 1000 / config.dodgeSpeed);
  };

  // Shake behavior
  const shake = (agent) => {
    const element = agent.element;
    element.classList.add('shaking');
    
    setTimeout(() => {
      element.classList.remove('shaking');
    }, 500);
  };

  // Tremble behavior (continuous subtle shake)
  const startTrembling = (agent) => {
    agent.element.classList.add('trembling');
  };

  const stopTrembling = (agent) => {
    agent.element.classList.remove('trembling');
  };

  // Hide behavior
  const hide = (agent) => {
    agent.isHidden = true;
    agent.element.style.opacity = '0.3';
    
    if (agent.eyes) {
      EyeSystem.hideEyes(agent.eyes);
    }
    
    // Come back after a while
    setTimeout(() => {
      agent.isHidden = false;
      agent.element.style.opacity = '1';
      if (agent.eyes) {
        EyeSystem.showEyes(agent.eyes);
      }
    }, 3000);
  };

  // Random movement
  const randomMove = (agent) => {
    const config = BEHAVIOR_CONFIG[agent.personality] || BEHAVIOR_CONFIG.shy;
    const element = agent.element;
    
    const offsetX = (Math.random() - 0.5) * 10;
    const offsetY = (Math.random() - 0.5) * 10;
    
    element.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    
    setTimeout(() => {
      element.style.transform = '';
    }, 2000);
  };

  // Update agent behavior every frame
  const updateBehavior = (agent, deltaTime) => {
    const config = BEHAVIOR_CONFIG[agent.personality] || BEHAVIOR_CONFIG.shy;
    
    // Update mood based on cursor proximity
    if (isCursorNear(agent.element)) {
      agent.mood = Math.min(100, agent.mood + MOOD_INCREASE_RATE * deltaTime);
      
      // React to cursor
      if (Math.random() < config.dodgeDistance / 1000) {
        dodge(agent);
      }
      
      if (agent.mood > 60 && Math.random() < 0.01) {
        shake(agent);
        if (agent.aiEnabled && Math.random() < 0.5) {
          agent.speakWithAI('hover');
        } else {
          DialogueSystem.reactToEvent(agent, 'hover');
        }
      }
    } else {
      agent.mood = Math.max(0, agent.mood - MOOD_DECREASE_RATE * deltaTime);
    }
    
    // Trembling when highly anxious
    if (agent.mood > 70 && !agent.element.classList.contains('trembling')) {
      startTrembling(agent);
    } else if (agent.mood <= 70 && agent.element.classList.contains('trembling')) {
      stopTrembling(agent);
    }
    
    // Random behaviors
    if (Math.random() < config.movementFrequency * deltaTime / 1000) {
      randomMove(agent);
    }
    
    if (Math.random() < config.hideChance * deltaTime / 1000) {
      hide(agent);
    }
    
    // Random whispers
    if (Math.random() < 0.01 * deltaTime / 1000) {
      DialogueSystem.whisper(agent);
    }
  };

  // React to user click
  const reactToClick = (agent) => {
    shake(agent);
    agent.mood = Math.min(100, agent.mood + 20);
    
    if (agent.aiEnabled && Math.random() < 0.4) {
      agent.speakWithAI('click');
    } else {
      DialogueSystem.reactToEvent(agent, 'click');
    }
    
    if (agent.eyes) {
      EyeSystem.widenEyes(agent.eyes, 800);
    }
  };

  // React to user typing (for input elements)
  const reactToTyping = (agent) => {
    if (agent.mood < 40) {
      agent.mood = Math.min(100, agent.mood + 5);
    }
    
    if (Math.random() < 0.1) {
      shake(agent);
      if (agent.aiEnabled && Math.random() < 0.3) {
        agent.speakWithAI('typing');
      } else {
        DialogueSystem.reactToEvent(agent, 'typing');
      }
    }
  };

  // Find nearby agents for clustering/communication
  const findNearbyAgents = (agent, allAgents, maxDistance = 200) => {
    const rect = agent.element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    return allAgents.filter(other => {
      if (other === agent) return false;
      const otherRect = other.element.getBoundingClientRect();
      const otherCenterX = otherRect.left + otherRect.width / 2;
      const otherCenterY = otherRect.top + otherRect.height / 2;
      return getDistance(centerX, centerY, otherCenterX, otherCenterY) < maxDistance;
    });
  };

  // Signal distress to nearby agents
  const signalDistress = (agent, allAgents) => {
    const nearbyAgents = findNearbyAgents(agent, allAgents, 300);
    
    if (nearbyAgents.length > 0) {
      DialogueSystem.callForHelp(agent, nearbyAgents);
      
      // Increase mood of nearby agents
      nearbyAgents.forEach(nearby => {
        nearby.mood = Math.min(100, nearby.mood + 10);
      });
    }
  };

  return {
    init,
    dodge,
    shake,
    hide,
    startTrembling,
    stopTrembling,
    randomMove,
    updateBehavior,
    reactToClick,
    reactToTyping,
    findNearbyAgents,
    signalDistress,
    isCursorNear
  };
})();

// Initialize
if (typeof window !== 'undefined') {
  BehaviorEngine.init();
}

