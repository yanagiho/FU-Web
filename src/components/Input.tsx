import styles from './Input.module.css';

interface InputProps {
    type?: 'text' | 'password' | 'email' | 'number';
    placeholder?: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    disabled?: boolean;
    className?: string;
}

export default function Input({
    type = 'text',
    placeholder,
    value,
    onChange,
    error,
    disabled = false,
    className = '',
}: InputProps) {
    return (
        <div className={styles.inputGroup}>
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
                className={`${styles.input} ${error ? styles.error : ''} ${className}`}
            />
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    );
}