import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../stores/userStore';
import { APIService } from '../../services/APIService';
import { UserRepository } from '../../repositories';
import Button from '../../components/Button';
import Input from '../../components/Input';
import styles from './DMPage.module.css';

interface DMMessage {
    sender_id: string;
    message: string;
    created_at: string;
}

export default function DMPage() {
    const navigate = useNavigate();
    const { user } = useUserStore();
    const [targetId, setTargetId] = useState<string>('');
    const [inputTargetId, setInputTargetId] = useState<string>('');
    const [messages, setMessages] = useState<DMMessage[]>([]);
    const [newMessage, setNewMessage] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState<string>('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!user) { navigate('/'); return; }
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const loadMessages = (id: string) => {
        setLoading(true);
        setError('');
        APIService.getDirectMessage(
            id,
            () => {
                const raw = localStorage.getItem('dmThreads');
                if (raw) {
                    const data = JSON.parse(raw);
                    setMessages(Array.isArray(data) ? data : []);
                } else {
                    setMessages([]);
                }
                setLoading(false);
            },
            (err) => {
                setError(err);
                setLoading(false);
            }
        );
    };

    const handleOpenChat = () => {
        const id = inputTargetId.trim();
        if (!id) return;
        setTargetId(id);
        loadMessages(id);
    };

    const handleSend = () => {
        if (!newMessage.trim() || !targetId) return;
        setSending(true);
        setError('');
        APIService.pushDirectMessage(
            targetId,
            newMessage.trim(),
            () => {
                const sent: DMMessage = {
                    sender_id: UserRepository.getUserId(),
                    message: newMessage.trim(),
                    created_at: new Date().toISOString(),
                };
                setMessages((prev) => [...prev, sent]);
                setNewMessage('');
                setSending(false);
            },
            (err) => {
                setError(err);
                setSending(false);
            }
        );
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const formatTime = (dateString: string) => {
        const d = new Date(dateString);
        return d.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });
    };

    if (!user) return null;

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <Button variant="secondary" onClick={() => navigate('/home')}>← ホーム</Button>
                <h1 className={styles.title}>💬 ダイレクトメッセージ</h1>
                <div />
            </header>

            {!targetId ? (
                <div className={styles.startChat}>
                    <div className={styles.startCard}>
                        <h2>チャットを開始する</h2>
                        <p>相手のユーザーIDを入力してください</p>
                        <div className={styles.inputRow}>
                            <Input
                                type="text"
                                placeholder="ユーザーID"
                                value={inputTargetId}
                                onChange={(value) => setInputTargetId(value)}
                            />
                            <Button variant="primary" onClick={handleOpenChat} disabled={!inputTargetId.trim()}>
                                開く
                            </Button>
                        </div>
                        {error && <div className={styles.error}>{error}</div>}
                    </div>
                </div>
            ) : (
                <div className={styles.chatContainer}>
                    <div className={styles.chatHeader}>
                        <span className={styles.chatTarget}>相手: {targetId}</span>
                        <button className={styles.changeBtn} onClick={() => { setTargetId(''); setMessages([]); setError(''); }}>
                            変更
                        </button>
                    </div>

                    <div className={styles.messages}>
                        {loading ? (
                            <div className={styles.loading}><div className={styles.spinner} /></div>
                        ) : messages.length === 0 ? (
                            <div className={styles.empty}>メッセージがありません。最初のメッセージを送りましょう！</div>
                        ) : (
                            messages.map((msg, idx) => {
                                const isMine = msg.sender_id === UserRepository.getUserId();
                                return (
                                    <div key={idx} className={`${styles.message} ${isMine ? styles.mine : styles.theirs}`}>
                                        <div className={styles.bubble}>{msg.message}</div>
                                        <div className={styles.time}>{formatTime(msg.created_at)}</div>
                                    </div>
                                );
                            })
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {error && <div className={styles.error}>{error}</div>}

                    <div className={styles.inputArea}>
                        <input
                            className={styles.messageInput}
                            type="text"
                            placeholder="メッセージを入力..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyDown={handleKeyDown}
                            disabled={sending}
                        />
                        <Button
                            variant="primary"
                            loading={sending}
                            disabled={!newMessage.trim()}
                            onClick={handleSend}
                        >
                            送信
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
