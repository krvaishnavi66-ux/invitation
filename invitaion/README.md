# Wedding E-Invitation

A beautiful animated e-invitation for your wedding with a love story timeline, romantic animations, and background music.

## Features

✨ **Animated Love Story** - Journey from childhood to engagement
💕 **Romantic Animations** - Couple with expressive body movements, dancing, and hugging
🎵 **Background Music** - Lovely music player with controls
🎨 **Beautiful Design** - Attractive gradient backgrounds and smooth animations
📱 **Responsive** - Works on all devices

## How to Add Your Own Music

1. Place your music file (MP3 format recommended) in the same folder as `index.html`
2. Open `index.html` in a text editor
3. Find the `<audio>` tag (around line 185)
4. Replace the `src` attribute with your music file name:

```html
<audio id="backgroundMusic" loop>
    <source src="your-music-file.mp3" type="audio/mpeg">
</audio>
```

5. Save the file and open it in your browser

**Note:** The music will play automatically after the opening screen. Users can also click the music button in the bottom-right corner to play/pause.

## Customization

- **Wedding Date**: Edit the date in the "Wedding Details Section" (line 155-157)
- **Quotes**: Update welcome quotes in the welcome section (line 25-27)
- **Colors**: Modify the gradient colors in `style.css` (line 10)

## Browser Compatibility

Works best on modern browsers:
- Chrome
- Firefox
- Safari
- Edge

Enjoy your special day! 💖



