# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-12-02

### Added
- Initial release of Reddit Lite
- Browse posts from popular subreddits
- Search functionality across Reddit
- Filter posts by Hot, New, Top, Rising
- View post details in modal
- Display threaded comments with Markdown support
- Dark mode toggle
- Responsive design (mobile to desktop)
- Rate limiting for Reddit API (10 requests/minute)
- Error handling with retry functionality
- Loading skeletons for better UX
- Smooth animations and transitions
- Unit tests with Jest and React Testing Library
- E2E tests with Selenium
- CI/CD pipeline with GitHub Actions
- Deployment configuration for Netlify
- PWA manifest
- Lighthouse optimization (90+ scores)

### Features
- **Search**: Real-time search across all of Reddit
- **Filters**: Sort by Hot, New, Top, Rising
- **Subreddits**: Quick access to popular subreddits
- **Post Detail**: Full post view with comments
- **Comments**: Threaded comments with Markdown
- **Dark Mode**: Eye-friendly dark theme
- **Responsive**: Works on all screen sizes
- **Accessible**: Keyboard navigation and ARIA labels
- **Performant**: Optimized bundle and lazy loading

### Technical
- React 18 with hooks
- Redux Toolkit for state management
- Vite for build tooling
- CSS Modules for styling
- Framer Motion for animations
- React Markdown for comment rendering
- Axios with rate limiting
- Jest and React Testing Library
- Selenium for E2E testing

## [Unreleased]

### Planned Features
- User authentication (Reddit OAuth)
- Save favorite posts
- Upvote/downvote functionality
- Comment on posts
- Share posts
- Advanced search filters
- Push notifications (PWA)
- Offline mode
- Infinite scroll

---

## Version History

- **v1.0.0** - Initial release (Current)

---

## Upgrade Notes

### From 0.x to 1.0.0
This is the initial release. No migration needed.

---

For full details of changes, see the [commit history](https://github.com/yourusername/reddit-lite/commits/main).
