import styles from './Field.module.css';

export default function Field({ label, value, onChange, placeholder }) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <input
        className={styles.input}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder || ''}
      />
    </div>
  );
}
