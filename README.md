# M. Vignesh - Python Developer Portfolio

A modern, responsive portfolio website built with React, Tailwind CSS, and Framer Motion, showcasing my projects, skills, and professional experience.

## 🚀 Features

- **Responsive Design**: Fully responsive across all devices (mobile, tablet, desktop)
- **Smooth Animations**: Beautiful animations using Framer Motion
- **Modern UI**: Clean, professional design with custom color scheme
- **Interactive Components**: Hover effects, smooth scrolling, animated progress bars
- **Optimized Performance**: Fast loading and smooth transitions
- **Download CV**: Direct download link for resume

## 🛠️ Technologies Used

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## 📋 Sections

1. **Home (Hero)** - Introduction with animated elements
2. **Projects** - Showcase of key projects with staggered animations
3. **Skills** - Animated progress bars showing technical proficiencies
4. **Experience** - Professional experience and certifications
5. **Contact** - Contact form and social links
6. **Footer** - Copyright and credits

## 🎨 Design Features

- Custom color scheme with primary (blue) and accent (emerald) colors
- Unique typography using Sora and Outfit fonts
- Gradient effects and glow animations
- Card-based layouts with backdrop blur effects
- Smooth scroll behavior
- Custom scrollbar styling

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Clone or download the project**

2. **Navigate to project directory**
   ```bash
   cd vignesh-portfolio
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

## 🏗️ Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

## 📁 Project Structure

```
vignesh-portfolio/
├── public/
│   └── assets/
│       └── vignesh.pdf          # CV/Resume PDF
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation bar with smooth scrolling
│   │   ├── Hero.jsx             # Hero section with animations
│   │   ├── Projects.jsx         # Projects showcase
│   │   ├── Skills.jsx           # Skills with animated progress bars
│   │   ├── Experience.jsx       # Work experience and certifications
│   │   ├── Contact.jsx          # Contact form and info
│   │   └── Footer.jsx           # Footer component
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
└── vite.config.js               # Vite configuration
```

## 🎯 Key Components

### Navbar
- Sticky navigation with blur effect on scroll
- Smooth scrolling to sections
- Mobile responsive menu
- Animated menu items

### Hero
- Animated introduction with fade-in effects
- Contact information display
- Call-to-action buttons
- Social media links
- Animated background elements

### Projects
- Staggered card animations on scroll
- Hover effects with glow
- Technology tags
- Responsive grid layout

### Skills
- Animated progress bars
- Multiple skill categories
- Scroll-triggered animations
- Additional technology tags

### Experience
- Work experience timeline
- Certifications showcase
- Education section
- Responsive grid layout

### Contact
- Contact information cards
- Working contact form (mailto)
- Social media links
- Animated interactions

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  primary: { ... },  // Main brand color
  accent: { ... },   // Secondary accent color
  dark: { ... }      // Background colors
}
```

### Fonts
Update font imports in `index.html` and configuration in `tailwind.config.js`

### Content
Update personal information in each component file

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

This portfolio can be deployed to:
- Vercel (Recommended)
- Netlify
- GitHub Pages
- Any static hosting service

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## 📄 License

This project is open source and available for personal use.

## 👤 Contact

- **Email**: vingesh820@gmail.com
- **Phone**: +91 6379415381
- **Location**: Tenkasi, Tamil Nadu
- **GitHub**: [Mvignesh113](https://github.com/Mvignesh113)
- **LinkedIn**: [vignesh-m-024a4b30b](https://www.linkedin.com/in/vignesh-m-024a4b30b/)

---

Built with ❤️ using React, Tailwind CSS, and Framer Motion
