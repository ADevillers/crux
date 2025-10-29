# 📋 Crux - Development Tasks

**Project Start:** October 29, 2025  
**Current Version:** v0.3.0 (Halloween Chaos Mode)

---

## 🎯 Current Sprint: Halloween Chaos Mode (v0.3.0)
**Goal: Make pages completely UNUSABLE in 60 seconds with maximum chaos and Halloween vibes!** 🎃

### Phase 1: Halloween Chaos Core ⚙️ (In Progress)

#### 🎃 Chaos Enhancements
- [ ] **Require multiple actions:** Modify AI prompt to demand 2-3 actions minimum
- [ ] **Spontaneous actions:** Add 50% chance every 6s for agents to act
- [ ] **Toggle states:** Implement persistent states (dodgy, shaky, hidden, glitching)
- [ ] **Remove quick comments:** Clean up unsolicited comment feature
- [ ] **Halloween theming:** Update all messages with spooky emojis and vibes

#### ⏱️ 60-Second Doom Timer
- [ ] **Linear corruption:** Make corruption reach level 5 in exactly 60 seconds
- [ ] **Time display:** Add countdown timer to agent context
- [ ] **Max chaos at 60s:** Ensure page is completely unusable at 1 minute

#### 👻 Enhanced Context System
- [ ] **Page context:** Add URL, title, page type, metadata to agent context
- [ ] **Action visibility:** Let agents see what other agents just did
- [ ] **Active states tracking:** Include current toggle states in context
- [ ] **Global action history:** Track recent actions from all agents

#### 💀 Halloween Tool Updates
- [ ] **Aggressive tool descriptions:** Make all tools more disruptive
- [ ] **Halloween messages:** Add spooky taunts and phrases
- [ ] **Coordinated chaos:** Enhance multi-agent attack coordination
- [ ] **Trick mechanics:** Add deceptive behaviors (fake buttons, etc.)

### Phase 2: Full Context System
- [ ] Build `context-builder.js` for comprehensive awareness
- [ ] Implement nearby agent detection and state sharing
- [ ] Add environmental awareness (page type, user behavior)
- [ ] Create memory consolidation system
- [ ] Build event history tracking

### Phase 3: AI-Driven Corruption
- [ ] Create `corruption-controller.js` (AI-managed)
- [ ] Remove time-based corruption triggers
- [ ] Implement AI overseer for progression decisions
- [ ] Add system message broadcasting to agents
- [ ] Build user frustration estimation

### Phase 4: Collective Intelligence
- [ ] Enhance `collective-mind.js` for AI coordination
- [ ] Implement agent-to-agent signaling via AI
- [ ] Build group strategy decision system
- [ ] Add coordinated action execution
- [ ] Create swarm behavior patterns

### Phase 5: Optimization & Polish
- [ ] Add response caching for similar contexts
- [ ] Implement selective AI triggering (not every event)
- [ ] Optimize context payload size
- [ ] Add batch processing for nearby events
- [ ] Performance testing and tuning

### Phase 6: UI & Settings
- [ ] Update popup with AI mode indicator
- [ ] Add corruption level display
- [ ] Show AI decision log (dev mode)
- [ ] Add cost tracking/estimates
- [ ] Create troubleshooting tools

---

## ✅ Completed (v0.2.0 - Basic AI Integration)

### Initial AI Integration
- [x] Basic OpenAI API integration
- [x] AI-driven dialogue generation
- [x] API key storage and management
- [x] Settings UI panel
- [x] Connection testing
- [x] Function calling implementation
- [x] Tool definitions and action system

### Basic Agent System
- [x] Agent class with personality
- [x] Memory system
- [x] Context gathering system
- [x] Collective intelligence framework
- [x] Eyes rendering system
- [x] Event-based triggers

---

## ✅ Completed (v0.1.0 - Prototype)

### Core Extension
- [x] Chrome extension manifest V3
- [x] Content script injection
- [x] Popup UI with toggle
- [x] Background service worker

### Visual Effects
- [x] Eyes rendering (SVG)
- [x] Cursor tracking
- [x] Basic animations
- [x] Dialogue bubbles
- [x] Corruption visual effects

---

## 🔄 Deprecated/Removed

### Removed in v0.3.0 Halloween Chaos Mode
- ~~Hardcoded behavior triggers~~ → AI decides everything
- ~~Gradual corruption~~ → LINEAR 60-second doom timer
- ~~Pre-defined dialogue templates~~ → AI-generated spooky messages
- ~~Probability-based AI usage~~ → Spontaneous actions (50% every 2s)
- ~~Single actions~~ → MULTIPLE actions required
- ~~Subtle behaviors~~ → MAXIMUM CHAOS mode
- ~~Optional quick comments~~ → Removed entirely

---

## 🐛 Known Issues / To Test

### Implementation Tasks
- [ ] Verify toggle states persist correctly
- [ ] Test spontaneous action timing (50% every 6s)
- [ ] Ensure corruption reaches level 5 at exactly 60s
- [ ] Validate multiple actions always execute
- [ ] Check page context gathering works

### Performance Testing
- [ ] Test with 50+ agents active
- [ ] Measure spontaneous action API cost
- [ ] Verify page becomes unusable at 60s
- [ ] Check Halloween messages display properly
- [ ] Test action coordination between agents

---

## 💡 Future Enhancements (v0.4.0+)

### Advanced AI
- [ ] Learning from user patterns
- [ ] Cross-page agent memory
- [ ] Dynamic personality evolution
- [ ] Story mode (ongoing narrative)

### Visual Enhancements
- [ ] Visual agent avatars (beyond eyes)
- [ ] More sophisticated glitch effects
- [ ] Custom cursors at high corruption
- [ ] Sound effects (whispers, creaks)

### Technical
- [ ] Response caching layer
- [ ] Local AI model support
- [ ] Multiple AI provider options
- [ ] Firefox support

---

## 📊 Progress Tracking

### v0.3.0 Development
- **Started:** October 29, 2025
- **Target Completion:** TBD
- **Focus:** True AI autonomy with function calling
- **Status:** Architecture redesigned, implementing core

### Key Milestones
- [x] Architecture redesign complete
- [ ] Function calling implemented
- [ ] All tools/actions working
- [ ] Context system fully functional
- [ ] AI-driven corruption working
- [ ] Collective intelligence operational
- [ ] Testing complete
- [ ] Documentation updated

---

## 🎯 Success Criteria

### For v0.3.0 Release
1. ✅ **AI decides all actions** - no hardcoded triggers
2. ✅ **Function calling works** - agents use tools correctly
3. ✅ **Full context awareness** - agents know everything relevant
4. ✅ **AI-managed corruption** - system messages control progression
5. ✅ **Collective coordination** - agents work together via AI
6. ✅ **Cost-effective** - <$0.50/hour with caching
7. ✅ **Performant** - <500ms response time
8. ✅ **Documented** - Clear setup and architecture docs

---

## 📝 Development Notes

### Key Changes in v0.3.0 Halloween Chaos Mode
- **CHAOS-FIRST design** - page unusable in 60 seconds
- **Multiple actions required** - agents do 2-3 things at once
- **Spontaneous disruption** - 50% chance every 6s to act
- **Toggle states** - persistent behaviors (dodgy, shaky, etc.)
- **Halloween theming** - spooky messages and vibes 🎃
- **Linear corruption** - guaranteed level 5 at 60 seconds
- **Full context sharing** - agents see what others do
- **Page awareness** - agents know URL, title, context

### Technical Decisions
- **GPT-3.5-turbo** with function calling
- **Higher API usage** for continuous chaos (~$0.30/hour)
- **Spontaneous timer** separate from event triggers
- **State persistence** for ongoing effects
- **60-second lifecycle** per page load

---

## 🤝 Contributing

### Current Needs
- Testing on various websites
- Cost optimization ideas
- New tool/action suggestions
- Visual effect implementations

### How to Help
1. Test the AI function calling
2. Report bugs or unexpected behaviors
3. Suggest new disruptive actions
4. Contribute tool implementations

---

**Last Updated:** October 29, 2025  
**Next Review:** After Phase 1 completion
