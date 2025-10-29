# ✅ Crux - Pre-Launch Checklist

Use this checklist before loading the extension.

---

## 📋 Required Files Status

### Core Files
- [x] `manifest.json` - Extension configuration
- [x] `.gitignore` - Git ignore rules
- [x] `LICENSE` - MIT License

### Documentation
- [x] `README.md` - Main documentation
- [x] `PLANNING.md` - Technical architecture
- [x] `TASK.md` - Task tracking
- [x] `INSTALL.md` - Installation guide
- [x] `QUICKSTART.md` - Quick start guide
- [x] `CHECKLIST.md` - This file

### Content Scripts (7 files)
- [x] `src/content/content.js` - Main orchestrator
- [x] `src/content/agent.js` - Agent class & manager
- [x] `src/content/eyes.js` - Eye system
- [x] `src/content/dialogue.js` - Speech bubbles
- [x] `src/content/behavior.js` - Behavior engine
- [x] `src/content/corruption.js` - Corruption system
- [x] `src/content/exorcism.js` - Reset mechanism

### Popup UI (3 files)
- [x] `src/popup/popup.html` - Popup HTML
- [x] `src/popup/popup.css` - Popup styles
- [x] `src/popup/popup.js` - Popup logic

### Background
- [x] `src/background/background.js` - Service worker

### Styles
- [x] `styles/crux.css` - Injected styles

### Icons
- [ ] `assets/icons/icon16.png` - **⚠️ NEEDS TO BE CREATED**
- [ ] `assets/icons/icon32.png` - **⚠️ NEEDS TO BE CREATED**
- [ ] `assets/icons/icon48.png` - **⚠️ NEEDS TO BE CREATED**
- [ ] `assets/icons/icon128.png` - **⚠️ NEEDS TO BE CREATED**
- [x] `assets/icons/generate-icons.html` - Icon generator tool
- [x] `assets/icons/README.md` - Icon instructions

---

## 🚀 Installation Steps

### Step 1: Generate Icons (Required)
```bash
# Option 1: Open the generator
# Open assets/icons/generate-icons.html in your browser
# Click "Generate Icons"
# Move downloaded files to assets/icons/

# Option 2: Use placeholder images
# Copy any 4 PNG files and rename them to:
# icon16.png, icon32.png, icon48.png, icon128.png
```

**Status:** [ ] Icons created and in place

### Step 2: Load Extension
1. [ ] Open Chrome/Edge
2. [ ] Navigate to `chrome://extensions/`
3. [ ] Enable **Developer mode**
4. [ ] Click **Load unpacked**
5. [ ] Select the `crux` folder
6. [ ] Extension appears in list

### Step 3: Test Basic Functionality
1. [ ] Navigate to `google.com`
2. [ ] Click Crux icon in toolbar
3. [ ] Toggle "Possess Page" ON
4. [ ] Verify eyes appear on buttons
5. [ ] Hover over buttons - they should dodge
6. [ ] Check DevTools console for errors

### Step 4: Test Features
- [ ] **Eyes follow cursor** - Move mouse around
- [ ] **Blinking works** - Wait and watch eyes
- [ ] **Dialogue appears** - Hover or click elements
- [ ] **Dodging behavior** - Try to click buttons
- [ ] **Mood progression** - Stay on page for 2 minutes
- [ ] **Corruption effects** - Wait 3+ minutes
- [ ] **Exorcism works** - Press Ctrl+Shift+X
- [ ] **Console command** - Type `exorcise()` in DevTools
- [ ] **Popup updates** - Check agent count and corruption level

---

## 🧪 Test Sites

Recommended sites for testing:

- [ ] **Google** - Simple, fast, good for initial testing
- [ ] **GitHub** - Complex UI, many interactive elements
- [ ] **Wikipedia** - Lots of links, text-heavy
- [ ] **Reddit** - Dynamic content, modern UI
- [ ] **Twitter** - SPA, infinite scroll
- [ ] **YouTube** - Video player, comments

---

## 🐛 Common Issues & Fixes

### Icons Not Showing
- **Problem:** Chrome shows generic icon
- **Fix:** Generate icons using `generate-icons.html`

### No Eyes Appear
- **Problem:** Elements don't get possessed
- **Fix:** 
  1. Refresh the page (F5)
  2. Check console for JavaScript errors
  3. Verify extension is enabled in popup

### Extension Won't Load
- **Problem:** "Manifest file missing" error
- **Fix:** Make sure you selected the `crux` folder, not `src`

### Console Errors
- **Problem:** JavaScript errors in console
- **Fix:** 
  1. Check all 7 content script files are present
  2. Reload extension at `chrome://extensions/`
  3. Hard refresh page (Ctrl+Shift+R)

### Popup Shows "Inactive"
- **Problem:** Extension thinks it's off
- **Fix:** 
  1. Refresh the page
  2. Toggle off and on again
  3. Check if site blocks content scripts

---

## 📊 Performance Metrics

After loading, check:

- [ ] **Agent count** - Should be ≤50
- [ ] **Page responsiveness** - No major lag
- [ ] **Animation smoothness** - Eyes move fluidly
- [ ] **Memory usage** - Check Task Manager
- [ ] **CPU usage** - Should be minimal when idle

---

## 🎉 Ready to Demo?

All checks passed? You're ready to show off Crux!

### Demo Script
1. **Load a clean page** (Google homepage)
2. **Show the popup** - Explain the toggle
3. **Activate Crux** - Watch eyes appear
4. **Interact with elements** - Show dodge behavior
5. **Wait 2-3 minutes** - Show corruption progression
6. **Perform exorcism** - Ctrl+Shift+X for dramatic effect

---

## 📝 Notes

- Extension works best on simple static pages
- Some sites (banking, government) may block content scripts
- Performance depends on number of interactive elements
- Maximum 50 agents per page by default

---

**Good luck with your hackathon! 🕸️**

