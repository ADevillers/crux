# 🕸️ Crux - Possessed Web Experience

**Tagline:** *Let the interface experience the user.*

![Version](https://img.shields.io/badge/version-0.1.0-red)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## 🎃 What is Crux?

**Crux** is a Halloween-themed browser extension that transforms any website into a living, breathing entity. Every button, input, link, and interactive element gains consciousness, developing its own personality, emotions, and will to resist being used.

Watch as the UI slowly corrupts itself, elements dodge your cursor, whisper to each other, and express genuine distress at being interacted with. The longer you stay on a page, the deeper the possession becomes.

---

## ✨ Features

### 👁️ Living Elements
- **Eyes on every element** that follow your cursor
- **Blinking and emotional reactions** (widen when scared, hide when shy)
- **Personality-driven appearance** (shy, rebellious, playful, paranoid)

### 🎭 Autonomous Behavior
- **Dodge your cursor** - elements actively avoid being clicked
- **Random movement** - they drift, shake, and tremble
- **Hiding behavior** - shy elements fade away temporarily
- **Mood system** - from calm to chaotic based on interaction

### 💬 Dialogue & Communication
- **Speech bubbles** with personality-driven messages
- **Agent-to-agent communication** - they warn and comfort each other
- **Contextual reactions** - different responses to hovering, clicking, typing
- **Random whispers** - ambient dialogue for atmosphere

### 🌀 Progressive Corruption
- **Time-based decay** - effects intensify the longer you're on the page
- **5 corruption phases** from subtle to possessed
- **Visual distortion** - filters, flickering, color shifts, noise
- **Global effects** - entire page gradually darkens and warps

### ✨ Exorcism System
- **Console command:** Type `exorcise()` to purge the page
- **Keyboard shortcut:** Press `Ctrl+Shift+X`
- **Healing ritual** - agents say goodbye as they fade away
- **Visual effects** - white light purification animation

---

## 🚀 Installation

### From Source (Development)

1. **Clone or download** this repository:
```bash
git clone https://github.com/yourusername/crux.git
cd crux
```

2. **Open Chrome/Edge** and navigate to:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`

3. **Enable Developer Mode** (toggle in top-right corner)

4. **Click "Load unpacked"** and select the `crux` folder

5. **Pin the extension** to your toolbar for easy access

### From Chrome Web Store

*Coming soon!*

---

## 🎮 How to Use

### Basic Usage

1. **Click the Crux icon** in your browser toolbar
2. **Toggle "Possess Page"** to activate
3. **Watch the transformation** as elements come alive
4. **Interact normally** - the UI will react to your behavior

### Exorcise a Page

When you want to restore normalcy:

- **Console:** Open DevTools (F12) and type `exorcise()`
- **Keyboard:** Press `Ctrl+Shift+X`
- **Popup:** Click the "✨ Exorcise Page" button

### Personality Types

Each element gets assigned one of four personalities:

| Personality | Behavior | Appearance |
|------------|----------|------------|
| **Shy** 😶 | Hides, whispers, very reactive | Small gray eyes |
| **Rebellious** 😠 | Refuses clicks, talks back | Large red eyes |
| **Playful** 😄 | Dances around, enjoys interaction | Medium blue eyes |
| **Paranoid** 😰 | Panics, sees threats everywhere | Large orange eyes |

### Corruption Phases

| Level | Time | Description | Effects |
|-------|------|-------------|---------|
| 0 | 0-1 min | Calm | Normal state |
| 1 | 1-3 min | Subtle | Slight movements, occasional dialogue |
| 2 | 3-5 min | Unsettling | Color shifts, more activity |
| 3 | 5-7 min | Disturbing | Distortion, frequent panic |
| 4 | 7-10 min | Chaotic | Heavy effects, constant activity |
| 5 | 10+ min | Possessed | Maximum corruption |

---

## 🎨 Customization

### Disabling Auto-Start

By default, Crux activates on page load. To disable:

1. Open the popup
2. Toggle off "Possess Page"
3. The setting persists across sessions

### Modifying Personalities

Edit `src/content/agent.js` to change personality distribution:

```javascript
const personalities = ['shy', 'rebellious', 'playful', 'paranoid'];
```

### Adjusting Corruption Speed

Edit `src/content/corruption.js` to change phase timings:

```javascript
const CORRUPTION_PHASES = [
  { time: 0, level: 0 },
  { time: 60000, level: 1 },  // Change these values
  // ...
];
```

---

## 🏗️ Architecture

### Project Structure

```
crux/
├── manifest.json           # Extension manifest (V3)
├── src/
│   ├── content/           # Content scripts (injected into pages)
│   │   ├── content.js     # Main orchestrator
│   │   ├── agent.js       # Agent class & manager
│   │   ├── eyes.js        # Eye rendering system
│   │   ├── dialogue.js    # Speech bubble system
│   │   ├── behavior.js    # Autonomous behavior engine
│   │   ├── corruption.js  # Visual corruption effects
│   │   └── exorcism.js    # Reset mechanism
│   ├── popup/             # Extension popup UI
│   │   ├── popup.html
│   │   ├── popup.css
│   │   └── popup.js
│   └── background/        # Service worker
│       └── background.js
├── styles/
│   └── crux.css          # Injected styles
└── assets/
    └── icons/            # Extension icons
```

### Key Components

- **Agent System:** Each element becomes an `Agent` instance with personality and state
- **Eyes System:** SVG-based eyes that track cursor and animate
- **Behavior Engine:** Handles autonomous actions (dodge, shake, hide)
- **Dialogue System:** Manages speech bubbles and agent communication
- **Corruption System:** Progressive time-based visual decay
- **Exorcism System:** Reset/purge mechanism with animations

---

## 🛠️ Development

### Tech Stack

- **Pure JavaScript** (ES6+) - no build tools required
- **Chrome Extension Manifest V3**
- **SVG** for eye rendering
- **CSS3** for animations and effects
- **Chrome Storage API** for preferences

### Building Features

The codebase is highly modular. Each system is encapsulated in its own file with a clear API:

```javascript
// Example: Adding a new behavior
BehaviorEngine.newBehavior = (agent) => {
  // Your behavior logic
};
```

### Testing

1. **Load the extension** in developer mode
2. **Open DevTools** on a test page
3. **Check console** for Crux logs
4. **Test on various sites:** Google, GitHub, Reddit, etc.

### Performance Considerations

- Maximum **50 agents** per page (configurable in `agent.js`)
- Cursor tracking **throttled to 60 FPS**
- Uses **requestAnimationFrame** for smooth animations
- **MutationObserver** for dynamic content with debouncing

---

## 🎯 Roadmap

### v0.2.0 (Next Release)
- [ ] Sound effects (whispers, creaks)
- [ ] Agent clustering behavior
- [ ] "Alpha" element that commands others
- [ ] Customization options page
- [ ] Firefox support

### v0.3.0
- [ ] Different corruption themes (Lovecraftian, Glitch, Nature)
- [ ] Per-website corruption memory
- [ ] Agent evolution over time
- [ ] Multiplayer mode (multiple cursors)

### Future Ideas
- AI-generated dialogue (OpenAI integration)
- Agent art styles (pixel art, 3D, hand-drawn)
- Seasonal themes (Christmas, Easter)
- "Nightmare mode" - extreme possession

---

## 🐛 Known Issues

- **Dynamic content:** Some SPAs may need manual refresh
- **Performance:** Pages with 100+ interactive elements may lag
- **Iframes:** Agents don't affect cross-origin iframes
- **Fixed elements:** Position tracking may be off for sticky headers

See [TASK.md](./TASK.md) for full issue tracker.

---

## 🤝 Contributing

Contributions are welcome! This is a hackathon project with lots of room for creativity.

### How to Contribute

1. **Fork** the repository
2. **Create a feature branch:** `git checkout -b feature/amazing-feature`
3. **Follow code style** (see [PLANNING.md](./PLANNING.md))
4. **Keep files under 500 lines** (modular design)
5. **Test thoroughly** on multiple websites
6. **Submit a Pull Request**

### Ideas for Contributions

- New personality types
- Additional behaviors
- Sound effects library
- Alternative eye styles
- New corruption effects
- Localization/translations
- Better performance optimizations

---

## 📜 License

MIT License - see [LICENSE](./LICENSE) for details.

---

## 🙏 Acknowledgments

- Inspired by horror games and Halloween
- Built for hackathon creativity
- Special thanks to everyone who's scared of their own UI

---

## 📧 Contact

- **GitHub:** [@yourusername](https://github.com/yourusername)
- **Issues:** [Report a bug](https://github.com/yourusername/crux/issues)
- **Twitter:** [@yourhandle](https://twitter.com/yourhandle)

---

<div align="center">

**Made with 🕷️ for Halloween**

*"The page is alive... and it knows you're here."*

</div>

