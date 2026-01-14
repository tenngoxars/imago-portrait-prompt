import type { PortraitPromptOptions, Gender } from './types';

export const NSFW_POSE_KEYS = new Set([
    'kitten_lookback',
    'm_squat',
    'closeup_glutes',
    'closeup_chest',
    'pov_bed_twist'
]);

export const NSFW_TOP_KEYS = new Set([
    'none' // topless
]);

export const NSFW_BOTTOM_KEYS = new Set([
    'none' // no panties
]);

export const NSFW_MOOD_KEYS = new Set([
    'ahegao',
    'sultry_gaze'
]);

const SAFE_DEFAULTS = {
    female: {
        top: 'soft_blouse',
        bottom: 'midi_skirt'
    },
    male: {
        top: 'button_down_shirt',
        bottom: 'tailored_trousers'
    },
    agender: {
        top: 'casual_tee',
        bottom: 'denim_jeans'
    }
} as const;

export function applySafeMode(options: PortraitPromptOptions): PortraitPromptOptions {
    if (!options.safeMode) return options;

    const filtered = { ...options };
    const gender: Gender = options.gender || 'female';
    const defaults = SAFE_DEFAULTS[gender];

    if (filtered.pose && NSFW_POSE_KEYS.has(filtered.pose)) {
        delete filtered.pose;
    }

    if (filtered.top && NSFW_TOP_KEYS.has(filtered.top)) {
        filtered.top = defaults.top;
    }

    if (filtered.bottom && NSFW_BOTTOM_KEYS.has(filtered.bottom)) {
        filtered.bottom = defaults.bottom;
    }

    if (filtered.mood && NSFW_MOOD_KEYS.has(filtered.mood)) {
        filtered.mood = 'confident_smile';
    }

    return filtered;
}

export function getSafeKeywords<T extends Record<string, string>>(
    keywords: T,
    nsfwKeys: Set<string>
): Partial<T> {
    const safe: Partial<T> = {};
    for (const [key, value] of Object.entries(keywords)) {
        if (!nsfwKeys.has(key)) {
            (safe as Record<string, string>)[key] = value;
        }
    }
    return safe;
}
