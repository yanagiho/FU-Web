/**
 * Cloudflare Workers - API Proxy / Mock
 *
 * 本番: BACKEND_URL 環境変数でバックエンドにプロキシ
 * 開発: BACKEND_URL が未設定の場合はモックデータを返す
 */

const CORS_HEADERS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Content-Type': 'application/json',
};

function ok(data: unknown) {
    return new Response(JSON.stringify({ status: 'OK', data }), {
        headers: CORS_HEADERS,
    });
}

function ng(message: string) {
    return new Response(JSON.stringify({ status: 'NG', message }), {
        headers: CORS_HEADERS,
    });
}

// ダミーユーザー生成
function mockUser(overrides: Record<string, unknown> = {}) {
    return {
        id: 'mock-user-001',
        display_name: 'テストユーザー',
        profile_face: JSON.stringify({ skin_color: 1, hair_style: 1, hair_color: 1, face_eye: 1, face_mouth: 1 }),
        is_ban: false,
        uni_practice_power: 100,
        socialite_id: 'social-001',
        personal_id: 'ABCD1234',
        nonce: 'nonce-001',
        access_token: 'mock-token-001',
        global_access_token: 'global-token-001',
        created_at: '2025-01-01T00:00:00Z',
        updated_at: new Date().toISOString(),
        deleted_at: null,
        fut_balance_of: 10000,
        grc_balance_of: 50,
        rescue_code: 'RESCUE001',
        skill_ticket_num: 3,
        holding_club_id: null,
        item_list: JSON.stringify([
            { id: 1, amount: 2 },
            { id: 2, amount: 1 },
        ]),
        testmatch_club: JSON.stringify({
            formation: 442,
            player1_id: 1, player2_id: 2, player3_id: 3,
            player4_id: 4, player5_id: 5, player6_id: 6,
            player7_id: 7, player8_id: 8, player9_id: 9,
            player10_id: 10, player11_id: 11,
        }),
        testmatch_grade: 1,
        is_had_piece1: 1, is_had_piece2: 0, is_had_piece3: 0,
        is_had_piece4: 0, is_had_piece5: 0, is_had_piece6: 0, is_had_piece7: 0,
        is_piece_protect: 0,
        piece_protect_count: 0,
        testmatch_win: 3,
        testmatch_lose: 1,
        attack_on_day: 2,
        defence_on_day: 3,
        last_attacked: null,
        testmatch_log: JSON.stringify([
            {
                is_attack: true,
                is_myClub_win: true,
                match_date: new Date(Date.now() - 86400000).toISOString(),
                myClub_name: 'テストFC',
                myClub_formation: 442,
                myClub_power: 1200,
                enemyClub_name: 'ライバルFC',
                enemyClub_formation: 433,
                enemyClub_power: 1100,
                move_piece_number: 3,
                get_fut: 200,
            },
        ]),
        notice_log: null,
        tutorial_flag: JSON.stringify([1]),
        ...overrides,
    };
}

// ダミー選手生成
function mockPlayer(id: number, overrides: Record<string, unknown> = {}) {
    const positions = [1, 2, 3, 4];
    const names = ['田中 勇', '鈴木 剛', '佐藤 翔', '高橋 誠', '渡辺 龍',
                   '伊藤 光', '中村 大', '山本 優', '小林 力', '加藤 颯', '吉田 海'];
    const rarities = [0, 0, 1, 1, 2];
    return {
        id,
        holder_user_id: 'mock-user-001',
        join_club_id: null,
        rarity: rarities[id % rarities.length],
        cost: 10 + id * 5,
        level: 1 + (id % 10),
        name: names[id % names.length],
        country_id: 1,
        skin_color: 1,
        hair_style: (id % 5) + 1,
        hair_color: (id % 4) + 1,
        face_eye: (id % 3) + 1,
        face_mouth: (id % 3) + 1,
        height: 165 + (id % 20),
        weight: 60 + (id % 20),
        position: positions[id % 4],
        physique: 50 + (id % 30),
        agility: 55 + (id % 25),
        dexterity: 48 + (id % 32),
        heroic: 52 + (id % 28),
        positivity: 60 + (id % 20),
        toughness: 45 + (id % 35),
        skill1_id: 1,
        skill2_id: null,
        skill3_id: null,
        skill4_id: null,
        skill_list: null,
        skill_group_id: null,
        last_match: null,
        created_at: '2025-01-01T00:00:00Z',
        updated_at: new Date().toISOString(),
        ...overrides,
    };
}

// ダミーランキング生成
function mockRanking() {
    const clubs = [
        { club_name: 'テストFC', league_point: 45, league_win: 14, league_draw: 3, league_lose: 3, league_get_goal: 42, league_lost_goal: 18 },
        { club_name: 'ライバル連合', league_point: 40, league_win: 12, league_draw: 4, league_lose: 4, league_get_goal: 35, league_lost_goal: 22 },
        { club_name: 'ドリームFC', league_point: 37, league_win: 11, league_draw: 4, league_lose: 5, league_get_goal: 30, league_lost_goal: 20 },
        { club_name: 'サンライズ', league_point: 34, league_win: 10, league_draw: 4, league_lose: 6, league_get_goal: 28, league_lost_goal: 25 },
        { club_name: 'ブルースター', league_point: 30, league_win: 9, league_draw: 3, league_lose: 8, league_get_goal: 25, league_lost_goal: 28 },
    ];
    return clubs.map((c, i) => ({ club_id: i + 1, emblem_frame: 1, emblem_mark: 1, emblem_color: '#4cc9f0', ...c }));
}

// モックルーター
async function handleMock(path: string, body: Record<string, unknown>): Promise<Response> {
    // OPTIONS
    if (path === '') {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    // 新規登録
    if (path === '/api/v1/user/sign/up/guest') {
        const user = mockUser({ display_name: String(body.name ?? 'テストユーザー') });
        return ok(user);
    }

    // ログイン
    if (path === '/api/v1/user/sign/in') {
        return ok({ user: mockUser() });
    }

    // ユーザーステータス
    if (path === '/api/v1/user/status') {
        return ok({ user: mockUser() });
    }

    // 名前変更
    if (path === '/api/v1/user/change_name') {
        return ok({ user: mockUser({ display_name: String(body.name ?? 'テストユーザー') }) });
    }

    // 顔変更
    if (path === '/api/v1/user/change/face') {
        return ok({ user: mockUser() });
    }

    // ユーザー検索
    if (path === '/api/v1/user/search') {
        return ok({
            result: [
                mockUser({ id: 'user-002', display_name: '山田 太郎', personal_id: 'EFGH5678' }),
                mockUser({ id: 'user-003', display_name: '鈴木 花子', personal_id: 'IJKL9012' }),
            ],
        });
    }

    // プロフィール取得
    if (path === '/api/v1/user/profile') {
        return ok(mockUser({ id: String(body.user_id), display_name: '他のユーザー' }));
    }

    // チュートリアル
    if (path === '/api/v1/user/tutorial') {
        return ok({ user: mockUser() });
    }

    // DM取得
    if (path === '/api/v1/user/dm/get') {
        return ok([
            { sender_id: String(body.target_user_id), message: 'こんにちは！', created_at: new Date(Date.now() - 3600000).toISOString() },
            { sender_id: 'mock-user-001', message: 'よろしくお願いします！', created_at: new Date(Date.now() - 1800000).toISOString() },
        ]);
    }

    // DM送信
    if (path === '/api/v1/user/dm/push') {
        return ok({});
    }

    // 所持選手一覧
    if (path === '/api/v1/player/holding') {
        return ok(Array.from({ length: 11 }, (_, i) => mockPlayer(i + 1)));
    }

    // ホームメニュー選手
    if (path === '/api/v1/player/homemenu') {
        return ok(Array.from({ length: 3 }, (_, i) => mockPlayer(i + 1)));
    }

    // 選手レベルアップ
    if (path === '/api/v1/player/levelup') {
        return ok({ player: mockPlayer(Number(body.player_id ?? 1), { level: 5 }) });
    }

    // スカウト
    if (path === '/api/v1/lottery/scout/money') {
        const rank = Number(body.rank ?? 0);
        const pos = Number(body.position ?? 1);
        return ok({ player: mockPlayer(Math.floor(Math.random() * 100) + 1, { rarity: rank, position: pos }) });
    }

    // リーグスケジュール
    if (path === '/api/v1/league/schedule/league') {
        const now = Date.now();
        return ok([
            { id: '1', home_team: 'テストFC', away_team: 'ライバル連合', match_date: new Date(now + 86400000).toISOString(), status: 'scheduled' },
            { id: '2', home_team: 'ドリームFC', away_team: 'テストFC', match_date: new Date(now - 86400000).toISOString(), status: 'finished', home_score: 2, away_score: 1 },
            { id: '3', home_team: 'テストFC', away_team: 'サンライズ', match_date: new Date(now + 172800000).toISOString(), status: 'scheduled' },
        ]);
    }

    // クラブスケジュール
    if (path === '/api/v1/league/schedule/club') {
        return ok([]);
    }

    // リーグランキング
    if (path === '/api/v1/league/ranking/club') {
        return ok(mockRanking());
    }

    // テストマッチ一覧
    if (path === '/api/v1/testmatch/list') {
        return ok([]);
    }

    // テストマッチ実行
    if (path === '/api/v1/testmatch') {
        const win = Math.random() > 0.4;
        const log = {
            is_attack: true,
            is_myClub_win: win,
            match_date: new Date().toISOString(),
            myClub_name: 'テストFC',
            myClub_formation: 442,
            myClub_power: 1200 + Math.floor(Math.random() * 200),
            enemyClub_name: 'ランダムFC',
            enemyClub_formation: 433,
            enemyClub_power: 1100 + Math.floor(Math.random() * 200),
            move_piece_number: Math.floor(Math.random() * 5) + 1,
            get_fut: win ? Math.floor(Math.random() * 300) + 100 : 0,
        };
        const updatedUser = mockUser({
            testmatch_win: win ? 4 : 3,
            testmatch_lose: win ? 1 : 2,
            testmatch_log: JSON.stringify([log]),
            fut_balance_of: win ? 10300 : 10000,
        });
        return ok({ user: updatedUser });
    }

    // テストマッチクラブ編集
    if (path === '/api/v1/testmatch/edit') {
        return ok({ user: mockUser() });
    }

    // 選手売却
    if (path === '/api/v1/shop/sell/player') {
        return ok({ user: mockUser({ fut_balance_of: 10500 }) });
    }

    // アイテム購入
    if (path === '/api/v1/shop/buy/item') {
        return ok({ user: mockUser({ fut_balance_of: 9500 }) });
    }

    // アイテム売却
    if (path === '/api/v1/shop/sell/item') {
        return ok({ user: mockUser({ fut_balance_of: 10200 }) });
    }

    // マスターデータ
    if (path === '/api/v1/master') {
        return ok({
            item_master: [
                { id: 1, name: 'スカウトチケット（ブロンズ）', cost: 500, category: 1, grade: 0, amount_limit: 99, description: 'ブロンズ選手をスカウトできるチケット' },
                { id: 2, name: 'スカウトチケット（シルバー）', cost: 1500, category: 1, grade: 1, amount_limit: 99, description: 'シルバー選手をスカウトできるチケット' },
                { id: 3, name: '強化薬', cost: 300, category: 2, grade: 0, amount_limit: 99, description: '選手のレベルを上げる素材' },
            ],
            gradeup_master: [],
            levelup_master: [],
            skill_master: [],
            skill_levelup_master: [],
        });
    }

    return ng('Not implemented in mock');
}

export default {
    async fetch(request: Request, env: { BACKEND_URL?: string }): Promise<Response> {
        const url = new URL(request.url);

        // CORS preflight
        if (request.method === 'OPTIONS') {
            return new Response(null, { status: 204, headers: CORS_HEADERS });
        }

        if (!url.pathname.startsWith('/api/')) {
            return new Response('Not found', { status: 404 });
        }

        const backendUrl = env.BACKEND_URL ?? '';

        // バックエンドURLが設定されている場合はプロキシ
        if (backendUrl && backendUrl !== 'http://43.206.56.125:80') {
            const targetUrl = backendUrl + url.pathname + url.search;
            const proxied = new Request(targetUrl, {
                method: request.method,
                headers: request.headers,
                body: request.method !== 'GET' && request.method !== 'HEAD' ? request.body : undefined,
            });
            const response = await fetch(proxied);
            const headers = new Headers(response.headers);
            headers.set('Access-Control-Allow-Origin', '*');
            headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
            headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
            return new Response(response.body, { status: response.status, headers });
        }

        // モックモード
        const body = request.method === 'POST'
            ? await request.json().catch(() => ({}))
            : {};
        return handleMock(url.pathname, body as Record<string, unknown>);
    },
} satisfies ExportedHandler<{ BACKEND_URL?: string }>;
