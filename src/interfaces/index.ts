// ============================================================
// Domain Interfaces (ported from Cocos Creator project)
// ============================================================

export interface ISkill {
    skill_id: number;
    skill_lv: number;
}

export interface IUsersItem {
    id: number;
    amount: number;
}

export interface IGachaInfo {
    grade: number;
    item_id: number;
    remaining_qty: number;
    total_qty: number;
    box_created_at: string;
}

export interface IClubStats {
    club_id: number | null;
    club_name: string;
    emblem_frame: number;
    emblem_mark: number;
    emblem_color: string;
    league_point: number;
    league_win: number;
    league_draw: number;
    league_lose: number;
    now_rank: number;
    next_game_date: string;
}

export interface IRanking {
    club_id: number | null;
    club_name: string;
    emblem_frame: number;
    emblem_mark: number;
    emblem_color: string;
    league_point: number;
    league_win: number;
    league_draw: number;
    league_lose: number;
    league_get_goal: number;
    league_lost_goal: number;
}

export interface IKickoff {
    id: number;
    schedule_time: string;
    game_status: number;
    team_a_result_point: number | null;
    team_b_result_point: number | null;
    team_a: string;
    team_b: string;
}

export interface IClub {
    id: number;
    club_name: string;
    emblem_frame: number;
    emblem_mark: number;
    emblem_color: string;
    league: number;
    league_point: number | null;
    league_win: number | null;
    league_draw: number | null;
    league_lose: number | null;
    manager_id: number | null;
    players: string[] | null;
}

export interface IUser {
    id: string;
    display_name: string;
    profile_face: string;
    is_ban: boolean;
    uni_practice_power: number;
    socialite_id: string;
    personal_id: string;
    nonce: string;
    access_token: string;
    global_access_token: string;
    created_at: string | null;
    updated_at: string | null;
    deleted_at: string | null;
    fut_balance_of: number;
    grc_balance_of: number;
    rescue_code: string;
    skill_ticket_num: number;
    holding_club_id: string | null;
    item_list: string | null;
    testmatch_club: string | null;
    testmatch_grade: number;
    is_had_piece1: number;
    is_had_piece2: number;
    is_had_piece3: number;
    is_had_piece4: number;
    is_had_piece5: number;
    is_had_piece6: number;
    is_had_piece7: number;
    is_piece_protect: number;
    piece_protect_count: number;
    testmatch_win: number;
    testmatch_lose: number;
    attack_on_day: number;
    defence_on_day: number;
    last_attacked: string | null;
    testmatch_log: string | null;
    notice_log: string | null;
    tutorial_flag: string | null;
}

export interface IPlayer {
    id: number;
    holder_user_id: string | null;
    join_club_id: number | null;
    rarity: number | null;
    cost: number | null;
    level: number | null;
    name: string;
    country_id: number | null;
    skin_color: number | null;
    hair_style: number | null;
    hair_color: number | null;
    face_eye: number | null;
    face_mouth: number | null;
    height: number | null;
    weight: number | null;
    position: number | null;
    physique: number | null;
    agility: number | null;
    dexterity: number | null;
    heroic: number | null;
    positivity: number | null;
    toughness: number | null;
    skill1_id: number | null;
    skill2_id: number | null;
    skill3_id: number | null;
    skill4_id: number | null;
    skill_list: ISkill[] | null;
    skill_group_id: string | null;
    last_match: string | null;
    created_at: string | null;
    updated_at: string | null;
}

export interface ITestMatchClub {
    formation: number;
    player1_id: number | null;
    player2_id: number | null;
    player3_id: number | null;
    player4_id: number | null;
    player5_id: number | null;
    player6_id: number | null;
    player7_id: number | null;
    player8_id: number | null;
    player9_id: number | null;
    player10_id: number | null;
    player11_id: number | null;
}

export interface ITestMatchLog {
    is_attack: boolean;
    is_myClub_win: boolean;
    match_date: string;
    myClub_name: string;
    myClub_formation: number;
    myClub_power: number;
    enemyClub_name: string;
    enemyClub_formation: number;
    enemyClub_power: number;
    move_piece_number: number;
    get_fut: number | null;
}

// Master data interfaces
export interface ILevelUpCostMaster {
    id: number;
    grade: number;
    level: number;
    cost: number;
    created_at: string | null;
    updated_at: string | null;
}

export interface IGradeUpCostMaster {
    id: number;
    grade: number;
    cost: number;
    created_at: string | null;
    updated_at: string | null;
}

export interface ISkillLevelUpMaster {
    id: number;
    skill_id: number;
    lv: number;
    agility: number;
    physique: number;
    dexterity: number;
    heroic: number;
    positivity: number;
    toughness: number;
    created_at: string | null;
    updated_at: string | null;
}

export interface ISkillMaster {
    id: number;
    skill_id: number;
    name: string | null;
    category: number;
    grade: number;
    position: number;
    agility: number;
    physique: number;
    dexterity: number;
    heroic: number;
    positivity: number;
    toughness: number;
    description: string;
    created_at: string | null;
    updated_at: string | null;
}

export interface IItemMaster {
    id: number;
    name: string;
    cost: number;
    category: number;
    grade: number;
    amount_limit: number;
    description: string;
}

// Enums
export const ScoutPlayerRankType = {
    Bronze: 0,
    Silver: 1,
    Gold: 2,
} as const;
export type ScoutPlayerRankType = typeof ScoutPlayerRankType[keyof typeof ScoutPlayerRankType];

export const ScoutPlayerPositionType = {
    FW: 1,
    MF: 2,
    DF: 3,
    GK: 4,
} as const;
export type ScoutPlayerPositionType = typeof ScoutPlayerPositionType[keyof typeof ScoutPlayerPositionType];
