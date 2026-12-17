---
title: '<span lang="zh-CN" class="lang-zh">NMR Pulse Program AI 生成平台</span><span lang="en" class="lang-en">AI NMR Pulse Sequence Generation Platform</span>'
title_zh: "NMR 脉冲程序 AI 生成平台"
title_en: "AI NMR Pulse Sequence Generation Platform"
description_zh: "端到端的 NMR 脉冲程序生成、评测与验证平台，包含 SFT+DPO 微调模型、多级 benchmark 与 NMRSIM 闭环。"
description_en: "End-to-end NMR pulse sequence generation, benchmarking, and validation with SFT+DPO fine-tuning and NMRSIM closed-loop verification."
excerpt: '<span lang="zh-CN" class="lang-zh">端到端的 NMR 脉冲程序生成、评测与验证平台：SFT+DPO 微调模型 + benchmark + NMRSIM 闭环</span><span lang="en" class="lang-en">End-to-end platform for generating and benchmarking NMR pulse sequences with fine-tuned LLMs and NMRSIM closed-loop validation.</span>'
collection: portfolio
track: professional
modified: 2026-12-11
---

**[nmr.201014.xyz](https://nmr.201014.xyz)** —— 用 AI 生成并评估 NMR pulse sequence 的端到端平台。

相关研究见[在研工作：NMR 脉冲程序生成模型与评测基准]({{ base_path }}/publication/2025-nmr-pulse-generation-benchmark)，更多项目见[项目索引]({{ base_path }}/portfolio/)。

- 以 Qwen3.5-27B 为基座做领域微调（SFT + DPO，自建 1,800+ 偏好对数据）
- 基于 ModernBERT-large 训练 RLHF 奖励模型（pp_rm），对脉冲程序进行质量打分；最终权重已上传 [ModelScope（私有仓库）](https://modelscope.cn/models/tonykw12/modernbert-pulse-program-rm)
- 使用 SwanLab 全程监控训练指标、超参数与运行状态，保留实验记录
- 配套多级评测基准：observable 匹配 + strict score + coverage/confidence
- 生成结果经 NMRSIM 模拟验证，与官方程序在规范化 pulse pattern 层面比对等价性

[![SwanLab](https://cdn.jsdelivr.net/gh/SwanHubX/assets@main/badge1.svg)](https://swanlab.cn/@tonykw12/NMR-PostTrain)

目标是提升脉冲程序研发效率，并让"模型生成的程序能不能上机"变成可量化的问题。
