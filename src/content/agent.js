// 🤖 Agent Class - Individual element consciousness

class Agent {
  constructor(element, personality = null) {
    this.element = element;
    this.personality = personality || this.assignPersonality();
    this.mood = 0; // 0 = calm, 100 = chaotic
    this.isActive = true;
    this.isHidden = false;
    this.eyes = null;
    this.currentDialogue = null;
    this.lastUpdate = Date.now();
    this.birthTime = Date.now();
    
    this.init();
  }

  // Assign random personality based on element type
  assignPersonality() {
    const personalities = ['shy', 'rebellious', 'playful', 'paranoid'];
    const elementType = this.element.tagName.toLowerCase();
    
    // Bias certain elements toward certain personalities
    const biases = {
      'button': ['rebellious', 'playful'],
      'input': ['shy', 'paranoid'],
      'a': ['playful', 'rebellious'],
      'textarea': ['shy', 'paranoid'],
      'select': ['shy', 'rebellious'],
      'checkbox': ['playful', 'rebellious'],
      'img': ['shy', 'playful']
    };
    
    const biasedPersonalities = biases[elementType] || personalities;
    return biasedPersonalities[Math.floor(Math.random() * biasedPersonalities.length)];
  }

  // Initialize agent
  init() {
    // Mark element as possessed
    this.element.classList.add('crux-possessed');
    this.element.setAttribute('data-crux-agent', 'true');
    this.element.setAttribute('data-crux-personality', this.personality);
    
    // Create eyes
    try {
      this.eyes = EyeSystem.createEyes(this.element, this.personality);
    } catch (error) {
      console.warn('Failed to create eyes for element:', error);
    }
    
    // Add event listeners
    this.attachEventListeners();
    
    // Random initial greeting
    if (Math.random() < 0.2) {
      setTimeout(() => {
        DialogueSystem.speak(this, this.getGreeting());
      }, Math.random() * 3000);
    }
  }

  // Get greeting message
  getGreeting() {
    const greetings = {
      shy: ["...", "*peeks*", "um, hi?"],
      rebellious: ["What.", "You again?", "Hmph."],
      playful: ["Hi there!", "Hehe!", "Wanna play?"],
      paranoid: ["Who are you?", "Watching...", "I see you..."]
    };
    
    const messages = greetings[this.personality] || greetings.shy;
    return messages[Math.floor(Math.random() * messages.length)];
  }

  // Attach event listeners to element
  attachEventListeners() {
    // Mouse enter
    this.element.addEventListener('mouseenter', () => {
      if (!this.isActive) return;
      this.handleMouseEnter();
    });
    
    // Mouse leave
    this.element.addEventListener('mouseleave', () => {
      if (!this.isActive) return;
      this.handleMouseLeave();
    });
    
    // Click
    this.element.addEventListener('click', (e) => {
      if (!this.isActive) return;
      this.handleClick(e);
    });
    
    // For input elements, listen to input events
    if (this.element.tagName === 'INPUT' || this.element.tagName === 'TEXTAREA') {
      this.element.addEventListener('input', () => {
        if (!this.isActive) return;
        this.handleInput();
      });
    }
  }

  // Handle mouse enter
  handleMouseEnter() {
    this.mood = Math.min(100, this.mood + 5);
    
    if (Math.random() < 0.3) {
      BehaviorEngine.dodge(this);
    }
    
    if (this.eyes && Math.random() < 0.5) {
      EyeSystem.widenEyes(this.eyes, 500);
    }
  }

  // Handle mouse leave
  handleMouseLeave() {
    this.mood = Math.max(0, this.mood - 2);
  }

  // Handle click
  handleClick(event) {
    BehaviorEngine.reactToClick(this);
    
    // Prevent default based on mood and personality
    if (this.mood > 60 && this.personality !== 'playful') {
      if (Math.random() < 0.3) {
        event.preventDefault();
        DialogueSystem.speak(this, "Nice try!");
      }
    }
  }

  // Handle input (typing)
  handleInput() {
    BehaviorEngine.reactToTyping(this);
  }

  // Update agent state
  update(deltaTime) {
    if (!this.isActive) return;
    
    // Check if element still exists in DOM
    if (!this.element.isConnected) {
      this.destroy();
      return false;
    }
    
    // Update behavior
    BehaviorEngine.updateBehavior(this, deltaTime);
    
    // Update eyes position
    if (this.eyes) {
      const stillExists = EyeSystem.updateEyes(this.eyes);
      if (!stillExists) {
        this.eyes = null;
      }
    }
    
    // Apply corruption effects
    CorruptionSystem.applyAgentCorruption(this);
    
    return true;
  }

  // Get agent age in seconds
  getAge() {
    return (Date.now() - this.birthTime) / 1000;
  }

  // Get mood description
  getMoodDescription() {
    if (this.mood < 33) return 'calm';
    if (this.mood < 66) return 'anxious';
    return 'chaotic';
  }

  // Activate agent
  activate() {
    this.isActive = true;
    if (this.eyes) {
      EyeSystem.showEyes(this.eyes);
    }
  }

  // Deactivate agent
  deactivate() {
    this.isActive = false;
    if (this.eyes) {
      EyeSystem.hideEyes(this.eyes);
    }
  }

  // Destroy agent and clean up
  destroy() {
    this.isActive = false;
    
    // Remove eyes
    if (this.eyes) {
      EyeSystem.removeEyes(this.eyes);
    }
    
    // Remove dialogue
    if (this.currentDialogue?.isConnected) {
      this.currentDialogue.remove();
    }
    
    // Remove classes
    this.element.classList.remove('crux-possessed', 'dodging', 'shaking', 'trembling');
    for (let i = 1; i <= 5; i++) {
      this.element.classList.remove(`crux-corrupted-${i}`);
    }
    
    // Remove attributes
    this.element.removeAttribute('data-crux-agent');
    this.element.removeAttribute('data-crux-personality');
    
    // Reset styles
    this.element.style.transform = '';
    this.element.style.opacity = '';
  }
}

// Agent Manager - handles all agents
const AgentManager = (() => {
  let agents = [];
  let isRunning = false;
  let lastUpdateTime = Date.now();
  let animationFrameId = null;

  // Initialize and create agents for elements
  const init = () => {
    createAgents();
    start();
  };

  // Create agents for interactive elements
  const createAgents = () => {
    const selectors = [
      'button:not([data-crux-agent])',
      'a:not([data-crux-agent])',
      'input:not([data-crux-agent]):not([type="hidden"])',
      'textarea:not([data-crux-agent])',
      'select:not([data-crux-agent])',
      '[role="button"]:not([data-crux-agent])',
      'img:not([data-crux-agent])'
    ];
    
    const elements = document.querySelectorAll(selectors.join(', '));
    
    // Limit number of agents for performance
    const MAX_AGENTS = 50;
    const limitedElements = Array.from(elements).slice(0, MAX_AGENTS);
    
    limitedElements.forEach(element => {
      try {
        const agent = new Agent(element);
        agents.push(agent);
      } catch (error) {
        console.warn('Failed to create agent:', error);
      }
    });
    
    console.log(`🕸️ Crux: ${agents.length} agents created`);
  };

  // Main update loop
  const update = () => {
    if (!isRunning) return;
    
    const now = Date.now();
    const deltaTime = now - lastUpdateTime;
    lastUpdateTime = now;
    
    // Update global corruption
    CorruptionSystem.updateGlobalCorruption();
    
    // Update each agent
    agents = agents.filter(agent => agent.update(deltaTime));
    
    // Request next frame
    animationFrameId = requestAnimationFrame(update);
  };

  // Start the update loop
  const start = () => {
    if (isRunning) return;
    isRunning = true;
    lastUpdateTime = Date.now();
    update();
  };

  // Stop the update loop
  const stop = () => {
    isRunning = false;
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  };

  // Destroy all agents
  const destroyAll = () => {
    agents.forEach(agent => agent.destroy());
    agents = [];
  };

  // Get all agents
  const getAgents = () => agents;

  // Get agent count
  const getCount = () => agents.length;

  return {
    init,
    start,
    stop,
    destroyAll,
    getAgents,
    getCount,
    createAgents
  };
})();

