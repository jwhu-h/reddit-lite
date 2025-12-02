import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm, fetchSearchResults, fetchPosts } from '../../features/reddit/redditSlice';
import styles from './SearchBar.module.css';

const SearchBar = () => {
  const dispatch = useDispatch();
  const searchTerm = useSelector((state) => state.reddit.searchTerm);
  const selectedSubreddit = useSelector((state) => state.reddit.selectedSubreddit);
  const selectedFilter = useSelector((state) => state.reddit.selectedFilter);
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (localSearchTerm.trim()) {
      dispatch(setSearchTerm(localSearchTerm));
      dispatch(fetchSearchResults({ query: localSearchTerm, after: null }));
    } else {
      dispatch(setSearchTerm(''));
      dispatch(fetchPosts({ subreddit: selectedSubreddit, filter: selectedFilter, after: null }));
    }
  };

  const handleClear = () => {
    setLocalSearchTerm('');
    dispatch(setSearchTerm(''));
    dispatch(fetchPosts({ subreddit: selectedSubreddit, filter: selectedFilter, after: null }));
  };

  return (
    <form className={styles.searchForm} onSubmit={handleSubmit}>
      <div className={styles.searchContainer}>
        <svg
          className={styles.searchIcon}
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
            clipRule="evenodd"
          />
        </svg>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search Reddit..."
          value={localSearchTerm}
          onChange={(e) => setLocalSearchTerm(e.target.value)}
          aria-label="Search Reddit"
        />
        {localSearchTerm && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={handleClear}
            aria-label="Clear search"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}
      </div>
    </form>
  );
};

export default SearchBar;
