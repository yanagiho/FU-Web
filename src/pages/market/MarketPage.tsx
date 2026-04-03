import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../stores/userStore';
import { APIService } from '../../services/APIService';
import { UserRepository } from '../../repositories';
import type { IPlayer } from '../../interfaces';
import Button from '../../components/Button';
import Card from '../../components/Card';
import styles from './MarketPage.module.css';

const POSITION_LABEL: Record<number, string> = { 1: 'FW', 2: 'MF', 3: 'DF', 4: 'GK' };
const RARITY_LABEL: Record<number, string> = { 0: 'ブロンズ', 1: 'シルバー', 2: 'ゴールド' };
const RARITY_COLOR: Record<number, string> = { 0: '#cd7f32', 1: '#c0c0c0', 2: '#ffd700' };

export default function MarketPage() {
    const navigate = useNavigate();
    const { user, setUser } = useUserStore();
    const [players, setPlayers] = useState<IPlayer[]>([]);
    const [loading, setLoading] = useState(true);
    const [selling, setSelling] = useState<number | null>(null);
    const [error, setError] = useState<string>('');
    const [successMsg, setSuccessMsg] = useState<string>('');
    const [confirmPlayer, setConfirmPlayer] = useState<IPlayer | null>(null);

    useEffect(() => {
        if (!user) { navigate('/'); return; }
        loadPlayers();
    }, []);

    const loadPlayers = () => {
        setLoading(true);
        APIService.getHoldingPlayerList(
            () => {
                setPlayers(UserRepository.getStakePlayerList());
                setLoading(false);
            },
            (err) => {
                setError(err);
                setLoading(false);
            }
        );
    };

    const handleSell = (player: IPlayer) => {
        setConfirmPlayer(player);
    };

    const confirmSell = () => {
        if (!confirmPlayer) return;
        setSelling(confirmPlayer.id);
        setConfirmPlayer(null);
        setError('');
        setSuccessMsg('');
        APIService.sellPlayer(
            confirmPlayer.id,
            (updatedUser) => {
                setUser(updatedUser);
                setSuccessMsg(`${confirmPlayer.name} を売却しました`);
                setSelling(null);
                loadPlayers();
            },
            (err) => {
                setError(err);
                setSelling(null);
            }
        );
    };

    const overallScore = (p: IPlayer): number => {
        return Math.round(
            ((p.physique ?? 0) + (p.agility ?? 0) + (p.dexterity ?? 0) +
             (p.heroic ?? 0) + (p.positivity ?? 0) + (p.toughness ?? 0)) / 6
        );
    };

    if (!user) return null;

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <Button variant="secondary" onClick={() => navigate('/home')}>← ホーム</Button>
                <h1 className={styles.title}>🏪 マーケット</h1>
                <div className={styles.balance}>
                    <span>💰 {user.fut_balance_of?.toLocaleString()} FUT</span>
                </div>
            </header>

            <main className={styles.main}>
                {error && <div className={styles.error}>{error}</div>}
                {successMsg && <div className={styles.success}>{successMsg}</div>}

                <section>
                    <h2 className={styles.sectionTitle}>所持選手を売却する</h2>
                    <p className={styles.hint}>選手を売却するとFUTを獲得できます</p>

                    {loading ? (
                        <div className={styles.loading}><div className={styles.spinner} /></div>
                    ) : players.length === 0 ? (
                        <div className={styles.empty}>所持選手がいません</div>
                    ) : (
                        <div className={styles.grid}>
                            {players.map((p) => (
                                <Card key={p.id} className={styles.playerCard}>
                                    <div
                                        className={styles.rarityBar}
                                        style={{ backgroundColor: RARITY_COLOR[p.rarity ?? 0] }}
                                    />
                                    <div className={styles.playerInfo}>
                                        <div className={styles.playerName}>{p.name}</div>
                                        <div className={styles.playerMeta}>
                                            <span className={styles.position}>
                                                {POSITION_LABEL[p.position ?? 1]}
                                            </span>
                                            <span className={styles.rarity}
                                                style={{ color: RARITY_COLOR[p.rarity ?? 0] }}>
                                                {RARITY_LABEL[p.rarity ?? 0]}
                                            </span>
                                        </div>
                                        <div className={styles.stats}>
                                            <span>Lv.{p.level ?? 1}</span>
                                            <span>OVR {overallScore(p)}</span>
                                        </div>
                                    </div>
                                    <Button
                                        variant="danger"
                                        size="small"
                                        loading={selling === p.id}
                                        disabled={selling !== null}
                                        onClick={() => handleSell(p)}
                                    >
                                        売却
                                    </Button>
                                </Card>
                            ))}
                        </div>
                    )}
                </section>
            </main>

            {confirmPlayer && (
                <div className={styles.overlay}>
                    <div className={styles.modal}>
                        <h3>売却確認</h3>
                        <p>
                            <strong>{confirmPlayer.name}</strong> ({RARITY_LABEL[confirmPlayer.rarity ?? 0]}) を売却しますか？
                        </p>
                        <div className={styles.modalButtons}>
                            <Button variant="secondary" onClick={() => setConfirmPlayer(null)}>キャンセル</Button>
                            <Button variant="danger" onClick={confirmSell}>売却する</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
