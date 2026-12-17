---
title: '<span lang="zh-CN" class="lang-zh">AIRI 情绪系统分支</span><span lang="en" class="lang-en">AIRI Emotion System Fork</span>'
title_zh: "AIRI 情绪系统分支"
title_en: "AIRI Emotion System Fork"
description_zh: "在 AI 辅助下为开源 AIRI 增加五维情绪状态、离线规则评估、长期关系羁绊与聊天提示词集成的个人爱好项目。"
description_en: "A personal project adding a five-dimensional emotion state, offline rule-based evaluation, long-term relationship progression, and chat-prompt integration to open-source AIRI with AI assistance."
excerpt: '<span lang="zh-CN" class="lang-zh">个人爱好 · AIRI Fork · 五维情绪 · 长期羁绊 · AI 辅助开发</span><span lang="en" class="lang-en">Personal project · AIRI fork · five-dimensional emotion · relationship progression · AI-assisted development</span>'
collection: portfolio
track: personal
modified: 2026-12-14
---

这是一个科研之外的个人爱好项目：基于开源虚拟角色项目 [AIRI](https://github.com/moeru-ai/airi) 建立社区 [Fork](https://github.com/Tonystarkw12/airi)，在 AI 辅助下新增情绪系统与长期关系成长机制。AIRI 本体的对话、语音与虚拟角色渲染属于上游能力，本分支的重点是情绪状态与角色互动逻辑。

- **五维情绪模型**：愉悦度、唤醒度、信任、好感与稳定性；稳定性调节其他维度的变化幅度，情绪按半衰期向基线衰减
- **离线规则评估**：使用中英文关键词规则识别用户消息中的情绪信号，不调用额外模型；每次状态变化保留原因与规则匹配置信度
- **会话隔离与持久化**：按会话保存情绪状态与最近 100 条事件，清空聊天时同步重置
- **长期关系羁绊**：引入 XP、9 个等级与 4 个关系阶段，保留最近 12 条重要互动，并将关系摘要与最近 3 条互动注入角色系统提示词
- **AI 辅助工程实践**：完成情绪模型移植、类型与 lint 修复、时序调整、单元测试编写及 Fork 文档维护

情绪识别采用可解释的规则方法，规则置信度不代表识别准确率；新增情绪状态与上游角色表情动作尚未建立自动映射。

- [公开 Fork](https://github.com/Tonystarkw12/airi)
- [情绪与羁绊分支](https://github.com/Tonystarkw12/airi/tree/Tonystarkw12/feat/emotion-relationship-bond)
- [上游 AIRI](https://github.com/moeru-ai/airi)
