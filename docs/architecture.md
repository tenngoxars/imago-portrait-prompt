# Architecture

[中文](./architecture_zh.md) | **English**

This library assembles prompts in a deterministic pipeline so outputs are predictable and easy to debug.

## Prompt pipeline

1. **Safe mode filtering** (optional): Removes or replaces NSFW keyword keys.
2. **Custom base prompt**: Prepends `customBasePrompt` if provided.
3. **Style mode**: Adds a style prefix from `STYLE_MODE_KEYWORDS`.
4. **Subject**: Builds ethnicity + body type + gender text.
5. **Pose**: Adds a pose description from `POSE_KEYWORDS`.
6. **Attire**: Adds top/bottom, hosiery, and footwear details.
7. **Scene + lighting**: Adds a scene keyword and free-text lighting.
8. **Hair**: Adds a hair style keyword or free text.
9. **Mood**: Adds an expression keyword.
10. **Accessories**: Adds optional accessory keywords.
11. **Quality suffix**: Adds a mode-specific suffix for output quality.
12. **Join + length cap**: Joins parts with commas and truncates at 1000 chars.

## Negative prompt

A default negative prompt is always returned in `negative` to reduce common artifacts.

## Backward compatibility

`buildTurboPrompt` is kept as an alias of `buildPortraitPrompt`.
