# 🚀 Crux - Quick Start Guide

Get Crux up and running in 5 minutes!

---

## ⚡ Fast Track Installation

### 1. Create Placeholder Icons (1 min)

You need 4 icon files. Quick option - save this HTML as `generate-icons.html` and open in browser:

```html
<!DOCTYPE html>
<html><head><title>Icon Gen</title></head><body>
<canvas id="c"></canvas><script>
[16,32,48,128].forEach(s=>{const c=document.getElementById('c'),x=c.getContext('2d');
c.width=c.height=s;x.fillStyle='#1a1a2e';x.fillRect(0,0,s,s);x.fillStyle='#ef4444';
x.beginPath();x.arc(s/2-s*.15,s/2,s*.15,0,7);x.arc(s/2+s*.15,s/2,s*.15,0,7);x.fill();
c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);
a.download=`icon${s}.png`;a.click();});});
</script></body></html>
```

Move downloaded icons to `crux/assets/icons/`

### 2. Load Extension (2 min)

1. Open Chrome: `chrome://extensions/`
2. Toggle **Developer mode** ON (top right)
3. Click **Load unpacked**
4. Select the `crux` folder
5. Pin Crux to toolbar (puzzle icon → pin)

### 3. Test It (2 min)

1. Go to **google.com**
2. Click **Crux icon** in toolbar
3. Toggle **"Possess Page"** ON
4. Watch buttons get eyes! 👁️

---

## 🎮 Try These

- **Hover over buttons** → They dodge away!
- **Wait 3 minutes** → Corruption starts
- **Click elements** → They react and complain
- **Press Ctrl+Shift+X** → Exorcism!

---

## 🐛 Not Working?

**No eyes appear:**
- Refresh the page (F5)
- Check DevTools console (F12) for errors
- Try a simpler site (Google works best)

**Extension won't load:**
- Check all files are present
- Make sure icons are in `assets/icons/`
- Chrome version must be 88+

**Can't find Crux icon:**
- Click puzzle icon in toolbar
- Find Crux and click pin

---

## 📖 Learn More

- Full guide: [README.md](./README.md)
- Installation help: [INSTALL.md](./INSTALL.md)
- Architecture: [PLANNING.md](./PLANNING.md)

---

## 💡 Pro Tips

1. **Best test sites:** Google, GitHub, Wikipedia
2. **See status:** Open Crux popup while on a page
3. **Console magic:** Type `exorcise()` in DevTools
4. **Easter egg:** Stay on a page for 10+ minutes!

---

**Have fun! 🕸️**

