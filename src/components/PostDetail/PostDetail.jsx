import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearSelectedPost } from '../../features/reddit/redditSlice';
import { formatRelativeTime, formatNumber, getPostImage, cleanHtmlEntities } from '../../utils/helpers';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import styles from './PostDetail.module.css';

const Comment = ({ comment, depth = 0 }) => {
  if (!comment || comment.kind === 'more') return null;

  return (
    <div className={styles.comment} style={{ marginLeft: `${depth * 20}px` }}>
      <div className={styles.commentHeader}>
        <span className={styles.commentAuthor}>u/{comment.author}</span>
        <span className={styles.separator}>•</span>
        <span className={styles.commentTime}>{formatRelativeTime(comment.created_utc)}</span>
        <span className={styles.commentScore}>{formatNumber(comment.score)} points</span>
      </div>
      
      <div className={styles.commentBody}>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {cleanHtmlEntities(comment.body)}
        </ReactMarkdown>
      </div>

      {comment.replies && comment.replies.data && comment.replies.data.children && (
        <div className={styles.replies}>
          {comment.replies.data.children.map((reply, index) => (
            <Comment key={index} comment={reply.data} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

const PostDetail = () => {
  const dispatch = useDispatch();
  const selectedPost = useSelector((state) => state.reddit.selectedPost);
  const comments = useSelector((state) => state.reddit.comments);
  const isLoading = useSelector((state) => state.reddit.isLoading);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleClose = () => {
    dispatch(clearSelectedPost());
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!selectedPost) return null;

  const imageUrl = getPostImage(selectedPost);

  return (
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div className={styles.modal} role="dialog" aria-modal="true">
        <button
          className={styles.closeButton}
          onClick={handleClose}
          aria-label="Close modal"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6.225 4.811a1 1 0 00-1.414 1.414L10.586 12 4.81 17.775a1 1 0 101.414 1.414L12 13.414l5.775 5.775a1 1 0 001.414-1.414L13.414 12l5.775-5.775a1 1 0 00-1.414-1.414L12 10.586 6.225 4.81z" />
          </svg>
        </button>

        <div className={styles.postContent}>
          <div className={styles.postHeader}>
            <h2 className={styles.postTitle}>{selectedPost.title}</h2>
            <div className={styles.metadata}>
              <span className={styles.subreddit}>r/{selectedPost.subreddit}</span>
              <span className={styles.separator}>•</span>
              <span className={styles.author}>Posted by u/{selectedPost.author}</span>
              <span className={styles.separator}>•</span>
              <span className={styles.time}>{formatRelativeTime(selectedPost.created_utc)}</span>
            </div>
          </div>

          {imageUrl && (
            <div className={styles.imageContainer}>
              <img
                src={imageUrl}
                alt={selectedPost.title}
                className={styles.postImage}
              />
            </div>
          )}

          {selectedPost.selftext && (
            <div className={styles.selftext}>
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {cleanHtmlEntities(selectedPost.selftext)}
              </ReactMarkdown>
            </div>
          )}

          <div className={styles.stats}>
            <div className={styles.stat}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 1.25l2.703 5.477 6.047.878-4.375 4.263 1.033 6.027L10 15.25l-5.408 2.645 1.033-6.027L1.25 7.605l6.047-.878L10 1.25z" />
              </svg>
              <span>{formatNumber(selectedPost.score)} upvotes</span>
            </div>
            
            <div className={styles.stat}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2.5 2.5h15a2.5 2.5 0 012.5 2.5v10a2.5 2.5 0 01-2.5 2.5H5l-3.75 3.75V5a2.5 2.5 0 012.5-2.5z" />
              </svg>
              <span>{formatNumber(selectedPost.num_comments)} comments</span>
            </div>
          </div>

          <div className={styles.commentsSection}>
            <h3 className={styles.commentsTitle}>
              Comments ({selectedPost.num_comments})
            </h3>
            
            {isLoading ? (
              <div className={styles.loadingComments}>
                <div className="loading-spinner"></div>
                <p>Loading comments...</p>
              </div>
            ) : comments.length > 0 ? (
              <div className={styles.commentsList}>
                {comments.map((comment, index) => (
                  <Comment key={index} comment={comment} />
                ))}
              </div>
            ) : (
              <p className={styles.noComments}>No comments yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
