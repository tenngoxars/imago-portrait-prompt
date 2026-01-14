# Imago Portrait Prompt

[中文](./README_zh.md) | **English**

[![npm version](https://img.shields.io/npm/v/imago-portrait-prompt?style=for-the-badge)](https://www.npmjs.com/package/imago-portrait-prompt)
[![License](https://img.shields.io/github/license/tenngoxars/imago-portrait-prompt?style=for-the-badge)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)


**Imago Portrait Prompt** is an open-source TypeScript prompt builder for portrait photography.
It provides curated keyword dictionaries and a deterministic builder for consistent prompt output.

> 💡 **Used in Production**: This library powers the prompt generation in [**Imago**](https://github.com/tenngoxars/Imago) – a full-stack open source AI portrait generator.

## Key Features

- **🎯 Structured Prompt Builder**: Assemble prompts from typed options with a stable ordering.
- **🧩 Curated Keyword Sets**: Poses, scenes, clothing, moods, body types, hair, and accessories.
- **🛡️ Safe Mode**: Optional filtering of NSFW keywords for family-friendly usage.
- **⚡️ Ready for Production**: ESM/CJS builds with TypeScript types.
- **🧰 Extensible Inputs**: Support for free-text lighting and custom base prompts.

## Tech Stack

- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build**: [tsup](https://tsup.egoist.dev/)
- **Test**: [Vitest](https://vitest.dev/)

## Quick Start

### 1. Install

```bash
npm install imago-portrait-prompt
```

### 2. Build a prompt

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

## Documentation

- [Setup Guide](docs/setup.md): Install, build, and test locally.
- [Usage Guide](docs/usage.md): Full API options, keyword maps, and safe mode.
- [Architecture](docs/architecture.md): How the prompt pipeline is assembled.

## Contributing

Welcome to submit Pull Requests or Issues! Please read our [Contributing Guide](CONTRIBUTING.md).

## License

[MIT License](LICENSE)
