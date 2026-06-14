# 📚 Quick Reference Guide

## Component Structure

### Components (`src/components/`)

#### Header.jsx
- **Purpose**: Fixed navigation header
- **Key Props**: None
- **Features**:
  - Responsive mobile menu
  - Smooth navigation links
  - Animated logo
  - 8 navigation routes

#### Footer.jsx
- **Purpose**: Site footer
- **Features**:
  - Social media links
  - Scroll to top button
  - Copyright info
  - Contact methods

#### SkillCard.jsx
- **Purpose**: Display individual skills
- **Props**:
  - `icon`: React Icon component
  - `title`: Skill category name
  - `skills`: Array of skill names
  - `percentage`: Skill proficiency (0-100)
- **Features**:
  - Animated progress bars
  - Hover effects
  - Icon display

#### ProjectCard.jsx
- **Purpose**: Display project information
- **Props**:
  - `title`: Project name
  - `description`: Project details
  - `technologies`: Tech stack array
  - `image`: Project image URL
  - `github`: GitHub link
  - `live`: Live demo link
- **Features**:
  - Hover animations
  - Technology badges
  - Link buttons

#### TimelineItem.jsx
- **Purpose**: Timeline entry for education/experience
- **Props**:
  - `date`: Timeline date
  - `title`: Entry title
  - `subtitle`: Company/Institution
  - `description`: Details
  - `isLeft`: Left/right alignment
- **Features**:
  - Animated timeline
  - Alternating layout
  - Smooth transitions

---

## Pages (`src/pages/`)

### Home.jsx
- **Route**: `/`
- **Features**:
  - Hero section
  - Typing effect animation
  - Professional photo placeholder
  - CTA buttons
  - Floating elements
- **Key Customizations**:
  - Lines 20-23: Typing roles
  - Line 69: Subtitle
  - Line 125: Profile image

### About.jsx
- **Route**: `/about`
- **Features**:
  - Professional summary
  - Career objectives
  - Key strengths
  - Statistics cards
  - Personal interests
- **Key Customizations**:
  - Lines 30-40: About content
  - Lines 51-56: Objective
  - Lines 61-75: Highlights
  - Lines 78-82: Statistics

### Skills.jsx
- **Route**: `/skills`
- **Features**:
  - Skill categories
  - Progress bars
  - Soft skills
  - Hover effects
- **Key Customizations**:
  - Lines 5-28: Skill categories
  - Lines 30-40: Technical skills
  - Lines 169-171: Soft skills array

### Projects.jsx
- **Route**: `/projects`
- **Features**:
  - Project grid
  - Project cards
  - Technology badges
  - GitHub/Live links
- **Key Customizations**:
  - Lines 5-50: Projects array
  - Add/modify project objects

### Experience.jsx
- **Route**: `/experience`
- **Features**:
  - Work timeline
  - Experience details
  - Achievements cards
- **Key Customizations**:
  - Lines 6-26: Experience array
  - Add/modify experience objects

### Education.jsx
- **Route**: `/education`
- **Features**:
  - Education timeline
  - Coursework display
  - Academic achievements
- **Key Customizations**:
  - Lines 6-26: Education array
  - Lines 104-111: Coursework
  - Lines 145-149: Achievements

### Certifications.jsx
- **Route**: `/certifications`
- **Features**:
  - Certificate cards
  - In-progress courses
  - Credential IDs
- **Key Customizations**:
  - Lines 5-41: Certifications array
  - Lines 127-132: In-progress courses

### Contact.jsx
- **Route**: `/contact`
- **Features**:
  - Contact form
  - Form validation
  - Success message
  - Contact info cards
- **Key Customizations**:
  - Lines 5-21: Contact info array
  - Lines 24-52: Form handling

---

## Global Files

### App.jsx
- Main application component
- Handles routing
- Wraps all pages

### main.jsx
- React entry point
- Mounts app to DOM

### index.css
- Global styles
- Color variables
- Animations
- Utility classes

### index.html
- HTML template
- Meta tags
- Font imports
- SEO setup

---

## Styling Approach

### Color Palette
```css
Primary Cyan: #00d4ff
Primary Blue: #0099ff
Dark Background: #0f0f23
Secondary BG: #1a1a2e
Tertiary BG: #16213e
Light Text: #e0e0e0
Medium Text: #a0a0a0
Dark Text: #606060
```

### Common Classes
- `.glass` - Glassmorphism effect
- `.btn-primary` - Primary button
- `.btn-secondary` - Secondary button
- `.gradient-text` - Gradient text effect
- `.section-title` - Section heading
- `.section-subtitle` - Section subheading

### Responsive Breakpoints
- **Desktop**: 1200px+
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

---

## Animation Patterns

### Framer Motion Usage

#### Page Load Animation
```jsx
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
viewport={{ once: true }}
```

#### Hover Effects
```jsx
whileHover={{ y: -10 }}
transition={{ duration: 0.3 }}
```

#### Stagger Animation
```jsx
variants={containerVariants}
initial="hidden"
animate="visible"
```

---

## Common Customizations

### Add a New Project
Edit `src/pages/Projects.jsx`:
```jsx
{
  id: 7,
  title: 'Your Project',
  description: 'Description here',
  technologies: ['Tech1', 'Tech2'],
  image: null,
  github: 'https://github.com/...',
  live: null
}
```

### Add a New Skill
Edit `src/pages/Skills.jsx`:
```jsx
{
  title: 'Category',
  icon: IconComponent,
  skills: ['Skill1', 'Skill2'],
  percentage: 85
}
```

### Add Experience
Edit `src/pages/Experience.jsx`:
```jsx
{
  date: 'Jan 2024 - Present',
  title: 'Job Title',
  company: 'Company',
  description: 'Details',
  isLeft: true/false
}
```

### Change Theme Color
Edit `src/index.css`:
```css
/* Find and replace */
#00d4ff  /* Primary color */
#0099ff  /* Secondary color */
```

---

## Build & Deploy Quick Commands

```bash
# Development
npm run dev

# Production
npm run build

# Deploy to Vercel
# Push to GitHub, connect Vercel

# Deploy to Netlify
npm run build
# Connect dist folder

# Deploy to GitHub Pages
npm run deploy
```

---

## Dependencies Reference

| Package | Purpose |
|---------|---------|
| react | UI library |
| react-dom | React renderer |
| react-router-dom | Routing |
| framer-motion | Animations |
| react-icons | Icons |
| emailjs-com | Email service |
| vite | Build tool |

---

## File Naming Convention

- **Components**: PascalCase (Header.jsx, Footer.jsx)
- **Pages**: PascalCase (Home.jsx, About.jsx)
- **Styles**: Same as component (Header.css)
- **Variables**: camelCase (myVariable)
- **Constants**: UPPER_CASE (MY_CONSTANT)

---

## Useful Tips

1. **Hot Reload**: Changes save instantly in dev mode
2. **Component Reusability**: Use SkillCard, ProjectCard, TimelineItem
3. **Responsive Testing**: Use Chrome DevTools
4. **Performance**: Check bundle with `npm run build`
5. **Animations**: Adjust transition duration in component files

---

## Environment Variables

Create `.env` file:
```
VITE_EMAILJS_SERVICE_ID=your_id
VITE_EMAILJS_TEMPLATE_ID=your_id
VITE_EMAILJS_PUBLIC_KEY=your_key
```

Access in code:
```jsx
import.meta.env.VITE_EMAILJS_SERVICE_ID
```

---

## Debugging Tips

1. **Browser DevTools**: F12 for console/errors
2. **React DevTools**: Install Chrome extension
3. **Network Tab**: Check asset loading
4. **Performance Tab**: Check animation performance
5. **Console**: Check for JavaScript errors

---

## Mobile Testing

Test these breakpoints:
- 320px (iPhone SE)
- 375px (iPhone 12)
- 768px (iPad)
- 1024px (iPad Pro)
- 1440px (Desktop)

---

## Performance Optimization

1. **Images**: Compress before adding
2. **Bundle**: Keep under 200KB
3. **Animations**: Use will-change sparingly
4. **Code Splitting**: Let Vite handle it
5. **Dependencies**: Update quarterly

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port 3000 in use | `npm run dev -- --port 3001` |
| Module not found | `npm install` |
| Build errors | Clear `.vite` folder |
| Styles not loading | Check CSS import paths |
| Animations lag | Reduce animation complexity |

---

## Resources

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Framer Motion](https://www.framer.com/motion/)
- [React Router](https://reactrouter.com)
- [MDN Web Docs](https://developer.mozilla.org)

---

Happy Coding! 🚀
