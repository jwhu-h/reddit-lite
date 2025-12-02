# Reddit Lite - A Reddit Client Application

A modern, responsive Reddit client built with React and Redux that allows users to browse, search, and explore Reddit content with a beautiful, intuitive interface.

## 🎯 Live Demo

[View Live Application](#) (Add your deployed URL here)

## 📱 Wireframes

### Mobile View
```
┌─────────────────┐
│   Reddit Lite   │
│  [Search Bar]   │
├─────────────────┤
│ [Filter Chips]  │
├─────────────────┤
│ ┌─────────────┐ │
│ │   Post 1    │ │
│ │   [Image]   │ │
│ │   Title     │ │
│ │   💬 12 👍 45│ │
│ └─────────────┘ │
│ ┌─────────────┐ │
│ │   Post 2    │ │
│ └─────────────┘ │
└─────────────────┘
```

### Desktop View
```
┌───────────────────────────────────────────────────┐
│              Reddit Lite                          │
│           [Search Bar]  [Dark Mode Toggle]        │
├────────────┬──────────────────────────────────────┤
│  Filters   │         Posts Feed                   │
│            │  ┌────────────────────────────────┐  │
│ □ Hot      │  │ Post Title                     │  │
│ □ New      │  │ [Post Image/Thumbnail]         │  │
│ □ Top      │  │ Posted by u/user • 2h ago      │  │
│ □ Rising   │  │ 💬 45 comments 👍 1.2k         │  │
│            │  └────────────────────────────────┘  │
│ Subreddits │                                      │
│ □ All      │  ┌────────────────────────────────┐  │
│ □ Popular  │  │ Another Post                   │  │
│ □ Gaming   │  └────────────────────────────────┘  │
└────────────┴──────────────────────────────────────┘
```

### Post Detail Modal
```
┌─────────────────────────────────────┐
│  ✕                                  │
│  Post Title                         │
│  Posted by u/username • 2h ago      │
│                                     │
│  [Post Image or Content]            │
│                                     │
│  Post text content here...          │
│                                     │
│  💬 45 comments 👍 1.2k ⬆️          │
│                                     │
│  ───────────────────────────────    │
│  Comments:                          │
│  ┌──────────────────────────────┐  │
│  │ u/commenter1 • 1h ago        │  │
│  │ Comment text...              │  │
│  │ 👍 23                        │  │
│  └──────────────────────────────┘  │
└─────────────────────────────────────┘
```

## 🚀 Technologies Used

### Core
- **React 18** - UI library
- **Redux Toolkit** - State management
- **React Router v6** - Client-side routing

### Styling
- **CSS3** - Styling with CSS Grid and Flexbox
- **CSS Modules** - Scoped styling
- **Framer Motion** - Animations and transitions

### API & Data
- **Reddit JSON API** - Data source
- **Axios** - HTTP client

### Testing
- **Jest** - Unit testing framework
- **React Testing Library** - Component testing
- **Selenium WebDriver** - End-to-end testing

### Development & Deployment
- **Vite** - Build tool and dev server
- **Git & GitHub** - Version control
- **Netlify/Vercel** - Hosting

## ✨ Features

- ✅ Browse Reddit posts from popular subreddits
- ✅ Search for posts across Reddit
- ✅ Filter by Hot, New, Top, Rising
- ✅ View post details and comments in modal
- ✅ Responsive design (mobile to desktop)
- ✅ Dark mode toggle
- ✅ Smooth animations and transitions
- ✅ Error handling with retry functionality
- ✅ Rate limit handling (10 queries/min)
- ✅ Markdown support in comments
- ✅ 90+ Lighthouse scores

## 🛠️ Installation & Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/reddit-lite.git
cd reddit-lite
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage report
- `npm run test:e2e` - Run end-to-end tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## 📁 Project Structure

```
reddit-lite/
├── public/
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── api/
│   │   └── reddit.js
│   ├── app/
│   │   └── store.js
│   ├── components/
│   │   ├── Header/
│   │   ├── Post/
│   │   ├── PostDetail/
│   │   ├── SearchBar/
│   │   ├── Filters/
│   │   └── ErrorBoundary/
│   ├── features/
│   │   └── reddit/
│   │       └── redditSlice.js
│   ├── styles/
│   │   └── App.css
│   ├── utils/
│   │   └── helpers.js
│   ├── App.jsx
│   └── main.jsx
├── tests/
│   ├── unit/
│   └── e2e/
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Deployment

### Netlify (Recommended)
1. Connect your GitHub repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

## 🔮 Future Work

- [ ] User authentication
- [ ] Save favorite posts
- [ ] Upvote/downvote functionality
- [ ] Comment posting
- [ ] Share posts
- [ ] Advanced search filters
- [ ] Push notifications (PWA)
- [ ] Offline mode

## 📝 License

MIT License

---

Built with ❤️ using React and Redux
