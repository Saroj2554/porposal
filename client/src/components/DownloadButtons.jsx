import styles from './DownloadButtons.module.css';

export default function DownloadButtons({ loading, onDownload }) {
  return (
    <div className={styles.wrap}>
      <button
        className={`${styles.btn} ${styles.word}`}
        onClick={() => onDownload('docx')}
        disabled={!!loading}
      >
        {loading === 'docx' ? 'Generating...' : '📄  Download Word (.docx)'}
      </button>
      <button
        className={`${styles.btn} ${styles.pdf}`}
        onClick={() => onDownload('pdf')}
        disabled={!!loading}
      >
        {loading === 'pdf' ? 'Generating...' : '📕  Download PDF'}
      </button>
    </div>
  );
}
