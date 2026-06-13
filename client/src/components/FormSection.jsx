import styles from './FormSection.module.css';

export default function FormSection({ icon, title, children }) {
  return (
    <div className={styles.card}>
      <div className={styles.label}>
        <span>{icon}</span>
        <span>{title}</span>
      </div>
      {children}
    </div>
  );
}
