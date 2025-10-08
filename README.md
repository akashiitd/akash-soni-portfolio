# Akash Soni's Personal Website

A modern, animated personal website built with HTML, CSS, and JavaScript, featuring anime.js animations.

## Features

- 🎨 **Modern Design**: Clean, responsive layout with gradient effects
- ✨ **Anime.js Animations**: Smooth, interactive animations throughout
- 📱 **Responsive**: Works perfectly on all devices
- 🖼️ **Photo Gallery**: Showcase personal photos with hover effects
- 📄 **CV Download**: Easy access to downloadable CV
- 🔗 **LinkedIn Integration**: Direct link to LinkedIn profile
- 🎯 **Interactive Elements**: Custom cursor, hover effects, and micro-interactions

## File Structure

```
Personal Website/
├── index.html          # Main HTML file
├── style.css          # Styling and animations
├── script.js          # JavaScript functionality and anime.js animations
├── README.md          # This file
├── CV/                # CV directory
│   └── Akash_CV_Mar_2025_Am-5.pdf
└── Photos/            # Photos directory
    ├── IMG_1806.JPG   # Professional photo (recommended for hero section)
    └── 0W9A9774.JPG   # Additional photo for gallery
```

## Quick Start

1. **Open the website locally:**
   ```bash
   # Using Python (if installed)
   python3 -m http.server 8000
   
   # Or simply open index.html in your browser
   open index.html
   ```

2. **Access the website:**
   - Local server: `http://localhost:8000`
   - Direct file: `file:///path/to/Personal Website/index.html`

## Customization

### Personal Information

Update the following in `index.html`:
- Name and title in the hero section
- Email address in contact section
- LinkedIn profile URL
- Personal description in about section

### Photos

Replace photos in the `Photos/` directory:
- `IMG_1806.JPG` - Hero section profile photo (recommended size: 400x400px)
- `0W9A9774.JPG` - Gallery photo (recommended size: 800x600px)

**Note**: For better performance, optimize images to under 1MB each.

### CV

Replace the CV file in the `CV/` directory:
- Keep the same filename or update the link in `index.html`
- Recommended format: PDF

### Colors and Styling

Modify colors in `style.css`:
```css
:root {
    --primary-color: #2563eb;    /* Primary blue */
    --secondary-color: #1e40af;  /* Darker blue */
    --accent-color: #60a5fa;     /* Light blue */
    /* Add more colors as needed */
}
```

## Animations

The website uses anime.js for smooth animations:

- **Hero Section**: Staggered text reveals and floating profile
- **Scroll Effects**: Elements animate in as you scroll
- **Hover Effects**: Interactive button and card animations
- **Gallery**: Smooth image overlays and transitions
- **Navigation**: Mobile menu animations and smooth scrolling

### Adding New Animations

```javascript
// Example: Add animation to a new element
anime({
    targets: '.my-element',
    translateY: [50, 0],
    opacity: [0, 1],
    duration: 1000,
    easing: 'easeOutQuad'
});
```

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## Performance Tips

1. **Optimize Images**: Compress images before adding them
2. **Minimize Files**: Use minified CSS/JS for production
3. **CDN**: Use CDN for external libraries in production
4. **Caching**: Implement proper caching headers

## Easter Egg

Try the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A

## Deployment

### GitHub Pages

1. Push the code to a GitHub repository
2. Go to Settings > Pages
3. Select source branch (usually `main`)
4. Your site will be available at `https://username.github.io/repository-name`

### Netlify/Vercel

1. Connect your repository
2. Set build command (if needed): `echo "No build needed"`
3. Set publish directory: `./`
4. Deploy!

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations
- **JavaScript ES6+**: Modern JavaScript features
- **Anime.js**: Animation library
- **Font Awesome**: Icon library
- **Google Fonts**: Typography

## Support

If you need help with customization or have questions, feel free to reach out.

---

**Enjoy your new personal website! 🚀**
