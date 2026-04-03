import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { APIService } from '../../services/APIService';
import { useUserStore } from '../../stores/userStore';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Card from '../../components/Card';
import styles from './TitlePage.module.css';

export default function TitlePage() {
    const navigate = useNavigate();
    const setUser = useUserStore(s => s.setUser);
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [mode, setMode] = useState<'signin' | 'signup'>('signin');

    const handleSignIn = () => {
        setLoading(true);
        setError('');
        APIService.signIn(
            (user) => { setUser(user); navigate('/home'); },
            (reason) => { setError(reason); setLoading(false); },
        );
    };

    const handleSignUp = () => {
        if (!name.trim()) { setError('名前を入力してください'); return; }
        setLoading(true);
        setError('');
        APIService.signUpGuest(
            name,
            password,
            (user) => { setUser(user); navigate('/home'); },
            (reason) => { setError(reason); setLoading(false); },
        );
    };

    return (
        <div className={styles.container}>
            <div className={styles.background}>
                <div className={styles.overlay} />
                <div className={styles.particles}>
                    {[...Array(20)].map((_, i) => (
                        <div key={i} className={styles.particle} />
                    ))}
                </div>
            </div>

            <div className={styles.content}>
                <div className={styles.logo}>
                    <div className={styles.logoIcon}>⚽</div>
                    <h1 className={styles.title}>Football Universe</h1>
                    <p className={styles.subtitle}>究極のサッカー体験へようこそ</p>
                </div>

                <Card className={styles.authCard}>
                    <div className={styles.tabs}>
                        <button
                            className={mode === 'signin' ? styles.tabActive : styles.tab}
                            onClick={() => setMode('signin')}
                        >
                            サインイン
                        </button>
                        <button
                            className={mode === 'signup' ? styles.tabActive : styles.tab}
                            onClick={() => setMode('signup')}
                        >
                            新規登録
                        </button>
                    </div>

                    <div className={styles.form}>
                        {mode === 'signup' && (
                            <Input
                                placeholder="ユーザー名"
                                value={name}
                                onChange={setName}
                                error={error === '名前を入力してください' ? error : ''}
                            />
                        )}
                        <Input
                            type="password"
                            placeholder="パスワード"
                            value={password}
                            onChange={setPassword}
                        />

                        {error && error !== '名前を入力してください' && (
                            <div className={styles.errorMessage}>
                                {error}
                            </div>
                        )}

                        <Button
                            variant="primary"
                            size="large"
                            fullWidth
                            loading={loading}
                            onClick={mode === 'signin' ? handleSignIn : handleSignUp}
                        >
                            {mode === 'signin' ? 'サインイン' : 'アカウント作成'}
                        </Button>
                    </div>

                    <div className={styles.footer}>
                        <p className={styles.footerText}>
                            {mode === 'signin' ? 'アカウントをお持ちでない方は' : '既にアカウントをお持ちの方は'}
                            <button
                                className={styles.linkButton}
                                onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
                            >
                                {mode === 'signin' ? '新規登録' : 'サインイン'}
                            </button>
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
}
