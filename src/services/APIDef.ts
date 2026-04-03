// ============================================================
// API Definitions (ported from Cocos Creator project)
// URL_BASE is proxied through Cloudflare Workers in production
// ============================================================

export class APIDef {
    // Host
    public static readonly URL_BASE: string = import.meta.env.VITE_API_BASE_URL ?? 'http://43.206.56.125:80';
    public static readonly API_URL: string = APIDef.URL_BASE + '/api';

    // LocalStorage keys
    public static readonly USER_LOCAL_STORAGE_KEY = 'user';
    public static readonly USER_SEARCH_STORAGE_KEY = 'userSearch';
    public static readonly USER_PROFILE_STORAGE_KEY = 'userProfile';
    public static readonly PLAYER_STORAGE_KEY = 'player';
    public static readonly USER_HOLDING_PLAYERS_STORAGE_KEY = 'holding';
    public static readonly HOMEMENU_PLAYERS_STORAGE_KEY = 'homemenu';
    public static readonly LEAGUE_SCHEDULE_STORAGE_KEY = 'leagueSchedule';
    public static readonly CLUB_SCHEDULE_STORAGE_KEY = 'clubSchedule';
    public static readonly KICKOFF_INFO_STORAGE_KEY = 'kickoffInfo';
    public static readonly LEAGUE_RANKING_STORAGE_KEY = 'leagueRanking';
    public static readonly TESTMATCH_LIST_STORAGE_KEY = 'testmatchList';
    public static readonly TESTMATCH_LOG_STORAGE_KEY = 'testmatchLog';
    public static readonly CLUB_STATS_STORAGE_KEY = 'clubStats';
    public static readonly GACHA_INFO_STORAGE_KEY = 'gachaInfo';
    public static readonly GACHA_RESULT_STORAGE_KEY = 'gachaResult';
    public static readonly ITEM_MASTER_STORAGE_KEY = 'itemMaster';
    public static readonly PLAYER_GRADEUP_MASTER_STORAGE_KEY = 'gradeupMaster';
    public static readonly PLAYER_LEVELUP_MASTER_STORAGE_KEY = 'levelupMaster';
    public static readonly SKILL_MASTER_STORAGE_KEY = 'skillMaster';
    public static readonly SKILL_LEVELUP_MASTER_STORAGE_KEY = 'skilllvupMaster';
    public static readonly MARKET_PLAYERS_STORAGE_KEY = 'market';
    public static readonly STANDING_STORAGE_KEY = 'standing';
    public static readonly FORMATION_STORAGE_KEY = 'formation';
    public static readonly DM_THREADS_STORAGE_KEY = 'dmThreads';
    public static readonly NOTICE_STORAGE_KEY = 'notice';
    public static readonly WORDS_STORAGE_KEY = 'words';
    public static readonly OTHER_PROFILE_STORAGE_KEY = 'otherProfile';

    // Common headers
    public static readonly COMMON_HEADER = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    };

    // User API endpoints
    public static readonly UserSignUpGuest = APIDef.API_URL + '/v1/user/sign/up/guest';
    public static readonly UserSignIn = APIDef.API_URL + '/v1/user/sign/in';
    public static readonly UserSignOut = APIDef.API_URL + '/v1/user/sign/out';
    public static readonly UserChangeName = APIDef.API_URL + '/v1/user/change_name';
    public static readonly UserRescueNonce = APIDef.API_URL + '/v1/user/rescue/nonce';
    public static readonly UserStatus = APIDef.API_URL + '/v1/user/status';
    public static readonly ExchangeItem = APIDef.API_URL + '/v1/user/exchange';
    public static readonly TutorialFlag = APIDef.API_URL + '/v1/user/tutorial';
    public static readonly UserChangeFace = APIDef.API_URL + '/v1/user/change/face';
    public static readonly GetDirectMessage = APIDef.API_URL + '/v1/user/dm/get';
    public static readonly PushDirectMessage = APIDef.API_URL + '/v1/user/dm/push';
    public static readonly UserGetProfile = APIDef.API_URL + '/v1/user/profile';
    public static readonly UserSearch = APIDef.API_URL + '/v1/user/search';

    // Player API endpoints
    public static readonly PlayerStats = APIDef.API_URL + '/v1/player/stats';
    public static readonly HomeMenuPlayer = APIDef.API_URL + '/v1/player/homemenu';
    public static readonly HoldingPlayerList = APIDef.API_URL + '/v1/player/holding';
    public static readonly PlayerLevelUp = APIDef.API_URL + '/v1/player/levelup';
    public static readonly PlayerGradeUp = APIDef.API_URL + '/v1/player/gradeup';
    public static readonly ChangePlayerSkill = APIDef.API_URL + '/v1/player/change/skill';

    // Lottery / Scout API endpoints
    public static readonly LotteryScout = APIDef.API_URL + '/v1/lottery/scout/money';
    public static readonly LotteryTicketScout = APIDef.API_URL + '/v1/lottery/scout/ticket';

    // Kickoff API endpoints
    public static readonly KickOffInfo = APIDef.API_URL + '/v1/kickoff/info';

    // Shop API endpoints
    public static readonly BuyItem = APIDef.API_URL + '/v1/shop/buy/item';
    public static readonly SellItem = APIDef.API_URL + '/v1/shop/sell/item';
    public static readonly SellPlayer = APIDef.API_URL + '/v1/shop/sell/player';

    // TestMatch API endpoints
    public static readonly TestMatch = APIDef.API_URL + '/v1/testmatch';
    public static readonly EditTestMatchClub = APIDef.API_URL + '/v1/testmatch/edit';
    public static readonly GetTestMatchList = APIDef.API_URL + '/v1/testmatch/list';
    public static readonly SetPieceProtect = APIDef.API_URL + '/v1/testmatch/protect';
    public static readonly GetBoxGachaInfo = APIDef.API_URL + '/v1/testmatch/boxgacha';
    public static readonly DrawBoxGacha = APIDef.API_URL + '/v1/testmatch/boxgacha/draw';

    // League API endpoints
    public static readonly ClubSchedule = APIDef.API_URL + '/v1/league/schedule/club';
    public static readonly LeagueSchedule = APIDef.API_URL + '/v1/league/schedule/league';
    public static readonly ClubRanking = APIDef.API_URL + '/v1/league/ranking/club';
    public static readonly LeagueRankingByLeagueId = APIDef.API_URL + '/v1/league/ranking/byleague';
    public static readonly LeagueRankingByClubId = APIDef.API_URL + '/v1/league/ranking/byclub';

    // Club API endpoints
    public static readonly ClubStats = APIDef.API_URL + '/v1/club/stats';
    public static readonly ClubJoinPlayer = APIDef.API_URL + '/v1/club/join';
    public static readonly ClubUniPractice = APIDef.API_URL + '/v1/club/unipractice';

    // Team API endpoints
    public static readonly TeamCreate = APIDef.API_URL + '/v1/team/create';

    // Master data API endpoint
    public static readonly GetMasterData = APIDef.API_URL + '/v1/master';
}
