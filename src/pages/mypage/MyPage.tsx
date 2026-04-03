import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../stores/userStore';
import { APIService } from '../../services/APIService';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Input from '../../components/Input';
import styles from './MyPage.module.css';

interface Player {
    id: string;
    name: string;
    position: string;
    level: number;
    overall: number;
    rarity: string;
}

export default function MyPage() {
    const navigate = useNavigate();
    const { user, setUser } = useUserStore();
    const [activeTab, setActiveTab] = useState<'profile' | 'players' | 'stats'>('profile');
    const [players, setPlayers] = useState<Player[]>([]);
    const [loading, setLoading] = useState(false);
    const [editing, setEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        name: '',
        skin_color: '',
        hair_style: '',
        hair_color: '',
        face_eye: '',
        face_mouth: ''
    });
    const [error, setError] = useState<string>('');

    useEffect(() => {
        if (activeTab === 'players') {
            loadPlayers();
        }
    }, [activeTab]);

    useEffect(() => {
        if (user) {
            setEditForm({
                name: user.display_name || '',
                skin_color: user.profile_face ? JSON.parse(user.profile_face).skin_color || '' : '',
                hair_style: user.profile_face ? JSON.parse(user.profile_face).hair_style || '' : '',
                hair_color: user.profile_face ? JSON.parse(user.profile_face).hair_color || '' : '',
                face_eye: user.profile_face ? JSON.parse(user.profile_face).face_eye || '' : '',
                face_mouth: user.profile_face ? JSON.parse(user.profile_face).face_mouth || '' : ''
            });
        }
    }, [user]);

    const loadPlayers = async () => {
        setLoading(true);
        try {
            await APIService.getHoldingPlayerList(
                () => {
                    const playerData = localStorage.getItem('holding');
                    if (playerData) {
                        setPlayers(JSON.parse(playerData));
                    }
                },
                (error: string) => {
                    setError(error);
                }
            );
        } catch (err) {
            setError('選手データの読み込みに失敗しました');
        } finally {
            setLoading(false);
        }
    };

    const handleSaveProfile = async () => {
        if (!user) return;

        setLoading(true);
        setError('');

        try {
            await APIService.changeName(
                editForm.name,
                (updatedUser: any) => {
                    setUser(updatedUser);
                    setEditing(false);
                },
                (error) => {
                    setError(error);
                }
            );
        } catch (err) {
            setError('プロフィールの保存に失敗しました');
        } finally {
            setLoading(false);
        }
    };

    const handleChangeFace = async () => {
        if (!user) return;

        setLoading(true);
        setError('');

        try {
            await APIService.changeFace(
                parseInt(editForm.skin_color) || 1,
                parseInt(editForm.hair_style) || 1,
                parseInt(editForm.hair_color) || 1,
                parseInt(editForm.face_eye) || 1,
                parseInt(editForm.face_mouth) || 1,
                (updatedUser) => {
                    setUser(updatedUser);
                    setEditing(false);
                },
                (error: string) => {
                    setError(error);
                }
            );
        } catch (err) {
            setError('顔の変更に失敗しました');
        } finally {
            setLoading(false);
        }
    };

    const getRarityColor = (rarity: string) => {
        switch (rarity?.toLowerCase()) {
            case 'legendary': return '#ffd700';
            case 'epic': return '#9370db';
            case 'rare': return '#4169e1';
            case 'uncommon': return '#32cd32';
            default: return '#a9a9a9';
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
                <h1 className={styles.title}>マイページ</h1>
                <div className={styles.userId}>
                    ID: #{user.personal_id}
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.tabs}>
                    <button
                        className={`${styles.tab} ${activeTab === 'profile' ? styles.active : ''}`}
                        onClick={() => setActiveTab('profile')}
                    >
                        プロフィール
                    </button>
                    <button
                        className={`${styles.tab} ${activeTab === 'players' ? styles.active : ''}`}
                        onClick={() => setActiveTab('players')}
                    >
                        所持選手 ({players.length})
                    </button>
                    <button
                        className={`${styles.tab} ${activeTab === 'stats' ? styles.active : ''}`}
                        onClick={() => setActiveTab('stats')}
                    >
                        統計
                    </button>
                </div>

                {error && (
                    <div className={styles.error}>
                        {error}
                    </div>
                )}

                {activeTab === 'profile' && (
                    <div className={styles.profileSection}>
                        <Card className={styles.profileCard}>
                            <div className={styles.profileHeader}>
                                <div className={styles.avatar}>
                                    <span className={styles.avatarIcon}>👤</span>
                                </div>
                                <div className={styles.profileInfo}>
                                    <h2>{user.display_name}</h2>
                                    <p>ID: #{user.personal_id}</p>
                                    <div className={styles.currency}>
                                        <span>FUT: {user.fut_balance_of?.toLocaleString()}</span>
                                        <span>GRC: {user.grc_balance_of?.toLocaleString()}</span>
                                    </div>
                                </div>
                                {!editing && (
                                    <Button variant="secondary" onClick={() => setEditing(true)}>
                                        編集
                                    </Button>
                                )}
                            </div>

                            {editing && (
                                <div className={styles.editForm}>
                                    <div className={styles.formGroup}>
                                        <label>ユーザー名</label>
                                        <Input
                                            value={editForm.name}
                                            onChange={(value) => setEditForm({...editForm, name: value})}
                                            placeholder="ユーザー名を入力"
                                        />
                                    </div>

                                    <div className={styles.formRow}>
                                        <div className={styles.formGroup}>
                                            <label>肌の色</label>
                                            <Input
                                                value={editForm.skin_color}
                                                onChange={(value) => setEditForm({...editForm, skin_color: value})}
                                                placeholder="1-5"
                                            />
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label>髪型</label>
                                            <Input
                                                value={editForm.hair_style}
                                                onChange={(value) => setEditForm({...editForm, hair_style: value})}
                                                placeholder="1-10"
                                            />
                                        </div>
                                    </div>

                                    <div className={styles.formRow}>
                                        <div className={styles.formGroup}>
                                            <label>髪の色</label>
                                            <Input
                                                value={editForm.hair_color}
                                                onChange={(value) => setEditForm({...editForm, hair_color: value})}
                                                placeholder="1-10"
                                            />
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label>目の形</label>
                                            <Input
                                                value={editForm.face_eye}
                                                onChange={(value) => setEditForm({...editForm, face_eye: value})}
                                                placeholder="1-5"
                                            />
                                        </div>
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label>口の形</label>
                                        <Input
                                            value={editForm.face_mouth}
                                            onChange={(value) => setEditForm({...editForm, face_mouth: value})}
                                            placeholder="1-5"
                                        />
                                    </div>

                                    <div className={styles.editActions}>
                                        <Button variant="secondary" onClick={() => setEditing(false)}>
                                            キャンセル
                                        </Button>
                                        <Button variant="primary" onClick={handleSaveProfile} loading={loading}>
                                            保存
                                        </Button>
                                        <Button variant="primary" onClick={handleChangeFace} loading={loading}>
                                            顔変更
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </Card>
                    </div>
                )}

                {activeTab === 'players' && (
                    <div className={styles.playersSection}>
                        <h2>所持選手</h2>
                        {loading ? (
                            <div className={styles.loading}>
                                <div className={styles.spinner}></div>
                                <p>選手データを読み込み中...</p>
                            </div>
                        ) : players.length === 0 ? (
                            <div className={styles.empty}>
                                所持選手がいません
                            </div>
                        ) : (
                            <div className={styles.playerGrid}>
                                {players.map((player) => (
                                    <Card key={player.id} className={styles.playerCard}>
                                        <div className={styles.playerHeader}>
                                            <div
                                                className={styles.rarityBadge}
                                                style={{ backgroundColor: getRarityColor(player.rarity) }}
                                            >
                                                {player.rarity}
                                            </div>
                                            <span className={styles.position}>{player.position}</span>
                                        </div>
                                        <div className={styles.playerIcon}>⚽</div>
                                        <div className={styles.playerInfo}>
                                            <h3 className={styles.playerName}>{player.name}</h3>
                                            <div className={styles.playerStats}>
                                                <span>Lv.{player.level}</span>
                                                <span>OVR {player.overall}</span>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'stats' && (
                    <div className={styles.statsSection}>
                        <h2>統計情報</h2>
                        <div className={styles.statsGrid}>
                            <Card className={styles.statCard}>
                                <div className={styles.statIcon}>🏆</div>
                                <div className={styles.statInfo}>
                                    <h3>リーグ戦績</h3>
                                    <p>順位: -</p>
                                    <p>勝点: -</p>
                                </div>
                            </Card>
                            <Card className={styles.statCard}>
                                <div className={styles.statIcon}>⚽</div>
                                <div className={styles.statInfo}>
                                    <h3>総試合数</h3>
                                    <p>試合: -</p>
                                    <p>勝利: -</p>
                                </div>
                            </Card>
                            <Card className={styles.statCard}>
                                <div className={styles.statIcon}>🎯</div>
                                <div className={styles.statInfo}>
                                    <h3>スカウト実績</h3>
                                    <p>総スカウト数: -</p>
                                    <p>レアリティ別: -</p>
                                </div>
                            </Card>
                            <Card className={styles.statCard}>
                                <div className={styles.statIcon}>💰</div>
                                <div className={styles.statInfo}>
                                    <h3>資産推移</h3>
                                    <p>FUT: {user.fut_balance_of?.toLocaleString()}</p>
                                    <p>GRC: {user.grc_balance_of?.toLocaleString()}</p>
                                </div>
                            </Card>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}