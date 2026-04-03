import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../stores/userStore';
import { APIService } from '../../services/APIService';
import Button from '../../components/Button';
import Card from '../../components/Card';
import styles from './ScoutPage.module.css';
import { ScoutPlayerRankType, ScoutPlayerPositionType } from '../../interfaces';

interface ScoutOption {
    id: string;
    name: string;
    cost: number;
    currency: 'FUT' | 'GRC';
    rank: ScoutPlayerRankType;
    position: ScoutPlayerPositionType;
    description: string;
    color: string;
}

const scoutOptions: ScoutOption[] = [
    {
        id: 'bronze-fw',
        name: 'ブロンズFWスカウト',
        cost: 100,
        currency: 'FUT',
        rank: ScoutPlayerRankType.Bronze,
        position: ScoutPlayerPositionType.FW,
        description: 'ブロンズランクのフォワード選手をスカウト',
        color: '#CD7F32'
    },
    {
        id: 'bronze-mf',
        name: 'ブロンズMFスカウト',
        cost: 100,
        currency: 'FUT',
        rank: ScoutPlayerRankType.Bronze,
        position: ScoutPlayerPositionType.MF,
        description: 'ブロンズランクのミッドフィールダー選手をスカウト',
        color: '#CD7F32'
    },
    {
        id: 'bronze-df',
        name: 'ブロンズDFスカウト',
        cost: 100,
        currency: 'FUT',
        rank: ScoutPlayerRankType.Bronze,
        position: ScoutPlayerPositionType.DF,
        description: 'ブロンズランクのディフェンダー選手をスカウト',
        color: '#CD7F32'
    },
    {
        id: 'bronze-gk',
        name: 'ブロンズGKスカウト',
        cost: 100,
        currency: 'FUT',
        rank: ScoutPlayerRankType.Bronze,
        position: ScoutPlayerPositionType.GK,
        description: 'ブロンズランクのゴールキーパー選手をスカウト',
        color: '#CD7F32'
    },
    {
        id: 'silver-fw',
        name: 'シルバーFWスカウト',
        cost: 300,
        currency: 'FUT',
        rank: ScoutPlayerRankType.Silver,
        position: ScoutPlayerPositionType.FW,
        description: 'シルバーランクのフォワード選手をスカウト',
        color: '#C0C0C0'
    },
    {
        id: 'silver-mf',
        name: 'シルバーMFスカウト',
        cost: 300,
        currency: 'FUT',
        rank: ScoutPlayerRankType.Silver,
        position: ScoutPlayerPositionType.MF,
        description: 'シルバーランクのミッドフィールダー選手をスカウト',
        color: '#C0C0C0'
    },
    {
        id: 'silver-df',
        name: 'シルバーDFスカウト',
        cost: 300,
        currency: 'FUT',
        rank: ScoutPlayerRankType.Silver,
        position: ScoutPlayerPositionType.DF,
        description: 'シルバーランクのディフェンダー選手をスカウト',
        color: '#C0C0C0'
    },
    {
        id: 'silver-gk',
        name: 'シルバーGKスカウト',
        cost: 300,
        currency: 'FUT',
        rank: ScoutPlayerRankType.Silver,
        position: ScoutPlayerPositionType.GK,
        description: 'シルバーランクのゴールキーパー選手をスカウト',
        color: '#C0C0C0'
    },
    {
        id: 'gold-fw',
        name: 'ゴールドFWスカウト',
        cost: 1000,
        currency: 'FUT',
        rank: ScoutPlayerRankType.Gold,
        position: ScoutPlayerPositionType.FW,
        description: 'ゴールドランクのフォワード選手をスカウト',
        color: '#FFD700'
    },
    {
        id: 'gold-mf',
        name: 'ゴールドMFスカウト',
        cost: 1000,
        currency: 'FUT',
        rank: ScoutPlayerRankType.Gold,
        position: ScoutPlayerPositionType.MF,
        description: 'ゴールドランクのミッドフィールダー選手をスカウト',
        color: '#FFD700'
    },
    {
        id: 'gold-df',
        name: 'ゴールドDFスカウト',
        cost: 1000,
        currency: 'FUT',
        rank: ScoutPlayerRankType.Gold,
        position: ScoutPlayerPositionType.DF,
        description: 'ゴールドランクのディフェンダー選手をスカウト',
        color: '#FFD700'
    },
    {
        id: 'gold-gk',
        name: 'ゴールドGKスカウト',
        cost: 1000,
        currency: 'FUT',
        rank: ScoutPlayerRankType.Gold,
        position: ScoutPlayerPositionType.GK,
        description: 'ゴールドランクのゴールキーパー選手をスカウト',
        color: '#FFD700'
    }
];

export default function ScoutPage() {
    const navigate = useNavigate();
    const { user, setUser } = useUserStore();
    const [selectedScout, setSelectedScout] = useState<ScoutOption | null>(null);
    const [isScouting, setIsScouting] = useState(false);
    const [scoutResult, setScoutResult] = useState<any>(null);
    const [error, setError] = useState<string>('');

    const handleScout = async (option: ScoutOption) => {
        if (!user) return;

        // コストチェック
        const currentBalance = option.currency === 'FUT' ? user.fut_balance_of : user.grc_balance_of;
        if (currentBalance < option.cost) {
            setError(`${option.currency}が不足しています`);
            return;
        }

        setIsScouting(true);
        setError('');
        setScoutResult(null);

        try {
            await APIService.lotteryScout(
                option.rank,
                option.position,
                (result: any) => {
                    setScoutResult(result);
                    // ユーザー情報を更新
                    APIService.getUserStatus(
                        (updatedUser: any) => setUser(updatedUser),
                        () => {}
                    );
                },
                (error) => {
                    setError(error);
                }
            );
        } catch (err) {
            setError('スカウトに失敗しました');
        } finally {
            setIsScouting(false);
        }
    };

    const closeResult = () => {
        setScoutResult(null);
        setSelectedScout(null);
    };

    if (!user) {
        return <div>ログインが必要です</div>;
    }

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <Button variant="secondary" onClick={() => navigate('/home')}>
                    ← ホームに戻る
                </Button>
                <h1 className={styles.title}>スカウト</h1>
                <div className={styles.currency}>
                    <span>FUT: {user.fut_balance_of?.toLocaleString()}</span>
                    <span>GRC: {user.grc_balance_of?.toLocaleString()}</span>
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.description}>
                    <h2>選手スカウト</h2>
                    <p>新しい選手を獲得しましょう。ランクとポジションを選択してスカウトを開始します。</p>
                </div>

                <div className={styles.scoutGrid}>
                    {scoutOptions.map((option) => (
                        <Card
                            key={option.id}
                            className={styles.scoutCard}
                            onClick={() => setSelectedScout(option)}
                        >
                            <div className={styles.scoutCardContent}>
                                <div
                                    className={styles.rankBadge}
                                    style={{ backgroundColor: option.color }}
                                >
                                    {option.rank}
                                </div>
                                <h3 className={styles.scoutName}>{option.name}</h3>
                                <p className={styles.scoutDescription}>{option.description}</p>
                                <div className={styles.cost}>
                                    <span className={styles.costValue}>
                                        {option.cost.toLocaleString()}
                                    </span>
                                    <span className={styles.costCurrency}>{option.currency}</span>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {error && (
                    <div className={styles.error}>
                        {error}
                    </div>
                )}
            </main>

            {/* スカウト確認モーダル */}
            {selectedScout && !scoutResult && (
                <div className={styles.modal}>
                    <div className={styles.modalContent}>
                        <h3>スカウト確認</h3>
                        <div className={styles.scoutConfirm}>
                            <div
                                className={styles.rankBadge}
                                style={{ backgroundColor: selectedScout.color }}
                            >
                                {selectedScout.rank}
                            </div>
                            <h4>{selectedScout.name}</h4>
                            <p>{selectedScout.description}</p>
                            <div className={styles.cost}>
                                <span>コスト: {selectedScout.cost.toLocaleString()} {selectedScout.currency}</span>
                            </div>
                        </div>
                        <div className={styles.modalActions}>
                            <Button variant="secondary" onClick={() => setSelectedScout(null)}>
                                キャンセル
                            </Button>
                            <Button
                                variant="primary"
                                onClick={() => handleScout(selectedScout)}
                                loading={isScouting}
                            >
                                スカウト開始
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* スカウト結果モーダル */}
            {scoutResult && (
                <div className={styles.modal}>
                    <div className={styles.modalContent}>
                        <h3>スカウト結果</h3>
                        <div className={styles.scoutResult}>
                            <div className={styles.playerCard}>
                                <div className={styles.playerIcon}>⚽</div>
                                <div className={styles.playerInfo}>
                                    <h4>{scoutResult.name}</h4>
                                    <div className={styles.playerStats}>
                                        <span>ポジション: {scoutResult.position}</span>
                                        <span>レベル: {scoutResult.level}</span>
                                        <span>総合値: {scoutResult.overall}</span>
                                    </div>
                                </div>
                            </div>
                            <div className={styles.resultMessage}>
                                🎉 新しい選手を獲得しました！
                            </div>
                        </div>
                        <div className={styles.modalActions}>
                            <Button variant="primary" onClick={closeResult}>
                                閉じる
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}