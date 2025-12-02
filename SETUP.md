# Reddit Lite - Complete Setup Guide

This guide will walk you through setting up the Reddit Lite application from scratch.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Development](#development)
4. [Testing](#testing)
5. [Deployment](#deployment)
6. [Troubleshooting](#troubleshooting)

## Prerequisites

### Required Software
- **Node.js**: Version 18 or higher ([Download](https://nodejs.org/))
- **Git**: For version control ([Download](https://git-scm.com/))
- **Code Editor**: VS Code recommended ([Download](https://code.visualstudio.com/))

### Optional Tools
- **GitHub Desktop**: GUI for Git ([Download](https://desktop.github.com/))
- **Postman**: For API testing ([Download](https://www.postman.com/))

### Check Your Setup
```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show 9.x.x or higher
git --version   # Should show 2.x.x or higher
```

## Installation

### Step 1: Clone or Download the Project
```bash
# If you have Git
git clone https://github.com/yourusername/reddit-lite.git
cd reddit-lite

# Or download as ZIP from GitHub and extract
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages:
- React and React DOM
- Redux Toolkit
- Vite (build tool)
- Testing libraries
- And more...

### Step 3: Verify Installation
```bash
npm run dev
```

You should see:
```
VITE v5.x.x ready in xxx ms
➜ Local: http://localhost:5173/
```

Open `http://localhost:5173/` in your browser.

## Development

### Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate test coverage report
npm run test:coverage

# Run end-to-end tests
npm run test:e2e

# Run linter
npm run lint

# Format code
npm run format
```

### Project Structure Explained

```
reddit-app/
├── src/
│   ├── api/                    # API integration
│   │   └── reddit.js          # Reddit API calls with rate limiting
│   │
│   ├── app/                    # Redux configuration
│   │   └── store.js           # Redux store setup
│   │
│   ├── components/             # React components
│   │   ├── Header/            # Top navigation
│   │   ├── SearchBar/         # Search input
│   │   ├── Filters/           # Sort and subreddit filters
│   │   ├── Post/              # Individual post card
│   │   ├── PostDetail/        # Post detail modal
│   │   ├── Skeleton/          # Loading states
│   │   └── ErrorBoundary/     # Error handling
│   │
│   ├── features/              # Redux slices
│   │   └── reddit/
│   │       └── redditSlice.js # Reddit state management
│   │
│   ├── styles/                # Global styles
│   │   └── App.css           # Main stylesheet
│   │
│   ├── utils/                 # Helper functions
│   │   └── helpers.js        # Utility functions
│   │
│   ├── App.jsx                # Main app component
│   └── main.jsx               # Entry point
│
├── public/                    # Static assets
├── tests/                     # Test files
├── index.html                 # HTML template
└── package.json              # Dependencies and scripts
```

### Making Changes

1. **Edit components** in `src/components/`
2. **Modify styles** in component `.module.css` files
3. **Update state logic** in `src/features/reddit/redditSlice.js`
4. **Add API functions** in `src/api/reddit.js`

### Hot Module Replacement (HMR)
When you save a file, the changes appear instantly in the browser without a full reload!

### Dark Mode
Toggle dark mode using the button in the header. The preference persists across sessions.

## Testing

### Unit Tests

Run all tests:
```bash
npm test
```

Run specific test file:
```bash
npm test -- Post.test.jsx
```

Watch mode (tests run on file changes):
```bash
npm run test:watch
```

Generate coverage report:
```bash
npm run test:coverage
```

Coverage report will be in `coverage/` directory.

### End-to-End Tests

1. **Start the dev server** (in one terminal):
   ```bash
   npm run dev
   ```

2. **Run E2E tests** (in another terminal):
   ```bash
   npm run test:e2e
   ```

### Writing Tests

Create test files next to components:
```
Component.jsx
Component.module.css
Component.test.jsx  ← Test file
```

Example test:
```javascript
import { render, screen } from '@testing-library/react';
import Component from './Component';

test('renders component', () => {
  render(<Component />);
  expect(screen.getByText(/expected text/i)).toBeInTheDocument();
});
```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy to Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://www.netlify.com/)
3. Click "Add new site" → "Import an existing project"
4. Connect GitHub and select repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Click "Deploy site"

## Troubleshooting

### Common Issues

#### Port 5173 is already in use
```bash
# Kill the process using the port
npx kill-port 5173

# Or use a different port
npm run dev -- --port 3000
```

#### Module not found errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### Tests failing
```bash
# Update test snapshots
npm test -- -u

# Clear Jest cache
npx jest --clearCache
```

#### Build fails
```bash
# Check Node version
node --version  # Should be 18+

# Clean and rebuild
rm -rf dist
npm run build
```

### Reddit API Rate Limiting

The app implements rate limiting (10 requests/minute). If you see errors:
- Wait a minute before retrying
- The app automatically throttles requests
- Consider caching in development

### Performance Issues

If the app is slow:
1. Check browser console for errors
2. Run Lighthouse audit: DevTools → Lighthouse
3. Check Network tab for slow requests
4. Clear browser cache

### Getting Help

- **GitHub Issues**: Report bugs and request features
- **Discussions**: Ask questions and share ideas
- **Stack Overflow**: Search for similar issues
- **React Docs**: [react.dev](https://react.dev)
- **Redux Docs**: [redux-toolkit.js.org](https://redux-toolkit.js.org)

## Additional Resources

### Learning Resources
- [React Tutorial](https://react.dev/learn)
- [Redux Essentials](https://redux.js.org/tutorials/essentials/part-1-overview-concepts)
- [Modern JavaScript](https://javascript.info/)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)

### Tools
- [React DevTools](https://react.dev/learn/react-developer-tools)
- [Redux DevTools](https://github.com/reduxjs/redux-devtools)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

### Reddit API
- [JSON API](https://www.reddit.com/dev/api/)
- [API Documentation](https://www.reddit.com/dev/api/)

## Next Steps

1. ✅ Set up the project (you're done with this!)
2. ⚡ Start developing features
3. 🧪 Write tests for your features
4. 🚀 Deploy to Netlify or Vercel
5. 📝 Update documentation
6. 🎉 Share your project!

---

Happy coding! If you found this helpful, please ⭐ star the repository on GitHub!
