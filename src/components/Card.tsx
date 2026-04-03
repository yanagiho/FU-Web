import { type ReactNode } from 'react';
import styles from './Card.module.css';

interface CardProps {
    children: ReactNode;
    onClick?: () => void;
    className?: string;
    hover?: boolean;
}

export default function Card({ children, onClick, className = '', hover = true }: CardProps) {
    return (
        <div
            className={`${styles.card} ${hover ? styles.hover : ''} ${className}`}
            onClick={onClick}
        >
            {children}
        </div>
    );
}