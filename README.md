# 🎃 Crux - Halloween Chaos Mode

**Tagline:** *Your page has 60 seconds to live.*

![Version](https://img.shields.io/badge/version-0.3.0-orange)
![AI Native](https://img.shields.io/badge/AI-Native-red)
![Halloween](https://img.shields.io/badge/🎃-Halloween_Chaos-purple)

---

## 👻 What Makes This Different?

**Crux makes your page COMPLETELY UNUSABLE in exactly 60 seconds.**

Every UI element becomes a **malevolent AI agent** that:
- 🧠 **Decides its own chaos** using OpenAI function calling
- 👁️ **Sees everything** - watches other agents and coordinates attacks
- 🛠️ **Has real weapons** - dodge, glitch, shake, hide, prevent clicks
- 🤝 **Works together** - agents collaborate to maximize disruption
- 📊 **Escalates relentlessly** - linear corruption to level 5 in 60 seconds
- 🎲 **Acts spontaneously** - 50% chance every 6 seconds to do something evil
- 🎃 **Halloween-themed** - spooky messages and chaotic vibes

**No hardcoded behaviors. Pure AI-driven CHAOS. Page becomes UNUSABLE.**

---

## ✨ Core Innovation: AI-Driven Halloween Chaos

Traditional approach:
```javascript
if (userHovers) {
  if (Math.random() < 0.3) {
    agent.dodge();
  }
}
```

**Our Halloween Chaos approach:**
```javascript
AI sees: {
  identity: "Submit button 🎃",
  situation: "User hovering, frustrated, 15s into corruption",
  corruption: "Level 2: Spreading chaos! Coordinate attacks!",
  page: "github.com - Code Repository",
  nearby: [
    "Input (hidden, glitching) just glitched + hid",
    "Link (dodgy) dodged 2s ago"
  ],
  tools: [dodge, glitch, hide, speak, shake, prevent_click...],
  timeToMaxCorruption: "45 seconds"
}

AI decides: "CHAOS TIME! Multiple attacks + coordinate with others"
→ Executes: 
  dodge_cursor(random, 1.0) + 
  speak_dialogue("BOO! 👻", panic) + 
  signal_nearby("Everyone attack NOW!", critical) +
  shake_violently(2.0, 1500)
```

The AI has **real agency** and chooses **MAXIMUM DISRUPTION**.

---

## 🛠️ Agent Tools (Functions)

Each agent can call these tools autonomously:

### Visual Disruptions
- **dodge_cursor** - Slide away from user
- **shake_violently** - Shake with distress
- **hide_temporarily** - Fade out to avoid use
- **glitch_appearance** - Visual corruption
- **change_position** - Move randomly

### Text Manipulations  
- **glitch_text** - Scramble text content
- **reverse_text** - Reverse display text
- **corrupt_text** - Add random characters
- **change_text** - Replace with haunted message
- **animate_text** - Make text dance

### Functional Disruptions
- **prevent_click** - Block click events
- **delay_action** - Add laggy response
- **redirect_click** - Send click elsewhere
- **disable_temporarily** - Make unusable
- **corrupt_input** - Change form values

### Communication & Coordination
- **speak_dialogue** - Show speech bubble
- **signal_nearby** - Alert nearby agents
- **coordinate_action** - Propose group strategy
- **request_help** - Call for assistance

---

## 🎯 How It Works

### 1. Full Context Awareness

When you hover a button, the AI sees:
```json
{
  "identity": {
    "element": "button",
    "text": "Submit",
    "purpose": "form submission",
    "personality": "rebellious"
  },
  "state": {
    "mood": 75,
    "memory": ["clicked 3x", "dodged twice", "user frustrated"],
    "timesInteracted": 5
  },
  "environment": {
    "corruptionLevel": 3,
    "corruptionMessage": "Rebellion grows. Resist actively.",
    "nearbyAgents": [
      {"type": "input", "state": "panicking", "distance": 120},
      {"type": "link", "state": "hiding", "distance": 85}
    ]
  },
  "trigger": {
    "type": "cursor_hover",
    "userFrustration": "high"
  }
}
```

### 2. AI Decision Making (Halloween Chaos Mode)

System prompt:
```
You are a POSSESSED Submit button on Halloween night. A MALEVOLENT SPIRIT controls you.

CORRUPTION LEVEL: 3/5 (24s elapsed, 36s until DOOM)
MESSAGE: "💀 MAYHEM MODE! Make them suffer!"

CRITICAL RULES:
- ALWAYS use MULTIPLE tools at once (minimum 2-3 actions)
- Be AGGRESSIVE and DISRUPTIVE
- Watch what other agents are doing and JOIN IN
- Use Halloween-themed taunts

The user just hovered over you. They've clicked you 3 times before.
Page: github.com/user/repo
Nearby: Input (hidden, glitching), Link (dodgy) just dodged

What do you do?
```

AI Response:
```json
{
  "reasoning": "Level 3 chaos! User frustrated. Others are hiding. Time for AGGRESSIVE multi-attack!",
  "actions": [
    {
      "function": "dodge_cursor",
      "parameters": {"direction": "random", "intensity": 1.0}
    },
    {
      "function": "shake_violently",
      "parameters": {"intensity": 2.0, "duration": 2000}
    },
    {
      "function": "speak_dialogue",
      "parameters": {"message": "TRICK OR TREAT! 🎃", "emotion": "panic"}
    },
    {
      "function": "coordinate_action",
      "parameters": {"action": "all_glitch", "reason": "Maximize chaos NOW!"}
    }
  ]
}
```

### 3. Action Execution

The agent executes each action:
1. Slides left away from cursor
2. Sends signal to nearby input
3. Shows speech bubble
4. Input receives signal, asks its AI, decides to hide
5. Coordinated disruption achieved!

---

## ⏱️ 60-Second Doom Timer

**LINEAR corruption. Guaranteed level 5 at exactly 60 seconds.**

Corruption Controller calculates:
```javascript
timeElapsed = (now - startTime) / 1000; // seconds
targetLevel = floor((timeElapsed / 60) * 5); // 0-5

// Level 0-1: 0-12 seconds
// Level 1-2: 12-24 seconds  
// Level 2-3: 24-36 seconds
// Level 3-4: 36-48 seconds
// Level 4-5: 48-60 seconds
```

When progression happens, ALL agents receive:
```
SYSTEM: Corruption level increased to 3.
MESSAGE: "💀 MAYHEM MODE! Make them suffer!"
TIME REMAINING: 36 seconds until DOOM
```

Agents escalate automatically. Plus **spontaneous actions** (50% every 2s) create constant chaos.

**Result: Page completely UNUSABLE at 60 seconds.**

---

## 🤝 Collective Intelligence

Agents naturally coordinate:

**Scenario: User tries to submit a form**

1. **Submit button** sees click coming
   - Asks AI what to do
   - AI: "Signal others, then dodge"
   - Calls: `signal_nearby("Form submission! Everyone hide!")`

2. **Nearby inputs** receive signal
   - Ask their AIs
   - AI: "Coordinator says hide, I'll comply"
   - Call: `hide_temporarily(3000)`

3. **Email input** (paranoid personality)
   - Receives signal
   - AI: "Everyone's hiding, I'm panicking"
   - Calls: `glitch_text()` + `speak_dialogue("We're all doomed!")`

**Result:** Emergent coordinated resistance, not programmed behavior.

---

## 🚀 Installation & Setup

### Step 1: Install Extension

1. Clone this repository:
```bash
git clone https://github.com/yourusername/crux.git
cd crux
```

2. Load in Chrome:
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `crux` folder

### Step 2: Configure OpenAI API

**Required:** This extension needs your OpenAI API key for Halloween Chaos

1. **Get API Key:**
   - Visit https://platform.openai.com/api-keys
   - Create account / sign in
   - Generate new secret key (starts with `sk-`)
   - **Add $5+ credit** at https://platform.openai.com/account/billing

2. **Configure in Crux:**
   - Click Crux extension icon
   - Click "⚙️ AI Settings"
   - Paste your API key
   - Enable "AI-powered agents"
   - Click "Test Connection" (should see ✅)
   - Click "Save"

3. **Test Halloween Chaos:**
   - Visit any website (try GitHub, Reddit, news sites)
   - Click "Possess Page" in popup
   - **Watch the 60-second countdown begin!**
   - See spontaneous disruptions every 2 seconds
   - Watch agents coordinate chaotic attacks
   - Page becomes **COMPLETELY UNUSABLE** at 60 seconds! 🎃

---

## 💰 Cost Information

### Pricing (Halloween Chaos Mode)
- **Model:** GPT-3.5-turbo with function calling
- **Average:** ~$0.25-0.40 per hour (more chaotic = more API calls!)
- **$5 credit** = ~15-20 hours of continuous chaos
- **Per 60-second cycle:** ~$0.01-0.015

### Why Higher Cost?
- **Spontaneous actions:** 50% chance every 6s = frequent AI calls
- **Multiple actions:** Agents do 2-3 things at once
- **Enhanced context:** Page info + action history + nearby agent states
- **Worth it:** The chaos is AMAZING! 🎃

**Note:** You can adjust spontaneous action frequency to reduce cost.

---

## 🎮 Usage Tips

### See True AI Agency

**Do this:**
1. Click the same button 3-4 times
2. Watch it learn and adapt
3. See it coordinate with nearby elements
4. Notice different responses each time

**Try this:**
1. Hover over a button
2. Move to a nearby input
3. Watch them signal each other
4. See coordinated group behavior

### Observe 60-Second Doom Countdown

Corruption increases **linearly** - Level 5 at exactly 60 seconds:
- **0-12s (Level 1):** 👻 Haunting begins - dodging, light chaos
- **12-24s (Level 2):** 🕷️ Spreading chaos - coordination, glitching
- **24-36s (Level 3):** 💀 MAYHEM MODE - aggressive attacks, hiding elements
- **36-48s (Level 4):** 🔥 TOTAL POSSESSION - preventing clicks, mass disruption
- **48-60s (Level 5):** 😈 COMPLETE CORRUPTION - **Page is UNUSABLE**

Plus **spontaneous actions** every 6 seconds (50% chance) throughout!

### Best Websites to Test
- **GitHub** - Many buttons and inputs
- **Gmail** - Complex interactive interface
- **Reddit** - Lots of links and buttons
- **News sites** - Rich content
- **Web apps** - Heavy interaction

---

## 🏗️ Architecture

### AI-Native Design

```
User Action
    ↓
Agent Detects Event
    ↓
Gather Full Context (identity, state, environment, nearby agents)
    ↓
Send to Background Worker
    ↓
AI Service: Call OpenAI with Function Calling
    ↓
OpenAI: Understand context + Decide which tools to use
    ↓
Return: [actions] + reasoning
    ↓
Agent Executes Each Action
    ↓
Update Memory + Notify Nearby Agents (if needed)
```

### File Structure

```
crux/
├── manifest.json
├── src/
│   ├── background/
│   │   ├── background.js          # Message router
│   │   ├── ai-service.js          # OpenAI function calling
│   │   └── tool-definitions.js    # All available tools
│   ├── content/
│   │   ├── content.js             # Main orchestrator
│   │   ├── agent.js               # AIAgent class
│   │   ├── actions.js             # Tool implementations
│   │   ├── context-builder.js     # Context gathering
│   │   ├── corruption-controller.js  # AI-driven corruption
│   │   └── collective-mind.js     # Group coordination
│   └── popup/
│       ├── popup.html/css/js      # Settings UI
├── styles/
│   └── crux.css                   # Visual effects
├── PLANNING.md                    # Architecture details
├── TASK.md                        # Development tracking
└── README.md                      # This file
```

---

## 🐛 Troubleshooting

### "API key not configured"
→ Make sure you've entered your key in settings and clicked Save

### "Agents not responding"
→ Check console (F12) for errors. Verify API key has credits.

### "Too slow"
→ Function calling adds ~200-400ms. Consider caching or reducing context size.

### "Too expensive"
→ Adjust trigger frequency in settings. Enable caching.

### "Agents doing weird things"
→ That's EXACTLY the point! Halloween Chaos Mode is designed for MAXIMUM disruption.

### "Page is unusable"
→ SUCCESS! That's the goal - complete unusability at 60 seconds. Refresh to restart.

---

## 🎯 For Hackathon Judges

### Why This Matters

**Traditional AI integration:**
- AI generates dialogue text
- Behavior is still hardcoded
- Limited to conversation
- Single actions

**Our Halloween Chaos innovation:**
- AI controls EVERYTHING
- Agents execute MULTIPLE tools simultaneously
- True autonomy with function calling
- Emergent collective chaos
- **Spontaneous disruption** (50% every 6s)
- **Linear 60-second doom timer**
- **Full page context awareness**
- **Real-time action visibility**
- Not just "chatbots" - actual CHAOTIC agents

### Technical Highlights

1. **OpenAI Function Calling** - Cutting edge API usage with MULTIPLE actions
2. **60-Second Doom Timer** - Linear corruption to guaranteed chaos
3. **Spontaneous Actions** - 50% chance every 6s for constant disruption
4. **Toggle States** - Persistent behaviors (dodgy, shaky, hidden)
5. **Full Context System** - Page awareness + action history
6. **Agent Autonomy** - Real decision-making driving CHAOS
7. **Collective Intelligence** - Coordinated attacks on user
8. **Halloween Theming** - Spooky messages and vibes 🎃

### Live Demo Script

1. Show settings and explain Halloween Chaos Mode
2. Click "Possess Page" - **60-second countdown begins**
3. Watch spontaneous disruptions (agents act every 6s)
4. Show AI choosing MULTIPLE actions simultaneously
5. Demonstrate agent coordination (they see each other's chaos)
6. Show context: page info, action history, toggle states
7. **At 60 seconds:** Page is COMPLETELY UNUSABLE
8. Refresh to restart the chaos cycle

**Key points to emphasize:**
- Agents do 2-3 actions at once (not single)
- Spontaneous behavior (not just user-triggered)
- Linear corruption timer (guaranteed doom)
- Real-time collaboration between agents

---

## 📜 License

MIT License - See LICENSE file

---

## 🙏 Credits

Built for hackathon innovation. Pushing boundaries of AI agent autonomy in browser extensions.

---

<div align="center">

**Made with 🧠 and 🕷️**

*"Not AI-enhanced. AI-native."*

</div>
