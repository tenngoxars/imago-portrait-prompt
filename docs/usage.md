# Usage Guide

[中文](./usage_zh.md) | **English**

This guide covers the core API, keyword maps, and safe mode behavior.

## 1. Basic usage

```typescript
import { buildPortraitPrompt } from 'imago-portrait-prompt';

const result = buildPortraitPrompt({
  gender: 'female',
  ethnicity: 'east_asian',
  bodyType: 'petite',
  pose: 'studio_runway_cross',
  scene: 'photo_studio',
  top: 'soft_blouse',
  bottom: 'midi_skirt',
  mood: 'confident_smile'
});

console.log(result.prompt);
console.log(result.negative);
```

`buildTurboPrompt` is an alias for `buildPortraitPrompt`.

## 2. Keyword maps

You can import keyword dictionaries directly and build your own UI:

```typescript
import { POSE_KEYWORDS, SCENE_KEYWORDS, TOP_KEYWORDS, BOTTOM_KEYWORDS } from 'imago-portrait-prompt';

console.log(POSE_KEYWORDS.studio_runway_cross);
console.log(SCENE_KEYWORDS.cafe);
console.log(TOP_KEYWORDS.casual_tee);
```

Common exports:

- `POSE_KEYWORDS`
- `SCENE_KEYWORDS`
- `TOP_KEYWORDS`
- `BOTTOM_KEYWORDS`
- `FOOTWEAR_KEYWORDS`
- `HOSIERY_TYPE_KEYWORDS`
- `HOSIERY_MATERIAL_KEYWORDS`
- `STYLE_MODE_KEYWORDS`
- `MOOD_KEYWORDS`
- `BODY_TYPE_KEYWORDS`
- `ETHNICITY_KEYWORDS`
- `HAIR_STYLE_KEYWORDS`
- `NECK_BODY_ACCESSORIES_KEYWORDS`
- `HAIR_CLIP_KEYWORDS`
- `EARRING_KEYWORDS`
- `GLASSES_KEYWORDS`

## 3. Safe mode

Safe mode filters a small set of NSFW keywords in this library and replaces them with safe defaults.
It does not sanitize `customBasePrompt`.

```typescript
import { buildPortraitPrompt, getSafeKeywords, POSE_KEYWORDS, NSFW_POSE_KEYS } from 'imago-portrait-prompt';

const safeResult = buildPortraitPrompt({
  gender: 'male',
  pose: 'kitten_lookback',
  top: 'none',
  bottom: 'none',
  mood: 'ahegao',
  safeMode: true
});

const SAFE_POSE_KEYWORDS = getSafeKeywords(POSE_KEYWORDS, NSFW_POSE_KEYS);
```

## 4. Options reference

- `gender`: 'female' | 'male' | 'agender'
- `ethnicity`: string (e.g., 'east_asian', 'white_caucasian')
- `bodyType`: string (e.g., 'petite', 'athletic', 'hourglass')
- `pose`: string (key from `POSE_KEYWORDS`)
- `styleMode`: string (key from `STYLE_MODE_KEYWORDS`)
- `scene`: string (key from `SCENE_KEYWORDS`)
- `lighting`: string (free text, auto-truncated)
- `top`: string (key from `TOP_KEYWORDS`)
- `bottom`: string (key from `BOTTOM_KEYWORDS`)
- `footwear`: string (key from `FOOTWEAR_KEYWORDS`)
- `hosieryType`: string (key from `HOSIERY_TYPE_KEYWORDS`)
- `hosieryMaterial`: string (key from `HOSIERY_MATERIAL_KEYWORDS`)
- `hosieryColor`: string (free text)
- `hair`: string (key from `HAIR_STYLE_KEYWORDS`)
- `mood`: string (key from `MOOD_KEYWORDS`)
- `accessories`: object with `neckBody`, `hairClip`, `earrings`, `glasses`
- `customBasePrompt`: string (prepended to the prompt)
- `safeMode`: boolean (filters NSFW keywords and replaces with safe defaults)
