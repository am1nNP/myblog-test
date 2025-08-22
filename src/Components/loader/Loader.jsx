import styles from './loader.module.css';

const Loader = ({ text = 'Loading...' }) => {
  return (
    <div className={styles.loaderWrapper}>
      <div className={styles.loader}>
        <div className={styles.spinner}></div>
        <p className={styles.loadingText}>{text}</p>
      </div>
    </div>
  );
};

export default Loader;
