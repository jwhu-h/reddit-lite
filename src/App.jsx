import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts, clearError } from './features/reddit/redditSlice';
import Header from './components/Header/Header';
import SearchBar from './components/SearchBar/SearchBar';
import Filters from './components/Filters/Filters';
import Post from './components/Post/Post';
import PostDetail from './components/PostDetail/PostDetail';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import { SkeletonList } from './components/Skeleton/Skeleton';
import './styles/App.css';

function App() {
  const dispatch = useDispatch();
  const {
    posts,
    selectedPost,
    isLoading,
    error,
    selectedSubreddit,
    selectedFilter,
    darkMode,
    hasMore,
    after,
  } = useSelector((state) => state.reddit);

  useEffect(() => {
    // Set dark mode attribute on document
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [darkMode]);

  useEffect(() => {
    // Fetch initial posts
    dispatch(fetchPosts({ subreddit: selectedSubreddit, filter: selectedFilter, after: null }));
  }, []);

  const handleLoadMore = () => {
    if (!isLoading && hasMore && after) {
      dispatch(fetchPosts({ subreddit: selectedSubreddit, filter: selectedFilter, after }));
    }
  };

  const handleRetry = () => {
    dispatch(clearError());
    dispatch(fetchPosts({ subreddit: selectedSubreddit, filter: selectedFilter, after: null }));
  };

  return (
    <ErrorBoundary>
      <div className="app">
        <Header />
        
        <main className="container" style={{ paddingTop: 'var(--spacing-lg)' }}>
          <SearchBar />
          <Filters />

          {error && (
            <div
              style={{
                backgroundColor: '#ffebee',
                color: '#c62828',
                padding: 'var(--spacing-md)',
                borderRadius: 'var(--radius-md)',
                marginBottom: 'var(--spacing-lg)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>{error}</span>
              <button
                onClick={handleRetry}
                style={{
                  padding: 'var(--spacing-sm) var(--spacing-md)',
                  backgroundColor: '#c62828',
                  color: 'white',
                  borderRadius: 'var(--radius-sm)',
                  fontWeight: 600,
                }}
              >
                Retry
              </button>
            </div>
          )}

          <div className="posts-grid">
            {posts.map((post) => (
              <Post key={post.id} post={post} />
            ))}
            
            {isLoading && <SkeletonList count={3} />}
          </div>

          {!isLoading && posts.length === 0 && !error && (
            <div
              style={{
                textAlign: 'center',
                padding: 'var(--spacing-xl)',
                color: 'var(--text-secondary)',
              }}
            >
              <p style={{ fontSize: 'var(--font-size-lg)', marginBottom: 'var(--spacing-md)' }}>
                No posts found
              </p>
              <p>Try adjusting your search or filters</p>
            </div>
          )}

          {!isLoading && hasMore && posts.length > 0 && (
            <div style={{ textAlign: 'center', margin: 'var(--spacing-xl) 0' }}>
              <button
                onClick={handleLoadMore}
                style={{
                  padding: 'var(--spacing-md) var(--spacing-xl)',
                  backgroundColor: 'var(--reddit-orange)',
                  color: 'white',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 600,
                  fontSize: 'var(--font-size-base)',
                  transition: 'all var(--transition-fast)',
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 4px 12px rgba(255, 69, 0, 0.3)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Load More Posts
              </button>
            </div>
          )}
        </main>

        {selectedPost && <PostDetail />}
      </div>
    </ErrorBoundary>
  );
}

export default App;
