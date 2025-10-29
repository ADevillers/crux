# 🕸️ Crux Icons

## Required Icons

The extension requires the following icon sizes:

- `icon16.png` - 16x16px (toolbar small)
- `icon32.png` - 32x32px (Windows small)
- `icon48.png` - 48x48px (extension management)
- `icon128.png` - 128x128px (Chrome Web Store)

## Design Guidelines

### Theme
- **Dark, Halloween aesthetic**
- **Spider web motif** or **glowing eyes**
- **Colors:** Dark purple/black background with red/orange accents
- **Style:** Modern, slightly creepy

### Suggested Design Elements
- Spider web with glowing center
- Pair of glowing red eyes
- Possessed/cracked interface symbol
- Gothic "C" lettermark

## Creating Icons

### Option 1: Using Online Tools
1. Go to [Figma](https://figma.com) or [Canva](https://canva.com)
2. Create artboards for each size
3. Design with dark background and red/orange accents
4. Export as PNG

### Option 2: Icon Generator
1. Use [Favicon Generator](https://favicon.io/)
2. Create a simple design or use emoji 🕸️
3. Export all sizes

### Option 3: Quick Placeholder
Run this HTML file in a browser to generate basic icons:

```html
<!DOCTYPE html>
<html>
<head><title>Crux Icon Generator</title></head>
<body>
<canvas id="canvas"></canvas>
<script>
const sizes = [16, 32, 48, 128];
sizes.forEach(size => {
  const canvas = document.getElementById('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(0, 0, size, size);
  
  // Eyes
  const eyeSize = size * 0.15;
  const spacing = size * 0.15;
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(size/2 - spacing, size/2, eyeSize, 0, Math.PI * 2);
  ctx.arc(size/2 + spacing, size/2, eyeSize, 0, Math.PI * 2);
  ctx.fill();
  
  // Highlight
  ctx.fillStyle = '#fca5a5';
  ctx.beginPath();
  ctx.arc(size/2 - spacing - eyeSize*0.3, size/2 - eyeSize*0.3, eyeSize*0.4, 0, Math.PI * 2);
  ctx.arc(size/2 + spacing - eyeSize*0.3, size/2 - eyeSize*0.3, eyeSize*0.4, 0, Math.PI * 2);
  ctx.fill();
  
  // Download
  canvas.toBlob(blob => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `icon${size}.png`;
    a.click();
  });
});
</script>
</body>
</html>
```

## Temporary Placeholder

For development, you can use any 16x16, 32x32, 48x48, and 128x128 PNG files.

The extension will work without proper icons, though Chrome may show a default placeholder.

