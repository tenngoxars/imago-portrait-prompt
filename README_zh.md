# Imago Portrait Prompt

[English](./README.md) | **中文**

[![npm version](https://img.shields.io/npm/v/imago-portrait-prompt?style=for-the-badge)](https://www.npmjs.com/package/imago-portrait-prompt)
[![License](https://img.shields.io/github/license/tenngoxars/imago-portrait-prompt?style=for-the-badge)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)


**Imago Portrait Prompt** 是一个开源的 TypeScript 人像摄影 Prompt 构建器。
它提供整理好的关键词库和稳定的拼接规则，方便在项目中快速生成一致的提示词。

> 💡 **生产环境应用**：本库为 [**Imago**](https://github.com/tenngoxars/Imago) 提供 Prompt 生成能力 — 一个全栈开源 AI 人像生成器。

## 核心特性

- **🎯 结构化 Prompt 构建**：基于类型化参数，按稳定顺序拼接提示词。
- **🧩 关键词库**：覆盖姿势、场景、服装、情绪、体型、发型与配饰等维度。
- **🛡️ 安全模式**：可选过滤 NSFW 关键词，适配公开或家庭友好场景。
- **⚡️ 生产可用**：同时提供 ESM/CJS 构建与完整 TypeScript 类型。
- **🧰 灵活扩展**：支持自由文本光照与自定义基础 Prompt。

## 技术栈

- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build**: [tsup](https://tsup.egoist.dev/)
- **Test**: [Vitest](https://vitest.dev/)

## 快速开始

### 1. 安装

```bash
npm install imago-portrait-prompt
```

### 2. 构建 Prompt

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

## 文档指引

- [环境配置指南 (Setup Guide)](docs/setup_zh.md)：安装、构建与本地测试。
- [使用指南 (Usage Guide)](docs/usage_zh.md)：完整参数、关键词库与安全模式说明。
- [架构说明 (Architecture)](docs/architecture_zh.md)：Prompt 拼接流程与规则。

## 贡献

欢迎提交 Pull Request 或 Issue！请先阅读[贡献指南](CONTRIBUTING_zh.md)。

## 协议

[MIT License](LICENSE)
