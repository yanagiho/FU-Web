import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../stores/userStore';
import { APIService } from '../../services/APIService';
import { UserRepository } from '../../repositories';
import type { ITestMatchLog } from '../../interfaces';
import Button from '../../components/Button';
import Card from '../../components/Card';
import styles from './TestMatchPage.module.css';

export default function TestMatchPage() {
    const navigate = useNavigate();
    const { user, setUser } = useUserStore();
    const [logs, setLogs] = useState<ITestMatchLog[]>([]);
    const [loading, setLoading] = useState(false);
    const [challenging, setChallenging] = useState(false);
    const [error, setError] = useState<string>('');
    const [successMsg, setSuccessMsg] = useState<string>('');

    useEffect(() => {
        if (!user) { navigate('/'); return; }
        setLogs(UserRepository.getTestMatchLog());
        loadTestMatchList();
    }, []);

    const loadTestMatchList = () => {
        setLoading(true);
        APIService.getTestMatchList(
            () => setLoading(false),
            () => setLoading(false)
        );
    };

    const handleChallenge = () => {
        setChallenging(true);
        setError('');
        setSuccessMsg('');
        APIService.createTestMatch(
            (updatedUser) => {
                setUser(updatedUser);
                const newLogs = UserRepository.getTestMatchLog();
                setLogs(newLogs);
                setSuccessMsg('テストマッチを実行しました！');
                setChallenging(false);
            },
            (err) => {
                setError(err);
                setChallenging(false);
            }
        );
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString('ja-JP', {
            month: 'short', day: 'numeric',
            hour: '2-digit', minute: '2-digit',
        });
    };

    const testMatchClub = UserRepository.getTestMatchClub();

    if (!user) return null;

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <Button variant="secondary" onClick={() => navigate('/home')}>← ホーム</Button>
                <h1 className={styles.title}>⚔️ テストマッチ</h1>
                <div className={styles.stats}>
                    <span className={styles.win}>{user.testmatch_win}勝</span>
                    <span className={styles.lose}>{user.testmatch_lose}敗</span>
                </div>
            </header>

            <main className={styles.main}>
                {error && <div className={styles.error}>{error}</div>}
                {successMsg && <div className={styles.success}>{successMsg}</div>}

                {/* クラブ情報 */}
                <Card className={styles.clubCard}>
                    <h2 className={styles.sectionTitle}>マイクラブ</h2>
                    {testMatchClub ? (
                        <div className={styles.clubInfo}>
                            <div className={styles.clubStat}>
                                <span className={styles.label}>フォーメーション</span>
                                <span className={styles.value}>{testMatchClub.formation ?? '未設定'}</span>
                            </div>
                            <div className={styles.clubStat}>
                                <span className={styles.label}>選手数</span>
                                <span className={styles.value}>
                                    {[1,2,3,4,5,6,7,8,9,10,11]
                                        .filter(i => (testMatchClub as unknown as Record<string, unknown>)[`player${i}_id`])
                                        .length} / 11
                                </span>
                            </div>
                            <div className={styles.clubStat}>
                                <span className={styles.label}>テストマッチグレード</span>
                                <span className={styles.value}>{user.testmatch_grade}</span>
                            </div>
                        </div>
                    ) : (
                        <p className={styles.noClub}>クラブが設定されていません</p>
                    )}
                </Card>

                {/* チャレンジ */}
                <Card className={styles.challengeCard}>
                    <h2 className={styles.sectionTitle}>テストマッチに挑戦</h2>
                    <p className={styles.hint}>
                        本日残り: 攻撃 {user.attack_on_day} / 守備 {user.defence_on_day}
                    </p>
                    <Button
                        variant="primary"
                        loading={challenging}
                        disabled={!testMatchClub}
                        onClick={handleChallenge}
                    >
                        ⚔️ テストマッチ開始
                    </Button>
                    {!testMatchClub && (
                        <p className={styles.warning}>クラブを設定してから挑戦できます</p>
                    )}
                </Card>

                {/* 履歴 */}
                <section>
                    <h2 className={styles.sectionTitle}>対戦履歴</h2>
                    {loading ? (
                        <div className={styles.loading}><div className={styles.spinner} /></div>
                    ) : logs.length === 0 ? (
                        <div className={styles.empty}>対戦履歴がありません</div>
                    ) : (
                        <div className={styles.logList}>
                            {[...logs].reverse().map((log, idx) => (
                                <Card key={idx} className={`${styles.logCard} ${log.is_myClub_win ? styles.win : styles.lose}`}>
                                    <div className={styles.logHeader}>
                                        <span className={`${styles.result} ${log.is_myClub_win ? styles.resultWin : styles.resultLose}`}>
                                            {log.is_myClub_win ? '勝利' : '敗北'}
                                        </span>
                                        <span className={styles.logType}>
                                            {log.is_attack ? '🗡️ 攻撃' : '🛡️ 守備'}
                                        </span>
                                        <span className={styles.logDate}>{formatDate(log.match_date)}</span>
                                    </div>
                                    <div className={styles.matchup}>
                                        <div className={styles.team}>
                                            <div className={styles.teamName}>{log.myClub_name}</div>
                                            <div className={styles.teamPower}>戦力 {log.myClub_power}</div>
                                        </div>
                                        <span className={styles.vs}>vs</span>
                                        <div className={`${styles.team} ${styles.enemy}`}>
                                            <div className={styles.teamName}>{log.enemyClub_name}</div>
                                            <div className={styles.teamPower}>戦力 {log.enemyClub_power}</div>
                                        </div>
                                    </div>
                                    {log.get_fut != null && (
                                        <div className={styles.reward}>
                                            獲得 FUT: {log.get_fut}
                                        </div>
                                    )}
                                </Card>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}
