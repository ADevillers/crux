// 👁️ Eyes System - Rendering and tracking eyes on elements

const EyeSystem = (() => {
  // Eye configuration based on personality
  const EYE_STYLES = {
    shy: { size: 'small', color: '#000000', pupilSize: 0.3 },
    rebellious: { size: 'large', color: '#000000', pupilSize: 0.5 },
    playful: { size: 'medium', color: '#000000', pupilSize: 0.4 },
    paranoid: { size: 'medium', color: '#000000', pupilSize: 0.6 }
  };

  let cursorX = 0;
  let cursorY = 0;
  let lastUpdate = 0;
  const UPDATE_THROTTLE = 16; // ~60 FPS

  // Track cursor position (throttled)
  const trackCursor = (event) => {
    const now = Date.now();
    if (now - lastUpdate < UPDATE_THROTTLE) return;
    
    cursorX = event.clientX;
    cursorY = event.clientY;
    lastUpdate = now;
  };

  // Initialize cursor tracking
  const init = () => {
    document.addEventListener('mousemove', trackCursor);
  };

  // Create SVG eyes for an element
  const createEyes = (element, personality = 'shy') => {
    const style = EYE_STYLES[personality] || EYE_STYLES.shy;
    const rect = element.getBoundingClientRect();
    
    // Calculate eye size based on element size and personality
    const baseSize = Math.min(rect.width, rect.height) * 0.25;
    const eyeSize = style.size === 'small' ? baseSize * 1.0 : 
                    style.size === 'large' ? baseSize * 1.5 : baseSize * 1.2;
    
    const spacing = eyeSize * 1.5;
    
    // Create container
    const container = document.createElement('div');
    container.className = 'crux-eyes';
    container.style.left = `${rect.left + rect.width / 2 - spacing}px`;
    container.style.top = `${rect.top + rect.height / 2 - eyeSize / 2}px`;
    container.style.width = `${spacing * 2}px`;
    container.style.height = `${eyeSize}px`;
    
    // Create SVG
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', spacing * 2);
    svg.setAttribute('height', eyeSize);
    svg.style.overflow = 'visible';
    
    // Left eye
    const leftEye = createEye(eyeSize / 2, eyeSize / 2, eyeSize / 2, style);
    svg.appendChild(leftEye.container);
    
    // Right eye
    const rightEye = createEye(spacing + eyeSize / 2, eyeSize / 2, eyeSize / 2, style);
    svg.appendChild(rightEye.container);
    
    container.appendChild(svg);
    document.body.appendChild(container);
    
    return {
      container,
      leftEye,
      rightEye,
      element,
      personality,
      isBlinking: false,
      lastBlink: Date.now()
    };
  };

  // Create a single eye SVG
  const createEye = (cx, cy, radius, style) => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    
    // Eye white
    const eyeWhite = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    eyeWhite.setAttribute('cx', cx);
    eyeWhite.setAttribute('cy', cy);
    eyeWhite.setAttribute('r', radius);
    eyeWhite.setAttribute('fill', '#FFFFFF');
    eyeWhite.setAttribute('stroke', '#000000');
    eyeWhite.setAttribute('stroke-width', '2');
    g.appendChild(eyeWhite);
    
    // Pupil
    const pupil = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    pupil.setAttribute('cx', cx);
    pupil.setAttribute('cy', cy);
    pupil.setAttribute('r', radius * style.pupilSize);
    pupil.setAttribute('fill', style.color);
    g.appendChild(pupil);
    
    // Highlight
    const highlight = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    highlight.setAttribute('cx', cx - radius * 0.15);
    highlight.setAttribute('cy', cy - radius * 0.15);
    highlight.setAttribute('r', radius * 0.15);
    highlight.setAttribute('fill', 'rgba(255, 255, 255, 0.8)');
    g.appendChild(highlight);
    
    // Eyelid (for blinking)
    const eyelid = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    eyelid.setAttribute('x', cx - radius);
    eyelid.setAttribute('y', cy - radius);
    eyelid.setAttribute('width', radius * 2);
    eyelid.setAttribute('height', radius * 2);
    eyelid.setAttribute('fill', '#FEF3C7');
    eyelid.style.transformOrigin = `${cx}px ${cy}px`;
    eyelid.style.transform = 'scaleY(0)';
    g.appendChild(eyelid);
    
    return { container: g, pupil, eyelid, cx, cy, radius };
  };

  // Update eye positions to follow cursor
  const updateEyes = (eyeData) => {
    if (!eyeData.container.isConnected) return false;
    
    const rect = eyeData.element.getBoundingClientRect();
    const containerRect = eyeData.container.getBoundingClientRect();
    
    // Update container position
    eyeData.container.style.left = `${rect.left + rect.width / 2 - containerRect.width / 2}px`;
    eyeData.container.style.top = `${rect.top + rect.height / 2 - containerRect.height / 2}px`;
    
    // Calculate look direction
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const angle = Math.atan2(cursorY - centerY, cursorX - centerX);
    const distance = Math.min(
      Math.sqrt((cursorX - centerX) ** 2 + (cursorY - centerY) ** 2) / 100,
      1
    ) * eyeData.leftEye.radius * 0.3;
    
    const offsetX = Math.cos(angle) * distance;
    const offsetY = Math.sin(angle) * distance;
    
    // Update pupils
    eyeData.leftEye.pupil.setAttribute('cx', eyeData.leftEye.cx + offsetX);
    eyeData.leftEye.pupil.setAttribute('cy', eyeData.leftEye.cy + offsetY);
    eyeData.rightEye.pupil.setAttribute('cx', eyeData.rightEye.cx + offsetX);
    eyeData.rightEye.pupil.setAttribute('cy', eyeData.rightEye.cy + offsetY);
    
    // Random blink
    const now = Date.now();
    if (now - eyeData.lastBlink > 3000 && Math.random() < 0.01) {
      blink(eyeData);
      eyeData.lastBlink = now;
    }
    
    return true;
  };

  // Blink animation
  const blink = (eyeData) => {
    if (eyeData.isBlinking) return;
    
    eyeData.isBlinking = true;
    eyeData.leftEye.eyelid.style.animation = 'crux-blink 0.2s ease-in-out';
    eyeData.rightEye.eyelid.style.animation = 'crux-blink 0.2s ease-in-out';
    
    setTimeout(() => {
      eyeData.leftEye.eyelid.style.animation = '';
      eyeData.rightEye.eyelid.style.animation = '';
      eyeData.isBlinking = false;
    }, 200);
  };

  // Wide eyes (reaction to fear/surprise)
  const widenEyes = (eyeData, duration = 1000) => {
    const scale = 1.3;
    eyeData.container.style.transform = `scale(${scale})`;
    
    setTimeout(() => {
      eyeData.container.style.transform = 'scale(1)';
    }, duration);
  };

  // Hide eyes
  const hideEyes = (eyeData) => {
    eyeData.container.classList.add('hidden');
  };

  // Show eyes
  const showEyes = (eyeData) => {
    eyeData.container.classList.remove('hidden');
  };

  // Remove eyes
  const removeEyes = (eyeData) => {
    if (eyeData.container.isConnected) {
      eyeData.container.remove();
    }
  };

  return {
    init,
    createEyes,
    updateEyes,
    blink,
    widenEyes,
    hideEyes,
    showEyes,
    removeEyes
  };
})();

// Initialize on load
if (typeof window !== 'undefined') {
  EyeSystem.init();
}

