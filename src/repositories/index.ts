import { APIDef } from '../services/APIDef';
import type { IUser, IPlayer, IUsersItem, ITestMatchClub, ITestMatchLog } from '../interfaces';

// ============================================================
// UserRepository
// ============================================================
export class UserRepository {
    static getIdentity(): IUser | null {
        const raw = localStorage.getItem(APIDef.USER_LOCAL_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    }

    static getUserId(): string {
        return this.getIdentity()?.id ?? 'user_id';
    }

    static getName(): string {
        return this.getIdentity()?.display_name ?? 'Tester';
    }

    static getFut(): number {
        return this.getIdentity()?.fut_balance_of ?? 0;
    }

    static getGrc(): number {
        return this.getIdentity()?.grc_balance_of ?? 0;
    }

    static getFriendCode(): string {
        return this.getIdentity()?.personal_id ?? '';
    }

    static getProfileFace() {
        const face = this.getIdentity()?.profile_face;
        return face ? JSON.parse(face) : null;
    }

    static getItemList(): IUsersItem[] {
        const raw = this.getIdentity()?.item_list;
        return raw ? JSON.parse(raw) : [];
    }

    static FindItemById(id: number): IUsersItem | undefined {
        return this.getItemList().find(item => item.id === id);
    }

    static getTestMatchClub(): ITestMatchClub | null {
        const raw = this.getIdentity()?.testmatch_club;
        return raw ? JSON.parse(raw) : null;
    }

    static getTestMatchLog(): ITestMatchLog[] {
        const raw = this.getIdentity()?.testmatch_log;
        return raw ? JSON.parse(raw) : [];
    }

    static getTutorialFlag(): number[] {
        const raw = this.getIdentity()?.tutorial_flag;
        return raw ? JSON.parse(raw) : [];
    }

    static getStakePlayerList(): IPlayer[] {
        const raw = localStorage.getItem(APIDef.USER_HOLDING_PLAYERS_STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    }

    static getHomeMenuPlayers(): IPlayer[] {
        const raw = localStorage.getItem(APIDef.HOMEMENU_PLAYERS_STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    }

    static FindPlayerById(id: number): IPlayer | undefined {
        return this.getStakePlayerList().find(p => p.id === id);
    }
}

// ============================================================
// PlayerRepository
// ============================================================
export class PlayerRepository {
    static getIdentity(): IPlayer | null {
        const raw = localStorage.getItem(APIDef.PLAYER_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    }
}

// ============================================================
// DMRepository
// ============================================================
export class DMRepository {
    static getIdentity() {
        const raw = localStorage.getItem(APIDef.DM_THREADS_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    }
}

// ============================================================
// UserSearchRepository
// ============================================================
export class UserSearchRepository {
    static getIdentity(): IUser[] | null {
        const raw = localStorage.getItem(APIDef.USER_SEARCH_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    }
}

// ============================================================
// UserProfileRepository (他人のプロフィール)
// ============================================================
export class UserProfileRepository {
    static getIdentity(): IUser | null {
        const raw = localStorage.getItem(APIDef.USER_PROFILE_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    }
}

// ============================================================
// LeagueScheduleRepository
// ============================================================
export class LeagueScheduleRepository {
    static getIdentity() {
        const raw = localStorage.getItem(APIDef.LEAGUE_SCHEDULE_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    }
}

// ============================================================
// ClubScheduleRepository
// ============================================================
export class ClubScheduleRepository {
    static getIdentity() {
        const raw = localStorage.getItem(APIDef.CLUB_SCHEDULE_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    }
}

// ============================================================
// TestmatchRepository
// ============================================================
export class TestmatchRepository {
    static getIdentity() {
        const raw = localStorage.getItem(APIDef.TESTMATCH_LIST_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    }

    static getLog() {
        const raw = localStorage.getItem(APIDef.TESTMATCH_LOG_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    }
}

// ============================================================
// FormationRepository
// ============================================================
export class FormationRepository {
    static getIdentity() {
        const raw = localStorage.getItem(APIDef.FORMATION_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    }
}

// ============================================================
// MarketRepository
// ============================================================
export class MarketRepository {
    static getIdentity(): IPlayer[] | null {
        const raw = localStorage.getItem(APIDef.MARKET_PLAYERS_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    }
}
