import { useDispatch } from 'react-redux';
import { setSelectedPost, fetchComments } from '../../features/reddit/redditSlice';
import { formatRelativeTime, formatNumber, getPostImage } from '../../utils/helpers';
import styles from './Post.module.css';

const Post = ({ post }) => {
  const dispatch = useDispatch();
  const imageUrl = getPostImage(post);

  const handlePostClick = () => {
    dispatch(setSelectedPost(post));
    dispatch(fetchComments(post.permalink));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handlePostClick();
    }
  };

  return (
    <article
      className={styles.post}
      onClick={handlePostClick}
      onKeyPress={handleKeyPress}
      tabIndex={0}
      role="button"
      aria-label={`View post: ${post.title}`}
    >
      {imageUrl && (
        <div className={styles.imageContainer}>
          <img
            src={imageUrl}
            alt={post.title}
            className={styles.postImage}
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </div>
      )}
      
      <div className={styles.content}>
        <h2 className={styles.title}>{post.title}</h2>
        
        <div className={styles.metadata}>
          <span className={styles.subreddit}>r/{post.subreddit}</span>
          <span className={styles.separator}>•</span>
          <span className={styles.author}>u/{post.author}</span>
          <span className={styles.separator}>•</span>
          <span className={styles.time}>{formatRelativeTime(post.created_utc)}</span>
        </div>

        {post.selftext && (
          <p className={styles.excerpt}>
            {post.selftext.slice(0, 200)}
            {post.selftext.length > 200 && '...'}
          </p>
        )}

        <div className={styles.stats}>
          <div className={styles.stat}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 1l2.163 4.382L15 6.09l-3.5 3.409.826 4.822L8 12.2l-4.326 2.121.826-4.822L1 6.09l4.837-.708L8 1z" />
            </svg>
            <span>{formatNumber(post.score)}</span>
          </div>
          
          <div className={styles.stat}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M2 2h12a2 2 0 012 2v8a2 2 0 01-2 2H4l-3 3V4a2 2 0 012-2zm1 2v7.586L4.414 10H14V4H3z" />
            </svg>
            <span>{formatNumber(post.num_comments)}</span>
          </div>

          {post.link_flair_text && (
            <span className={styles.flair}>{post.link_flair_text}</span>
          )}
        </div>
      </div>
    </article>
  );
};

export default Post;
