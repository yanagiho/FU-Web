import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../stores/userStore';
import { APIService } from '../../services/APIService';
import Button from '../../components/Button';
import Card from '../../components/Card';
import styles from './LeaguePage.module.css';

interface LeagueMatch {
    id: string;
    home_team: string;
    away_team: string;
    match_date: string;
    status: 'scheduled' | 'playing' | 'finished';
    home_score?: number;
    away_score?: number;
}

interface LeagueRanking {
    rank: number;
    team_name: string;
    points: number;
    played: number;
    won: number;
    drawn: number;
    lost: number;
    goals_for: number;
    goals_against: number;
    goal_difference: number;
}

export default function LeaguePage() {
    const navigate = useNavigate();
    const { user } = useUserStore();
    const [activeTab, setActiveTab] = useState<'schedule' | 'ranking'>('schedule');
    const [leagueSchedule, setLeagueSchedule] = useState<LeagueMatch[]>([]);
    const [leagueRanking, setLeagueRanking] = useState<LeagueRanking[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string>('');

    useEffect(() => {
        if (activeTab === 'schedule') {
            loadLeagueSchedule();
        } else {
            loadLeagueRanking();
        }
    }, [activeTab]);

    const loadLeagueSchedule = async () => {
        setLoading(true);
        setError('');
        try {
            await APIService.getLeagueSchedule(
                () => {
                    // スケジュールデータを取得（localStorageから）
                    const scheduleData = localStorage.getItem('leagueSchedule');
                    if (scheduleData) {
                        setLeagueSchedule(JSON.parse(scheduleData));
                    }
                },
                (error: string) => {
                    setError(error);
                }
            );
        } catch (err) {
            setError('リーグスケジュールの読み込みに失敗しました');
        } finally {
            setLoading(false);
        }
    };

    const loadLeagueRanking = async () => {
        setLoading(true);
        setError('');
        try {
            await APIService.getLeagueRanking(
                () => {
                    const raw = localStorage.getItem('leagueRanking');
                    if (raw) {
                        const data = JSON.parse(raw);
                        const sorted = [...(Array.isArray(data) ? data : [])].sort(
                            (a, b) => b.league_point - a.league_point
                        );
                        const rankings: LeagueRanking[] = sorted.map((item, idx) => ({
                            rank: idx + 1,
                            team_name: item.club_name,
                            points: item.league_point,
                            played: (item.league_win ?? 0) + (item.league_draw ?? 0) + (item.league_lose ?? 0),
                            won: item.league_win ?? 0,
                            drawn: item.league_draw ?? 0,
                            lost: item.league_lose ?? 0,
                            goals_for: item.league_get_goal ?? 0,
                            goals_against: item.league_lost_goal ?? 0,
                            goal_difference: (item.league_get_goal ?? 0) - (item.league_lost_goal ?? 0),
                        }));
                        setLeagueRanking(rankings);
                    }
                },
                (error: string) => {
                    setError(error);
                }
            );
        } catch (err) {
            setError('リーグランキングの読み込みに失敗しました');
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('ja-JP', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'scheduled': return '予定';
            case 'playing': return '試合中';
            case 'finished': return '終了';
            default: return status;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'scheduled': return '#4cc9f0';
            case 'playing': return '#f72585';
            case 'finished': return '#10b981';
            default: return '#6b7280';
        }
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
                <h1 className={styles.title}>リーグ</h1>
                <div className={styles.userInfo}>
                    <span>{user.display_name}</span>
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.tabs}>
                    <button
                        className={`${styles.tab} ${activeTab === 'schedule' ? styles.active : ''}`}
                        onClick={() => setActiveTab('schedule')}
                    >
                        試合スケジュール
                    </button>
                    <button
                        className={`${styles.tab} ${activeTab === 'ranking' ? styles.active : ''}`}
                        onClick={() => setActiveTab('ranking')}
                    >
                        順位表
                    </button>
                </div>

                {loading && (
                    <div className={styles.loading}>
                        <div className={styles.spinner}></div>
                        <p>データを読み込み中...</p>
                    </div>
                )}

                {error && (
                    <div className={styles.error}>
                        {error}
                    </div>
                )}

                {!loading && !error && activeTab === 'schedule' && (
                    <div className={styles.scheduleSection}>
                        <h2>リーグ戦スケジュール</h2>
                        <div className={styles.matchList}>
                            {leagueSchedule.length === 0 ? (
                                <div className={styles.empty}>
                                    試合スケジュールがありません
                                </div>
                            ) : (
                                leagueSchedule.map((match) => (
                                    <Card key={match.id} className={styles.matchCard}>
                                        <div className={styles.matchInfo}>
                                            <div className={styles.teams}>
                                                <span className={styles.team}>{match.home_team}</span>
                                                <span className={styles.vs}>vs</span>
                                                <span className={styles.team}>{match.away_team}</span>
                                            </div>
                                            <div className={styles.matchDetails}>
                                                <span className={styles.date}>
                                                    {formatDate(match.match_date)}
                                                </span>
                                                <span
                                                    className={styles.status}
                                                    style={{ color: getStatusColor(match.status) }}
                                                >
                                                    {getStatusText(match.status)}
                                                </span>
                                            </div>
                                            {match.status === 'finished' && (
                                                <div className={styles.score}>
                                                    {match.home_score} - {match.away_score}
                                                </div>
                                            )}
                                        </div>
                                    </Card>
                                ))
                            )}
                        </div>
                    </div>
                )}

                {!loading && !error && activeTab === 'ranking' && (
                    <div className={styles.rankingSection}>
                        <h2>リーグ順位表</h2>
                        <div className={styles.rankingTable}>
                            <div className={styles.tableHeader}>
                                <span>順位</span>
                                <span>チーム</span>
                                <span>勝点</span>
                                <span>試合</span>
                                <span>勝</span>
                                <span>分</span>
                                <span>敗</span>
                                <span>得点</span>
                                <span>失点</span>
                                <span>得失</span>
                            </div>
                            {leagueRanking.map((team) => (
                                <div key={team.rank} className={styles.tableRow}>
                                    <span className={styles.rank}>{team.rank}</span>
                                    <span className={styles.teamName}>{team.team_name}</span>
                                    <span className={styles.points}>{team.points}</span>
                                    <span>{team.played}</span>
                                    <span>{team.won}</span>
                                    <span>{team.drawn}</span>
                                    <span>{team.lost}</span>
                                    <span>{team.goals_for}</span>
                                    <span>{team.goals_against}</span>
                                    <span className={team.goal_difference >= 0 ? styles.positive : styles.negative}>
                                        {team.goal_difference >= 0 ? '+' : ''}{team.goal_difference}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}