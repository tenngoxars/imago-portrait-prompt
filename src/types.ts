export type Gender = 'female' | 'male' | 'agender';

export interface PortraitPromptOptions {
    gender?: Gender;
    ethnicity?: string;
    bodyType?: string;
    pose?: string;
    styleMode?: string;
    scene?: string;
    lighting?: string;
    top?: string;
    bottom?: string;
    footwear?: string;
    hosieryType?: string;
    hosieryMaterial?: string;
    hosieryColor?: string;
    hair?: string;
    mood?: string;
    accessories?: {
        neckBody?: string;
        hairClip?: string;
        earrings?: string;
        glasses?: string;
    };
    customBasePrompt?: string;
    safeMode?: boolean;
}

export interface PortraitPromptResult {
    prompt: string;
    negative: string;
}
