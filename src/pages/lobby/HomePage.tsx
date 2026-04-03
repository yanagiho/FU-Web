import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../stores/userStore';
import { APIService } from '../../services/APIService';
import Button from '../../components/Button';
import Card from '../../components/Card';
import styles from './HomePage.module.css';

export default function HomePage() {
    const navigate = useNavigate();
    const { user, setUser, clearUser } = useUserStore();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // ログイン済みか確認
        if (!user) { navigate('/'); return; }

        // サインイン後の最新ステータス取得
        APIService.signIn(
            (u) => { setUser(u); setLoading(false); },
            () => { clearUser(); navigate('/'); },
        );
    }, []);

    const handleSignOut = () => {
        clearUser();
        navigate('/');
    };

    if (loading) {
        return (
            <div className={styles.loading}>
                <div className={styles.loadingContent}>
                    <div className={styles.spinner} />
                    <p className={styles.loadingText}>データを読み込み中...</p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            {/* ヘッダー */}
            <header className={styles.header}>
                <div className={styles.headerLeft}>
                    <div className={styles.userInfo}>
                        <div className={styles.avatar}>
                            <span className={styles.avatarIcon}>👤</span>
                        </div>
                        <div className={styles.userDetails}>
                            <span className={styles.username}>{user?.display_name}</span>
                            <span className={styles.friendCode}>ID: #{user?.personal_id}</span>
                        </div>
                    </div>
                </div>
                <div className={styles.headerRight}>
                    <div className={styles.currencyContainer}>
                        <div className={styles.currency}>
                            <span className={styles.currencyIcon}>💰</span>
                            <span className={styles.currencyValue}>
                                {user?.fut_balance_of?.toLocaleString()}
                            </span>
                            <span className={styles.currencyLabel}>FUT</span>
                        </div>
                        <div className={styles.currency}>
                            <span className={styles.currencyIcon}>💎</span>
                            <span className={styles.currencyValue}>
                                {user?.grc_balance_of?.toLocaleString()}
                            </span>
                            <span className={styles.currencyLabel}>GRC</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* メインメニュー */}
            <main className={styles.main}>
                <div className={styles.welcome}>
                    <h1 className={styles.welcomeTitle}>Football Universeへようこそ</h1>
                    <p className={styles.welcomeText}>究極のサッカー体験を始めましょう</p>
                </div>

                <div className={styles.grid}>
                    <MenuCard
                        icon="🎯"
                        label="スカウト"
                        description="新しい選手を獲得"
                        color="#4cc9f0"
                        onClick={() => navigate('/scout')}
                    />
                    <MenuCard
                        icon="🏆"
                        label="リーグ"
                        description="リーグ戦に参加"
                        color="#e94560"
                        onClick={() => navigate('/league')}
                    />
                    <MenuCard
                        icon="👤"
                        label="マイページ"
                        description="プロフィール管理"
                        color="#f39c12"
                        onClick={() => navigate('/mypage')}
                    />
                    <MenuCard
                        icon="🏪"
                        label="マーケット"
                        description="選手取引"
                        color="#9b59b6"
                        onClick={() => navigate('/market')}
                    />
                    <MenuCard
                        icon="💬"
                        label="DM"
                        description="メッセージ"
                        color="#1abc9c"
                        onClick={() => navigate('/dm')}
                    />
                    <MenuCard
                        icon="🔍"
                        label="ユーザー検索"
                        description="フレンドを探す"
                        color="#e74c3c"
                        onClick={() => navigate('/user-search')}
                    />
                    <MenuCard
                        icon="⚔️"
                        label="テストマッチ"
                        description="練習試合"
                        color="#34495e"
                        onClick={() => navigate('/testmatch')}
                    />
                    <MenuCard
                        icon="🎒"
                        label="アイテム"
                        description="アイテム管理"
                        color="#16a085"
                        onClick={() => navigate('/items')}
                    />
                </div>
            </main>

            <footer className={styles.footer}>
                <Button
                    variant="secondary"
                    size="small"
                    onClick={handleSignOut}
                >
                    サインアウト
                </Button>
            </footer>
        </div>
    );
}

interface MenuCardProps {
    icon: string;
    label: string;
    description: string;
    color: string;
    onClick: () => void;
}

function MenuCard({ icon, label, description, color, onClick }: MenuCardProps) {
    return (
        <Card onClick={onClick} className={styles.menuCard}>
            <div className={styles.cardContent}>
                <div
                    className={styles.cardIcon}
                    style={{ backgroundColor: color }}
                >
                    {icon}
                </div>
                <div className={styles.cardText}>
                    <h3 className={styles.cardTitle}>{label}</h3>
                    <p className={styles.cardDescription}>{description}</p>
                </div>
            </div>
        </Card>
    );
}
