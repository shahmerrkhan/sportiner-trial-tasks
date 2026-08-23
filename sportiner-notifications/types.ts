export interface NotificationPreferences {
    masterEnabled: boolean;
    maxPerWeek: number;
    gameUpdates: boolean;
    messages: boolean;
    newGames: boolean;
}

export const FREQUENCY_OPTIONS = [3,5,6,10,14];