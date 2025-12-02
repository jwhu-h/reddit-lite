# Deployment Guide

This guide will help you deploy your Reddit Lite application to various platforms.

## Prerequisites

- A GitHub account
- Your application code pushed to a GitHub repository
- Node.js 18+ installed locally

## Option 1: Deploy to Netlify (Recommended)

### Step 1: Create a Netlify Account
1. Go to [netlify.com](https://www.netlify.com/)
2. Sign up with your GitHub account

### Step 2: Deploy Your Site
1. Click "Add new site" → "Import an existing project"
2. Connect to GitHub and select your repository
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Click "Deploy site"

### Step 3: Configure CI/CD (Optional)
The GitHub Actions workflow is already configured. To enable it:
1. Go to your Netlify site settings
2. Copy your Site ID and create a new API token
3. In GitHub, go to Settings → Secrets → Actions
4. Add secrets:
   - `NETLIFY_AUTH_TOKEN`: Your Netlify personal access token
   - `NETLIFY_SITE_ID`: Your site ID

### Step 4: Custom Domain (Optional)
1. Purchase a domain from Namecheap, Google Domains, etc.
2. In Netlify: Site settings → Domain management → Add custom domain
3. Follow instructions to configure DNS

## Option 2: Deploy to Vercel

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Deploy
```bash
cd reddit-app
vercel
```

Follow the prompts to link your project and deploy.

### Step 3: Production Deployment
```bash
vercel --prod
```

## Option 3: Deploy to GitHub Pages

### Step 1: Update package.json
Add to your `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/reddit-lite"
}
```

### Step 2: Install gh-pages
```bash
npm install --save-dev gh-pages
```

### Step 3: Deploy
```bash
npm run deploy
```

## Environment Variables

If you need environment variables:

### For Netlify:
- Go to Site settings → Environment variables
- Add your variables

### For Vercel:
```bash
vercel env add VARIABLE_NAME
```

## Monitoring and Analytics

### Lighthouse Audits
Run locally:
```bash
npm run build
npm run preview
# In another terminal:
lighthouse http://localhost:4173 --view
```

### Performance Monitoring
Consider adding:
- Google Analytics
- Sentry for error tracking
- LogRocket for session replay

## Troubleshooting

### Build Fails
- Check Node version: `node --version` (should be 18+)
- Clear cache: `rm -rf node_modules package-lock.json && npm install`
- Check build logs for specific errors

### Site Not Loading
- Check that `dist` folder was created
- Verify `_redirects` or `netlify.toml` is configured
- Check browser console for errors

### API Rate Limiting
- Reddit API limits: 10 requests/minute
- Consider implementing caching
- Add request debouncing

## Best Practices

1. **Always test locally first**
   ```bash
   npm run build
   npm run preview
   ```

2. **Use environment variables** for sensitive data

3. **Enable HTTPS** (automatic on Netlify/Vercel)

4. **Set up monitoring** to catch issues early

5. **Regular updates**: Keep dependencies updated
   ```bash
   npm update
   npm audit fix
   ```

## Support

For deployment issues:
- Netlify: https://docs.netlify.com/
- Vercel: https://vercel.com/docs
- GitHub Pages: https://docs.github.com/en/pages

For application issues:
- Check GitHub Issues
- Review console errors
- Test in different browsers
