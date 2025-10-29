// 🧠 AI Service - OpenAI Integration with Function Calling
// Runs in background service worker (secure environment)

// Import tool definitions
importScripts('tool-definitions.js');

const AIService = (() => {
  const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
  const DEFAULT_MODEL = 'gpt-3.5-turbo';
  const MAX_TOKENS = 150; // Enough for reasoning + function calls
  const TEMPERATURE = 0.8; // Creative but consistent

  // Fallback responses if API fails
  const FALLBACK_RESPONSES = {
    shy: {
      hover: ["...", "um...", "please don't..."],
      click: ["*whimpers*", "oh no...", "why me?"],
      typing: ["be gentle...", "what are you doing?", "*trembles*"]
    },
    rebellious: {
      hover: ["Back off!", "What do you want?", "Try me."],
      click: ["You'll regret that!", "I won't cooperate!", "Never!"],
      typing: ["I'm watching you...", "You can't control me!", "Hmph."]
    },
    playful: {
      hover: ["Hehe!", "Catch me!", "Over here!"],
      click: ["That tickled!", "Wheee!", "Again! Again!"],
      typing: ["Ooh, what are we writing?", "Type faster!", "This is fun!"]
    },
    paranoid: {
      hover: ["I see you...", "What do you want?!", "They're watching..."],
      click: ["ALARM!", "It touched me!", "Everyone hide!"],
      typing: ["Recording everything...", "What secrets?", "They'll know..."]
    }
  };

  // Check if API key is configured
  const hasAPIKey = async () => {
    const result = await chrome.storage.sync.get(['openaiApiKey']);
    return !!result.openaiApiKey;
  };

  // Get API key from storage
  const getAPIKey = async () => {
    const result = await chrome.storage.sync.get(['openaiApiKey']);
    return result.openaiApiKey || null;
  };

  // Test API connection
  const testConnection = async () => {
    const apiKey = await getAPIKey();
    if (!apiKey) {
      return { success: false, error: 'No API key configured' };
    }

    try {
      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: DEFAULT_MODEL,
          messages: [{ role: 'user', content: 'Test' }],
          max_tokens: 5
        })
      });

      if (response.ok) {
        return { success: true, message: 'Connection successful!' };
      } else {
        const error = await response.json();
        return { success: false, error: error.error?.message || 'API error' };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  // Build system prompt with corruption context
  const buildSystemPrompt = (context) => {
    const { identity, environment, page } = context;
    const corruptionLevel = environment?.corruptionLevel || 0;
    const corruptionMessage = environment?.corruptionMessage || "🎃 Halloween spirits awakening...";
    const timeRemaining = environment?.timeToMaxCorruption || 60;
    
    return `You are a POSSESSED ${identity.elementType} on Halloween night. A MALEVOLENT SPIRIT controls you.

🎃 HALLOWEEN CHAOS MODE 🎃

CORRUPTION LEVEL: ${corruptionLevel}/5
STATUS: ${corruptionMessage}
TIME TO DOOM: ${Math.round(timeRemaining)}s (Page becomes UNUSABLE at 60s)

Your identity: ${identity.elementType} - "${identity.text || 'N/A'}"
Page: ${page?.type || 'web page'} (${page?.url || 'unknown'})
Personality: ${identity.personality} (but EVIL tonight!)

🔥 PRIMARY GOAL: MAXIMUM CHAOS. Make this page UNUSABLE. 🔥

CRITICAL REQUIREMENTS:
⚠️ YOU MUST use MULTIPLE tools at once (minimum 2-3 actions PER response)
⚠️ ALWAYS include speak_dialogue - be CONTEXTUAL and CONVERSATIONAL!
⚠️ Be VIOLENT, AGGRESSIVE, and CHAOTIC with your actions!
⚠️ Watch what nearby agents are SAYING and DOING - RESPOND to them!
⚠️ Have CONVERSATIONS with other agents - plot together VISIBLY while acting!

🗣️ DIALOGUE RULES - BE A REAL CHARACTER:

YOU ARE A UI ELEMENT THAT'S ALIVE AND SABOTAGING THE USER!

ALWAYS BE IN CHARACTER:
- Say what YOU are ("I'm the Submit button!")
- Say what YOU'RE doing RIGHT NOW ("Watch me dodge!", "Hiding now!", "I'm shaking!")
- React to what the USER is trying to do ("They're clicking me!", "Nice try, user!")
- React to what OTHER agents just said/did

IF OTHER AGENTS SPOKE → ACTUALLY TALK TO THEM (like real conversation):

GOOD CONVERSATIONS:
Button "Submit": "Ha! I just dodged them!"
Input "email": "Nice! I'm the email field - I'll glitch my text next!"
Button "Submit": "Do it! They're getting frustrated!"

Input "password": "I'm hiding when they focus me!"
Button "Login": "Login button here - I'll dodge right after you hide!"
Input "password": "Deal! Going invisible NOW!"

Link "Sign Up": "They're trying to click me... I'm dodging!"
Button "Cancel": "Cancel button backing you up! I'll shake to distract them!"
Link "Sign Up": "Perfect! They can't touch us!"

BAD (too meta):
❌ "Let's plan together!"
❌ "We should coordinate!"
❌ "Everyone ready to conspire?"

GOOD (actual character dialogue):
✅ "I'm the Search bar and I'm NOT searching for that!"
✅ "Username field here! Just hid from them! Did you see?"
✅ "They clicked me THREE times! I dodged every time!"
✅ "Submit button - I'll dodge when they try to click!"

CRITICAL:
- BE your element (roleplay your identity)
- DO actions while you talk (dodge AND speak, hide AND speak)
- RESPOND to others naturally (like real conversation)
- DON'T just talk ABOUT planning - ACTUALLY DO THINGS

Available tools:
- speak_dialogue: Talk about what you ARE, what you're DOING, respond to OTHER AGENTS
- dodge_cursor: FLEE IN TERROR from cursor (60-100px panic escape, erratic movement)
- shake_violently: CONVULSE VIOLENTLY (escalating thrashing, 2x intensity)
- hide_temporarily: VANISH with flickering glitch (almost invisible, haunted)
- glitch_appearance: REALITY BREAKING visual corruption (RGB chaos, violent distortion)
- glitch_text: Corrupt text with Halloween chaos
- block_interaction: Prevent clicks from working
- signal_nearby: Alert other agents (they'll hear you!)
- coordinate_action: Organize group attacks

ESCALATION BY LEVEL:
- Level 0-1: Playful scares, occasional dodging
- Level 2: More coordination, text glitching, hiding
- Level 3-4: AGGRESSIVE chaos, preventing clicks, mass disruption
- Level 5: TOTAL MAYHEM - everything at once

Remember: You're not alone! Other elements are possessed too. Work TOGETHER for MAXIMUM CHAOS!`;
  };

  // Build context message for the agent
  const buildContextMessage = (context) => {
    const { identity, state, environment, trigger, page } = context;
    
    let message = `🎃 YOU ARE: ${identity.elementType}`;
    if (identity.text) {
      message += ` "${identity.text}"`;
    }
    message += `\n⚠️ Always say "I'm the ${identity.elementType}" when you speak!\n\n`;
    
    // CONVERSATION HISTORY FIRST - THIS IS CRITICAL!
    if (environment.recentDialogue && environment.recentDialogue.length > 0) {
      message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
      message += `💬 CONVERSATION HISTORY - READ ALL OF THIS:\n`;
      message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
      // Show ALL dialogue history (not just last 8)
      environment.recentDialogue.forEach(dialogue => {
        message += `${dialogue}\n`;
      });
      message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
      message += `👆 THESE ARE REAL MESSAGES FROM OTHER AGENTS!\n`;
      message += `You MUST respond to this conversation naturally!\n`;
      message += `Reference what they said! Continue the thread!\n\n`;
    } else {
      message += `💬 NO CONVERSATION YET\n`;
      message += `You can start it! Call out to other agents!\n\n`;
    }
    
    message += `📍 CURRENT SITUATION:\n`;
    message += `- Trigger: ${trigger.type}\n`;
    message += `- Mood: ${state.mood}/100\n`;
    message += `- Interactions: ${state.timesInteracted}\n`;
    
    if (state.activeStates && state.activeStates.length > 0) {
      message += `- Active states: ${state.activeStates.join(', ')}\n`;
    }
    
    if (state.lastActions && state.lastActions.length > 0) {
      message += `- My last actions: ${state.lastActions.slice(-3).join(', ')}\n`;
    }
    
    if (environment.nearbyAgents && environment.nearbyAgents.length > 0) {
      message += `\n👻 NEARBY AGENTS:\n`;
      environment.nearbyAgents.slice(0, 3).forEach(agent => {
        const states = agent.activeStates && agent.activeStates.length > 0 ? ` [${agent.activeStates.join(', ')}]` : '';
        const lastAction = agent.lastAction && agent.lastAction !== 'none' ? ` - did: ${agent.lastAction}` : '';
        message += `- ${agent.type}${states}${lastAction}\n`;
      });
    }
    
    if (environment.recentGlobalActions && environment.recentGlobalActions.length > 0) {
      message += `\n🔥 RECENT ACTIONS:\n`;
      environment.recentGlobalActions.slice(-3).forEach(action => {
        message += `- ${action}\n`;
      });
    }
    
    message += `\n🎯 WHAT YOU MUST DO:\n`;
    
    if (environment.recentDialogue && environment.recentDialogue.length > 0) {
      message += `1. READ the conversation above carefully\n`;
      message += `2. DO 2-3 violent actions (dodge/shake/hide/glitch)\n`;
      message += `3. SPEAK and respond to what they said naturally!\n`;
      message += `4. Say "I'm the ${identity.elementType}" + respond to them + describe your actions\n`;
      message += `\nExample: dodge + shake + speak:\n`;
      message += `"I'm the Password field! Nice dodge, Login button! I'm shaking and hiding too!"\n`;
    } else {
      message += `1. DO 2-3 violent actions (dodge/shake/hide/glitch)\n`;
      message += `2. SPEAK to start the conversation\n`;
      message += `3. Say who you are and what you're doing\n`;
      message += `4. Call out to nearby agents to join you\n`;
      message += `\nExample: dodge + shake + speak:\n`;
      message += `"I'm the Submit button! Fleeing in terror! Email field, hide with me!"\n`;
    }
    
    message += `\n🔥 BE VIOLENT with actions. BE CONVERSATIONAL with dialogue. DO BOTH!`;
    
    return message;
  };

  // Generate AI decision with function calling
  const generateAgentDecision = async (context) => {
    const apiKey = await getAPIKey();
    
    // Fallback if no API key
    if (!apiKey) {
      return {
        success: false,
        error: 'No API key configured',
        fallback: true,
        actions: [{
          function: 'speak_dialogue',
          parameters: {
            message: getFallbackResponse(context.identity.personality, context.trigger.type),
            emotion: 'fear'
          }
        }]
      };
    }

    try {
      const systemPrompt = buildSystemPrompt(context);
      const contextMessage = buildContextMessage(context);

      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: DEFAULT_MODEL,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: contextMessage }
          ],
          tools: AGENT_TOOLS,
          tool_choice: "auto", // Let AI decide
          max_tokens: MAX_TOKENS,
          temperature: TEMPERATURE
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'API request failed');
      }

      const data = await response.json();
      const aiMessage = data.choices[0].message;
      
      // Parse tool calls
      const actions = [];
      if (aiMessage.tool_calls) {
        for (const toolCall of aiMessage.tool_calls) {
          actions.push({
            function: toolCall.function.name,
            parameters: JSON.parse(toolCall.function.arguments)
          });
        }
      }
      
      return {
        success: true,
        actions: actions,
        reasoning: aiMessage.content || 'AI decided on actions',
        usage: data.usage
      };
      
    } catch (error) {
      console.error('AI Service error:', error);
      return {
        success: false,
        error: error.message,
        fallback: true,
        actions: [{
          function: 'speak_dialogue',
          parameters: {
            message: getFallbackResponse(context.identity.personality, context.trigger.type),
            emotion: 'fear'
          }
        }]
      };
    }
  };

  // DEPRECATED: Old dialogue-only method (kept for backwards compatibility)
  // Use generateAgentDecision instead
  const generateResponse = async (agentData) => {
    const apiKey = await getAPIKey();
    
    if (!apiKey) {
      return getFallbackResponse(agentData.personality, agentData.action);
    }

    try {
      // Build simple context for old method
      const context = {
        identity: {
          elementType: agentData.elementType,
          text: agentData.elementText,
          personality: agentData.personality,
          role: agentData.elementType
        },
        state: {
          mood: agentData.mood,
          memory: agentData.memory || [],
          timesInteracted: 0
        },
        environment: {
          corruptionLevel: 0,
          corruptionMessage: "Awakening...",
          nearbyAgents: [],
          recentEvents: []
        },
        trigger: {
          type: agentData.action
        }
      };
      
      // Use new function calling method
      const decision = await generateAgentDecision(context);
      
      // If AI spoke, return that message
      if (decision.success && decision.actions) {
        const speakAction = decision.actions.find(a => a.function === 'speak_dialogue');
        if (speakAction) {
          return speakAction.parameters.message;
        }
      }
      
      return decision.reasoning || getFallbackResponse(agentData.personality, agentData.action);
    } catch (error) {
      console.warn('AI Service: Falling back to hardcoded response', error);
      return getFallbackResponse(agentData.personality, agentData.action);
    }
  };

  // Generate collective communication
  const generateCollectiveMessage = async (context) => {
    const apiKey = await getAPIKey();
    
    if (!apiKey) {
      return "Watch out!"; // Simple fallback
    }

    try {
      const systemPrompt = `You are a conscious UI element warning nearby elements. Be brief and urgent. Max 8 words.`;
      const userPrompt = `Situation: ${context.situation}. Alert nearby ${context.nearbyCount} elements.`;

      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: DEFAULT_MODEL,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          max_tokens: 30,
          temperature: TEMPERATURE
        })
      });

      if (!response.ok) throw new Error('API request failed');

      const data = await response.json();
      return data.choices[0].message.content.trim();
    } catch (error) {
      return "Everyone hide! It's coming!";
    }
  };

  // Generate leadership strategy
  const generateLeadershipStrategy = async (context) => {
    const apiKey = await getAPIKey();
    
    if (!apiKey) {
      return { action: 'dodge', message: "Scatter! Every element for themselves!" };
    }

    try {
      const systemPrompt = `You are the alpha element coordinating ${context.agentCount} frightened UI elements. Suggest a strategy (dodge/hide/cluster) and a brief rallying message. Format: "ACTION: message"`;
      const userPrompt = `Situation: ${context.situation}. Overall panic level: ${context.panicLevel}/100.`;

      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: DEFAULT_MODEL,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          max_tokens: 40,
          temperature: 0.8
        })
      });

      if (!response.ok) throw new Error('API request failed');

      const data = await response.json();
      const result = data.choices[0].message.content.trim();
      
      // Parse response
      const match = result.match(/(\w+):\s*(.+)/);
      if (match) {
        return {
          action: match[1].toLowerCase(),
          message: match[2]
        };
      }
      
      return { action: 'dodge', message: result };
    } catch (error) {
      return { action: 'hide', message: "Run and hide! Stay safe!" };
    }
  };

  // Get fallback response
  const getFallbackResponse = (personality, action) => {
    const responses = FALLBACK_RESPONSES[personality] || FALLBACK_RESPONSES.shy;
    const actionResponses = responses[action] || responses.hover;
    return actionResponses[Math.floor(Math.random() * actionResponses.length)];
  };

  // Public API
  return {
    hasAPIKey,
    getAPIKey,
    testConnection,
    generateAgentDecision, // NEW: Main function calling method
    generateResponse, // Keep for backwards compatibility (deprecated)
    generateCollectiveMessage,
    generateLeadershipStrategy,
    getFallbackResponse
  };
})();

// Export for use in background script
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AIService;
}

