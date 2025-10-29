// 🎬 Action Executor - Implements all AI tools
// Agents call these functions based on AI decisions

const ActionExecutor = (() => {
  
  // VISUAL DISRUPTIONS
  
  const dodge_cursor = (element, params) => {
    const { direction, intensity } = params;
    const distance = 30 * intensity;
    
    let offsetX = 0, offsetY = 0;
    
    switch(direction) {
      case 'up': offsetY = -distance; break;
      case 'down': offsetY = distance; break;
      case 'left': offsetX = -distance; break;
      case 'right': offsetX = distance; break;
      case 'random':
        const angle = Math.random() * Math.PI * 2;
        offsetX = Math.cos(angle) * distance;
        offsetY = Math.sin(angle) * distance;
        break;
    }
    
    // Add toggle state
    element.classList.add('crux-dodgy');
    
    element.style.transition = 'transform 0.3s ease-out';
    element.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    
    // Return to normal after a bit and remove toggle state
    setTimeout(() => {
      element.style.transform = '';
      element.classList.remove('crux-dodgy');
    }, 1500);
    
    console.log(`🏃 Dodged ${direction} with intensity ${intensity}`);
  };
  
  const shake_violently = (element, params) => {
    const { intensity, duration } = params;
    
    // Add toggle state (persists during shake)
    element.classList.add('crux-shaking');
    element.style.setProperty('--shake-intensity', intensity);
    
    setTimeout(() => {
      element.classList.remove('crux-shaking');
    }, duration);
    
    console.log(`🔨 Shaking with intensity ${intensity} for ${duration}ms`);
  };
  
  const hide_temporarily = (element, params) => {
    const { duration } = params;
    
    // Add toggle state
    element.classList.add('crux-hidden');
    
    element.style.transition = 'opacity 0.3s ease';
    element.style.opacity = '0.2';
    element.style.pointerEvents = 'none';
    
    setTimeout(() => {
      element.style.opacity = '';
      element.style.pointerEvents = '';
      element.classList.remove('crux-hidden');
    }, duration);
    
    console.log(`👻 Hiding for ${duration}ms`);
  };
  
  const glitch_appearance = (element, params) => {
    const { style, duration } = params;
    
    // Add general glitching toggle state
    element.classList.add('crux-glitching');
    element.classList.add(`crux-glitch-${style}`);
    
    setTimeout(() => {
      element.classList.remove(`crux-glitch-${style}`);
      element.classList.remove('crux-glitching');
    }, duration);
    
    console.log(`✨ Glitch effect: ${style} for ${duration}ms`);
  };
  
  // TEXT MANIPULATIONS
  
  const glitch_text = (element, params) => {
    const { style, duration } = params;
    const originalText = element.textContent || element.value || element.placeholder;
    
    if (!originalText) return;
    
    // Add toggle state
    element.classList.add('crux-glitching');
    
    let glitchedText = originalText;
    
    switch(style) {
      case 'scramble':
        glitchedText = originalText.split('').sort(() => Math.random() - 0.5).join('');
        break;
      case 'reverse':
        glitchedText = originalText.split('').reverse().join('');
        break;
      case 'corrupt':
        glitchedText = originalText.split('').map(c => 
          Math.random() < 0.3 ? String.fromCharCode(33 + Math.floor(Math.random() * 94)) : c
        ).join('');
        break;
      case 'replace':
        const glitchChars = ['█', '▓', '▒', '░', '▀', '▄', '■', '□', '🎃', '👻', '💀', '😈'];
        glitchedText = originalText.split('').map(() => 
          glitchChars[Math.floor(Math.random() * glitchChars.length)]
        ).join('');
        break;
    }
    
    // Apply glitched text
    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
      const originalValue = element.value;
      element.value = glitchedText;
      setTimeout(() => {
        element.value = originalValue;
        element.classList.remove('crux-glitching');
      }, duration);
    } else {
      const originalContent = element.textContent;
      element.textContent = glitchedText;
      setTimeout(() => {
        element.textContent = originalContent;
        element.classList.remove('crux-glitching');
      }, duration);
    }
    
    console.log(`📝 Text glitched: ${style}`);
  };
  
  const change_text = (element, params) => {
    const { message, duration } = params;
    
    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
      const original = element.placeholder;
      element.placeholder = message;
      setTimeout(() => element.placeholder = original, duration);
    } else {
      const original = element.textContent;
      element.textContent = message;
      setTimeout(() => element.textContent = original, duration);
    }
    
    console.log(`💬 Changed text to: "${message}"`);
  };
  
  // FUNCTIONAL DISRUPTIONS
  
  const prevent_click = (element, params) => {
    const handler = (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('🚫 Click prevented!');
      
      if (params.reason) {
        // Show reason briefly
        const bubble = document.createElement('div');
        bubble.className = 'crux-dialogue';
        bubble.textContent = params.reason;
        bubble.style.position = 'absolute';
        const rect = element.getBoundingClientRect();
        bubble.style.left = `${rect.left + rect.width/2}px`;
        bubble.style.top = `${rect.top - 40}px`;
        bubble.style.transform = 'translateX(-50%)';
        document.body.appendChild(bubble);
        setTimeout(() => bubble.remove(), 1500);
      }
    };
    
    element.addEventListener('click', handler, { once: true, capture: true });
    
    console.log('🛑 Next click will be prevented');
  };
  
  const delay_action = (element, params) => {
    const { delay } = params;
    
    element.style.transition = `all ${delay}ms ease`;
    element.style.opacity = '0.5';
    
    setTimeout(() => {
      element.style.opacity = '';
    }, delay);
    
    console.log(`⏱️ Action delayed by ${delay}ms`);
  };
  
  // COMMUNICATION
  
  const speak_dialogue = (element, params) => {
    const { message, emotion } = params;
    
    // Record this dialogue so other agents can see and respond to it!
    if (typeof ContextBuilder !== 'undefined') {
      ContextBuilder.recordDialogue(element, message);
      console.log(`📝 RECORDED TO HISTORY: "${message}"`);
      console.log(`📚 Total history entries:`, window.cruxDialogueHistory?.length || 0);
    }
    
    // Create speech bubble
    const bubble = document.createElement('div');
    bubble.className = 'crux-dialogue';
    bubble.textContent = message;
    bubble.setAttribute('data-emotion', emotion);
    
    // Position near element
    const rect = element.getBoundingClientRect();
    bubble.style.position = 'absolute';
    bubble.style.left = `${rect.left + rect.width / 2}px`;
    bubble.style.top = `${rect.top - 40}px`;
    bubble.style.transform = 'translateX(-50%)';
    bubble.style.zIndex = '999999';
    
    document.body.appendChild(bubble);
    
    // Auto-remove (longer for contextual messages, minimum 5 seconds for readability)
    const duration = Math.max(5000, message.length * 100); // Increased minimum duration
    setTimeout(() => {
      bubble.classList.add('fade-out');
      setTimeout(() => bubble.remove(), 500);
    }, duration);
    
    console.log(`💬 "${message}" (${emotion})`);
  };
  
  const signal_nearby = (element, params) => {
    const { message, urgency } = params;
    
    // Find nearby agents
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const nearbyElements = document.querySelectorAll('[data-crux-agent]');
    let signaled = 0;
    
    nearbyElements.forEach(other => {
      if (other === element) return;
      
      const otherRect = other.getBoundingClientRect();
      const otherX = otherRect.left + otherRect.width / 2;
      const otherY = otherRect.top + otherRect.height / 2;
      const distance = Math.sqrt((otherX - centerX) ** 2 + (otherY - centerY) ** 2);
      
      if (distance < 300) { // 300px range
        // Trigger the other agent with the signal
        const event = new CustomEvent('crux-signal', {
          detail: { message, urgency, from: element }
        });
        other.dispatchEvent(event);
        signaled++;
      }
    });
    
    console.log(`📡 Signaled ${signaled} nearby agents: "${message}" (${urgency})`);
  };
  
  const coordinate_action = (element, params) => {
    const { action, reason } = params;
    
    console.log(`🤝 Coordinating: ${action} - ${reason}`);
    
    // Broadcast coordination request
    const event = new CustomEvent('crux-coordinate', {
      detail: { action, reason, initiator: element }
    });
    
    document.querySelectorAll('[data-crux-agent]').forEach(agent => {
      if (agent !== element) {
        agent.dispatchEvent(event);
      }
    });
  };
  
  const request_help = (element, params) => {
    const { situation } = params;
    
    console.log(`🆘 Help requested: ${situation}`);
    
    // Visual SOS
    element.classList.add('crux-sos');
    setTimeout(() => element.classList.remove('crux-sos'), 2000);
    
    // Broadcast help request
    const event = new CustomEvent('crux-help', {
      detail: { situation, from: element }
    });
    
    document.querySelectorAll('[data-crux-agent]').forEach(agent => {
      agent.dispatchEvent(event);
    });
  };
  
  const do_nothing = (element, params) => {
    console.log(`😌 Staying calm: ${params.reasoning || 'Strategic patience'}`);
    // Literally do nothing - strategic choice
  };
  
  // Execute action by name
  const execute = (element, functionName, parameters) => {
    const actions = {
      dodge_cursor,
      shake_violently,
      hide_temporarily,
      glitch_appearance,
      glitch_text,
      change_text,
      prevent_click,
      delay_action,
      speak_dialogue,
      signal_nearby,
      coordinate_action,
      request_help,
      do_nothing
    };
    
    const action = actions[functionName];
    if (action) {
      try {
        action(element, parameters);
        return true;
      } catch (error) {
        console.error(`Failed to execute ${functionName}:`, error);
        return false;
      }
    } else {
      console.warn(`Unknown action: ${functionName}`);
      return false;
    }
  };
  
  return {
    execute
  };
})();

