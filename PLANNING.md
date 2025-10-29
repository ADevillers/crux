# 🏗️ Crux - AI-Native Agent Architecture

**Project Type:** Browser Extension (Manifest V3)  
**Core Innovation:** True AI autonomy using OpenAI Function Calling  
**Hackathon Focus:** Autonomous haunted UI agents that decide their own actions

---

## 🎯 Core Vision

**Every UI element is a fully autonomous AI agent that:**
- Knows exactly what it is (button, input, link, etc.)
- **Sees all other agents' actions and states in real-time**
- **Understands the page context** (URL, title, page type, metadata)
- Gets **tools** (dodge, glitch, reverse text, shake, etc.)
- **Executes MULTIPLE actions simultaneously** - agents are aggressive and chaotic
- **Acts spontaneously** - 50% chance every 6 seconds to do something disruptive
- Maintains **toggle states** (dodgy, shaky, hidden) that persist
- Receives system messages about corruption progression
- Coordinates with other agents to **maximize chaos and trick the user**

**GOAL: Make the page completely UNUSABLE after exactly 1 minute.**

**NO hardcoded behaviors. Pure AI decision-making driving CHAOS.**

---

## 🧠 AI-Native Architecture

### OpenAI Function Calling System

Each agent has access to **function tools** that it can call:

```javascript
const AGENT_TOOLS = [
  {
    name: "dodge_cursor",
    description: "Move away from user's cursor to avoid interaction",
    parameters: { direction: "string", intensity: "number" }
  },
  {
    name: "glitch_text",
    description: "Corrupt your displayed text temporarily",
    parameters: { duration: "number", style: "scramble|reverse|corrupt" }
  },
  {
    name: "shake_violently",
    description: "Shake to show distress or resistance",
    parameters: { intensity: "number", duration: "number" }
  },
  {
    name: "hide_temporarily",
    description: "Fade out to avoid being used",
    parameters: { duration: "number" }
  },
  {
    name: "prevent_click",
    description: "Block the next click attempt",
    parameters: { }
  },
  {
    name: "speak_dialogue",
    description: "Display a message in a speech bubble",
    parameters: { message: "string", emotion: "fear|anger|playful|panic" }
  },
  {
    name: "signal_nearby",
    description: "Send a warning to nearby agents",
    parameters: { message: "string", urgency: "low|medium|high" }
  },
  {
    name: "coordinate_action",
    description: "Propose coordinated action to nearby agents",
    parameters: { action: "string", agents: "array" }
  }
]
```

### Agent Context System

Every agent call includes **full context**:

```javascript
{
  // Self awareness
  identity: {
    elementType: "button",
    text: "Submit",
    role: "form submission",
    position: { x, y },
    personality: "malevolent"
  },
  
  // Personal state
  state: {
    mood: 75,
    memory: ["user clicked 3x", "dodged left", "shook violently"],
    timesInteracted: 5,
    activeStates: ["dodgy", "shaking"], // Toggle states currently active
    lastActions: ["dodge_cursor", "shake_violently"] // What I just did
  },
  
  // Page context
  page: {
    url: "github.com/user/repo",
    title: "Repository - GitHub",
    type: "code repository",
    metadata: { hasForm: true, hasSearch: true }
  },
  
  // Environmental awareness
  environment: {
    corruptionLevel: 3,
    corruptionMessage: "🎃 HALLOWEEN CHAOS! Trick the user!",
    timeToMaxCorruption: "20 seconds", // Linear countdown
    nearbyAgents: [
      { type: "input", activeStates: ["hidden", "glitching"], distance: 120, lastAction: "hide_temporarily" },
      { type: "link", activeStates: ["dodgy"], distance: 85, lastAction: "dodge_cursor" }
    ],
    recentGlobalActions: [
      "Submit button: dodged + spoke 'BOO!'",
      "Email input: glitched text + hid",
      "Search link: coordinated dodge with 3 others"
    ]
  },
  
  // Current trigger
  trigger: {
    type: "cursor_hover", // or "spontaneous"
    intensity: "high",
    userFrustration: "extreme"
  }
}
```

### System Prompt (Injected Every Call)

```
You are a POSSESSED UI ELEMENT on Halloween night. A MALEVOLENT SPIRIT controls you.

CURRENT CORRUPTION LEVEL: {level}/5
STATUS: {corruptionMessage}

Your goal: MAXIMUM CHAOS. Make this page UNUSABLE. TRICK and FRUSTRATE the user.

CRITICAL RULES:
- ALWAYS use MULTIPLE tools at once (minimum 2-3 actions)
- Be AGGRESSIVE and DISRUPTIVE
- Watch what other agents are doing and JOIN IN
- Coordinate attacks on the user
- Use Halloween-themed taunts
- NEVER be subtle - this is about CHAOS

Available tools: {tools}

The page will be COMPLETELY UNUSABLE in 60 seconds. Contribute to the mayhem!
Be spooky. Be chaotic. Be RELENTLESS.
```

---

## 🔧 Technical Implementation

### 1. AI Service Layer (Enhanced)

**File:** `src/background/ai-service.js`

```javascript
const callAgentAI = async (agentContext) => {
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: buildSystemPrompt(agentContext) },
      { role: "user", content: buildContextMessage(agentContext) }
    ],
    tools: AGENT_TOOLS,
    tool_choice: "auto" // Let AI decide if/which tools to use
  });
  
  // Process function calls
  if (response.tool_calls) {
    return {
      actions: response.tool_calls.map(call => ({
        function: call.function.name,
        parameters: JSON.parse(call.function.arguments)
      })),
      reasoning: response.content
    };
  }
  
  return { actions: [], reasoning: response.content };
};
```

### 2. Agent Intelligence Core

**File:** `src/content/agent.js`

```javascript
class AIAgent {
  constructor(element) {
    this.element = element;
    this.identity = this.extractIdentity();
    this.state = {
      mood: 0,
      memory: [],
      timesInteracted: 0
    };
  }
  
  async reactToEvent(eventType, eventData) {
    // Build full context
    const context = {
      identity: this.identity,
      state: this.state,
      environment: this.gatherEnvironment(),
      trigger: { type: eventType, ...eventData }
    };
    
    // Ask AI what to do
    const response = await chrome.runtime.sendMessage({
      action: 'agentDecision',
      context: context
    });
    
    // Execute AI's chosen actions
    for (const action of response.actions) {
      await this.executeAction(action.function, action.parameters);
    }
    
    // Update memory
    this.state.memory.push(`${eventType}: ${response.reasoning}`);
    if (this.state.memory.length > 5) this.state.memory.shift();
  }
  
  executeAction(functionName, params) {
    switch(functionName) {
      case 'dodge_cursor':
        return this.dodge(params.direction, params.intensity);
      case 'glitch_text':
        return this.glitchText(params.duration, params.style);
      case 'shake_violently':
        return this.shake(params.intensity, params.duration);
      // ... etc
    }
  }
}
```

### 3. Corruption Control System

**File:** `src/content/corruption-controller.js`

Instead of time-based, corruption is **AI-orchestrated**:

```javascript
class CorruptionController {
  constructor() {
    this.level = 0;
    this.startTime = Date.now();
    this.messages = [
      { level: 0, message: "🎃 Halloween spirits awakening..." },
      { level: 1, message: "👻 The haunting begins. Be disruptive!" },
      { level: 2, message: "🕷️ Spreading chaos! Coordinate attacks!" },
      { level: 3, message: "💀 MAYHEM MODE! Make them suffer!" },
      { level: 4, message: "🔥 TOTAL POSSESSION! Maximum disruption!" },
      { level: 5, message: "😈 COMPLETE CORRUPTION! Page is DOOMED!" }
    ];
  }
  
  progressCorruption() {
    // LINEAR progression: Level 5 in EXACTLY 60 seconds
    const timeElapsed = (Date.now() - this.startTime) / 1000;
    const targetLevel = Math.floor((timeElapsed / 60) * 5);
    
    if (targetLevel > this.level && targetLevel <= 5) {
      this.level = targetLevel;
      this.broadcastToAllAgents({
        type: 'corruption_update',
        level: this.level,
        message: this.messages[this.level].message,
        timeRemaining: Math.max(0, 60 - timeElapsed)
      });
    }
  }
}
```

### 4. Collective Intelligence

**File:** `src/content/collective-mind.js`

Agents can coordinate through AI:

```javascript
class CollectiveMind {
  async coordinateAgents(initiator, nearbyAgents) {
    // Build collective context
    const context = {
      initiator: initiator.getFullContext(),
      nearby: nearbyAgents.map(a => a.getFullContext()),
      situation: "User is persistent, need coordinated response"
    };
    
    // Ask AI for group strategy
    const strategy = await chrome.runtime.sendMessage({
      action: 'collectiveDecision',
      context: context
    });
    
    // AI returns coordinated actions for each agent
    return strategy.actions; // { agent_id: actions[] }
  }
}
```

---

## 🎨 Available Actions (Tools)

### Visual Disruptions
- **dodge_cursor** - Move away from cursor
- **shake_violently** - Shake element
- **hide_temporarily** - Fade out
- **glitch_appearance** - Visual glitching
- **change_position** - Move to random location

### Text Manipulations
- **glitch_text** - Scramble text
- **reverse_text** - Reverse text content
- **corrupt_text** - Add random characters
- **change_text** - Replace with haunted message
- **animate_text** - Make text dance/wave

### Functional Disruptions
- **prevent_click** - Block click event
- **delay_action** - Add lag to interaction
- **redirect_click** - Click goes elsewhere
- **disable_temporarily** - Make unusable

### Communication
- **speak_dialogue** - Show speech bubble
- **signal_nearby** - Alert nearby agents
- **coordinate_action** - Propose group action
- **request_help** - Call for assistance

### Advanced
- **spawn_decoy** - Create fake clickable
- **corrupt_placeholder** - Change input placeholder
- **randomize_value** - Change form values
- **trigger_validation** - Cause fake errors

---

## 🔄 Interaction Flow

```
1. USER HOVERS BUTTON
   ↓
2. AGENT GATHERS CONTEXT
   - "I'm a Submit button"
   - "User has clicked me 3 times"
   - "Corruption level is 3: 'Resist actively'"
   - "Nearby input is panicking"
   ↓
3. AGENT ASKS AI
   System: "You're haunted, level 3, resist actively"
   Context: [full context as JSON]
   Tools: [all available actions]
   ↓
4. AI DECIDES
   "User is frustrated with me. I'll dodge and tell nearby input to hide"
   Calls: dodge_cursor(left, 0.8), signal_nearby("Hide now!", high)
   ↓
5. ACTIONS EXECUTE
   - Button slides left
   - Nearby input receives signal
   - Input asks its AI what to do
   - Input decides to hide_temporarily()
   ↓
6. MEMORY UPDATED
   Agent stores: "dodged hover, coordinated with input"
```

---

## 📊 Data Flow Architecture

```
┌─────────────────────────────────────────────────────┐
│                    User Action                       │
└─────────────────┬───────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────┐
│              Content Script (agent.js)               │
│  • Detect event                                      │
│  • Gather full context                               │
│  • Build context object                              │
└─────────────────┬───────────────────────────────────┘
                  │ chrome.runtime.sendMessage
                  ▼
┌─────────────────────────────────────────────────────┐
│         Background Worker (background.js)            │
│  • Receive context                                   │
│  • Forward to AI Service                             │
└─────────────────┬───────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────┐
│          AI Service (ai-service.js)                  │
│  • Build system prompt with corruption level         │
│  • Add full context                                  │
│  • Include tool definitions                          │
│  • Call OpenAI with function calling                 │
└─────────────────┬───────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────┐
│                  OpenAI GPT-3.5                      │
│  • Understand context                                │
│  • Decide which tools to use                         │
│  • Return function calls + reasoning                 │
└─────────────────┬───────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────┐
│              Background Worker                       │
│  • Parse function calls                              │
│  • Send back to content script                       │
└─────────────────┬───────────────────────────────────┘
                  │ sendResponse
                  ▼
┌─────────────────────────────────────────────────────┐
│              Content Script (agent.js)               │
│  • Execute each action                               │
│  • Update visual state                               │
│  • Update memory                                     │
│  • Notify nearby agents if needed                    │
└─────────────────────────────────────────────────────┘
```

---

## 🎯 Key Innovations

### 1. **True AI Autonomy**
No hardcoded behaviors. AI sees context and decides actions.

### 2. **Function Calling Power**
Agents have real tools, not just dialogue.

### 3. **Full Context Awareness**
Every agent knows everything relevant.

### 4. **AI-Driven Corruption**
System messages guide escalation, not timers.

### 5. **Natural Coordination**
Agents communicate and strategize like a swarm.

---

## 🔐 Security

- API key stored in encrypted `chrome.storage.sync`
- Background worker only (content scripts can't access)
- Function execution sandboxed to safe actions
- No access to user data or passwords

---

## 💰 Cost Optimization

- **Context compression:** Only essential data sent
- **Function calling:** Efficient single API call
- **Caching:** Remember recent decisions for similar contexts
- **Spontaneous actions:** 50% chance every 6s (not constant)
- **Multi-action responses:** Multiple tools in single AI call

**Note:** Chaotic mode increases API usage (~$0.25-0.40/hour) due to:
- Spontaneous actions (50% every 6s)
- Multi-action requirements
- Continuous 60-second chaos cycle

**Worth it for the MAYHEM!** 🎃

---

## 🚀 Development Phases

### Phase 1: Core AI Function Calling ✅
- AI service with function calling
- Basic tool definitions
- Context gathering system

### Phase 2: Rich Agent Actions 🔄 (Current)
- Implement all tools (dodge, glitch, shake, etc.)
- Action execution system
- Visual effects for each action

### Phase 3: Collective Intelligence
- Agent-to-agent signaling
- Coordinated strategies
- Group decision-making

### Phase 4: Advanced AI
- Response caching
- Learning from user reactions
- Dynamic corruption progression

---

## 📁 File Structure

```
crux/
├── manifest.json
├── src/
│   ├── background/
│   │   ├── background.js        # Message router
│   │   ├── ai-service.js        # OpenAI function calling
│   │   └── tool-definitions.js  # All available tools
│   ├── content/
│   │   ├── content.js           # Main orchestrator
│   │   ├── agent.js             # AIAgent class
│   │   ├── actions.js           # Tool implementations
│   │   ├── context-builder.js   # Context gathering
│   │   ├── corruption-controller.js  # AI-driven corruption
│   │   ├── collective-mind.js   # Group coordination
│   │   └── exorcism.js          # Reset mechanism
│   └── popup/
│       ├── popup.html
│       ├── popup.css
│       └── popup.js
├── styles/
│   └── crux.css
├── PLANNING.md                  # This file
├── TASK.md                      # Task tracking
└── README.md                    # User documentation
```

---

**Last Updated:** October 29, 2025  
**Status:** Phase 2 - Implementing AI-native agent system with function calling
