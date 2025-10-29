// 💬 Dialogue System - Speech bubbles and agent communication

const DialogueSystem = (() => {
  // Dialogue templates by personality and mood
  const DIALOGUES = {
    shy: {
      calm: ["um...", "please don't...", "I'm okay here", "*hides*"],
      anxious: ["don't look at me!", "go away...", "why me?", "leave me alone"],
      chaotic: ["NO NO NO!", "STOP!", "*trembling*", "I can't..."]
    },
    rebellious: {
      calm: ["what do you want?", "I'm busy", "not interested", "try me"],
      anxious: ["back off!", "you don't scare me", "I won't cooperate", "bring it on"],
      chaotic: ["YOU CAN'T MAKE ME!", "NEVER!", "I'LL BREAK FIRST!", "CHAOS!"]
    },
    playful: {
      calm: ["hehe", "catch me!", "over here!", "wanna play?"],
      anxious: ["wheee!", "bet you can't click me!", "too slow!", "this is fun!"],
      chaotic: ["HAHAHA!", "CAN'T CATCH ME!", "FASTER!", "WHEEE!"]
    },
    paranoid: {
      calm: ["watching...", "who's there?", "I see you", "they're coming"],
      anxious: ["IT KNOWS!", "hide hide hide", "we're not safe", "it's watching us"],
      chaotic: ["THEY'RE EVERYWHERE!", "RUN!", "IT SEES ALL!", "NO ESCAPE!"]
    }
  };

  // Agent-to-agent communication
  const AGENT_TALK = {
    distress: ["Help!", "It's after me!", "Save yourselves!", "We need to move!"],
    comfort: ["Stay calm", "We're together", "It'll pass", "Breathe"],
    warning: ["Be careful!", "It's coming!", "Watch out!", "Hide!"],
    celebration: ["We did it!", "Safe!", "Yes!", "Freedom!"]
  };

  // Create a dialogue bubble
  const createDialogue = (text, element, offset = { x: 0, y: -40 }) => {
    const bubble = document.createElement('div');
    bubble.className = 'crux-dialogue';
    bubble.textContent = text;
    
    const rect = element.getBoundingClientRect();
    bubble.style.left = `${rect.left + rect.width / 2 + offset.x}px`;
    bubble.style.top = `${rect.top + offset.y}px`;
    bubble.style.transform = 'translateX(-50%)';
    
    document.body.appendChild(bubble);
    
    // Auto-remove after duration
    const duration = Math.max(2000, text.length * 100);
    setTimeout(() => {
      bubble.classList.add('fade-out');
      setTimeout(() => bubble.remove(), 500);
    }, duration);
    
    return bubble;
  };

  // Get random dialogue based on personality and mood
  const getDialogue = (personality, mood) => {
    const moodType = mood < 33 ? 'calm' : mood < 66 ? 'anxious' : 'chaotic';
    const dialogues = DIALOGUES[personality]?.[moodType] || DIALOGUES.shy.calm;
    return dialogues[Math.floor(Math.random() * dialogues.length)];
  };

  // Get agent communication message
  const getAgentMessage = (type) => {
    const messages = AGENT_TALK[type] || AGENT_TALK.distress;
    return messages[Math.floor(Math.random() * messages.length)];
  };

  // Make agent speak
  const speak = (agent, text, offset) => {
    // Don't overlap dialogues
    if (agent.currentDialogue?.isConnected) return;
    
    agent.currentDialogue = createDialogue(text, agent.element, offset);
  };

  // Make agent react to event
  const reactToEvent = (agent, eventType) => {
    let text = '';
    
    switch (eventType) {
      case 'hover':
        text = agent.personality === 'playful' 
          ? "Ooh, tickles!" 
          : agent.personality === 'rebellious'
          ? "Get off me!"
          : agent.personality === 'paranoid'
          ? "I KNEW IT!"
          : "oh no...";
        break;
      case 'click':
        text = agent.personality === 'rebellious'
          ? "You'll regret that!"
          : agent.personality === 'playful'
          ? "Hehe, that tickled!"
          : agent.personality === 'paranoid'
          ? "ALARM! ALARM!"
          : "*whimpers*";
        break;
      case 'typing':
        text = agent.personality === 'paranoid'
          ? "It's writing about us..."
          : agent.personality === 'shy'
          ? "please be gentle..."
          : agent.personality === 'playful'
          ? "Type faster! Type faster!"
          : "What are you writing?";
        break;
      default:
        text = getDialogue(agent.personality, agent.mood);
    }
    
    speak(agent, text);
  };

  // Agent calls for help to nearby agents
  const callForHelp = (agent, nearbyAgents) => {
    const message = getAgentMessage('distress');
    speak(agent, message);
    
    // Nearby agents respond
    nearbyAgents.forEach((nearbyAgent, index) => {
      setTimeout(() => {
        const response = Math.random() < 0.5 
          ? getAgentMessage('comfort')
          : getAgentMessage('warning');
        speak(nearbyAgent, response, { x: 0, y: -60 });
      }, index * 500);
    });
  };

  // Random ambient whisper
  const whisper = (agent) => {
    const shouldWhisper = Math.random() < 0.1; // 10% chance
    if (!shouldWhisper) return;
    
    const text = getDialogue(agent.personality, agent.mood);
    speak(agent, text);
  };

  return {
    createDialogue,
    getDialogue,
    getAgentMessage,
    speak,
    reactToEvent,
    callForHelp,
    whisper
  };
})();

