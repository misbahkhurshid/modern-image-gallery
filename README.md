# Lumière — Image Gallery

A modern, responsive image gallery web application with elegant design, smooth animations, and interactive features.

## 📋 Overview

Lumière is a beautifully designed image gallery that showcases a curated collection of images across multiple categories. The project features a dark/light theme toggle, custom cursor, filtering system, and a full-screen lightbox viewer.

## 🎨 Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Theme Toggle**: Switch between dark and light modes with a single click
- **Image Filtering**: Filter images by categories (Nature, Travel, Animals, Food, Technology)
- **Interactive Lightbox**: Full-screen image viewer with navigation controls
- **Custom Cursor**: Elegant custom cursor animation that responds to interactive elements
- **Smooth Animations**: Fluid scroll reveal animations and hover effects
- **Favorites System**: Like/heart images and store them locally
- **Download Functionality**: Download images directly from the lightbox
- **Mobile Menu**: Hamburger navigation for mobile devices
- **Loading Screen**: Animated loading screen with Lumière branding
- **Accessibility**: Semantic HTML, ARIA labels, and keyboard navigation

## 📁 Project Structure

```
imageGallery/
├── index.html          # Main HTML markup
├── style.css          # Complete styling and animations
├── script.js          # JavaScript functionality
└── README.md          # This file
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and accessibility features
- **CSS3**: Advanced animations, gradients, and responsive design
- **JavaScript**: DOM manipulation, event handling, and state management
- **Google Fonts**: Cormorant Garamond and DM Sans fonts

## 📦 Components

### HTML Structure
- **Navigation Bar**: Fixed navbar with smooth scroll behavior
- **Hero Section**: Eye-catching landing section with animated blobs
- **Gallery Grid**: Multi-column image grid with lazy loading
- **Filter Controls**: Category-based image filtering
- **About Section**: Story and statistics section
- **Lightbox**: Modal image viewer with navigation
- **Footer**: Minimal footer with branding
- **Mobile Menu**: Responsive mobile navigation

### CSS Styling
- **Design System**: CSS custom properties for colors, spacing, and transitions
- **Animations**: 
  - Loader bar and fade animations
  - Blob floating effects
  - Scroll reveal effects
  - Smooth transitions on hover
- **Responsive Breakpoints**: 1100px, 860px, 520px
- **Custom Cursor**: Two-layer cursor system with expansion on hover
- **Gallery Grid**: Masonry-like column layout

### JavaScript Functionality
- **Gallery Rendering**: Dynamic image grid generation
- **Filtering System**: Filter images by category
- **Lightbox Navigation**: Previous/next image navigation with keyboard support
- **Heart/Favorites**: Toggle likes with visual feedback
- **Theme Toggle**: Dark/light mode switching
- **Mobile Menu**: Hamburger menu open/close
- **Custom Cursor**: Mouse tracking and animation
- **Scroll Reveal**: Intersection Observer for scroll animations
- **Loader**: Page load detection with timed hiding

## 🖼️ Image Gallery

The gallery contains 20 sample images from Unsplash across 6 categories:
- **Nature**: Landscapes and natural scenes (4 images)
- **Travel**: Travel destinations and landmarks (4 images)
- **Animals**: Wildlife photography (4 images)
- **Food**: Food and culinary photography (4 images)
- **Technology**: Tech and digital imagery (4 images)

## 🎯 Key Features Explained

### Image Filtering
Click on category buttons to filter images. The active button is highlighted with the accent color.

### Lightbox Viewer
- Click any image to open the full-screen lightbox
- Use arrow buttons or keyboard arrows to navigate
- Press Escape to close
- Download button to save images
- Image counter shows current position

### Theme Toggle
Located in the bottom-left corner. Toggles between dark (default) and light modes.

### Responsive Behavior
- **Desktop (1100px+)**: 4-column grid
- **Tablet (860px-1100px)**: 3-column grid
- **Small Tablet (520px-860px)**: 2-column grid
- **Mobile (<520px)**: 1-column grid

## 🚀 How to Use

1. Open `index.html` in a modern web browser
2. Browse the gallery or use filters to find specific categories
3. Click any image to view it in the lightbox
4. Use the theme toggle to switch between dark and light modes
5. Heart/like images to save your favorites

## ⌨️ Keyboard Shortcuts

- **Arrow Keys**: Navigate images in lightbox (left/right)
- **Escape**: Close lightbox
- **Enter**: Open selected gallery item

## 🎨 Color Scheme

### Dark Mode (Default)
- Background: `#080c14`
- Accent: `#c9a96e` (Gold)
- Text: `#f0ede8` (Off-white)
- Muted: `rgba(240,237,232,0.45)`

### Light Mode
- Background: `#f5f0e8`
- Accent: `#8c6a2f` (Darker Gold)
- Text: `#1a1410` (Dark Brown)

## 🔧 Customization

### Add More Images
Edit `script.js` and add objects to the `images` array:
```javascript
{ src: 'image-url', title: 'Image Title', cat: 'category' }
```

### Change Colors
Modify CSS custom properties in `:root` in `style.css`:
```css
--accent: #c9a96e;
--text: #f0ede8;
```

### Adjust Animation Speed
Change transition values in CSS (e.g., `--transition: 0.42s`)

## 📱 Browser Support

Works on all modern browsers:
- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎬 Performance

- Lazy image loading for faster initial page load
- Optimized animations using CSS transforms
- Minimal JavaScript for smooth interactions
- Images optimized through Unsplash CDN

## 📝 Notes

- All images are sourced from Unsplash
- The gallery uses Intersection Observer API for scroll reveal animations
- Custom cursor is hidden on touch devices
- LocalStorage is not implemented for favorites (use browser localStorage API to extend)


## 👩‍💻 Developed By

**Misbah Khurshid**
Frontend Development Intern
**CodeAlpha Internship Program**

---

**Lumière** — Celebrating the art of photography through interactive design.
