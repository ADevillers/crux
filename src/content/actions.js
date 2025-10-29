// 🎬 Action Executor - Implements all AI tools
// Agents call these functions based on AI decisions

const ActionExecutor = (() => {
  
  // VISUAL DISRUPTIONS
  
  const dodge_cursor = (element, params) => {
    const { intensity, duration } = params;
    
    // Add dodge state
    element.classList.add('crux-dodgy');
    
    // Calculate dodge direction (opposite from cursor)
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Get last known cursor position
    const cursorX = window.cruxLastCursorX || centerX;
    const cursorY = window.cruxLastCursorY || centerY;
    
    const deltaX = centerX - cursorX;
    const deltaY = centerY - cursorY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    // VIOLENT DODGE - flee in terror from cursor!
    const dodgeDistance = 80 * (intensity || 0.8); // 64-96px - MUCH more aggressive!
    let offsetX, offsetY;
    
    if (distance < 300) {
      // Cursor nearby - FLEE IN TERROR!
      const fearMultiplier = Math.max(1.5, (300 - distance) / 100); // Closer = more panic
      offsetX = (deltaX / distance) * dodgeDistance * fearMultiplier;
      offsetY = (deltaY / distance) * dodgeDistance * fearMultiplier;
      
      // Add erratic movement (panic!)
      offsetX += (Math.random() - 0.5) * 30;
      offsetY += (Math.random() - 0.5) * 30;
    } else {
      // Random aggressive dodge
      const angle = Math.random() * Math.PI * 2;
      offsetX = Math.cos(angle) * dodgeDistance * 1.5;
      offsetY = Math.sin(angle) * dodgeDistance * 1.5;
    }
    
    // VIOLENT escape animation
    element.style.transition = 'transform 0.12s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    element.style.transform = `translate(${offsetX}px, ${offsetY}px) rotate(${(Math.random() - 0.5) * 15}deg)`;
    
    // Add a "recoil" effect
    setTimeout(() => {
      element.style.transform = `translate(${offsetX * 1.1}px, ${offsetY * 1.1}px) rotate(${(Math.random() - 0.5) * 20}deg)`;
    }, 60);
    
    setTimeout(() => {
      element.classList.remove('crux-dodgy');
      element.style.transition = 'transform 0.4s ease-in-out';
      element.style.transform = '';
    }, duration || 2500);
    
    console.log(`↗️ FLED ${dodgeDistance.toFixed(1)}px in terror! Distance from cursor: ${distance.toFixed(1)}px`);
  };
  
  const shake_violently = (element, params) => {
    const { intensity, duration } = params;
    
    // Add shaking state
    element.classList.add('crux-shaking');
    
    const shakeDuration = duration || 800; // Longer duration
    const shakeIntensity = (intensity || 0.8) * 2; // DOUBLE the intensity!
    
    // VIOLENT CONVULSIVE SHAKING
    const startTime = Date.now();
    const shakeInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      
      if (elapsed > shakeDuration) {
        clearInterval(shakeInterval);
        element.classList.remove('crux-shaking');
        element.style.transform = '';
        return;
      }
      
      // Escalating panic - shakes harder over time
      const panicMultiplier = 1 + (elapsed / shakeDuration) * 0.5;
      
      const x = (Math.random() - 0.5) * 20 * shakeIntensity * panicMultiplier;
      const y = (Math.random() - 0.5) * 20 * shakeIntensity * panicMultiplier;
      const rotate = (Math.random() - 0.5) * 15 * shakeIntensity * panicMultiplier;
      const scale = 1 + (Math.random() - 0.5) * 0.15 * shakeIntensity;
      
      element.style.transform = `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`;
    }, 40); // Faster updates for more violent effect
    
    console.log(`🔴 CONVULSING VIOLENTLY (intensity: ${shakeIntensity.toFixed(1)})`);
  };
  
  const hide_temporarily = (element, params) => {
    const { duration } = params;
    
    const originalOpacity = element.style.opacity || '1';
    const hideDuration = duration || 3000; // Longer hide
    
    // VIOLENT DISAPPEARANCE with glitch effect
    element.style.transition = 'opacity 0.15s ease-out, transform 0.15s ease-out';
    element.style.opacity = '0.05'; // Almost completely invisible
    element.style.pointerEvents = 'none';
    element.style.transform = `scale(0.8) translateY(${(Math.random() - 0.5) * 20}px)`;
    element.style.filter = 'blur(2px)';
    
    // Flicker in and out during hiding (haunted effect)
    const flickerInterval = setInterval(() => {
      element.style.opacity = Math.random() < 0.7 ? '0.05' : '0.3';
    }, 150);
    
    setTimeout(() => {
      clearInterval(flickerInterval);
      element.style.transition = 'opacity 0.6s ease-in, transform 0.6s ease-in';
      element.style.opacity = originalOpacity;
      element.style.pointerEvents = '';
      element.style.transform = '';
      element.style.filter = '';
    }, hideDuration);
    
    console.log(`👻 VANISHING for ${hideDuration}ms (haunted mode)`);
  };
  
  const glitch_appearance = (element, params) => {
    const { duration } = params;
    
    element.classList.add('crux-glitching');
    
    const glitchDuration = duration || 1500; // Longer glitch
    const startTime = Date.now();
    
    const glitchInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      
      if (elapsed > glitchDuration) {
        clearInterval(glitchInterval);
        element.classList.remove('crux-glitching');
        element.style.filter = '';
        element.style.transform = '';
        element.style.opacity = '';
        return;
      }
      
      // VIOLENT REALITY-BREAKING GLITCH EFFECTS
      const intensity = 1 + (elapsed / glitchDuration); // Escalates over time
      
      const filters = [
        `hue-rotate(${Math.random() * 360}deg) saturate(${5 + Math.random() * 10})`,
        `invert(${Math.random()}) contrast(${2 + Math.random() * 3})`,
        `saturate(20) brightness(${1 + Math.random() * 2})`,
        `contrast(${3 + Math.random() * 5}) hue-rotate(${Math.random() * 180}deg)`,
        `brightness(${2 + Math.random() * 3}) blur(${Math.random() * 2}px)`
      ];
      
      element.style.filter = filters[Math.floor(Math.random() * filters.length)];
      element.style.transform = `translate(${(Math.random() - 0.5) * 15}px, ${(Math.random() - 0.5) * 15}px) 
                                  rotate(${(Math.random() - 0.5) * 10}deg) 
                                  scaleX(${0.9 + Math.random() * 0.3})`;
      
      // Random opacity flicker
      if (Math.random() < 0.3) {
        element.style.opacity = 0.3 + Math.random() * 0.7;
      }
    }, 60); // Faster glitch updates
    
    console.log(`⚡ REALITY BREAKING - VIOLENT GLITCH`);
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
    
    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
      element.value = glitchedText;
    } else {
      element.textContent = glitchedText;
    }
    
    setTimeout(() => {
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.value = originalText;
      } else {
        element.textContent = originalText;
      }
      element.classList.remove('crux-glitching');
    }, duration);
    
    console.log(`📝 Text glitched: ${style}`);
  };
  
  // FUNCTIONAL DISRUPTIONS
  
  const block_interaction = (element, params) => {
    const { duration } = params;
    
    element.style.pointerEvents = 'none';
    element.style.opacity = '0.7';
    element.style.cursor = 'not-allowed';
    
    setTimeout(() => {
      element.style.pointerEvents = '';
      element.style.opacity = '';
      element.style.cursor = '';
    }, duration);
    
    console.log(`🚫 Blocked for ${duration}ms`);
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
    
    console.log(`📡 Signaled ${signaled} nearby agents: "${message}"`);
  };
  
  const coordinate_action = (element, params) => {
    const { targetAction, delay } = params;
    
    // Signal nearby agents to coordinate
    const nearbyElements = document.querySelectorAll('[data-crux-agent]');
    
    nearbyElements.forEach(other => {
      if (other === element) return;
      
      setTimeout(() => {
        const event = new CustomEvent('crux-coordinate', {
          detail: { action: targetAction, from: element }
        });
        other.dispatchEvent(event);
      }, delay || 0);
    });
    
    console.log(`🎯 Coordinating ${targetAction} with nearby agents (delay: ${delay}ms)`);
  };
  
  const request_help = (element, params) => {
    const { reason } = params;
    
    // Broadcast help request to all agents
    const allAgents = document.querySelectorAll('[data-crux-agent]');
    
    allAgents.forEach(other => {
      if (other === element) return;
      
      const event = new CustomEvent('crux-help', {
        detail: { reason, from: element }
      });
      other.dispatchEvent(event);
    });
    
    console.log(`🆘 Requesting help: ${reason}`);
  };
  
  // TOOLS MAP - AI calls these by name
  const tools = {
    dodge_cursor,
    shake_violently,
    hide_temporarily,
    glitch_appearance,
    glitch_text,
    block_interaction,
    delay_action,
    speak_dialogue,
    signal_nearby,
    coordinate_action,
    request_help
  };
  
  // Execute function by name
  const execute = (element, functionName, parameters) => {
    const fn = tools[functionName];
    if (fn) {
      fn(element, parameters || {});
    } else {
      console.error(`Unknown action: ${functionName}`);
    }
  };
  
  return {
    execute,
    tools
  };
})();

// Make available globally
if (typeof window !== 'undefined') {
  window.ActionExecutor = ActionExecutor;
}
