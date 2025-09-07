# 🚀 Deployment Guide

This guide will help you deploy your terminal portfolio to various platforms.

## 📋 Pre-deployment Checklist

### 1. Update Personal Information
- [ ] Edit `src/data/personal.json` with your information
- [ ] Edit `src/data/skills.json` with your skills
- [ ] Edit `src/data/projects.json` with your projects
- [ ] Add your resume PDF to `public/resume/`
- [ ] Add project images to `public/projects/`

### 2. Update Metadata
- [ ] Update domain in `src/app/sitemap.ts`
- [ ] Update domain in `src/app/robots.ts`
- [ ] Update structured data in `src/app/layout.tsx`
- [ ] Update social media links in personal data

### 3. Test Everything
```bash
# Run development server
npm run dev

# Test all commands in the terminal
# Build for production
npm run build

# Test production build locally
npm start
```

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

#### Steps:
1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio-terminal.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "New Project"
   - Import your repository
   - Configure project settings:
     - Framework Preset: Next.js
     - Build Command: `npm run build`
     - Output Directory: `.next`
   - Click "Deploy"

3. **Custom Domain (Optional)**
   - Go to your project dashboard
   - Click "Settings" → "Domains"
   - Add your custom domain
   - Update DNS records as instructed

#### Environment Variables:
No environment variables needed for basic deployment.

### Option 2: Netlify

#### Steps:
1. **Build the project**
   ```bash
   npm run build
   npm run export  # If using static export
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop your `out` folder (if using static export)
   - Or connect your GitHub repository

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`

### Option 3: GitHub Pages

For static deployment only.

#### Steps:
1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "scripts": {
       "deploy": "gh-pages -d out"
     }
   }
   ```

3. **Configure Next.js for static export**
   ```javascript
   // next.config.js
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: 'export',
     trailingSlash: true,
     images: {
       unoptimized: true
     }
   }
   
   module.exports = nextConfig
   ```

4. **Deploy**
   ```bash
   npm run build
   npm run deploy
   ```

### Option 4: Docker

#### Dockerfile:
```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

#### Deploy with Docker:
```bash
# Build image
docker build -t portfolio-terminal .

# Run container
docker run -p 3000:3000 portfolio-terminal
```

## 🔧 Performance Optimization

### 1. Image Optimization
- Use WebP format for images
- Compress images before adding to `public/projects/`
- Use appropriate image sizes (recommended: 1200x800px)

### 2. Bundle Analysis
```bash
# Analyze bundle size
npm install --save-dev @next/bundle-analyzer

# Add to next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer(nextConfig)

# Run analysis
ANALYZE=true npm run build
```

### 3. Lighthouse Optimization
- Test with Google Lighthouse
- Optimize Core Web Vitals
- Ensure accessibility compliance

## 🔍 SEO Optimization

### 1. Update Metadata
- Customize meta tags in `src/app/layout.tsx`
- Add Open Graph images
- Update structured data

### 2. Sitemap & Robots
- Update domain in `sitemap.ts` and `robots.ts`
- Submit sitemap to Google Search Console

### 3. Analytics (Optional)
Add Google Analytics or other tracking:

```javascript
// src/app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `
        }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
```

## 🐛 Troubleshooting

### Common Issues:

1. **Build Fails**
   - Check TypeScript errors: `npm run type-check`
   - Check ESLint errors: `npm run lint`

2. **Images Not Loading**
   - Ensure images are in `public/` directory
   - Check file paths in JSON data files

3. **Fonts Not Loading**
   - Verify Google Fonts imports in `layout.tsx`
   - Check font fallbacks in CSS

4. **Performance Issues**
   - Enable compression in deployment platform
   - Optimize images and reduce bundle size
   - Use CDN for static assets

## 📞 Support

If you encounter issues:
1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Review deployment platform specific guides
3. Check browser console for errors
4. Verify all file paths and imports

## 🎉 Post-Deployment

After successful deployment:
- [ ] Test all commands work correctly
- [ ] Verify responsive design on mobile
- [ ] Test theme switching
- [ ] Check auto-completion functionality
- [ ] Verify all links work
- [ ] Test download functionality for resume
- [ ] Submit to search engines
- [ ] Share your awesome terminal portfolio! 🚀
