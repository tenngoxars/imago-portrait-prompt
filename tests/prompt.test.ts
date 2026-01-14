import { describe, it, expect } from 'vitest';
import { buildPortraitPrompt, POSE_KEYWORDS, SCENE_KEYWORDS } from '../src';

describe('buildPortraitPrompt', () => {
    it('should build a basic female portrait prompt', () => {
        const result = buildPortraitPrompt({
            gender: 'female',
            ethnicity: 'east_asian',
            bodyType: 'petite',
            pose: 'studio_runway_cross',
            scene: 'photo_studio'
        });

        expect(result.prompt).toContain('East Asian');
        expect(result.prompt).toContain('petite');
        expect(result.prompt).toContain('woman');
        expect(result.prompt).toContain('standing with legs elegantly crossed');
        expect(result.prompt).toContain('photo studio');
        expect(result.negative).toContain('deformed');
    });

    it('should build a male portrait prompt with correct body type', () => {
        const result = buildPortraitPrompt({
            gender: 'male',
            bodyType: 'toned',
            pose: 'wall_lean',
            scene: 'city_street'
        });

        expect(result.prompt).toContain('athletic build');
        expect(result.prompt).toContain('man');
        expect(result.prompt).toContain('leaning against wall');
    });

    it('should include clothing keywords', () => {
        const result = buildPortraitPrompt({
            gender: 'female',
            top: 'casual_tee',
            bottom: 'mini_skirt',
            footwear: 'casual_sneakers'
        });

        expect(result.prompt).toContain('t-shirt');
        expect(result.prompt).toContain('mini skirt');
        expect(result.prompt).toContain('sneakers');
    });

    it('should handle hosiery with stockinged feet', () => {
        const result = buildPortraitPrompt({
            gender: 'female',
            hosieryType: 'pantyhose',
            hosieryMaterial: 'glossy',
            footwear: 'none'
        });

        expect(result.prompt).toContain('pantyhose');
        expect(result.prompt).toContain('stockinged feet');
    });

    it('should include accessories', () => {
        const result = buildPortraitPrompt({
            gender: 'female',
            accessories: {
                neckBody: 'choker',
                earrings: 'delicate_drops',
                glasses: 'cat_eye_sunglasses'
            }
        });

        expect(result.prompt).toContain('choker necklace');
        expect(result.prompt).toContain('drop earrings');
        expect(result.prompt).toContain('cat-eye sunglasses');
    });

    it('should apply safe mode filtering', () => {
        const result = buildPortraitPrompt({
            gender: 'male',
            pose: 'kitten_lookback',
            top: 'none',
            bottom: 'none',
            mood: 'ahegao',
            safeMode: true
        });

        expect(result.prompt).not.toContain('topless');
        expect(result.prompt).not.toContain('no panties');
        expect(result.prompt).not.toContain('looking back over shoulder seductively');
        expect(result.prompt).toContain('shirt');
        expect(result.prompt).toContain('trousers');
        expect(result.prompt).toContain('confident radiant smile');
    });
});

describe('Keywords', () => {
    it('should have pose keywords', () => {
        expect(POSE_KEYWORDS.studio_runway_cross).toBeDefined();
        expect(POSE_KEYWORDS.pov_hand_hold).toBeDefined();
    });

    it('should have scene keywords', () => {
        expect(SCENE_KEYWORDS.cafe).toBeDefined();
        expect(SCENE_KEYWORDS.photo_studio).toBeDefined();
    });
});
