import type { PortraitPromptOptions, PortraitPromptResult, Gender } from './types';
import { joinParts, lookupKeyword, truncateAtWord } from './utils';
import { applySafeMode } from './safeMode';
import {
    POSE_KEYWORDS,
    SCENE_KEYWORDS,
    TOP_KEYWORDS,
    BOTTOM_KEYWORDS,
    FOOTWEAR_KEYWORDS,
    HOSIERY_TYPE_KEYWORDS,
    HOSIERY_MATERIAL_KEYWORDS,
    STYLE_MODE_KEYWORDS,
    MOOD_KEYWORDS,
    QUALITY_SUFFIX_KEYWORDS,
    ETHNICITY_KEYWORDS,
    BODY_TYPE_KEYWORDS,
    MALE_BODY_TYPE_KEYWORDS,
    AGENDER_BODY_TYPE_KEYWORDS,
    HAIR_STYLE_KEYWORDS,
    NECK_BODY_ACCESSORIES_KEYWORDS,
    HAIR_CLIP_KEYWORDS,
    EARRING_KEYWORDS,
    GLASSES_KEYWORDS
} from './keywords';

const MAX_PROMPT_LENGTH = 1000;

export const DEFAULT_NEGATIVE_PROMPT =
    "deformed, distorted, disfigured, poorly drawn, bad anatomy, wrong anatomy, " +
    "extra limb, missing limb, floating limbs, mutated hands and fingers, " +
    "disconnected limbs, mutation, mutated, ugly, disgusting, blurry, amputation, " +
    "watermark, text, logo, signature";

export function buildPortraitPrompt(inputOptions: PortraitPromptOptions): PortraitPromptResult {
    const options = applySafeMode(inputOptions);

    const parts: string[] = [];
    const gender = options.gender || 'female';

    if (options.customBasePrompt) {
        parts.push(options.customBasePrompt);
    }

    if (options.styleMode) {
        const styleKeyword = lookupKeyword(STYLE_MODE_KEYWORDS, options.styleMode);
        if (styleKeyword) parts.push(styleKeyword);
    }

    parts.push(buildSubjectDescription(gender, options.ethnicity, options.bodyType));

    if (options.pose) {
        const poseKeyword = lookupKeyword(POSE_KEYWORDS, options.pose);
        if (poseKeyword) parts.push(poseKeyword);
    }

    if (options.top) {
        const topKeyword = lookupKeyword(TOP_KEYWORDS, options.top);
        if (topKeyword) parts.push(topKeyword);
    }
    if (options.bottom) {
        const bottomKeyword = lookupKeyword(BOTTOM_KEYWORDS, options.bottom);
        if (bottomKeyword) parts.push(bottomKeyword);
    }

    const hasHosiery = options.hosieryType && options.hosieryType !== 'none';
    if (hasHosiery) {
        const hosieryParts: string[] = [];
        if (options.hosieryColor) hosieryParts.push(options.hosieryColor);
        if (options.hosieryMaterial) {
            const material = lookupKeyword(HOSIERY_MATERIAL_KEYWORDS, options.hosieryMaterial, '');
            if (material) hosieryParts.push(material);
        }
        const type = lookupKeyword(HOSIERY_TYPE_KEYWORDS, options.hosieryType, '');
        if (type) hosieryParts.push(type);
        if (hosieryParts.length > 0) parts.push(hosieryParts.join(' '));
    }

    if (options.footwear) {
        let footwearKeyword = lookupKeyword(FOOTWEAR_KEYWORDS, options.footwear);
        if (hasHosiery && (footwearKeyword === 'barefoot' || options.footwear === 'none')) {
            footwearKeyword = 'stockinged feet';
        }
        if (footwearKeyword) parts.push(footwearKeyword);
    }

    if (options.scene) {
        const sceneKeyword = lookupKeyword(SCENE_KEYWORDS, options.scene);
        if (sceneKeyword) parts.push(sceneKeyword);
    }
    if (options.lighting) {
        parts.push(truncateAtWord(options.lighting, 60));
    }

    if (options.hair) {
        const hairKeyword = lookupKeyword(HAIR_STYLE_KEYWORDS, options.hair, options.hair);
        if (hairKeyword) parts.push(hairKeyword);
    }

    if (options.mood) {
        const moodKeyword = lookupKeyword(MOOD_KEYWORDS, options.mood);
        if (moodKeyword) parts.push(moodKeyword);
    }

    const accessoriesStr = buildAccessoriesDescription(options.accessories);
    if (accessoriesStr) parts.push(accessoriesStr);

    const styleMode = options.styleMode || 'studio_elegant';
    const qualitySuffix = QUALITY_SUFFIX_KEYWORDS[styleMode] ||
        'photorealistic, sharp focus, skin texture';
    parts.push(qualitySuffix);

    let prompt = joinParts(parts);
    if (prompt.length > MAX_PROMPT_LENGTH) {
        prompt = prompt.slice(0, MAX_PROMPT_LENGTH - 3) + '...';
    }

    return {
        prompt,
        negative: DEFAULT_NEGATIVE_PROMPT
    };
}

function buildSubjectDescription(
    gender: Gender,
    ethnicity?: string,
    bodyType?: string
): string {
    const keywords: string[] = [];

    if (ethnicity && ethnicity !== 'random') {
        const ethnicityKeyword = lookupKeyword(ETHNICITY_KEYWORDS, ethnicity, '');
        if (ethnicityKeyword) keywords.push(ethnicityKeyword);
    }

    if (bodyType) {
        let bodyKeyword = '';
        if (gender === 'agender' && AGENDER_BODY_TYPE_KEYWORDS[bodyType]) {
            bodyKeyword = AGENDER_BODY_TYPE_KEYWORDS[bodyType];
        } else if (gender === 'male' && MALE_BODY_TYPE_KEYWORDS[bodyType]) {
            bodyKeyword = MALE_BODY_TYPE_KEYWORDS[bodyType];
        } else if (BODY_TYPE_KEYWORDS[bodyType]) {
            bodyKeyword = BODY_TYPE_KEYWORDS[bodyType];
        }
        if (bodyKeyword) keywords.push(bodyKeyword);
    }

    if (gender === 'agender') {
        keywords.push('androgynous person');
    } else if (gender === 'male') {
        keywords.push('man');
    } else {
        keywords.push('woman');
    }

    return keywords.join(', ');
}

function buildAccessoriesDescription(
    accessories?: PortraitPromptOptions['accessories']
): string {
    if (!accessories) return '';

    const parts: string[] = [];

    if (accessories.neckBody && accessories.neckBody !== 'none') {
        const keyword = lookupKeyword(NECK_BODY_ACCESSORIES_KEYWORDS, accessories.neckBody, '');
        if (keyword) parts.push(keyword);
    }
    if (accessories.hairClip && accessories.hairClip !== 'none') {
        const keyword = lookupKeyword(HAIR_CLIP_KEYWORDS, accessories.hairClip, '');
        if (keyword) parts.push(keyword);
    }
    if (accessories.earrings && accessories.earrings !== 'none') {
        const keyword = lookupKeyword(EARRING_KEYWORDS, accessories.earrings, '');
        if (keyword) parts.push(keyword);
    }
    if (accessories.glasses && accessories.glasses !== 'none') {
        const keyword = lookupKeyword(GLASSES_KEYWORDS, accessories.glasses, '');
        if (keyword) parts.push(keyword);
    }

    return parts.join(', ');
}

export const buildTurboPrompt = buildPortraitPrompt;
