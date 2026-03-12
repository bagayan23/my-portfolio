# 🌟 Enhanced Portfolio Website

A modern, interactive portfolio website with a sleek black and orange theme, featuring dynamic tab loading and advanced animations.

## ✨ Features

### 🎨 Design
- **Black & Orange Theme** with neon glow effects
- Fully responsive design (desktop, tablet, mobile)
- Custom animated particle background
- Smooth transitions and hover effects
- Gradient project cards with overlay effects

### 📱 Sections
1. **About** - Personal information with animated statistics counter
2. **Projects** - 6 project cards with filtering system and modal details
3. **Skills** - Animated progress bars with certifications section
4. **Experience** - Timeline with work and education tabs
5. **Contact** - Interactive form with SVG icons and availability status

### 🚀 Interactive Elements
- Dynamic page loading from separate HTML files
- Animated particle background with connected nodes
- Scroll-to-top button with smooth scrolling
- Project filtering system (All, Web Apps, Mobile, Design)
- Modal popups for project details
- Animated counters on About page
- Skill bar animations
- Form validation with success/error messages
- Neon SVG icons with glow effects
- Experience tabs (Work/Education)

### 🎯 Advanced Features
- Separate HTML files for each section loaded dynamically
- CSS animations (fade-in, slide-up, glow, pulse)
- Intersection Observer for scroll animations
- Canvas-based particle system
- Responsive filter buttons
- Social media links with SVG icons
- Availability status indicator

## 📁 File Structure

```
portfolio/
│
├── index.html           # Main HTML file with navigation
├── style.css            # Complete styles with animations
├── script.js            # Interactive JavaScript features
│
└── pages/              # Separate tab content files
    ├── about.html      # About section content
    ├── projects.html   # Projects with 6 cards
    ├── skills.html     # Skills with progress bars
    ├── experience.html # Experience timeline
    └── contact.html    # Contact form
```

## 🎨 Color Palette

- **Primary Orange:** #ff6600
- **Secondary Orange:** #ff8533
- **Neon Orange:** #ff6600 with glow effects
- **Dark Background:** #0a0a0a
- **Darker Background:** #000000
- **Card Background:** #1a1a1a
- **Border Color:** #333333

## 🚀 Getting Started

1. Open `index.html` in your web browser
2. Navigate through sections using the top menu
3. Customize the content with your information

## ✏️ Customization Guide

### Update Personal Information
- Edit `pages/about.html` - Add your name, title, and contact details
- Replace placeholder image with your photo
- Update statistics (Projects, Clients, Years)

### Add Your Projects
- Edit `pages/projects.html`
- Update project titles, descriptions, and technologies
- Change `data-category` for filtering (web/mobile/design)
- Add project links and images

### Modify Skills
- Edit `pages/skills.html`
- Update skill names and percentages (`data-progress` attribute)
- Add or remove skill categories
- Customize certifications

### Update Experience
- Edit `pages/experience.html`
- Add your work experiences with dates
- Update education section
- Modify tech stack badges

### Configure Contact Form
- Edit `pages/contact.html`
- Update email, phone, and location
- Modify social media links
- Add backend integration for form submission

## 🎭 Interactive Features to Try

1. **Project Filters** - Click filter buttons to view projects by category
2. **Project Modals** - Click "View Details" on project cards
3. **Skill Animations** - Watch progress bars animate on page load
4. **Stat Counters** - Numbers count up on About page
5. **Particle Background** - Moving particles with connecting lines
6. **Scroll Effects** - Smooth animations as you scroll
7. **Form Submission** - Try the contact form with validation

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📱 Responsive Breakpoints

- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

## 🛠️ Technologies Used

- HTML5
- CSS3 (Animations, Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- Canvas API (Particle background)
- Intersection Observer API
- Fetch API (Dynamic loading)

## 💡 Tips

- Replace placeholder text and images with your actual content
- Update project data in `script.js` for modal functionality
- Connect contact form to a backend service (PHP, Node.js, or third-party)
- Add Google Maps integration in contact section
- Replace placeholder image div with actual profile photo
- Optimize images for web performance

## 🎨 Icon Color Scheme

All icons use neon orange color (#ff6600) with glow effects for consistency with the theme. Icons are implemented as:
- SVG icons for better quality and customization
- Neon glow effect using CSS filters
- Hover animations for interactivity

## 📝 License

Free to use for personal and commercial projects.

---

**Enjoy your new portfolio! 🚀**
