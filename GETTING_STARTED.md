# 🛣️ Getting Started Guide

This guide will help you set up the Saroj Pandab Portfolio website on your local machine.

## ✅ Prerequisites

Before you begin, make sure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** - [Download](https://yarnpkg.com/)
- **Git** - [Download](https://git-scm.com/)
- A code editor (VS Code recommended) - [Download](https://code.visualstudio.com/)

## 📥 Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/saroj-portfolio.git
cd saroj-portfolio
```

### 2. Install Dependencies

Using npm:
```bash
npm install
```

Or using yarn:
```bash
yarn install
```

This will install all required packages including:
- React and React DOM
- React Router for navigation
- Framer Motion for animations
- React Icons for icons
- Vite as the build tool

### 3. Start the Development Server

```bash
npm run dev
```

Or with yarn:
```bash
yarn dev
```

Your browser should automatically open to `http://localhost:3000`. If not, manually open it.

## 🎨 Customization

### Update Your Information

1. **Home Page** - Edit `src/pages/Home.jsx`
   - Change the typing roles
   - Add your photo
   - Update the description

2. **About Section** - Edit `src/pages/About.jsx`
   - Update your bio
   - Change career objectives
   - Modify highlights

3. **Skills** - Edit `src/pages/Skills.jsx`
   - Update skill categories
   - Modify percentages
   - Add/remove skills

4. **Projects** - Edit `src/pages/Projects.jsx`
   - Add your projects
   - Update project descriptions
   - Add GitHub and live demo links

5. **Experience** - Edit `src/pages/Experience.jsx`
   - Update job experiences
   - Change dates and company names
   - Modify achievements

6. **Education** - Edit `src/pages/Education.jsx`
   - Update educational qualifications
   - Change coursework
   - Modify academic achievements

7. **Certifications** - Edit `src/pages/Certifications.jsx`
   - Add your certifications
   - Update issuer names
   - Add credential links

8. **Contact** - Edit `src/pages/Contact.jsx`
   - Update contact information
   - Set up email service
   - Customize contact form

### Update Colors & Styling

Main color variables are in `src/index.css`:
```css
/* Primary Colors */
--cyan: #00d4ff;
--blue: #0099ff;
--dark-bg: #0f0f23;
--secondary-bg: #1a1a2e;
```

Change these values to customize the theme throughout the portfolio.

## 🚀 Building for Production

To create an optimized production build:

```bash
npm run build
```

Or with yarn:
```bash
yarn build
```

This creates a `dist` folder with optimized files ready for deployment.

## 🌐 Deployment

### Option 1: Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel.com](https://vercel.com)
3. Click "New Project" → "Import Git Repository"
4. Select your repository
5. Vercel automatically detects Vite configuration
6. Click Deploy!

### Option 2: Netlify

1. Push your code to GitHub
2. Go to [Netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect your GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click Deploy!

### Option 3: GitHub Pages

1. Update `vite.config.js`:
```javascript
export default {
  base: '/repository-name/',
  // ... rest of config
}
```

2. Build: `npm run build`
3. Deploy the `dist` folder to `gh-pages` branch

## 🔧 Troubleshooting

### Port 3000 Already in Use
```bash
# Use a different port
npm run dev -- --port 3001
```

### Dependencies Installation Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Build Errors
```bash
# Clear Vite cache
rm -rf .vite

# Rebuild
npm run build
```

## 📝 Common Customizations

### Change Font Family

Edit `src/index.css`:
```css
body {
  font-family: 'Your Font Name', sans-serif;
}
```

Then import the font from Google Fonts in `index.html`.

### Add Your Logo

1. Add logo file to `src/assets/`
2. Update `src/components/Header.jsx`:
```jsx
<img src={logoImg} alt="Logo" className="logo-image" />
```

### Enable Email Notifications

1. Sign up at [EmailJS](https://www.emailjs.com)
2. Create email service and template
3. Update `src/pages/Contact.jsx` with your credentials

## 💡 Tips for Success

1. **Test Responsiveness**: Use Chrome DevTools to test on different screen sizes
2. **Optimize Images**: Compress images before adding to portfolio
3. **Update Content Regularly**: Keep your portfolio fresh with latest projects
4. **SEO Optimization**: Add relevant keywords to descriptions
5. **Performance**: Check bundle size with `npm run build`

## 🎯 Next Steps

1. Customize all your information
2. Test on mobile devices
3. Deploy to a hosting platform
4. Share your portfolio link
5. Keep it updated with new projects

## 📞 Need Help?

- Check [React Documentation](https://react.dev)
- Visit [Framer Motion Docs](https://www.framer.com/motion/)
- Explore [Vite Guide](https://vitejs.dev/guide/)

Happy coding! 🚀
