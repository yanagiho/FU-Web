import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../stores/userStore';
import { APIService } from '../../services/APIService';
import { UserRepository } from '../../repositories';
import type { IUsersItem, IItemMaster } from '../../interfaces';
import Button from '../../components/Button';
import Card from '../../components/Card';
import styles from './ItemsPage.module.css';

export default function ItemsPage() {
    const navigate = useNavigate();
    const { user, setUser } = useUserStore();
    const [items, setItems] = useState<IUsersItem[]>([]);
    const [itemMaster, setItemMaster] = useState<IItemMaster[]>([]);
    const [loading, setLoading] = useState(true);
    const [selling, setSelling] = useState<number | null>(null);
    const [buying, setBuying] = useState<number | null>(null);
    const [error, setError] = useState<string>('');
    const [successMsg, setSuccessMsg] = useState<string>('');

    useEffect(() => {
        if (!user) { navigate('/'); return; }
        loadData();
    }, []);

    const loadData = () => {
        setLoading(true);
        APIService.getMasterData(
            () => {
                const raw = localStorage.getItem('itemMaster');
                if (raw) setItemMaster(JSON.parse(raw));
                refreshItems();
                setLoading(false);
            },
            () => {
                refreshItems();
                setLoading(false);
            }
        );
    };

    const refreshItems = () => {
        setItems(UserRepository.getItemList());
    };

    const findMaster = (itemId: number): IItemMaster | undefined => {
        return itemMaster.find((m) => m.id === itemId);
    };

    const handleSell = (itemId: number) => {
        setSelling(itemId);
        setError('');
        setSuccessMsg('');
        APIService.sellItem(
            itemId,
            (updatedUser) => {
                setUser(updatedUser);
                refreshItems();
                setSuccessMsg('アイテムを売却しました');
                setSelling(null);
            },
            (err) => {
                setError(err);
                setSelling(null);
            }
        );
    };

    const handleBuy = (itemId: number) => {
        setBuying(itemId);
        setError('');
        setSuccessMsg('');
        APIService.buyItem(
            itemId,
            (updatedUser) => {
                setUser(updatedUser);
                refreshItems();
                setSuccessMsg('アイテムを購入しました');
                setBuying(null);
            },
            (err) => {
                setError(err);
                setBuying(null);
            }
        );
    };

    const CATEGORY_LABEL: Record<number, string> = {
        1: 'スカウトチケット',
        2: '強化素材',
        3: '回復',
        4: 'その他',
    };

    if (!user) return null;

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <Button variant="secondary" onClick={() => navigate('/home')}>← ホーム</Button>
                <h1 className={styles.title}>🎒 アイテム</h1>
                <div className={styles.balance}>
                    <span>💰 {user.fut_balance_of?.toLocaleString()} FUT</span>
                </div>
            </header>

            <main className={styles.main}>
                {error && <div className={styles.error}>{error}</div>}
                {successMsg && <div className={styles.success}>{successMsg}</div>}

                {/* 所持アイテム */}
                <section>
                    <h2 className={styles.sectionTitle}>所持アイテム</h2>
                    {loading ? (
                        <div className={styles.loading}><div className={styles.spinner} /></div>
                    ) : items.length === 0 ? (
                        <div className={styles.empty}>アイテムを所持していません</div>
                    ) : (
                        <div className={styles.grid}>
                            {items.map((item) => {
                                const master = findMaster(item.id);
                                return (
                                    <Card key={item.id} className={styles.itemCard}>
                                        <div className={styles.itemIcon}>🎁</div>
                                        <div className={styles.itemInfo}>
                                            <div className={styles.itemName}>
                                                {master?.name ?? `アイテム #${item.id}`}
                                            </div>
                                            {master && (
                                                <div className={styles.itemCategory}>
                                                    {CATEGORY_LABEL[master.category] ?? 'その他'}
                                                </div>
                                            )}
                                            <div className={styles.itemAmount}>
                                                所持数: <strong>{item.amount}</strong>
                                            </div>
                                            {master?.description && (
                                                <div className={styles.itemDesc}>{master.description}</div>
                                            )}
                                        </div>
                                        <Button
                                            variant="secondary"
                                            size="small"
                                            loading={selling === item.id}
                                            disabled={selling !== null || buying !== null}
                                            onClick={() => handleSell(item.id)}
                                        >
                                            売却
                                        </Button>
                                    </Card>
                                );
                            })}
                        </div>
                    )}
                </section>

                {/* アイテムショップ */}
                {itemMaster.length > 0 && (
                    <section>
                        <h2 className={styles.sectionTitle}>アイテムショップ</h2>
                        <div className={styles.grid}>
                            {itemMaster.map((master) => (
                                <Card key={master.id} className={styles.itemCard}>
                                    <div className={styles.itemIcon}>🛒</div>
                                    <div className={styles.itemInfo}>
                                        <div className={styles.itemName}>{master.name}</div>
                                        <div className={styles.itemCategory}>
                                            {CATEGORY_LABEL[master.category] ?? 'その他'}
                                        </div>
                                        <div className={styles.itemPrice}>
                                            💰 {master.cost?.toLocaleString()} FUT
                                        </div>
                                        {master.description && (
                                            <div className={styles.itemDesc}>{master.description}</div>
                                        )}
                                    </div>
                                    <Button
                                        variant="primary"
                                        size="small"
                                        loading={buying === master.id}
                                        disabled={selling !== null || buying !== null}
                                        onClick={() => handleBuy(master.id)}
                                    >
                                        購入
                                    </Button>
                                </Card>
                            ))}
                        </div>
                    </section>
                )}

                {/* スカウトチケット */}
                <Card className={styles.ticketCard}>
                    <div className={styles.ticketInfo}>
                        <span className={styles.ticketIcon}>🎫</span>
                        <div>
                            <div className={styles.ticketLabel}>スカウトチケット</div>
                            <div className={styles.ticketCount}>{user.skill_ticket_num} 枚</div>
                        </div>
                    </div>
                </Card>
            </main>
        </div>
    );
}
