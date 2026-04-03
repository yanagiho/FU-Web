import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../stores/userStore';
import { APIService } from '../../services/APIService';
import { UserSearchRepository } from '../../repositories';
import type { IUser } from '../../interfaces';
import Button from '../../components/Button';
import Card from '../../components/Card';
import styles from './UserSearchPage.module.css';

export default function UserSearchPage() {
    const navigate = useNavigate();
    const { user } = useUserStore();
    const [searchWord, setSearchWord] = useState<string>('');
    const [results, setResults] = useState<IUser[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string>('');
    const [searched, setSearched] = useState(false);

    useEffect(() => {
        if (!user) { navigate('/'); return; }
    }, []);

    const handleSearch = () => {
        const word = searchWord.trim();
        if (!word) return;
        setLoading(true);
        setError('');
        setSearched(false);
        APIService.searchUser(
            word,
            () => {
                const found = UserSearchRepository.getIdentity();
                setResults(found ?? []);
                setSearched(true);
                setLoading(false);
            },
            (err) => {
                setError(err);
                setLoading(false);
            }
        );
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleSearch();
    };

    const handleDM = (userId: string) => {
        navigate('/dm', { state: { targetId: userId } });
    };

    if (!user) return null;

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <Button variant="secondary" onClick={() => navigate('/home')}>← ホーム</Button>
                <h1 className={styles.title}>🔍 ユーザー検索</h1>
                <div />
            </header>

            <main className={styles.main}>
                <div className={styles.searchBox}>
                    <div className={styles.searchRow}>
                        <input
                            className={styles.searchInput}
                            type="text"
                            placeholder="ユーザー名で検索..."
                            value={searchWord}
                            onChange={(e) => setSearchWord(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                        <Button variant="primary" loading={loading} onClick={handleSearch} disabled={!searchWord.trim()}>
                            検索
                        </Button>
                    </div>
                    {error && <div className={styles.error}>{error}</div>}
                </div>

                {searched && (
                    <div className={styles.results}>
                        <p className={styles.resultCount}>{results.length} 件見つかりました</p>
                        {results.length === 0 ? (
                            <div className={styles.empty}>ユーザーが見つかりませんでした</div>
                        ) : (
                            <div className={styles.list}>
                                {results.map((u) => (
                                    <Card key={u.id} className={styles.userCard}>
                                        <div className={styles.userInfo}>
                                            <div className={styles.avatar}>👤</div>
                                            <div className={styles.userDetails}>
                                                <div className={styles.userName}>{u.display_name}</div>
                                                <div className={styles.userId}>ID: #{u.personal_id}</div>
                                            </div>
                                        </div>
                                        <div className={styles.actions}>
                                            <Button
                                                variant="secondary"
                                                size="small"
                                                onClick={() => handleDM(u.id)}
                                            >
                                                💬 DM
                                            </Button>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}
