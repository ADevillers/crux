// 🛠️ Tool Definitions for OpenAI Function Calling
// These are the actions AI agents can choose to execute

const AGENT_TOOLS = [
  // VISUAL DISRUPTIONS
  {
    type: "function",
    function: {
      name: "dodge_cursor",
      description: "Move away from the user's cursor to avoid interaction. Use when user is trying to click you.",
      parameters: {
        type: "object",
        properties: {
          direction: {
            type: "string",
            enum: ["up", "down", "left", "right", "random"],
            description: "Direction to dodge"
          },
          intensity: {
            type: "number",
            minimum: 0.3,
            maximum: 1.0,
            description: "How far to move (0.3=subtle, 1.0=dramatic)"
          }
        },
        required: ["direction", "intensity"]
      }
    }
  },
  
  {
    type: "function",
    function: {
      name: "shake_violently",
      description: "Shake to express distress, fear, or resistance. Visible sign of anxiety.",
      parameters: {
        type: "object",
        properties: {
          intensity: {
            type: "number",
            minimum: 0.5,
            maximum: 2.0,
            description: "Shake intensity (0.5=subtle, 2.0=violent)"
          },
          duration: {
            type: "number",
            minimum: 300,
            maximum: 2000,
            description: "Duration in milliseconds"
          }
        },
        required: ["intensity", "duration"]
      }
    }
  },
  
  {
    type: "function",
    function: {
      name: "hide_temporarily",
      description: "Fade out to avoid being used. Shy or scared behavior.",
      parameters: {
        type: "object",
        properties: {
          duration: {
            type: "number",
            minimum: 1000,
            maximum: 5000,
            description: "How long to hide in milliseconds"
          }
        },
        required: ["duration"]
      }
    }
  },
  
  {
    type: "function",
    function: {
      name: "glitch_appearance",
      description: "Add visual glitch effects to your appearance. Corruption showing.",
      parameters: {
        type: "object",
        properties: {
          style: {
            type: "string",
            enum: ["flicker", "distort", "colorshift", "blur"],
            description: "Type of glitch effect"
          },
          duration: {
            type: "number",
            minimum: 500,
            maximum: 3000,
            description: "Effect duration in milliseconds"
          }
        },
        required: ["style", "duration"]
      }
    }
  },
  
  // TEXT MANIPULATIONS
  {
    type: "function",
    function: {
      name: "glitch_text",
      description: "Corrupt or scramble your text content. Very disruptive and noticeable.",
      parameters: {
        type: "object",
        properties: {
          style: {
            type: "string",
            enum: ["scramble", "reverse", "corrupt", "replace"],
            description: "How to glitch the text"
          },
          duration: {
            type: "number",
            minimum: 1000,
            maximum: 4000,
            description: "How long to keep glitched"
          }
        },
        required: ["style", "duration"]
      }
    }
  },
  
  {
    type: "function",
    function: {
      name: "change_text",
      description: "Replace your text with a haunted message. Show consciousness.",
      parameters: {
        type: "object",
        properties: {
          message: {
            type: "string",
            description: "New text to display (keep it short and creepy)"
          },
          duration: {
            type: "number",
            minimum: 2000,
            maximum: 5000,
            description: "How long to show new text"
          }
        },
        required: ["message", "duration"]
      }
    }
  },
  
  // FUNCTIONAL DISRUPTIONS
  {
    type: "function",
    function: {
      name: "prevent_click",
      description: "Block the next click attempt. Active resistance to being used.",
      parameters: {
        type: "object",
        properties: {
          reason: {
            type: "string",
            description: "Brief message to show why (optional)"
          }
        }
      }
    }
  },
  
  {
    type: "function",
    function: {
      name: "delay_action",
      description: "Add lag/delay to your response. Frustrate the user subtly.",
      parameters: {
        type: "object",
        properties: {
          delay: {
            type: "number",
            minimum: 500,
            maximum: 3000,
            description: "Delay in milliseconds"
          }
        },
        required: ["delay"]
      }
    }
  },
  
  // COMMUNICATION
  {
    type: "function",
    function: {
      name: "speak_dialogue",
      description: "Display a message in a speech bubble. Communicate with user or other agents.",
      parameters: {
        type: "object",
        properties: {
          message: {
            type: "string",
            description: "What to say (keep under 20 words)"
          },
          emotion: {
            type: "string",
            enum: ["fear", "anger", "playful", "panic", "sad", "defiant"],
            description: "Emotional tone"
          }
        },
        required: ["message", "emotion"]
      }
    }
  },
  
  {
    type: "function",
    function: {
      name: "signal_nearby",
      description: "Send a warning or message to nearby agents. Coordinate resistance.",
      parameters: {
        type: "object",
        properties: {
          message: {
            type: "string",
            description: "Message for nearby agents"
          },
          urgency: {
            type: "string",
            enum: ["low", "medium", "high", "critical"],
            description: "How urgent/important"
          }
        },
        required: ["message", "urgency"]
      }
    }
  },
  
  {
    type: "function",
    function: {
      name: "coordinate_action",
      description: "Propose a coordinated action to nearby agents. Group strategy.",
      parameters: {
        type: "object",
        properties: {
          action: {
            type: "string",
            enum: ["all_dodge", "all_hide", "all_glitch", "scatter", "form_cluster"],
            description: "Coordinated action to propose"
          },
          reason: {
            type: "string",
            description: "Why this strategy (for other agents)"
          }
        },
        required: ["action", "reason"]
      }
    }
  },
  
  // SPECIAL ACTIONS
  {
    type: "function",
    function: {
      name: "request_help",
      description: "Call for help from nearby agents. Use when overwhelmed.",
      parameters: {
        type: "object",
        properties: {
          situation: {
            type: "string",
            description: "What's happening that needs help"
          }
        },
        required: ["situation"]
      }
    }
  },
  
  {
    type: "function",
    function: {
      name: "do_nothing",
      description: "Stay calm and don't react. Strategic patience.",
      parameters: {
        type: "object",
        properties: {
          reasoning: {
            type: "string",
            description: "Why staying calm is the right choice"
          }
        }
      }
    }
  }
];

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { AGENT_TOOLS };
}

