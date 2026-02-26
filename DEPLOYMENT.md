# 🚀 Deployment Guide - BharatVerse

## Local Development

### Prerequisites
- Node.js v14+ installed
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Setup Steps

1. **Navigate to project directory**
```bash
cd indian-heritage-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:5173
```

## Production Build

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Deployment Options

### Option 1: Netlify (Recommended)

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Build the project**
```bash
npm run build
```

3. **Deploy**
```bash
netlify deploy --prod --dir=dist
```

Or use Netlify's drag-and-drop interface:
- Go to https://app.netlify.com/drop
- Drag the `dist` folder
- Your site is live!

### Option 2: Vercel

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
vercel
```

Or use Vercel's GitHub integration:
- Push code to GitHub
- Import project in Vercel dashboard
- Automatic deployments on push

### Option 3: GitHub Pages

1. **Install gh-pages**
```bash
npm install --save-dev gh-pages
```

2. **Add to package.json**
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/indian-heritage-app"
}
```

3. **Deploy**
```bash
npm run deploy
```

### Option 4: Firebase Hosting

1. **Install Firebase CLI**
```bash
npm install -g firebase-tools
```

2. **Login to Firebase**
```bash
firebase login
```

3. **Initialize Firebase**
```bash
firebase init hosting
```

4. **Build and deploy**
```bash
npm run build
firebase deploy
```

## Environment Configuration

### Vite Configuration (vite.config.js)

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/', // Change for subdirectory deployment
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser'
  }
})
```

## Post-Deployment Checklist

### ✅ Functionality Testing
- [ ] All pages load correctly
- [ ] Navigation works
- [ ] Login/Signup functional
- [ ] Monument images load
- [ ] Virtual tour videos play
- [ ] Chat feature works
- [ ] Admin panel accessible
- [ ] Discussion forum works
- [ ] Search and filters work
- [ ] Responsive on mobile

### ✅ Performance Testing
- [ ] Page load time < 3 seconds
- [ ] Images optimized
- [ ] No console errors
- [ ] Smooth animations
- [ ] Fast navigation

### ✅ Browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers

### ✅ Security
- [ ] No exposed credentials
- [ ] HTTPS enabled
- [ ] Input validation working
- [ ] Protected routes secure

## Optimization Tips

### Image Optimization
- Use WebP format for better compression
- Implement lazy loading
- Use CDN for images
- Compress images before upload

### Performance
- Enable gzip compression
- Use CDN for static assets
- Implement code splitting
- Add service worker for PWA

### SEO
- Add meta tags
- Create sitemap.xml
- Add robots.txt
- Implement Open Graph tags

## Custom Domain Setup

### Netlify
1. Go to Domain Settings
2. Add custom domain
3. Configure DNS records
4. Enable HTTPS

### Vercel
1. Go to Project Settings
2. Add domain
3. Configure DNS
4. Automatic HTTPS

## Monitoring & Analytics

### Add Google Analytics

1. **Get tracking ID** from Google Analytics

2. **Add to index.html**
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Routes Not Working (404)
- Add `_redirects` file for Netlify:
```
/*    /index.html   200
```
- Add `vercel.json` for Vercel:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

### Images Not Loading
- Check image URLs are accessible
- Verify CORS settings
- Use absolute URLs
- Check network tab for errors

## Continuous Deployment

### GitHub Actions (Example)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
    
    - name: Install dependencies
      run: npm install
    
    - name: Build
      run: npm run build
    
    - name: Deploy
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

## Backup & Maintenance

### Regular Backups
- Export monument data
- Backup user discussions
- Save configuration files
- Version control with Git

### Updates
- Keep dependencies updated
- Monitor security vulnerabilities
- Test before deploying updates
- Maintain changelog

## Support & Resources

### Documentation
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [React Router](https://reactrouter.com/)

### Deployment Platforms
- [Netlify Docs](https://docs.netlify.com/)
- [Vercel Docs](https://vercel.com/docs)
- [Firebase Docs](https://firebase.google.com/docs)

## Cost Estimation

### Free Tier Options
- **Netlify**: 100GB bandwidth/month
- **Vercel**: 100GB bandwidth/month
- **GitHub Pages**: Unlimited for public repos
- **Firebase**: 10GB storage, 360MB/day downloads

### Paid Plans (if needed)
- **Netlify Pro**: $19/month
- **Vercel Pro**: $20/month
- **Firebase Blaze**: Pay as you go

## Final Notes

- Always test in production-like environment before deploying
- Keep backups of important data
- Monitor application performance
- Collect user feedback
- Plan for scalability

---

**Your BharatVerse app is ready to share with the world! 🌍**
