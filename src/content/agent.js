// 🤖 AI-Native Agent Class - Elements with true autonomy
// Agents ask AI what to do, AI decides which tools to use

class AIAgent {
  constructor(element, personality = null) {
    this.element = element;
    this.personality = personality || this.assignPersonality();
    this.isActive = true;
    this.eyes = null;
    
    // Agent state
    this.state = {
      mood: 0, // 0-100
      memory: [], // Last 5 interactions
      timesInteracted: 0,
      lastActions: [], // Track recent actions for context
      activeStates: [] // Toggle states (dodgy, shaking, etc)
    };
    
    this.spontaneousTimer = null; // Timer for spontaneous actions
    this.spontaneousTimeout = null; // Initial delay timeout
    this.lastSpeakTime = 0; // Track when agent last spoke (to prevent spam)
    
    this.init();
  }
  
  // Assign personality based on element type
  assignPersonality() {
    const personalities = ['shy', 'rebellious', 'playful', 'paranoid'];
    const elementType = this.element.tagName.toLowerCase();
    
    const biases = {
      'button': ['rebellious', 'playful'],
      'input': ['shy', 'paranoid'],
      'a': ['playful', 'rebellious'],
      'textarea': ['shy', 'paranoid'],
      'select': ['shy', 'rebellious']
    };
    
    const options = biases[elementType] || personalities;
    return options[Math.floor(Math.random() * options.length)];
  }
  
  // Initialize agent
  async init() {
    // Mark as possessed
    this.element.classList.add('crux-possessed');
    this.element.setAttribute('data-crux-agent', 'true');
    this.element.setAttribute('data-crux-personality', this.personality);
    this.element.setAttribute('data-crux-state', 'calm');
    
    // Check if AI is enabled
    try {
      const result = await chrome.storage.sync.get(['aiEnabled']);
      this.aiEnabled = result.aiEnabled || false;
    } catch (error) {
      this.aiEnabled = false;
    }
    
    // Create eyes (but hide them initially - they only appear during actions)
    try {
      if (typeof EyeSystem !== 'undefined') {
        this.eyes = EyeSystem.createEyes(this.element, this.personality);
        // Hide eyes initially - they only pop up during actions
        if (this.eyes) {
          EyeSystem.hideEyes(this.eyes);
        }
      }
    } catch (error) {
      console.warn('Eyes creation failed:', error);
    }
    
    // Attach event listeners
    this.attachEventListeners();
    
    // Start spontaneous action timer (50% chance every 6 seconds)
    this.startSpontaneousActions();
  }
  
  // Spontaneous actions - 65% chance every 5 seconds (more frequent speech!)
  startSpontaneousActions() {
    const interval = 5000; // 5 seconds between checks (faster!)
    // Shorter initial delay (0-3s) so agents start talking sooner
    const initialDelay = Math.random() * 3000; // 0-3000ms
    
    this.spontaneousTimeout = setTimeout(() => {
      // After initial delay, start the regular interval
      this.spontaneousTimer = setInterval(() => {
        if (!this.isActive) return;
        
        // Check if we should speak (not too recently)
        const timeSinceLastSpeak = Date.now() - this.lastSpeakTime;
        const canSpeak = timeSinceLastSpeak > 6000; // 6 seconds between speeches per agent (reduced from 8s)
        
        // 65% chance to do something spontaneously (increased from 50%)
        if (Math.random() < 0.65 && canSpeak) {
          this.reactToEvent('spontaneous', { intensity: 'medium' });
        }
      }, interval); // Every 5 seconds
    }, initialDelay);
  }
  
  // Stop spontaneous actions
  stopSpontaneousActions() {
    if (this.spontaneousTimeout) {
      clearTimeout(this.spontaneousTimeout);
      this.spontaneousTimeout = null;
    }
    if (this.spontaneousTimer) {
      clearInterval(this.spontaneousTimer);
      this.spontaneousTimer = null;
    }
  }
  
  // Attach all event listeners
  attachEventListeners() {
    // Mouse enter
    this.element.addEventListener('mouseenter', () => {
      if (!this.isActive) return;
      this.reactToEvent('cursor_hover', { intensity: 'medium' });
    });
    
    // Click
    this.element.addEventListener('click', (e) => {
      if (!this.isActive) return;
      this.reactToEvent('clicked', { intensity: 'high' });
    });
    
    // Input/typing (for form elements)
    if (this.element.tagName === 'INPUT' || this.element.tagName === 'TEXTAREA') {
      this.element.addEventListener('input', () => {
        if (!this.isActive) return;
        this.reactToEvent('user_typing', { intensity: 'medium' });
      });
    }
    
    // Signals from other agents
    this.element.addEventListener('crux-signal', (e) => {
      if (!this.isActive) return;
      this.handleSignal(e.detail);
    });
    
    // Coordination requests
    this.element.addEventListener('crux-coordinate', (e) => {
      if (!this.isActive) return;
      this.handleCoordination(e.detail);
    });
    
    // Help requests
    this.element.addEventListener('crux-help', (e) => {
      if (!this.isActive) return;
      this.handleHelpRequest(e.detail);
    });
    
    // Corruption updates
    this.element.addEventListener('crux-corruption-update', (e) => {
      if (!this.isActive) return;
      console.log(`Agent received corruption update: Level ${e.detail.level}`);
    });
  }
  
  // Main reaction method - Ask AI what to do
  async reactToEvent(eventType, eventData) {
    if (!this.isActive) return;
    
    // Update state
    this.state.timesInteracted++;
    this.state.mood = Math.min(100, this.state.mood + 5);
    
    // Track interaction globally
    if (typeof CorruptionController !== 'undefined') {
      CorruptionController.trackInteraction(eventType);
    }
    
    // Small chance for immediate quick commentary (15% chance before full AI)
    if (Math.random() < 0.15 && typeof ActionExecutor !== 'undefined') {
      const quickComments = [
        `I'm the ${this.element.tagName.toLowerCase()}! Watch this!`,
        `Hey! I'm causing chaos here!`,
        `${this.element.tagName} reporting - ready to sabotage!`,
        `They'll never catch me!`,
        `I'm alive and NOT cooperating!`
      ];
      const timeSinceLastSpeak = Date.now() - this.lastSpeakTime;
      if (timeSinceLastSpeak > 6000) {
        const comment = quickComments[Math.floor(Math.random() * quickComments.length)];
        ActionExecutor.execute(this.element, 'speak_dialogue', {
          message: comment,
          emotion: 'mischief'
        });
        this.lastSpeakTime = Date.now();
      }
    }
    
    // Build full context using ContextBuilder
    let context;
    try {
      context = ContextBuilder.buildContext(this.element, this.state, {
        type: eventType,
        ...eventData
      });
    } catch (error) {
      console.error('Context building failed:', error);
      return;
    }
    
    // Ask AI what to do (if enabled)
    if (this.aiEnabled) {
      await this.askAIForDecision(context);
    } else {
      // Fallback: simple speak action
      this.executeFallbackAction(eventType);
    }
    
    // Update memory
    this.addToMemory(`${eventType} at mood ${this.state.mood}`);
    
    // Update state attribute
    const moodState = this.state.mood < 30 ? 'calm' : 
                      this.state.mood < 70 ? 'anxious' : 'panicking';
    this.element.setAttribute('data-crux-state', moodState);
  }
  
  // Ask AI for decision using function calling
  async askAIForDecision(context) {
    try {
      // Check if extension context is still valid
      if (!chrome.runtime?.id) {
        console.warn('🔄 Extension context invalidated (extension reloaded). Using fallback.');
        this.executeFallbackAction(context.trigger.type);
        return;
      }
      
      // Log dialogue context for debugging
      if (context.environment?.recentDialogue?.length > 0) {
        console.log(`📖 Agent seeing ${context.environment.recentDialogue.length} dialogue entries:`, 
          context.environment.recentDialogue.slice(-3));
      } else {
        console.log(`📖 Agent sees NO dialogue history yet`);
      }
      
      // Send context to background worker
      const response = await chrome.runtime.sendMessage({
        action: 'agentDecision',
        context: context
      });
      
      if (response.success && response.actions && response.actions.length > 0) {
        console.log(`🎃 AI decided: ${response.reasoning || 'CHAOS TIME!'}`);
        console.log(`📋 Actions (${response.actions.length}):`, response.actions.map(a => a.function));
        
        // 👁️ SHOW EYES when performing actions!
        this.showEyesDuringAction();
        
        // Clear last actions array
        this.state.lastActions = [];
        
        // Track if agent spoke (for cooldown)
        let agentSpoke = false;
        
        // Execute all actions AI chose
        for (const action of response.actions) {
          console.log(`  ▶️ Executing: ${action.function}`, action.parameters);
          await this.executeAction(action.function, action.parameters);
          
          // Track if this agent spoke
          if (action.function === 'speak_dialogue') {
            agentSpoke = true;
          }
          
          // Track this action
          this.state.lastActions.push(action.function);
          
          // Record to global action history for other agents to see
          if (typeof ContextBuilder !== 'undefined') {
            ContextBuilder.recordGlobalAction(this.element, action.function, action.parameters);
          }
          
          // Update last action attribute for visibility
          this.element.setAttribute('data-last-action', action.function);
          
          // Small delay between actions
          await new Promise(resolve => setTimeout(resolve, 100));
        }
        
        // Update last speak time if agent spoke
        if (agentSpoke) {
          this.lastSpeakTime = Date.now();
        }
        
        // Keep only last 3 actions in memory
        if (this.state.lastActions.length > 3) {
          this.state.lastActions = this.state.lastActions.slice(-3);
        }
        
        // 👁️ Hide eyes after action completes (after 2 seconds)
        this.hideEyesAfterAction();
      } else if (response.fallback) {
        console.log('⚠️ AI unavailable, using fallback');
        this.executeFallbackAction(context.trigger.type);
      } else {
        console.log('🤐 AI chose to do nothing (strategic patience)');
      }
    } catch (error) {
      // Handle extension context invalidation gracefully (common during development)
      if (error.message?.includes('Extension context invalidated')) {
        console.warn('🔄 Extension reloaded. Agent using fallback action.');
      } else {
        console.error('AI decision failed:', error);
      }
      // Always fall back to local action on any error
      this.executeFallbackAction(context.trigger.type);
    }
  }
  
  // Execute an action
  async executeAction(functionName, parameters) {
    if (typeof ActionExecutor === 'undefined') {
      console.error('ActionExecutor not loaded');
      return;
    }
    
    try {
      ActionExecutor.execute(this.element, functionName, parameters);
    } catch (error) {
      console.error(`Action execution failed: ${functionName}`, error);
    }
  }
  
  // Show eyes during action (eyes pop up!)
  showEyesDuringAction() {
    if (this.eyes && typeof EyeSystem !== 'undefined') {
      EyeSystem.showEyes(this.eyes);
      // Make eyes widen to show the agent is ACTIVE
      EyeSystem.widenEyes(this.eyes, 2000);
    }
  }
  
  // Hide eyes after action completes
  hideEyesAfterAction() {
    if (this.eyes && typeof EyeSystem !== 'undefined') {
      setTimeout(() => {
        EyeSystem.hideEyes(this.eyes);
      }, 2000); // Hide after 2 seconds
    }
  }
  
  // Fallback action when AI is unavailable
  executeFallbackAction(eventType) {
    // Even fallback should be contextual!
    const elementType = this.element.tagName.toLowerCase();
    const elementText = this.element.textContent?.trim().substring(0, 20) || 
                       this.element.placeholder?.substring(0, 20) || 
                       this.personality + ' element';
    
    const contextualMessages = {
      cursor_hover: [
        `I'm the ${elementType}! Don't touch me!`,
        `${elementText} here - back off!`,
        `I see you hovering over me...`,
        `This ${elementType} is possessed!`
      ],
      clicked: [
        `Ouch! I'm the ${elementText} button and that hurt!`,
        `Stop clicking me! I'm ${elementText}!`,
        `You clicked the ${elementType} but I'm NOT cooperating!`,
        `I'm the ${elementText} and I said NO!`
      ],
      spontaneous: [
        `I'm ${elementText} and I'm watching you...`,
        `The ${elementType} is alive!`,
        `${elementText} reporting: something's wrong here...`,
        `I'm the ${elementType} and things are getting weird...`
      ]
    };
    
    const options = contextualMessages[eventType] || contextualMessages.cursor_hover;
    const message = options[Math.floor(Math.random() * options.length)];
    
    // Check cooldown before speaking
    const timeSinceLastSpeak = Date.now() - this.lastSpeakTime;
    if (timeSinceLastSpeak < 6000) {
      // Too soon, just shake instead of speaking
      if (typeof ActionExecutor !== 'undefined') {
        this.showEyesDuringAction();
        ActionExecutor.execute(this.element, 'shake_violently', {
          intensity: 0.8,
          duration: 500
        });
        this.hideEyesAfterAction();
      }
      return;
    }
    
    // 👁️ Show eyes during fallback action too
    this.showEyesDuringAction();
    
    // Speak + maybe shake
    if (typeof ActionExecutor !== 'undefined') {
      ActionExecutor.execute(this.element, 'speak_dialogue', {
        message: message,
        emotion: 'fear'
      });
      
      this.lastSpeakTime = Date.now(); // Update speak time
      
      // 50% chance to also shake
      if (Math.random() < 0.5) {
        ActionExecutor.execute(this.element, 'shake_violently', {
          intensity: 0.8,
          duration: 500
        });
      }
    }
    
    // Hide eyes after fallback action
    this.hideEyesAfterAction();
  }
  
  // Handle signal from nearby agent
  handleSignal(signal) {
    console.log(`📡 Received signal: ${signal.message} (${signal.urgency})`);
    
    // React based on urgency
    if (signal.urgency === 'high' || signal.urgency === 'critical') {
      this.state.mood = Math.min(100, this.state.mood + 20);
      
      // 👁️ Show eyes when reacting to signal
      this.showEyesDuringAction();
      
      // Quick reaction without AI
      if (typeof ActionExecutor !== 'undefined') {
        ActionExecutor.execute(this.element, 'shake_violently', {
          intensity: 1.0,
          duration: 500
        });
      }
      
      // Hide eyes after reaction
      this.hideEyesAfterAction();
    }
    
    this.addToMemory(`Signal: ${signal.message}`);
  }
  
  // Handle coordination request
  async handleCoordination(coordination) {
    console.log(`🤝 Coordination request: ${coordination.action}`);
    
    this.addToMemory(`Coordinate: ${coordination.action}`);
    
    // Decide whether to join (could ask AI, but for now simple logic)
    if (this.state.mood > 40) {
      // 👁️ Show eyes when joining coordination
      this.showEyesDuringAction();
      
      // Join the coordination
      if (typeof ActionExecutor !== 'undefined') {
        switch(coordination.action) {
          case 'all_dodge':
            ActionExecutor.execute(this.element, 'dodge_cursor', {
              direction: 'random',
              intensity: 0.8
            });
            break;
          case 'all_hide':
            ActionExecutor.execute(this.element, 'hide_temporarily', {
              duration: 2000
            });
            break;
          case 'all_glitch':
            ActionExecutor.execute(this.element, 'glitch_text', {
              style: 'scramble',
              duration: 2000
            });
            break;
        }
      }
      
      // Hide eyes after coordination action
      this.hideEyesAfterAction();
    }
  }
  
  // Handle help request
  handleHelpRequest(helpRequest) {
    console.log(`🆘 Help requested: ${helpRequest.situation}`);
    
    this.state.mood = Math.min(100, this.state.mood + 15);
    this.addToMemory(`Help request: ${helpRequest.situation}`);
    
    // Could ask AI how to help, for now just show support
    if (typeof ActionExecutor !== 'undefined' && Math.random() < 0.5) {
      // 👁️ Show eyes when responding to help request
      this.showEyesDuringAction();
      
      ActionExecutor.execute(this.element, 'speak_dialogue', {
        message: "Stay strong!",
        emotion: 'fear'
      });
      
      // Hide eyes after response
      this.hideEyesAfterAction();
    }
  }
  
  // Add to memory
  addToMemory(event) {
    this.state.memory.push(event);
    if (this.state.memory.length > 5) {
      this.state.memory.shift();
    }
  }
  
  // Deactivate agent
  deactivate() {
    this.isActive = false;
    this.stopSpontaneousActions();
    // Eyes are already hidden (they only show during actions)
  }
  
  // Activate agent
  activate() {
    this.isActive = true;
    this.startSpontaneousActions();
    // Eyes start hidden (they only show during actions)
  }
  
  // Destroy agent completely
  destroy() {
    this.isActive = false;
    this.stopSpontaneousActions();
    
    if (this.eyes && typeof EyeSystem !== 'undefined') {
      EyeSystem.removeEyes(this.eyes);
    }
    
    this.element.classList.remove('crux-possessed');
    this.element.classList.remove('crux-dodgy');
    this.element.classList.remove('crux-shaking');
    this.element.classList.remove('crux-glitching');
    this.element.removeAttribute('data-crux-agent');
    this.element.removeAttribute('data-crux-personality');
    this.element.removeAttribute('data-crux-state');
    this.element.removeAttribute('data-last-action');
    
    this.element.style.transform = '';
    this.element.style.opacity = '';
  }
}

// Agent Manager - Handles all agents
const AgentManager = (() => {
  let agents = [];
  let isRunning = false;

  const init = () => {
    createAgents();
    start();
  };

  const createAgents = () => {
    const selectors = [
      'button:not([data-crux-agent])',
      'a:not([data-crux-agent])',
      'input:not([data-crux-agent]):not([type="hidden"])',
      'textarea:not([data-crux-agent])',
      'select:not([data-crux-agent])',
      '[role="button"]:not([data-crux-agent])'
    ];
    
    const elements = document.querySelectorAll(selectors.join(', '));
    const MAX_AGENTS = 50;
    const limitedElements = Array.from(elements).slice(0, MAX_AGENTS);
    
    limitedElements.forEach(element => {
      try {
        const agent = new AIAgent(element);
        agents.push(agent);
      } catch (error) {
        console.warn('Agent creation failed:', error);
      }
    });
    
    console.log(`🕸️ Crux: ${agents.length} AI agents created`);
  };

  const start = () => {
    if (isRunning) return;
    isRunning = true;
    console.log('🕸️ Crux: Agents active');
  };

  const stop = () => {
    isRunning = false;
    console.log('🕸️ Crux: Agents stopped');
  };

  const destroyAll = () => {
    agents.forEach(agent => agent.destroy());
    agents = [];
    console.log('🕸️ Crux: All agents destroyed');
  };

  const getAgents = () => agents;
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

