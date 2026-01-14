# 使用指南

[English](./usage.md) | **中文**

本指南涵盖核心 API、关键词库以及安全模式行为。

## 1. 基础用法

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

`buildTurboPrompt` 是 `buildPortraitPrompt` 的别名。

## 2. 关键词库

你可以直接导入关键词字典，用于构建自己的 UI：

```typescript
import { POSE_KEYWORDS, SCENE_KEYWORDS, TOP_KEYWORDS, BOTTOM_KEYWORDS } from 'imago-portrait-prompt';

console.log(POSE_KEYWORDS.studio_runway_cross);
console.log(SCENE_KEYWORDS.cafe);
console.log(TOP_KEYWORDS.casual_tee);
```

常用导出：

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

## 3. 安全模式

安全模式会过滤库内标记为 NSFW 的关键词，并替换为安全默认值。
它不会清理 `customBasePrompt`。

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

## 4. 参数参考

- `gender`: 'female' | 'male' | 'agender'
- `ethnicity`: string (例如 'east_asian', 'white_caucasian')
- `bodyType`: string (例如 'petite', 'athletic', 'hourglass')
- `pose`: string（`POSE_KEYWORDS` 中的 key）
- `styleMode`: string（`STYLE_MODE_KEYWORDS` 中的 key）
- `scene`: string（`SCENE_KEYWORDS` 中的 key）
- `lighting`: string（自由文本，自动截断）
- `top`: string（`TOP_KEYWORDS` 中的 key）
- `bottom`: string（`BOTTOM_KEYWORDS` 中的 key）
- `footwear`: string（`FOOTWEAR_KEYWORDS` 中的 key）
- `hosieryType`: string（`HOSIERY_TYPE_KEYWORDS` 中的 key）
- `hosieryMaterial`: string（`HOSIERY_MATERIAL_KEYWORDS` 中的 key）
- `hosieryColor`: string（自由文本）
- `hair`: string（`HAIR_STYLE_KEYWORDS` 中的 key）
- `mood`: string（`MOOD_KEYWORDS` 中的 key）
- `accessories`: object，包含 `neckBody`、`hairClip`、`earrings`、`glasses`
- `customBasePrompt`: string（追加在最前面）
- `safeMode`: boolean（过滤 NSFW 关键词并替换安全默认值）
