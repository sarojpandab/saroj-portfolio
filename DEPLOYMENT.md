# 🚀 Deployment Guide

Complete guide to deploy your Saroj Pandab Portfolio to various platforms.

## 📋 Pre-Deployment Checklist

- [ ] All personal information updated
- [ ] Links are working (GitHub, LinkedIn, etc.)
- [ ] Contact form configured (if using email service)
- [ ] Images optimized and added
- [ ] Build tested locally: `npm run build`
- [ ] No console errors or warnings
- [ ] Mobile responsiveness verified
- [ ] SEO meta tags updated

## 1️⃣ Vercel Deployment (Recommended)

### Why Vercel?
- Free hosting
- Automatic deployments from GitHub
- Great performance
- Easy rollbacks
- Built-in analytics

### Steps:

1. **Prepare Your Code**
   ```bash
   npm run build
   ```

2. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Portfolio ready for deployment"
   git push origin main
   ```

3. **Connect to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Click "Import Git Repository"
   - Select your GitHub repository
   - Click "Import"

4. **Configure Project**
   - Framework: Select "Vite"
   - Build Command: Leave default (auto-detected)
   - Output Directory: Leave default (`dist`)
   - Environment Variables: None needed for basic setup

5. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Your site is now live!

6. **Custom Domain** (Optional)
   - Go to Project Settings → Domains
   - Add your custom domain
   - Update DNS settings at your domain provider

### Enable Auto-Deployment:
Vercel automatically deploys on every push to main branch!

## 2️⃣ Netlify Deployment

### Why Netlify?
- Free tier with good features
- Easy continuous deployment
- Built-in form handling
- Good performance
- Simple rollback

### Steps:

1. **Prepare Your Code**
   ```bash
   npm run build
   ```

2. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Portfolio ready for Netlify"
   git push origin main
   ```

3. **Connect to Netlify**
   - Visit [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select GitHub
   - Authorize Netlify
   - Select your repository

4. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

5. **Wait for Deployment**
   - Netlify will build and deploy automatically
   - You'll get a live URL like `*.netlify.app`

6. **Custom Domain** (Optional)
   - Go to Site Settings → Domain Management
   - Click "Add custom domain"
   - Follow DNS setup instructions

### Enable Branch Previews:
Get preview URLs for every pull request!
- Go to Site Settings → Build & Deploy
- Enable "Deploy previews"

## 3️⃣ GitHub Pages Deployment

### Why GitHub Pages?
- Free hosting directly from GitHub
- Simple setup for repositories
- Good for portfolios
- No external dependencies

### Steps:

1. **Update vite.config.js**
   ```javascript
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'

   export default defineConfig({
     base: '/your-repo-name/',
     plugins: [react()],
     // ... rest of config
   })
   ```

2. **Install gh-pages package**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/your-repo-name",
     "scripts": {
       "dev": "vite",
       "build": "vite build",
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to Repository Settings
   - Navigate to Pages section
   - Select `gh-pages` branch
   - Save

6. **Access Your Site**
   - Visit `https://yourusername.github.io/your-repo-name`

## 4️⃣ Self-Hosted (VPS)

### Using DigitalOcean

1. **Create Droplet**
   - Choose Ubuntu 22.04
   - Select appropriate size
   - Add SSH key

2. **SSH into Server**
   ```bash
   ssh root@your_ip_address
   ```

3. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

4. **Clone Repository**
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   npm install
   ```

5. **Build Project**
   ```bash
   npm run build
   ```

6. **Install Nginx**
   ```bash
   sudo apt-get install nginx
   ```

7. **Configure Nginx**
   ```bash
   sudo nano /etc/nginx/sites-available/default
   ```

   Add:
   ```nginx
   server {
       listen 80 default_server;
       server_name _;

       location / {
           root /root/portfolio/dist;
           try_files $uri $uri/ /index.html;
       }
   }
   ```

8. **Restart Nginx**
   ```bash
   sudo systemctl restart nginx
   ```

## 5️⃣ AWS Amplify

### Steps:

1. **Connect GitHub Repository**
   - Go to AWS Amplify
   - Click "New app" → "Host web app"
   - Select GitHub
   - Authorize and select your repository

2. **Configure Build Settings**
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`

3. **Deploy**
   - Click "Save and deploy"
   - Wait for build to complete

4. **Custom Domain**
   - Go to Domain management
   - Add your custom domain
   - Update DNS records

## 6️⃣ CloudFlare Pages

### Why CloudFlare?
- Excellent performance
- Free SSL
- Great CDN
- Easy to use

### Steps:

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Connect CloudFlare**
   - Go to [pages.cloudflare.com](https://pages.cloudflare.com)
   - Click "Create a project"
   - Select GitHub
   - Choose your repository

3. **Configure Build**
   - Build command: `npm run build`
   - Build output: `dist`
   - Environment: Add NODE_VERSION=18

4. **Deploy**
   - Click "Save and Deploy"
   - Your site is live!

## 📊 Performance Optimization

After deployment, optimize performance:

1. **Lighthouse Score**
   - Run Chrome Lighthouse audit
   - Aim for 90+ score

2. **Image Optimization**
   - Compress images
   - Use modern formats (WebP)
   - Add responsive images

3. **Code Splitting**
   - Vite handles this automatically
   - Check bundle size: `npm run build`

4. **Caching**
   - Most platforms handle this
   - Set cache headers in config

## 🔐 Security Checklist

- [ ] Enable HTTPS (automatic on most platforms)
- [ ] Update dependencies: `npm update`
- [ ] No sensitive data in code
- [ ] Use environment variables for API keys
- [ ] Enable Content Security Policy
- [ ] Test for vulnerabilities

## 🚨 Troubleshooting Deployment

### Blank Page After Deploy
- Check build output folder: `dist/index.html`
- Verify base URL in vite.config.js
- Check browser console for errors

### CSS/JS Not Loading
- Clear browser cache
- Check file paths
- Verify publicPath/base setting

### Form Not Working
- Verify email service is configured
- Check EmailJS credentials
- Test in development first

### 404 Errors
- Enable SPA routing (most platforms do this)
- Check redirects in _redirects file

## ✅ Post-Deployment

1. **Test Everything**
   - Click all links
   - Test contact form
   - Check responsiveness on mobile
   - Test navigation

2. **Monitor Performance**
   - Check analytics
   - Monitor error logs
   - Track user engagement

3. **Keep Updated**
   - Regular content updates
   - Security patches
   - Dependency updates (quarterly)

4. **Backup**
   - GitHub is your backup
   - Tag releases for major versions

## 🎯 Recommended Setup

For best experience:
- **Primary**: Vercel or Netlify
- **CDN**: CloudFlare (optional)
- **Monitoring**: Built-in platform analytics
- **Custom Domain**: Get one at Namecheap or GoDaddy

## 📞 Support

Encountering issues?
- Check platform documentation
- Review error logs
- Ask on community forums
- Check GitHub Issues

---

Your portfolio is now deployed and ready to impress! 🎉
