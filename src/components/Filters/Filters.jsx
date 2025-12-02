import { useDispatch, useSelector } from 'react-redux';
import { setSelectedFilter, setSelectedSubreddit, fetchPosts, setSearchTerm } from '../../features/reddit/redditSlice';
import { getPopularSubreddits } from '../../api/reddit';
import styles from './Filters.module.css';

const Filters = () => {
  const dispatch = useDispatch();
  const selectedFilter = useSelector((state) => state.reddit.selectedFilter);
  const selectedSubreddit = useSelector((state) => state.reddit.selectedSubreddit);
  
  const filters = [
    { value: 'hot', label: 'Hot', icon: '🔥' },
    { value: 'new', label: 'New', icon: '✨' },
    { value: 'top', label: 'Top', icon: '🏆' },
    { value: 'rising', label: 'Rising', icon: '📈' },
  ];

  const subreddits = getPopularSubreddits();

  const handleFilterChange = (filter) => {
    dispatch(setSearchTerm(''));
    dispatch(setSelectedFilter(filter));
    dispatch(fetchPosts({ subreddit: selectedSubreddit, filter, after: null }));
  };

  const handleSubredditChange = (subreddit) => {
    dispatch(setSearchTerm(''));
    dispatch(setSelectedSubreddit(subreddit));
    dispatch(fetchPosts({ subreddit, filter: selectedFilter, after: null }));
  };

  return (
    <div className={styles.filters}>
      <div className={styles.filterSection}>
        <h3 className={styles.filterTitle}>Sort By</h3>
        <div className={styles.filterButtons}>
          {filters.map((filter) => (
            <button
              key={filter.value}
              className={`${styles.filterButton} ${
                selectedFilter === filter.value ? styles.active : ''
              }`}
              onClick={() => handleFilterChange(filter.value)}
              aria-pressed={selectedFilter === filter.value}
            >
              <span className={styles.filterIcon}>{filter.icon}</span>
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.filterSection}>
        <h3 className={styles.filterTitle}>Subreddits</h3>
        <div className={styles.subredditList}>
          {subreddits.map((subreddit) => (
            <button
              key={subreddit.name}
              className={`${styles.subredditButton} ${
                selectedSubreddit === subreddit.name ? styles.active : ''
              }`}
              onClick={() => handleSubredditChange(subreddit.name)}
              aria-pressed={selectedSubreddit === subreddit.name}
            >
              r/{subreddit.display}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Filters;
