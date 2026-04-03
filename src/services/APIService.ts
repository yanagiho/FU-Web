import { APIDef } from './APIDef';
import { UserRepository } from '../repositories';
import type { IUser, IPlayer, IRanking } from '../interfaces';
import type { ScoutPlayerRankType, ScoutPlayerPositionType } from '../interfaces';

// ============================================================
// Core HTTP helper (replaces axios with fetch)
// ============================================================
async function post<T>(url: string, body: Record<string, unknown>, accessToken?: string): Promise<T> {
    const headers: Record<string, string> = { ...APIDef.COMMON_HEADER };
    const token = accessToken ?? UserRepository.getIdentity()?.access_token;
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
    });

    if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
    }
    return res.json() as Promise<T>;
}

interface APIResponse<T = unknown> {
    status: 'OK' | 'NG';
    message?: string;
    data: T;
}

// ============================================================
// APIService
// ============================================================
export class APIService {

    // ---------- Auth ----------

    static async signUpGuest(
        name: string,
        password: string,
        onSuccess: (user: IUser) => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<IUser>>(APIDef.UserSignUpGuest, { name, password });
            if (res.status === 'OK') {
                APIService.saveUser(res.data);
                onSuccess(res.data);
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async signIn(
        onSuccess: (user: IUser) => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<{ user: IUser }>>(APIDef.UserSignIn, {
                user_id: UserRepository.getUserId(),
            });
            if (res.status === 'OK') {
                APIService.saveUser(res.data.user);
                onSuccess(res.data.user);
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    // ---------- User ----------

    static async getUserStatus(
        onSuccess: (user: IUser) => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<{ user: IUser }>>(APIDef.UserStatus, {
                user_id: UserRepository.getUserId(),
            });
            if (res.status === 'OK') {
                APIService.saveUser(res.data.user);
                onSuccess(res.data.user);
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async changeName(
        name: string,
        onSuccess: (user: IUser) => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<{ user: IUser }>>(APIDef.UserChangeName, {
                user_id: UserRepository.getUserId(),
                name,
            });
            if (res.status === 'OK') {
                APIService.saveUser(res.data.user);
                onSuccess(res.data.user);
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async changeFace(
        skinColor: number,
        hairStyle: number,
        hairColor: number,
        faceEye: number,
        faceMouth: number,
        onSuccess: (user: IUser) => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<{ user: IUser }>>(APIDef.UserChangeFace, {
                user_id: UserRepository.getUserId(),
                skin_color: skinColor,
                hair_style: hairStyle,
                hair_color: hairColor,
                face_eye: faceEye,
                face_mouth: faceMouth,
            });
            if (res.status === 'OK') {
                APIService.saveUser(res.data.user);
                onSuccess(res.data.user);
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async searchUser(
        searchWord: string,
        onSuccess: () => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<{ result: IUser[] }>>(APIDef.UserSearch, {
                search_word: searchWord,
            });
            if (res.status === 'OK') {
                localStorage.setItem(APIDef.USER_SEARCH_STORAGE_KEY, JSON.stringify(res.data.result));
                onSuccess();
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async getUserProfile(
        userId: string,
        onSuccess: () => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<IUser>>(APIDef.UserGetProfile, { user_id: userId });
            if (res.status === 'OK') {
                localStorage.setItem(APIDef.USER_PROFILE_STORAGE_KEY, JSON.stringify(res.data));
                onSuccess();
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async tutorialFlag(
        flagNumber: number,
        onSuccess: (user: IUser) => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<{ user: IUser }>>(APIDef.TutorialFlag, {
                user_id: UserRepository.getUserId(),
                flag_number: flagNumber,
            });
            if (res.status === 'OK') {
                APIService.saveUser(res.data.user);
                onSuccess(res.data.user);
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    // ---------- Player ----------

    static async getHoldingPlayerList(
        onSuccess: () => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<IPlayer[]>>(APIDef.HoldingPlayerList, {
                user_id: UserRepository.getUserId(),
            });
            if (res.status === 'OK') {
                localStorage.setItem(APIDef.USER_HOLDING_PLAYERS_STORAGE_KEY, JSON.stringify(res.data));
                onSuccess();
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async getHomeMenuPlayer(
        onSuccess: () => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<IPlayer[]>>(APIDef.HomeMenuPlayer, {
                user_id: UserRepository.getUserId(),
            });
            if (res.status === 'OK') {
                localStorage.setItem(APIDef.HOMEMENU_PLAYERS_STORAGE_KEY, JSON.stringify(res.data));
                onSuccess();
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async playerLevelUp(
        playerId: number,
        onSuccess: (player: IPlayer) => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<{ player: IPlayer }>>(APIDef.PlayerLevelUp, {
                user_id: UserRepository.getUserId(),
                player_id: playerId,
            });
            if (res.status === 'OK') {
                onSuccess(res.data.player);
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    // ---------- Scout ----------

    static async lotteryScout(
        rank: ScoutPlayerRankType,
        position: ScoutPlayerPositionType,
        onSuccess: (player: IPlayer) => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<{ player: IPlayer }>>(APIDef.LotteryScout, {
                user_id: UserRepository.getUserId(),
                rank,
                position,
            });
            if (res.status === 'OK') {
                onSuccess(res.data.player);
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    // ---------- League ----------

    static async getLeagueSchedule(
        onSuccess: () => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<unknown>>(APIDef.LeagueSchedule, {
                user_id: UserRepository.getUserId(),
            });
            if (res.status === 'OK') {
                localStorage.setItem(APIDef.LEAGUE_SCHEDULE_STORAGE_KEY, JSON.stringify(res.data));
                onSuccess();
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async getClubSchedule(
        onSuccess: () => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<unknown>>(APIDef.ClubSchedule, {
                user_id: UserRepository.getUserId(),
            });
            if (res.status === 'OK') {
                localStorage.setItem(APIDef.CLUB_SCHEDULE_STORAGE_KEY, JSON.stringify(res.data));
                onSuccess();
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    // ---------- DM ----------

    static async getDirectMessage(
        targetUserId: string,
        onSuccess: () => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<unknown>>(APIDef.GetDirectMessage, {
                user_id: UserRepository.getUserId(),
                target_user_id: targetUserId,
            });
            if (res.status === 'OK') {
                localStorage.setItem(APIDef.DM_THREADS_STORAGE_KEY, JSON.stringify(res.data));
                onSuccess();
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async pushDirectMessage(
        targetUserId: string,
        message: string,
        onSuccess: () => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<unknown>>(APIDef.PushDirectMessage, {
                user_id: UserRepository.getUserId(),
                target_user_id: targetUserId,
                message,
            });
            if (res.status === 'OK') {
                onSuccess();
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    // ---------- League Ranking ----------

    static async getLeagueRanking(
        onSuccess: () => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<IRanking[]>>(APIDef.ClubRanking, {
                user_id: UserRepository.getUserId(),
            });
            if (res.status === 'OK') {
                localStorage.setItem(APIDef.LEAGUE_RANKING_STORAGE_KEY, JSON.stringify(res.data));
                onSuccess();
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    // ---------- Market ----------

    static async sellPlayer(
        playerId: number,
        onSuccess: (user: IUser) => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<{ user: IUser }>>(APIDef.SellPlayer, {
                user_id: UserRepository.getUserId(),
                player_id: playerId,
            });
            if (res.status === 'OK') {
                APIService.saveUser(res.data.user);
                onSuccess(res.data.user);
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async buyItem(
        itemId: number,
        onSuccess: (user: IUser) => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<{ user: IUser }>>(APIDef.BuyItem, {
                user_id: UserRepository.getUserId(),
                item_id: itemId,
            });
            if (res.status === 'OK') {
                APIService.saveUser(res.data.user);
                onSuccess(res.data.user);
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async sellItem(
        itemId: number,
        onSuccess: (user: IUser) => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<{ user: IUser }>>(APIDef.SellItem, {
                user_id: UserRepository.getUserId(),
                item_id: itemId,
            });
            if (res.status === 'OK') {
                APIService.saveUser(res.data.user);
                onSuccess(res.data.user);
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    // ---------- TestMatch ----------

    static async getTestMatchList(
        onSuccess: () => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<unknown>>(APIDef.GetTestMatchList, {
                user_id: UserRepository.getUserId(),
            });
            if (res.status === 'OK') {
                localStorage.setItem(APIDef.TESTMATCH_LIST_STORAGE_KEY, JSON.stringify(res.data));
                onSuccess();
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async createTestMatch(
        onSuccess: (user: IUser) => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<{ user: IUser }>>(APIDef.TestMatch, {
                user_id: UserRepository.getUserId(),
            });
            if (res.status === 'OK') {
                APIService.saveUser(res.data.user);
                onSuccess(res.data.user);
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async editTestMatchClub(
        formation: number,
        playerIds: (number | null)[],
        onSuccess: (user: IUser) => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const body: Record<string, unknown> = {
                user_id: UserRepository.getUserId(),
                formation,
            };
            playerIds.forEach((id, i) => {
                body[`player${i + 1}_id`] = id;
            });
            const res = await post<APIResponse<{ user: IUser }>>(APIDef.EditTestMatchClub, body);
            if (res.status === 'OK') {
                APIService.saveUser(res.data.user);
                onSuccess(res.data.user);
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    static async getBoxGachaInfo(
        onSuccess: () => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<unknown>>(APIDef.GetBoxGachaInfo, {
                user_id: UserRepository.getUserId(),
            });
            if (res.status === 'OK') {
                localStorage.setItem(APIDef.GACHA_INFO_STORAGE_KEY, JSON.stringify(res.data));
                onSuccess();
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    // ---------- Master data ----------

    static async getMasterData(
        onSuccess: () => void,
        onError: (reason: string) => void,
    ): Promise<void> {
        try {
            const res = await post<APIResponse<{
                item_master: unknown;
                gradeup_master: unknown;
                levelup_master: unknown;
                skill_master: unknown;
                skill_levelup_master: unknown;
            }>>(APIDef.GetMasterData, { user_id: UserRepository.getUserId() });
            if (res.status === 'OK') {
                localStorage.setItem(APIDef.ITEM_MASTER_STORAGE_KEY, JSON.stringify(res.data.item_master));
                localStorage.setItem(APIDef.PLAYER_GRADEUP_MASTER_STORAGE_KEY, JSON.stringify(res.data.gradeup_master));
                localStorage.setItem(APIDef.PLAYER_LEVELUP_MASTER_STORAGE_KEY, JSON.stringify(res.data.levelup_master));
                localStorage.setItem(APIDef.SKILL_MASTER_STORAGE_KEY, JSON.stringify(res.data.skill_master));
                localStorage.setItem(APIDef.SKILL_LEVELUP_MASTER_STORAGE_KEY, JSON.stringify(res.data.skill_levelup_master));
                onSuccess();
            } else {
                onError(res.message ?? 'Unknown error');
            }
        } catch (e) {
            onError(String(e));
        }
    }

    // ---------- Internal helpers ----------

    static saveUser(user: IUser): void {
        localStorage.setItem(APIDef.USER_LOCAL_STORAGE_KEY, JSON.stringify(user));
    }

    static updateUserRequestStats(user: IUser): void {
        this.saveUser(user);
    }
}
