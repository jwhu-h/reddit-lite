# Contributing to Reddit Lite

Thank you for your interest in contributing to Reddit Lite! This document provides guidelines for contributing to the project.

## Getting Started

1. **Fork the repository**
   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/yourusername/reddit-lite.git
   cd reddit-lite
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Running the Development Server
```bash
npm run dev
```

### Running Tests
```bash
# Unit tests
npm test

# Watch mode
npm run test:watch

# Coverage
npm run test:coverage

# E2E tests (make sure dev server is running)
npm run test:e2e
```

### Linting and Formatting
```bash
# Run ESLint
npm run lint

# Format with Prettier
npm run format
```

## Code Style

- Use ES6+ features
- Follow the existing code style
- Use functional components with hooks
- Write clear, descriptive variable names
- Add comments for complex logic
- Keep components small and focused

### React Best Practices
- Use `useState` and `useEffect` appropriately
- Memoize expensive calculations with `useMemo`
- Use `useCallback` for event handlers passed to children
- Extract reusable logic into custom hooks
- Keep components pure when possible

### Redux Best Practices
- Use Redux Toolkit's `createSlice`
- Use `createAsyncThunk` for API calls
- Keep reducers pure
- Normalize state shape
- Use selectors for derived data

## Testing Guidelines

### Unit Tests
- Test component rendering
- Test user interactions
- Test Redux actions and reducers
- Aim for 70%+ code coverage

### E2E Tests
- Test critical user flows
- Test across different screen sizes
- Test error states
- Test loading states

## Commit Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```bash
# Format
<type>(<scope>): <subject>

# Examples
feat(search): add autocomplete functionality
fix(post): resolve image loading issue
docs(readme): update installation instructions
style(header): improve responsive layout
refactor(api): simplify rate limiting logic
test(post): add missing unit tests
chore(deps): update dependencies
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

## Pull Request Process

1. **Update your fork**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run all tests**
   ```bash
   npm test
   npm run lint
   ```

3. **Push your changes**
   ```bash
   git push origin feature/your-feature-name
   ```

4. **Create a Pull Request**
   - Provide a clear title and description
   - Reference any related issues
   - Include screenshots for UI changes
   - Ensure all checks pass

5. **Code Review**
   - Address reviewer feedback
   - Keep the PR focused and small
   - Be responsive to comments

## Issue Guidelines

### Reporting Bugs
- Use the bug report template
- Include steps to reproduce
- Provide error messages and screenshots
- Specify your environment (browser, OS, etc.)

### Feature Requests
- Use the feature request template
- Explain the use case
- Describe expected behavior
- Provide mockups if applicable

## Project Structure

```
reddit-app/
├── src/
│   ├── api/          # API integration
│   ├── app/          # Redux store
│   ├── components/   # React components
│   ├── features/     # Redux slices
│   ├── styles/       # Global styles
│   └── utils/        # Helper functions
├── tests/
│   ├── unit/         # Unit tests
│   └── e2e/          # E2E tests
└── public/           # Static assets
```

## Performance Guidelines

- Lazy load components when appropriate
- Optimize images
- Minimize bundle size
- Use code splitting
- Implement proper caching
- Monitor Lighthouse scores

## Accessibility Guidelines

- Use semantic HTML
- Include ARIA labels
- Ensure keyboard navigation
- Maintain color contrast
- Test with screen readers
- Follow WCAG 2.1 AA standards

## Documentation

- Update README for new features
- Add JSDoc comments for complex functions
- Update API documentation
- Include examples in documentation
- Keep changelog updated

## Questions?

- Check existing issues and discussions
- Ask in the discussions section
- Contact maintainers

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Accept constructive criticism
- Focus on what's best for the community

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to Reddit Lite! 🎉
