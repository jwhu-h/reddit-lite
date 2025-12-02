import styles from './Skeleton.module.css';

const Skeleton = () => {
  return (
    <div className={styles.skeleton}>
      <div className={styles.skeletonImage}></div>
      <div className={styles.skeletonContent}>
        <div className={styles.skeletonTitle}></div>
        <div className={styles.skeletonText}></div>
        <div className={styles.skeletonText} style={{ width: '80%' }}></div>
        <div className={styles.skeletonStats}>
          <div className={styles.skeletonStat}></div>
          <div className={styles.skeletonStat}></div>
        </div>
      </div>
    </div>
  );
};

export const SkeletonList = ({ count = 5 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton key={index} />
      ))}
    </>
  );
};

export default Skeleton;
