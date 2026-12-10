---
permalink: /
title: '<span lang="zh-CN" class="lang-zh shiny-text">你好，我是周子航 👋</span><span lang="en" class="lang-en shiny-text">Hello, I am Zihang Zhou 👋</span>'
title_zh: "周子航：清华大学 NMR × AI 博士与科研工具开发者"
title_en: "Zihang Zhou: Tsinghua Ph.D. Student in NMR and AI"
description_zh: "周子航（Zihang Zhou），清华大学生命科学学院博士研究生，师从薛毅教授，研究方向为 NMR 脉冲程序生成、模型微调、NMRSIM 验证与 AI for Science 科研工具。"
description_en: "Zihang Zhou is a Ph.D. student at Tsinghua University working on NMR pulse program generation, LLM fine-tuning, NMRSIM validation, and open-source AI for Science tools."
modified: 2026-12-10
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

{% include base_path %}

<div lang="zh-CN" class="lang-zh" markdown="1">

关于我
======

我目前在**清华大学生命科学学院[薛毅教授实验室（Rainbow Lab）](http://rainbow.life.tsinghua.edu.cn)**攻读博士学位，本科毕业于**南方科技大学**生命科学专业（综合 GPA 3.84/4，前五学期排名 4/34）。研究方向聚焦 **NMR 与人工智能**。

我兼具扎实的湿实验（大鼠海马电生理、组蛋白伴侣克隆、重组蛋白表达纯化、ITC 等温滴定量热）与计算生物学/AI 训练功底。现阶段主要工作是微调 NMR pulse program 生成模型，并打通 NMRSIM 模拟器建立严谨的多级 benchmark，闭环评估 AI 生成脉冲程序的物理与语法质量。

我也持续开发面向科学计算与多智能体生态的工程工具链，常用技术涵盖 **Python、全栈开发、Docker、Linux** 与 **Skills / MCP / Plugins** 扩展体系，注重代码质量、可复现性和稳健交付。

科研之外的独立开发、家庭实验室与创作已整理到[个人实验室与创作]({{ base_path }}/lab/)。

## 快速导航

- [学术论文与在研工作]({{ base_path }}/publications/)
- [科研项目与开源工具]({{ base_path }}/portfolio/)
- [完整简历]({{ base_path }}/cv/)
- [研究与工程笔记]({{ base_path }}/year-archive/)

研究方向
------

- **NMR pulse program 生成**：构建和微调面向 NMR 脉冲程序的生成模型
- **模型评估**：围绕 9 个测试用例建立 benchmark，并使用 NMRSIM 验证生成质量
- **科研数据工程**：制作高质量 NMR pulse program 微调数据集
- **AI 科研工具**：开发帮助研究者生成、解析、比较和验证脉冲程序的工具

科研方向与项目简述
--------------

我的科研主线是**面向 NMR 脉冲程序的领域大模型生成与严谨评测**：通过 SFT、DPO、GRPO 等方法微调领域语言模型，将自然语言需求转化为符合语法与物理约束的 Bruker 脉冲程序；并打通 NMRSIM 模拟验证，构建涵盖可观测量匹配、严格评分与仿真覆盖度的多级 benchmark，定量评估生成序列的物理正确性。围绕这一主线，我构建了 NMRagent、GraphPulse、nmr-posttrain、evalpulse 与 pp2ast、pp2po、pp2sleepy、spinachpython、topspincli 等工具，覆盖知识检索、脉冲程序解析、后训练、仿真验证与交互式可视化的完整流程；并向 LLaMA-Factory 社区贡献 DPO 算法优化（小显存 8GB+ DPO 训练优化），并以 Lean 4 形式化验证（NMRLean）为脉冲程序建立可证明的精确性质检查（相位循环、梯度矩、采集页脚等）。此外，我参与 AI 驱动的可解释 RNA 能量模型项目，将热力学引擎与神经网络修正结合，用于 RNA 自由能计算和温度响应型核酸工具设计；在分子动力学方法学上，亦开展基于 OpenEvolve 的多时间步长（MTS）朗之万积分器进化与 OpenMM 全原子迁移研究，系统剖析 AI 进化算法对代理基准的过拟合机制。

荣誉与竞赛
------

- **优秀奖** · **第一届全球大学生生命科学挑战赛**（华北赛区 · 研究生组 · 赛道二：AI 基因编辑与核酸工具设计），2026 年 9 月
  - 项目：**AI驱动的可解释RNA能量模型及其在核酸工具设计中的应用**
  - 团队成员：康健宁（队长）、周子航、袁雅萱、时钰
  - 核心工作：融合纯 Python Turner 2004 热力学引擎与基序级神经网络修正，解决近简并构象辨识与变温外推难题，应用于 RNA 温度计等温度响应型核酸工具设计。
  - 链接：[代码仓库](https://github.com/Tonystarkw12/competition) · [赛事官网](https://competition.openlifesci-alliance.org)
- **南方科技大学 年度优秀学生奖学金**：二等奖（2019 – 2020 学年）、三等奖（2020 – 2021 学年）
- **南方科技大学 入学优秀新生奖学金**（2019 年 11 月）
- **Step Thesis 计划入选**：获得大模型训练 token 额度支持
- **Qoder 科研支持计划入选**：获得科研模型积分支持
- **阿里「百慕大」科研大模型系统**：基于个人项目申请账号成功，获得容器沙箱科研资源（**32 核 AMD EPYC 9T95、64 GB 内存**）及一个辅助科研的主智能体 · [平台](https://platform.bermudascope.ai/)

科研项目
--------

### AI NMR Pulse Sequence 生成

[nmr.201014.xyz](https://nmr.201014.xyz)

用 AI 生成并评估 NMR pulse sequence，目标是提升脉冲程序研发效率和结果可靠性。

### NMRagent —— 面向 NMR 的 AI Agent

[nmragent.201014.xyz](https://nmragent.201014.xyz) · [GitHub 仓库](https://github.com/Tonystarkw12/NMRagent)

帮助 NMR 研究者生成、解析、比较和验证脉冲程序的 Agent 智能助手与服务平台，融合 **llmwiki 个人知识库、RAG 混合检索（BM25 + 向量）与 JEV 意图识别**（多模态 JEV 模型 **pplx-decider 27b**）等多种 AI 技术，Agent 具备多模态能力。

### GraphPulse —— NMR 脉冲序列时序图可视化

[graphpulse.201014.xyz](https://graphpulse.201014.xyz) · [项目详情]({{ base_path }}/portfolio/portfolio-5/) · [GitHub 仓库](https://github.com/Tonystarkw12/graphpulse)

TopSpin 风格的现代交互式 NMR 脉冲程序可视化查看器，基于 AST 语义解析将 Bruker 脉冲程序渲染为多通道并发泳道，并支持代码语句与时序事件联动高亮。

### AI 驱动的可解释 RNA 能量模型（竞赛获奖项目）

[GitHub 仓库](https://github.com/Tonystarkw12/competition) · [赛事官网](https://competition.openlifesci-alliance.org)

第一届全球大学生生命科学挑战赛优秀奖项目（团队：康健宁、周子航、袁雅萱、时钰）。构建可解释 RNA 能量模型，通过最近邻基序修正与物理双链表示优化，实现高精度 RNA 自由能计算与构象切换理性设计。

### 多时间步长朗之万积分器进化与 OpenMM 迁移案例研究（技术报告）

[GitHub 仓库](https://github.com/Tonystarkw12/mts-langevin-evolve) · [技术报告 PDF](https://github.com/Tonystarkw12/mts-langevin-evolve/blob/master/paper/paper.pdf)

使用 OpenEvolve 在含非保守旋度力、非线性状态依赖刚度与防作弊单轨迹 O(N) 闸门的 2D 代理基准上进化抗共振多时间步长（MTS）朗之万积分器，发现了大幅超越经典 r-RESPA 与 Mollified Impulse 的新机制；随后通过 OpenMM `CustomIntegrator` 在全原子丙氨酸二肽（GBn2 与 TIP3P/PME）进行 1:1 迁移验证，揭示了代理基准过拟合的诚实负结果，并测绘出真实全原子 MTS 共振墙（~10 fs ≈ π/ω_OH）。项目已归档为方法论案例研究与 5 页技术报告。

### 开源科研工具

我主要维护以下 NMR AI、RNA、分子模拟与科学计算开源项目：

- [GraphPulse](https://github.com/Tonystarkw12/graphpulse)（[在线服务](https://graphpulse.201014.xyz)）：TopSpin 风格的 NMR 脉冲序列时序图交互式可视化工具
- [NMRagent](https://github.com/Tonystarkw12/NMRagent)（[在线服务](https://nmragent.201014.xyz)）：面向 NMR 研究者的 AI Agent 智能助手
- [evalpulse](https://github.com/Tonystarkw12/evalpulseprogram)：兼容 DeepEval 的 NMR 脉冲程序多级评测基准与语义打分套件
- [pp2ast](https://github.com/Tonystarkw12/pp2ast)：Bruker NMR 脉冲程序语法解析器与抽象语法树（AST）构建工具，支持结构分析与 LSP 语言服务器
- [nmr-posttrain](https://github.com/Tonystarkw12/nmr-posttrain)：NMR 脉冲程序大模型后训练套件（SFT + RL/GRPO），统一管理课程微调与物理验证
- [topspincli](https://github.com/Tonystarkw12/topspincli)：Bruker TopSpin 命令行工具，支持 NMR 数据集检查、NMRSIM 物理仿真、FID 处理、数据导出与基准评分
- [competition](https://github.com/Tonystarkw12/competition)：AI 驱动的可解释 RNA 能量模型与核酸工具设计
- [mts-langevin-evolve](https://github.com/Tonystarkw12/mts-langevin-evolve)（[技术报告 PDF](https://github.com/Tonystarkw12/mts-langevin-evolve/blob/master/paper/paper.pdf)）：基于 OpenEvolve 的抗共振多时间步长（MTS）朗之万积分器进化基准与 OpenMM 全原子迁移负结果/方法论案例研究
- [nmrlean](https://github.com/Tonystarkw12/nmr-ctp-lean)：NMR 领域的 Lean 4 形式化验证，对常规 1D–3D Bruker 脉冲程序做精确检查与物理评估（相位循环、梯度矩、采集页脚、Hahn/INEPT 理想自旋动力学），输出可证明的精确性质证书
- [weknoraopenai](https://github.com/Tonystarkw12/weknoraopenai)：WeKnora OpenAI Gateway —— 将 WeKnora 智能体暴露为 OpenAI 兼容 API（`/v1/models`、`/v1/chat/completions`、SSE 流式、会话管理），方便接入 OpenWebUI 等工具
- [pomapython](https://github.com/Tonystarkw12/pomapython)：POMA Python —— 对经典 POMA 2.0（Product Operator 形式体系，Mathematica 包）的 Python 封装，打包为 Python 包，可通过 CLI 调用 POMA 做 PO 仿真
- [molecular-dynamics-coursework](https://github.com/Tonystarkw12/molecular-dynamics-coursework)：结构生物学与分子动力学课程作业仓库，覆盖 AMBER 体系构建、能量最小化、加热、平衡、生产模拟、轨迹分析、自由能计算与可视化，含 MAD2/KRAS 案例及可复现脚本与报告
- [spinachpython](https://github.com/Tonystarkw12/spinachpython)：Bruker .pp 脉冲程序到 Spinach 仿真，输出 FID 并做时域/频域质量评估
- [pp2label](https://github.com/Tonystarkw12/pp2label)：脉冲程序标注与微调数据工程
- pp2po：脉冲程序 Product Operator 形式化仿真与物理语义评分工具
- [pp2sleepy](https://github.com/Tonystarkw12/SLEEPY)：Bruker 脉冲程序验证器，将 AST/timeline 解释为 SLEEPY 自旋动力学演化
- [prodopy-wt](https://github.com/Tonystarkw12/prodopy-wt)：Python 科学工程工具

### 开发者工具

- [ccse](https://ccswitch.201014.xyz/)（[GitHub 仓库](https://github.com/Tonystarkw12/cc-switch-enhanced)）：Claude Code Switch Enhanced 增强切换工具与服务
- [LLaMA-Factory-personal](https://github.com/Tonystarkw12/LLaMA-Factory-personal)：小显存（8GB+）DPO 训练优化 fork，含 NMR 脉冲程序训练数据

更多独立应用、游戏与创作见[个人实验室与创作]({{ base_path }}/lab/)。

技能
----

- **深度学习与模型架构**：熟悉 **CNN、RNN、GNN** 等主流深度学习技术与网络范式；深度理解 **Transformer** 架构原理（注意力机制、位置编码与训练动态），具备从零搭建与自主训练模型的能力
- **AI 与模型后训练 / 强化学习对齐**：精通 SFT、DPO、GRPO、RLHF、RLVR 等大语言模型后训练技术；熟练掌握 **LLaMA-Factory、ms-swift** 等主流微调与强化学习对齐框架；精通多模态微调与 OPSD 在线/序列蒸馏；熟练进行领域数据集构建、微调对齐与多级评测 benchmark 设计
- **AI Agent 与 RAG 智能体技术**：熟练掌握 **LangChain、LangGraph、RAG（检索增强生成）** 等 Agent 架构与多 Agent 协同流，精通工具调用（Tool Use）与科学知识库检索
- **AI 本地化部署与工作流平台**：熟悉 Ollama、vLLM、sglang、strata 引擎等 AI 本地化部署推理软件；熟悉 Dify、n8n 等工作流软件与 ComfyUI 图像/视频生成、personal agents 软件
- **Agent 生态与工具链适配 (Skills / CLI / MCP / Plugins)**：精通 Skills、CLI 工具链、MCP（Model Context Protocol）协议与 Plugins 插件生态扩展；具备针对 **Claude Code、OpenClaw、Pi、DSH、Codex** 等多 Agent 平台与客户端的深度生态适配、跨智能体协议打通与工具集成能力
- **社交平台 Agent 接入与多智能体协作**：能够通过 Agent 将大模型能力接入 **微信、QQ、飞书、钉钉、小红书** 等社交平台；熟悉 **AstrBot** 等 Agent 机器人部署；熟练掌握 **Orca、Multica** 等多智能体协作软件
- **全栈开发与系统工程**：熟练掌握现代全栈开发技术栈（前端 React / TypeScript / Modern CSS，桌面 Rust / Tauri，移动端 鸿蒙 / iOS，后端 Python / FastAPI / Node.js，数据库 PostgreSQL / SQLite / Vector DB / Redis / Elasticsearch / Neo4j，DevOps Docker / Linux / Git 及自托管服务高可用运维），精通 CI/CD 工作流（GitHub Actions、CNB Pipelines 等）的构建与自动化交付
- **知识库与 LLM Wiki**：精通 llmwiki 个人知识库（Tolaria vault + Postgres 向量库 DB9）的构建与维护，熟悉 BM25 + 向量混合检索与知识图谱管理
- **移动端与小程序开发**：熟悉鸿蒙、iOS、Android 客户端开发与桌面端三端（Windows / macOS / Linux）跨端交付；具备微信、支付宝、抖音三平台小程序的独立开发与部署经验
- **计算生物学与分子模拟**：熟练掌握分子对接（传统 AutoDock-Vina 与基于 AI 的 Boltz2 等）、分子动力学模拟（Molecular Dynamics, MD / OpenMM）；熟悉 DNA / RNA 二级结构预测工具（基于传统 Turner 参数的 RNAstructure、ViennaRNA 包如 RNAfold、基于深度学习的 mxfold / mxfold2 等）与 PyMOL 等 3D 分子可视化（可通过 Agent 自动化操控 PyMOL 生成分子图片与动画）；精通 NMR pulse program 脉冲序列设计、解析与 NMRSIM 模拟验证闭环

联系我
------

- 📧 [zhou-zh23@mails.tsinghua.edu.cn](mailto:zhou-zh23@mails.tsinghua.edu.cn)
- 💻 [GitHub](https://github.com/Tonystarkw12) · [ModelScope](https://modelscope.cn/profile/tonykw12) · [Hugging Face](https://huggingface.co/tonykw12) · [CNB](https://cnb.cool/tonykw12)
- 🎓 [Google Scholar](https://scholar.google.com/citations?user=PS_CX0AAAAAJ)
- 🔬 [大衍 AI4S 社区](https://science.tencent.com/dayanAI4S/person/bc6fab896b191f4300b37ed043d36b34/)
- ⚛️ [波尔 Bohrium](https://www.bohrium.com/user/zihang)
- 🧠 [智源社区 BAAI Hub](https://hub.baai.ac.cn/users/122492)

科研之外的爱好、自媒体与合作方式见[个人实验室与创作]({{ base_path }}/lab/)。

</div>

<div lang="en" class="lang-en" markdown="1">

About Me
========

I am currently a **Ph.D. student in the School of Life Sciences at Tsinghua University**, advised by Prof. **Yi Xue** in the **[Yi Xue Laboratory (Rainbow Lab)](http://rainbow.life.tsinghua.edu.cn)**. I received my B.S. in Biological Sciences from **Southern University of Science and Technology (SUSTech)** (Cumulative GPA: 3.84/4.0, Top 4/34). My research is focused on the intersection of **Nuclear Magnetic Resonance (NMR) and Artificial Intelligence**.

I bridge solid wet-lab experimental training (electrophysiology, molecular cloning, recombinant protein expression/purification, and ITC) with deep computational biology and AI alignment methods. Currently, my primary work revolves around fine-tuning domain-specific LLMs for NMR pulse program generation and establishing rigorous multi-tier benchmarks (integrated with NMRSIM simulation) to quantitatively evaluate AI-generated pulse sequences.

I also continuously engineer AI-assisted scientific tools and multi-agent developer workflows with a technical stack centered around **Python, Full-Stack, Docker, Linux**, and **Skills / MCP / Plugins** ecosystem development, prioritizing code quality, reproducibility, and robust delivery.

Independent development, home-lab experiments, and creative work outside research are collected in [Personal Lab & Creative Work]({{ base_path }}/lab/).

Research Interests
------------------

- **NMR Pulse Program Generation**: Developing and fine-tuning domain-specific large language models for scientific pulse sequence generation.
- **Model Evaluation & Benchmarking**: Building multi-tier benchmarks (observable coarse matching, strict scoring, simulation coverage) and validating generative quality using NMRSIM simulation.
- **Scientific Data Engineering**: Curating and auditing high-quality NMR pulse program datasets for domain alignment.
- **AI Scientific Tooling**: Building interactive tools and AI agents to generate, parse, compare, and verify pulse sequences.

Research & Project Summary
--------------------------

My research centers on **domain-specific LLM generation and rigorous evaluation for NMR pulse programs**. I fine-tune domain models with methods such as SFT, DPO, and GRPO to translate natural-language requirements into syntactically and physically valid Bruker pulse programs. I also integrate NMRSIM simulation into multi-tier benchmarks covering observable matching, strict scoring, and simulation coverage to quantitatively assess the physical correctness of generated sequences. This work is supported by a toolchain spanning knowledge retrieval, parsing, post-training, simulation-based validation, and interactive visualization, including NMRagent, GraphPulse, nmr-posttrain, evalpulse, pp2ast, pp2po, pp2sleepy, spinachpython, and topspincli; I contributed DPO algorithm optimization to the LLaMA-Factory community (small-VRAM 8GB+ DPO training) and establish machine-checkable formal verification of pulse programs with Lean 4 (NMRLean), proving exact properties such as phase cycles, gradient moments, and acquisition footers. I have also contributed to an AI-driven interpretable RNA energy model that combines a thermodynamic engine with neural-network correction for RNA free-energy calculation and temperature-responsive nucleic-acid tool design. In molecular dynamics methodology, I used OpenEvolve to evolve anti-resonance multiple-time-step (MTS) Langevin integrators and validated them in all-atom OpenMM to analyze surrogate overfitting in AI-driven algorithm discovery.

Honors & Competitions
---------------------

- **Excellence Award (优秀奖)** · **1st Global College Students Life Science Challenge**, September 2026
  - Division: North China Division · Graduate Track · Track 2: AI Gene Editing & Nucleic Acid Tool Design
  - Project: **AI-Driven Interpretable RNA Energy Model and Its Application in Nucleic Acid Tool Design**
  - Team Members: Jianning Kang (Lead), Zihang Zhou, Yaxuan Yuan, Yu Shi
  - Core Highlights: Built a pure Python Turner 2004 nearest-neighbor engine coupled with a motif-level neural residual network (`MotifCorrectionNet`), substantially improving near-degenerate decoy discrimination (60.34% → 80.28%) and enabling rational design of temperature-responsive RNA switches and thermometers.
  - Links: [Code Repository](https://github.com/Tonystarkw12/competition) · [Official Site](https://competition.openlifesci-alliance.org)
- **SUSTech Outstanding Student Scholarship**: 2nd Prize (AY 2019–2020), 3rd Prize (AY 2020–2021)
- **SUSTech Outstanding Freshman Scholarship** (Nov 2019)
- **Step Thesis Program**: Selected for LLM training token support
- **Qoder Research Support Program**: Selected for research model credits
- **Alibaba “Bermuda” (百慕大) Research LLM System**: Successfully obtained an account through my projects, including a container sandbox (**32-core AMD EPYC 9T95, 64 GB RAM**) and a primary research agent · [Platform](https://platform.bermudascope.ai/)

Research Projects
-----------------

### AI NMR Pulse Sequence Generation

[nmr.201014.xyz](https://nmr.201014.xyz)

An end-to-end platform for generating and benchmarking NMR pulse sequences with AI, aiming to boost research efficiency and synthesis reliability.

### NMRagent —— AI Agent for NMR Spectroscopy

[nmragent.201014.xyz](https://nmragent.201014.xyz) · [GitHub Repository](https://github.com/Tonystarkw12/NMRagent)

An intelligent agent assistant and web platform for NMR researchers, supporting pulse sequence generation, parsing, comparison, and verification. It fuses **llmwiki personal knowledge base, hybrid RAG retrieval (BM25 + vector), and JEV intent recognition** (multimodal JEV model **pplx-decider 27b**) — a multimodal agent reflecting a systematic command of diverse AI techniques.

### GraphPulse —— Interactive Pulse Sequence Diagram Visualizer

[graphpulse.201014.xyz](https://graphpulse.201014.xyz) · [GitHub Repository](https://github.com/Tonystarkw12/graphpulse)

A TopSpin-inspired modern interactive viewer for NMR pulse programs. Powered by AST semantic parsing (`PpAstParser`), it renders concurrent multi-channel lanes (`f1`, `f2`, `grad`, `delay`, `acq`, `meta`) with bidirectional source-to-event highlighting.

### AI-Driven Interpretable RNA Energy Model (Award-Winning Project)

[GitHub Repository](https://github.com/Tonystarkw12/competition) · [Official Site](https://competition.openlifesci-alliance.org)

Award-winning project from the 1st Global College Students Life Science Challenge (Team: Jianning Kang, Zihang Zhou, Yaxuan Yuan, Yu Shi). Constructs an interpretable RNA energy framework using nearest-neighbor motif residual learning and physical duplex modeling for high-precision free-energy computation and dynamic conformation switching.

### AI-Evolved MTS Langevin Integrators & All-Atom OpenMM Transfer Study (Technical Report)

[GitHub Repository](https://github.com/Tonystarkw12/mts-langevin-evolve) · [Technical Report PDF](https://github.com/Tonystarkw12/mts-langevin-evolve/blob/master/paper/paper.pdf)

Evolved anti-resonance multiple-time-step (MTS) Langevin integrators with OpenEvolve on a physically rigorous 2D surrogate featuring non-conservative curl forcing, nonlinear state-dependent stiffness, and strict single-trajectory O(N) anti-cheat gates, outperforming classic r-RESPA and Mollified Impulse. A 1:1 transfer into OpenMM `CustomIntegrator` on all-atom alanine dipeptide (GBn2 and TIP3P/PME) yielded an honest negative result exposing surrogate overfitting and mapped the real all-atom MTS resonance wall (~10 fs ≈ π/ω_OH). Archived as a methodology case study with a 5-page technical report.

### Open-Source Research Tools

I actively maintain the following NMR AI, RNA, molecular simulation, and scientific software repositories:

- [GraphPulse](https://github.com/Tonystarkw12/graphpulse) ([Live Service](https://graphpulse.201014.xyz)): Interactive TopSpin-style NMR pulse sequence timing visualizer
- [NMRagent](https://github.com/Tonystarkw12/NMRagent) ([Live Service](https://nmragent.201014.xyz)): Domain-specific AI Agent assistant for NMR spectroscopy
- [evalpulse](https://github.com/Tonystarkw12/evalpulseprogram): DeepEval-compatible evaluation benchmark & semantic testing suite for NMR pulse sequences
- [pp2ast](https://github.com/Tonystarkw12/pp2ast): Bruker NMR pulse program parser into structured ASTs with tree-sitter support, visualization & LSP IDE integration
- [nmr-posttrain](https://github.com/Tonystarkw12/nmr-posttrain): Pulse program LLM post-training suite (SFT + RL/GRPO) for autonomous NMR pulse sequence design
- [topspincli](https://github.com/Tonystarkw12/topspincli): CLI toolkit for Bruker TopSpin — dataset inspection, NMRSIM physical simulation, FID processing, data export & benchmark scoring
- [competition](https://github.com/Tonystarkw12/competition): Interpretable RNA energy model & nucleic acid tool design
- [mts-langevin-evolve](https://github.com/Tonystarkw12/mts-langevin-evolve) ([Technical Report PDF](https://github.com/Tonystarkw12/mts-langevin-evolve/blob/master/paper/paper.pdf)): OpenEvolve benchmark for anti-resonance MTS Langevin integrators and all-atom OpenMM negative-transfer / methodology case study
- [nmrlean](https://github.com/Tonystarkw12/nmr-ctp-lean): Lean 4 formal verification for NMR — exact checking and physical assessment of routine 1D–3D Bruker pulse programs (phase cycles, gradient moments, acquisition footers, ideal Hahn/INEPT spin dynamics) with machine-checkable property certificates
- [weknoraopenai](https://github.com/Tonystarkw12/weknoraopenai): WeKnora OpenAI Gateway — exposes WeKnora agents as an OpenAI-compatible API (`/v1/models`, `/v1/chat/completions`, SSE streaming, session management) for easy integration with OpenWebUI and other tools
- [pomapython](https://github.com/Tonystarkw12/pomapython): POMA Python — Python wrapper for the classic POMA 2.0 (Product Operator Formalism) Mathematica package, packaged as a Python package callable via CLI for PO simulations
- [molecular-dynamics-coursework](https://github.com/Tonystarkw12/molecular-dynamics-coursework): Structural biology and molecular dynamics coursework covering AMBER system building, minimization, heating, equilibration, production MD, trajectory analysis, free-energy calculations, and visualization, with reproducible MAD2/KRAS case scripts and reports
- [spinachpython](https://github.com/Tonystarkw12/spinachpython): Bridges Bruker .pp pulse programs to Spinach simulation, outputting FID with time-/frequency-domain quality assessment
- [pp2label](https://github.com/Tonystarkw12/pp2label): Pulse program annotation & dataset curation
- pp2po: Product Operator formalization simulation & physical semantic scoring for pulse programs
- [pp2sleepy](https://github.com/Tonystarkw12/SLEEPY): Bruker pulse program validator interpreting AST/timeline as SLEEPY spin-dynamics evolution
- [prodopy-wt](https://github.com/Tonystarkw12/prodopy-wt): Scientific Python engineering utilities

### Developer Tools

- [ccse](https://ccswitch.201014.xyz/) ([GitHub](https://github.com/Tonystarkw12/cc-switch-enhanced)): Claude Code Switch Enhanced configuration manager & live service
- [LLaMA-Factory-personal](https://github.com/Tonystarkw12/LLaMA-Factory-personal): Small-VRAM (8GB+) DPO optimization fork with NMR pulse program training data

More independent apps, games, and creative work are collected in [Personal Lab & Creative Work]({{ base_path }}/lab/).

Technical Skills
----------------

- **Deep Learning & Model Architectures**: Familiar with **CNN, RNN, GNN**, and classic deep learning paradigms; deep understanding of the **Transformer** architecture (attention mechanisms, positional encoding, training dynamics), capable of implementing and training models from scratch
- **AI & LLM Alignment / Post-Training**: Expert in SFT, DPO, GRPO, RLHF, RLVR, and large language model post-training pipelines; proficient in mainstream fine-tuning and alignment frameworks including **LLaMA-Factory** and **ms-swift**; expert in multimodal fine-tuning and OPSD online/sequential distillation; domain dataset engineering and multi-tier benchmark design
- **AI Agents & RAG Frameworks**: Proficient in **LangChain, LangGraph, RAG (Retrieval-Augmented Generation)**, multi-agent workflows, autonomous tool calling (Tool Use), and scientific knowledge base construction
- **AI Local Deployment & Workflow Platforms**: Familiar with AI local deployment inference software such as Ollama, vLLM, sglang, and the Strata engine; familiar with workflow software such as Dify and n8n, ComfyUI image/video generation, and personal agents software
- **Agent Ecosystem & Toolchain Adaptation (Skills / CLI / MCP / Plugins)**: Expert in designing and developing Skills, CLI toolchains, MCP (Model Context Protocol), and Plugins; specialized in deep multi-agent ecosystem adaptation across **Claude Code, OpenClaw, Pi, DSH, Codex**, etc.
- **Social Platform Agent Integration & Multi-Agent Collaboration**: Connect LLM capabilities to social platforms including **WeChat, QQ, Feishu, DingTalk, and Xiaohongshu (RED)** through Agents; deploy Agent bots using **AstrBot**; proficient in multi-agent collaboration software such as **Orca** and **Multica**
- **Full-Stack Development & Engineering**: Proficient in modern full-stack development (Frontend: React / TypeScript / Modern CSS; Desktop: Rust / Tauri; Mobile: HarmonyOS / iOS; Backend: Python / FastAPI / Node.js; Data: PostgreSQL / SQLite / Vector DB / Redis / Elasticsearch / Neo4j; DevOps: Docker / Linux / Git and self-hosted cloud platform management), expert in CI/CD workflows (GitHub Actions, CNB Pipelines, etc.) for build & automated delivery
- **Knowledge Base & LLM Wiki**: Expert in building and maintaining llmwiki personal knowledge base (Tolaria vault + Postgres vector store DB9), familiar with BM25 + vector hybrid retrieval and knowledge graph management
- **Mobile & Mini-Program Development**: Proficient in HarmonyOS, iOS, and Android client development plus three-end desktop (Windows / macOS / Linux) delivery, with independent development and deployment experience across WeChat, Alipay, and Douyin mini-programs
- **Computational Biology & Molecular Simulation**: Proficient in Molecular Docking (traditional AutoDock-Vina and AI-based Boltz2, etc.) and Molecular Dynamics (MD / OpenMM); familiar with DNA / RNA secondary structure prediction tools (Turner-parameter-based RNAstructure, ViennaRNA package such as RNAfold, deep-learning-based mxfold / mxfold2, etc.) and 3D molecular visualization such as PyMOL (including Agent-driven automation of PyMOL to generate molecular images and animations); expert in Bruker NMR pulse sequence design, parsing, and NMRSIM validation loops

Contact Me
----------

- 📧 [zhou-zh23@mails.tsinghua.edu.cn](mailto:zhou-zh23@mails.tsinghua.edu.cn)
- 💻 [GitHub](https://github.com/Tonystarkw12) · [ModelScope](https://modelscope.cn/profile/tonykw12) · [Hugging Face](https://huggingface.co/tonykw12) · [CNB](https://cnb.cool/tonykw12)
- 🎓 [Google Scholar](https://scholar.google.com/citations?user=PS_CX0AAAAAJ)
- 🔬 [Dayan AI4S Community](https://science.tencent.com/dayanAI4S/person/bc6fab896b191f4300b37ed043d36b34/)
- ⚛️ [Bohrium](https://www.bohrium.com/user/zihang)
- 🧠 [BAAI Hub](https://hub.baai.ac.cn/users/122492)

For hobbies, social channels, and collaboration outside research, see [Personal Lab & Creative Work]({{ base_path }}/lab/).

</div>

<div class="tokens-ci-card">
  <p class="page__meta">
    <strong lang="zh-CN" class="lang-zh">开发者社区</strong><strong lang="en" class="lang-en">Developer Community</strong> ·
    <span lang="zh-CN" class="lang-zh">tokens.ci 全球前 100（2026 年 12 月第 75 名）</span><span lang="en" class="lang-en">tokens.ci Global Top 100 (#75, December 2026)</span>
  </p>
  <a href="https://tokens.ci/u/Tonystarkw12" title="tokens.ci profile stats and ranking">
    <img alt="Tokens Stats for @Tonystarkw12" src="https://tokens.ci/api/embed/Tonystarkw12/svg?tokens=compact&cost=compact" loading="lazy" />
  </a>
</div>
