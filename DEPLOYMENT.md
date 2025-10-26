# Deployment Guide

## Build Successfully Created! ✅

Your production build is ready in the `dist` folder.

## Deployment Options

### Option 1: Deploy to Vercel (Recommended - Easiest)

#### Prerequisites:
- GitHub account
- Git installed

#### Steps:

1. **Initialize Git (if not already done)**:
   ```bash
   cd "d:\Rahul PC Files\AI Career Guidance\project"
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Create GitHub Repository**:
   - Go to https://github.com/new
   - Create a new repository
   - Push your code:
   ```bash
   git remote add origin https://github.com/yourusername/ai-career-guidance.git
   git push -u origin main
   ```

3. **Deploy to Vercel**:
   - Visit https://vercel.com
   - Sign up with GitHub
   - Click "Import Project"
   - Select your repository
   - Add environment variable:
     - Name: `VITE_RAPIDAPI_KEY`
     - Value: Your RapidAPI key
   - Click "Deploy"

Your app will be live at: `https://your-app-name.vercel.app`

### Option 2: Deploy to Netlify

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy**:
   ```bash
   cd "d:\Rahul PC Files\AI Career Guidance\project"
   netlify deploy --prod --dir=dist
   ```

3. **Add Environment Variable**:
   - Go to Netlify dashboard
   - Site settings > Environment variables
   - Add `VITE_RAPIDAPI_KEY`

### Option 3: Deploy to GitHub Pages

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add scripts to package.json**:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Deploy**:
   ```bash
   npm run deploy
   ```

### Option 4: Traditional Web Hosting

1. **Upload dist folder** to your web host:
   - Upload all files from `dist` folder
   - Configure environment variables on your host
   - Set redirect rules for SPA routing

## Important: Environment Variables

For production deployment, you MUST set the `VITE_RAPIDAPI_KEY` environment variable:

**Vercel/Netlify**: Add in the dashboard under "Environment Variables"

**Environment Variable Name**: `VITE_RAPIDAPI_KEY`

## Build Output

- Location: `dist` folder
- Files: 
  - `index.html` - Entry point
  - `assets/` - Compiled JavaScript and CSS

## Testing Production Build Locally

Test the production build before deploying:

```bash
npm run preview
```

This will serve the production build locally so you can test it.

## Troubleshooting

### Issue: API Key Not Working After Deployment
**Solution**: Make sure you've added the environment variable in your hosting platform's dashboard.

### Issue: 404 on Page Refresh
**Solution**: Configure redirects to serve `index.html` for all routes (SPA routing).

### Issue: Build Fails
**Solution**: 
- Check for TypeScript errors
- Ensure all dependencies are listed in package.json
- Run `npm run build` locally to test

## Next Steps After Deployment

1. ✅ Set up environment variables
2. ✅ Test all features (Job Recommendations, Dashboard)
3. ✅ Monitor API usage on RapidAPI dashboard
4. ✅ Set up custom domain (optional)

