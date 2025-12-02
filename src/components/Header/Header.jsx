import { useDispatch, useSelector } from 'react-redux';
import { toggleDarkMode } from '../../features/reddit/redditSlice';
import styles from './Header.module.css';

const Header = () => {
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.reddit.darkMode);

  const handleToggleDarkMode = () => {
    dispatch(toggleDarkMode());
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={styles.logoIcon}
          >
            <circle cx="16" cy="16" r="16" fill="#FF4500" />
            <circle cx="12" cy="14" r="2" fill="white" />
            <circle cx="20" cy="14" r="2" fill="white" />
            <path
              d="M10 19C10 19 12 22 16 22C20 22 22 19 22 19"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <h1 className={styles.title}>Reddit<span className={styles.titleAccent}>Lite</span></h1>
        </div>
        
        <button
          className={styles.darkModeToggle}
          onClick={handleToggleDarkMode}
          aria-label="Toggle dark mode"
        >
          {darkMode ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
