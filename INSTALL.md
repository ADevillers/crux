# 📦 Crux Installation Guide

## Prerequisites

- **Chrome, Edge, or Chromium-based browser** (version 88+)
- **Developer Mode enabled** in extensions

---

## Step-by-Step Installation

### 1. Download or Clone

**Option A: Download ZIP**
1. Download this repository as ZIP
2. Extract to a folder (e.g., `C:\Users\YourName\Desktop\crux`)

**Option B: Git Clone**
```bash
git clone https://github.com/yourusername/crux.git
cd crux
```

---

### 2. Prepare Icons (Optional)

The extension needs icon files to display properly. You have three options:

**Option A: Create Simple Placeholders**
- Copy any PNG images to `assets/icons/`
- Rename them to `icon16.png`, `icon32.png`, `icon48.png`, `icon128.png`

**Option B: Use the Generator**
- See `assets/icons/README.md` for HTML generator code

**Option C: Skip (Use Defaults)**
- Extension will work but show generic Chrome icon

---

### 3. Load in Chrome/Edge

#### Chrome
1. Open `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right)
3. Click **"Load unpacked"**
4. Select the `crux` folder
5. Crux should appear in your extensions list

#### Edge
1. Open `edge://extensions/`
2. Enable **Developer mode** (toggle in left sidebar)
3. Click **"Load unpacked"**
4. Select the `crux` folder
5. Crux should appear in your extensions list

---

### 4. Pin the Extension

1. Click the **puzzle piece icon** in the toolbar
2. Find **Crux** in the list
3. Click the **pin icon** to keep it visible

---

### 5. Test It Out

1. Navigate to any website (e.g., `google.com`)
2. Click the **Crux icon** in toolbar
3. Toggle **"Possess Page"**
4. Watch the magic happen! 🕸️

---

## Troubleshooting

### Extension Won't Load

**Error: "Manifest file is missing or unreadable"**
- Check that `manifest.json` is in the root folder
- Ensure you selected the correct folder

**Error: "Required fields missing"**
- Make sure all files are present
- Re-download/clone the repository

### Extension Loads But Doesn't Work

**No visual effects on page**
- Open DevTools (F12) and check Console for errors
- Refresh the page after enabling Crux
- Try a different website (some sites block extensions)

**Icons not showing**
- Add placeholder PNG files to `assets/icons/`
- See `assets/icons/README.md` for help

### Console Errors

**"Cannot read property of undefined"**
- Clear browser cache and reload extension
- Check Chrome/Edge version (must be 88+)

**Content Security Policy errors**
- Some websites (banking, government) block content scripts
- This is expected and can't be bypassed

---

## Updating the Extension

When you make changes to the code:

1. Go to `chrome://extensions/`
2. Find Crux
3. Click the **refresh icon** (circular arrow)
4. Reload the webpage you're testing on

---

## Uninstalling

1. Go to `chrome://extensions/`
2. Find Crux
3. Click **"Remove"**
4. Confirm deletion

---

## Developer Tips

### Hot Reload

Chrome doesn't auto-reload content scripts. After changes:
1. Refresh extension at `chrome://extensions/`
2. Hard refresh your test page (`Ctrl+Shift+R`)

### Debugging

**Content Script:**
- Open DevTools on your target page
- Console logs from content scripts appear here

**Background Script:**
- Go to `chrome://extensions/`
- Click "Service worker" under Crux
- New DevTools window opens for background script

**Popup:**
- Right-click popup
- Select "Inspect"
- DevTools opens for popup

### Best Test Sites

- **Google:** Simple, fast-loading
- **GitHub:** Complex UI, many elements
- **Reddit:** Dynamic content loading
- **Wikipedia:** Dense text with many links

---

## Next Steps

Once installed:
1. Read the [README.md](./README.md) for features
2. Check [PLANNING.md](./PLANNING.md) for architecture
3. See [TASK.md](./TASK.md) for development tasks
4. Have fun! 🕷️

