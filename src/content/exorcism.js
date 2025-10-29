// ✨ Exorcism System - Reset and purge mechanism

const ExorcismSystem = (() => {
  let isExorcising = false;
  const EXORCISM_DURATION = 3000; // 3 seconds

  // Initialize exorcism listeners
  const init = () => {
    // Console command
    window.exorcise = () => {
      performExorcism();
    };
    
    // Keyboard shortcut: Ctrl+Shift+X
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'X') {
        e.preventDefault();
        performExorcism();
      }
    });
    
    console.log('🕸️ Crux: Type exorcise() in console or press Ctrl+Shift+X to purge the page');
  };

  // Perform the exorcism ritual
  const performExorcism = () => {
    if (isExorcising) {
      console.log('🕸️ Crux: Exorcism already in progress...');
      return;
    }
    
    isExorcising = true;
    console.log('✨ Crux: Beginning exorcism ritual...');
    
    // Create visual effect
    createExorcismEffect();
    
    // Get all agents
    const agents = AgentManager.getAgents();
    
    // Phase 1: Calm the agents (0-1s)
    setTimeout(() => {
      console.log('✨ Phase 1: Calming the spirits...');
      agents.forEach(agent => {
        agent.mood = Math.max(0, agent.mood - 50);
        agent.element.classList.add('crux-healing');
        
        // Speak final words
        if (Math.random() < 0.3) {
          const farewells = {
            shy: ["...goodbye", "thank you", "*fades*"],
            rebellious: ["Fine!", "I'll go...", "This isn't over!"],
            playful: ["Aww...", "Bye bye!", "See you soon!"],
            paranoid: ["Finally...", "Peace...", "It's over?"]
          };
          const messages = farewells[agent.personality] || farewells.shy;
          const message = messages[Math.floor(Math.random() * messages.length)];
          DialogueSystem.speak(agent, message);
        }
      });
    }, 0);
    
    // Phase 2: Fade the eyes (1-2s)
    setTimeout(() => {
      console.log('✨ Phase 2: Closing their eyes...');
      agents.forEach(agent => {
        if (agent.eyes) {
          EyeSystem.hideEyes(agent.eyes);
        }
      });
    }, 1000);
    
    // Phase 3: Reset corruption (2-3s)
    setTimeout(() => {
      console.log('✨ Phase 3: Purging corruption...');
      CorruptionSystem.reset();
    }, 2000);
    
    // Phase 4: Complete - destroy all agents (3s)
    setTimeout(() => {
      console.log('✨ Phase 4: Release...');
      AgentManager.destroyAll();
      
      // Remove healing classes from all elements
      document.querySelectorAll('.crux-healing').forEach(el => {
        el.classList.remove('crux-healing');
      });
      
      isExorcising = false;
      console.log('✨ Crux: Exorcism complete. The page is at peace... for now.');
      
      // Show success message
      showExorcismComplete();
    }, EXORCISM_DURATION);
  };

  // Create visual exorcism effect
  const createExorcismEffect = () => {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%);
      pointer-events: none;
      z-index: 999999;
      animation: crux-fade-out 3s ease-out forwards;
    `;
    
    document.body.appendChild(overlay);
    
    setTimeout(() => overlay.remove(), EXORCISM_DURATION);
  };

  // Show exorcism complete message
  const showExorcismComplete = () => {
    const message = document.createElement('div');
    message.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(0, 0, 0, 0.9);
      color: #fff;
      padding: 20px 40px;
      border-radius: 10px;
      font-family: 'Courier New', monospace;
      font-size: 18px;
      z-index: 1000000;
      pointer-events: none;
      animation: crux-fade-in 0.5s ease-in;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
      border: 2px solid rgba(255, 255, 255, 0.3);
    `;
    message.textContent = '✨ The page is at peace ✨';
    
    document.body.appendChild(message);
    
    setTimeout(() => {
      message.style.animation = 'crux-fade-out 0.5s ease-out forwards';
      setTimeout(() => message.remove(), 500);
    }, 2000);
  };

  // Quick reset without ritual (for extension toggle)
  const quickReset = () => {
    console.log('🕸️ Crux: Quick reset...');
    
    const agents = AgentManager.getAgents();
    agents.forEach(agent => {
      if (agent.eyes) {
        EyeSystem.hideEyes(agent.eyes);
      }
    });
    
    AgentManager.destroyAll();
    CorruptionSystem.reset();
    
    // Remove all crux-related elements and classes
    document.querySelectorAll('.crux-eyes, .crux-dialogue, .crux-corruption-overlay').forEach(el => {
      el.remove();
    });
    
    document.querySelectorAll('.crux-healing, .crux-possessed, .dodging, .shaking, .trembling').forEach(el => {
      el.classList.remove('crux-healing', 'crux-possessed', 'dodging', 'shaking', 'trembling');
      for (let i = 1; i <= 5; i++) {
        el.classList.remove(`crux-corrupted-${i}`);
      }
    });
  };

  return {
    init,
    performExorcism,
    quickReset,
    isExorcising: () => isExorcising
  };
})();

// Initialize
if (typeof window !== 'undefined') {
  ExorcismSystem.init();
}

