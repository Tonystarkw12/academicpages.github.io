---
sitemap: true
layout: archive
profile_page: cv
title: '<span lang="zh-CN" class="lang-zh">个人简历</span><span lang="en" class="lang-en">Curriculum Vitae</span>'
title_zh: "周子航的完整简历：教育、科研与开源工作"
title_en: "Curriculum Vitae of Zihang Zhou"
description_zh: "周子航的教育经历、科研经历、NMR 与人工智能研究、开源项目与学术技能。"
description_en: "Education, research experience, NMR and AI work, open-source projects, and technical skills of Zihang Zhou."
modified: 2026-12-17
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

<div lang="zh-CN" class="lang-zh profile-body" markdown="1">

教育经历
------
{: .cv-history }
* 博士（在读），清华大学，<span class="cv-period">2023 – 至今</span>
  * 生命科学学院 · [薛毅实验室 (Rainbow Lab)](http://rainbow.life.tsinghua.edu.cn) · 导师：薛毅 教授
  * 研究方向：NMR 与人工智能交叉 —— 科学程序（pulse program）生成 + NMR 实验验证
  * 目标：用大模型生成可实际执行的 Bruker 脉冲程序，并用模拟与实验闭环验证其正确性
* 学士，南方科技大学，<span class="cv-period">2019 – 2023</span>
  * 生命科学学院 · 生物科学专业 · 综合 GPA：3.84 / 4.0（前五学期排名：4/34）
  * 英语能力：CET-4 634 分、CET-6 589 分、TOEFL 99 分（听力 30 满分，阅读 26）
  * 课程科研训练：完成 [分子动力学课程作业仓库](https://github.com/Tonystarkw12/molecular-dynamics-coursework)，覆盖 AMBER 体系构建、最小化、加热、平衡、生产模拟、轨迹分析、自由能计算与可视化，含 MAD2/KRAS 案例与可复现脚本报告
  * 核心基础课程：高等数学A、线性代数A、大学物理B、化学A、计算机程序设计A（Python）、计算生物学、生物统计学、生物化学、分子生物学、细胞生物学、遗传学等

科研经历
------
{: .cv-history }
* 2023 – 至今：博士研究生，清华大学（导师：薛毅 教授）
  * 微调 NMR pulse program 生成模型（Qwen3.5-27B，SFT + DPO，自建 1,800+ 偏好对训练数据）
  * 基于 ModernBERT-large 训练 NMR pulse program RLHF 奖励模型（pp_rm），通过成对偏好学习对脉冲程序质量打分；完成 5 轮训练与 run2/run5 双模型集成，最终权重、训练代码与评测数据已上传 ModelScope（私有仓库）
  * 使用 SwanLab 全程监控 NMR 后训练指标、超参数与运行状态，保留可追溯实验记录（[SwanLab 项目](https://swanlab.cn/@tonykw12/NMR-PostTrain)）
  * 向 LLaMA-Factory 社区贡献 DPO 算法优化：小显存（8GB+）DPO 训练优化 fork（[LLaMA-Factory-personal](https://github.com/Tonystarkw12/LLaMA-Factory-personal)，含 NMR 脉冲程序训练数据）
  * 构建 NMR pulse program 评测基准：observable 粗匹配 + strict score + coverage/confidence 多级架构，50 文件 / 2,192 条有效语句回归验证，并行化结果逐字节一致
  * 打通 NMRSIM 验证闭环：AI 生成程序与官方程序在规范化 pulse pattern 层面做等价性评测
  * 自研 NMRagent 智能体：融合 **llmwiki 个人知识库、RAG 混合检索（BM25 + 向量）与 JEV 意图识别**（多模态 JEV 模型 **pplx-decider 27b**）等多种 AI 技术，Agent 具备多模态能力，体现对多种 AI 技术的系统性理解；构建 70+ 份 Bruker/NMR 手册结构化知识库支撑生成与检索
  * 修正与标注 Bruker 脉冲序列解析（phase cycle、多通道脉冲、梯度、shape envelope 等）
* 2021.10 – 2022.05：细胞间黏附信号通路与 IP7-RhoGAP 互作机制研究，南方科技大学（指导老师：饶枫 教授）
  * 作为发起人组织 5 人竞赛科研团队，聚焦 RhoA/ROCK 与 IP6K2/IP7 调控细胞间黏附的分子通路
  * 针对 RhoGAP 家族蛋白进行多序列比对与保守结构域分析，设计多组特异性引物并完成重组质粒构建（PCR、酶切酶连与测序验证）
  * 表达纯化 GST 融合蛋白，通过等温滴定量热法（ITC）定量检测焦磷酸肌醇（IP7）小分子与蛋白结构域的结合互作
* 2021.07 – 2021.08：组蛋白伴侣基因克隆与蛋白分离纯化（暑期科研），南方科技大学（指导老师：黄鸿达 教授）
  * 开展组蛋白伴侣（Histone Chaperones）克隆实验，探索其在核小体正确组装中的存储与转运机制
  * 完成目的片段筛选、载体组装、感受态细胞转化与蓝白斑正向筛选；摇菌进行 IPTG 诱导表达，利用超声破碎、Ni-NTA 亲和层析与凝胶过滤层析（分子筛）纯化目标重组蛋白
* 2020.09 – 2021.01：大鼠海马下区齿状回关联记忆编码的电生理研究，南方科技大学（指导老师：侯圣陶 教授）
  * 参与电生理实验，探究大鼠自由探索新物体时海马局部场电位（LFP）慢伽马（slow gamma）神经振荡活动
  * 协助完成大鼠脑内立体定位电极埋植手术与多通道神经电信号采集；设计反向验证实验，在麻醉状态下施加周期性电刺激并记录行为及电生理响应

开源与工程
------
* **NMR 模型与评测**：[NMRagent](https://github.com/Tonystarkw12/NMRagent)（NMR 智能 Agent）、[nmr-posttrain](https://github.com/Tonystarkw12/nmr-posttrain)（脉冲程序 LLM 后训练套件）、[evalpulse](https://github.com/Tonystarkw12/evalpulseprogram)（脉冲程序评测基准）、[nmrlean](https://github.com/Tonystarkw12/nmr-ctp-lean)（用 Lean 4 检查并证明相位循环、梯度矩、采集页脚等性质）
* **解析与可视化**：[GraphPulse](https://github.com/Tonystarkw12/graphpulse)（脉冲序列时序图可视化）、[pp2ast](https://github.com/Tonystarkw12/pp2ast)（脉冲程序 AST 语法解析器）、[pp2label](https://github.com/Tonystarkw12/pp2label)、[topspincli](https://github.com/Tonystarkw12/topspincli)（TopSpin 命令行：数据集检查、NMRSIM 仿真、FID 处理、导出与基准评分）
* **自旋动力学与仿真**：[spinachpython](https://github.com/Tonystarkw12/spinachpython)（.pp → Spinach 仿真与 FID 质量评估）、[pp2sleepy](https://github.com/Tonystarkw12/SLEEPY)（AST/timeline → SLEEPY 自旋动力学）、pp2po（脉冲程序 Product Operator 仿真与物理语义评分）、[pomapython](https://github.com/Tonystarkw12/pomapython)（POMA 2.0 的 Python 封装与 PO 仿真 CLI）
* **分子模拟与计算生物学**：[competition](https://github.com/Tonystarkw12/competition)（可解释 RNA 能量模型）、[mts-langevin-evolve](https://github.com/Tonystarkw12/mts-langevin-evolve)（OpenEvolve 抗共振 MTS 朗之万积分器进化与 OpenMM 全原子迁移案例研究，附技术报告）、[molecular-dynamics-coursework](https://github.com/Tonystarkw12/molecular-dynamics-coursework)（AMBER 课程作业：MAD2/KRAS 模拟、轨迹分析与自由能计算）
* **其他开源项目**：[ccse](https://github.com/Tonystarkw12/cc-switch-enhanced)（Claude Code Switch Enhanced）、[weknoraopenai](https://github.com/Tonystarkw12/weknoraopenai)（WeKnora 智能体转 OpenAI 兼容 API 网关：/v1/models、/v1/chat/completions、SSE 流式、会话管理）、prodopy-wt
* 独立开发并部署多个科研服务：[NMR Pulse Program AI 生成平台](https://nmr.201014.xyz)、[ccse 在线服务](https://ccswitch.201014.xyz/)、[NMRagent 智能助手](https://nmragent.201014.xyz)、[GraphPulse 脉冲序列可视化器](https://graphpulse.201014.xyz) 及配套自托管服务
* 为本地推理引擎封装自动唤醒、空闲卸载、高占用拒启与路由器回退 / 冷却机制，并向 Strata 提交 [PR #9208](https://github.com/Niko1221/Strata/pull/9208)（GPU 占用守卫，草稿）、向 Basalt 提交 [PR #2191](https://github.com/jesdga95/basalt/pull/2191)（严格加载前守卫），两者均待合并
* 研究并集成 vLLM 多卡通信优化，覆盖 NVLink 分层归约与无 NVLink 的共享内存 / Copy Engine 路径；明确区分第三方 RTX 3090 原始基准与 RTX 4090 上的待验证收益
* 参与维护开源 [GPU unlock Ada 项目](https://github.com/JustAResearcher/gpu-unlock-ada)，完成 RTX 4090 Linux 固件解锁、数值正确性验证与多版本 NVIDIA 驱动复现；实测收益限定于特定 Tensor 指令路径，并记录应用层限制、功耗与硬件风险

荣誉与竞赛
------
* **优秀奖**，第一届全球大学生生命科学挑战赛（华北赛区 · 研究生组 · 赛道二：AI 基因编辑与核酸工具设计），2026年9月
  * 项目题目：AI驱动的可解释RNA能量模型及其在核酸工具设计中的应用
  * 团队成员：康健宁（队长）、周子航、袁雅萱、时钰
  * 核心成果：针对经典 Turner 2004 模型在 RNA 自由能与温度依赖性刻画不足的瓶颈，构建融合物理热力学与深度学习修正的可解释 RNA 能量模型（MotifCorrectionNet / Turner-Energy-AI）；在近简并困难构象区分率上大幅提升（60.34% → 80.28%），应用于温度响应型 RNA 开关/温度计的理性设计与实验验证
  * 项目链接：[GitHub 仓库](https://github.com/Tonystarkw12/competition) · [赛事官网](https://competition.openlifesci-alliance.org)
* **年度优秀学生二等奖**，南方科技大学，2019 – 2020 学年
* **年度优秀学生三等奖**，南方科技大学，2020 – 2021 学年
* **入学优秀新生奖学金**，南方科技大学，2019 年 11 月

{% include research-support.md lang="zh" %}

技能
------
* **深度学习与模型架构**：熟悉 **CNN、RNN、GNN** 等主流深度学习技术与网络范式；深度理解 **Transformer** 架构原理（注意力机制、位置编码与训练动态），具备从零搭建与自主训练模型的能力
* **AI 与模型后训练 / 强化学习对齐**：精通 SFT、DPO、GRPO、RLHF、RLVR 等大模型后训练前沿技术；熟练掌握 **LLaMA-Factory、ms-swift** 等主流大模型微调与强化学习对齐框架；熟悉 **SwanLab** 训练全过程监控，跟踪指标、超参数与运行状态；精通多模态微调与 OPSD 在线/序列蒸馏；擅长领域数据集构建与审计、模型自主对齐与多级评测 Benchmark 设计
* **AI Agent 与 RAG 智能体技术**：熟练掌握 **LangChain、LangGraph、RAG（检索增强生成）** 等 Agent 架构与框架；擅长复杂长链路推理规划、多 Agent 协作流、函数调用（Function Calling / Tool Use）以及专业领域知识库体系搭建
* **AI 本地化部署与推理引擎适配**：熟悉 Ollama、vLLM、sglang、Strata、Basalt 等本地推理引擎；具备 CUDA 构建、模型量化、多卡通信路径分析、显存分层调试、投机解码及服务生命周期管理经验；熟悉 Dify、n8n 等工作流软件与 ComfyUI 图像/视频生成、personal agents 软件
* **Agent 生态与工具链适配 (Skills / CLI / MCP / Plugins)**：精通 Skills、CLI 命令行工具链、MCP（Model Context Protocol）协议开发与 Plugins 插件生态扩展；具备针对 **Claude Code、OpenClaw、Pi、DSH、Codex** 等多 Agent 平台与客户端的深度生态适配、跨环境协议对接与智能体工具包自研经验；熟练使用 **CodexHost** 手机端远程查看会话进度、下发任务、追加指令与接管 Agent 工作，实现随时随地的远程研发与多会话管理
* **社交平台 Agent 接入与多智能体协作**：能够通过 Agent 将大模型能力接入 **微信、QQ、飞书、钉钉、小红书** 等社交平台；熟悉 **AstrBot** 等 Agent 机器人部署；熟练掌握 **Orca、Multica** 等多智能体协作软件
* **全栈开发与系统工程**：熟练掌握现代全栈开发技术栈，具备前端（React、TypeScript、Vite、现代响应式 CSS）、桌面（Rust、Tauri）、移动端（鸿蒙、iOS）、后端（Python、FastAPI、Node.js）、数据库（PostgreSQL、SQLite、Vector DB、Redis、Elasticsearch、Neo4j）及 DevOps（Docker 容器化、Linux 环境运维、Git 与自托管云服务交付）全流程实战经验，精通 CI/CD 工作流（GitHub Actions、CNB Pipelines 等）构建与自动化交付
* **服务器安全与数据可靠性运维**：具备自托管服务器与 NAS 的一手运维经验，覆盖 ClamAV 病毒扫描、Restic 备份、RAID 5 / RAID 6 磁盘容错、Fail2ban 暴力破解防护与宝塔面板告警，详见[项目记录]({{ base_path }}/portfolio/portfolio-7/)
* **知识库与 LLM Wiki**：精通 llmwiki 个人知识库（Tolaria vault + Postgres 向量库 DB9）构建与维护，熟悉 BM25 + 向量混合检索与知识图谱管理
* **移动端与小程序开发**：熟悉鸿蒙、iOS、Android 客户端开发与桌面端三端（Windows / macOS / Linux）跨端交付；具备微信、支付宝、抖音三平台小程序的独立开发与部署经验
* **计算生物学与分子模拟**：熟练掌握分子对接（传统 AutoDock-Vina 与基于 AI 的 Boltz2 等）、分子动力学模拟（Molecular Dynamics, MD / OpenMM）；熟悉 DNA / RNA 二级结构预测工具（基于传统 Turner 参数的 RNAstructure、ViennaRNA 包如 RNAfold、基于深度学习的 mxfold / mxfold2 等）与 PyMOL 等 3D 分子可视化（可通过 Agent 自动化操控 PyMOL 生成分子图片与动画）；精通 Bruker TopSpin、NMR 脉冲序列设计与解析、NMRSIM 仿真验证闭环

研究成果
------
{: #publications }
<ul class="cv-publications">
{% for post in site.publications reversed %}
  {% include archive-single-cv.html lang="zh" %}
{% endfor %}
</ul>

开源与服务
------
* 长期维护多个 NMR × AI 方向开源项目，并提供使用文档与 issue 支持

</div>

<div lang="en" class="lang-en profile-body" markdown="1">

Education
---------
{: .cv-history }
* Ph.D. in Life Sciences, Tsinghua University, <span class="cv-period">2023 – Present</span>
  * School of Life Sciences · [Yi Xue Lab (Rainbow Lab)](http://rainbow.life.tsinghua.edu.cn) · Advisor: Prof. Yi Xue
  * Focus: Intersection of NMR and AI —— Scientific Pulse Program Generation + Experimental Validation
  * Goal: Generating executable Bruker pulse sequences via domain LLMs with simulation and experimental closed-loop verification
* B.S. in Biological Sciences, Southern University of Science and Technology (SUSTech), <span class="cv-period">2019 – 2023</span>
  * School of Life Sciences · Major in Biological Sciences · Cumulative GPA: 3.84 / 4.0 (Top 4/34 in first five semesters)
  * English Proficiency: CET-4 634, CET-6 589, TOEFL 99 (Listening: 30/30 full score, Reading: 26)
  * Coursework training: Completed a [molecular dynamics coursework repository](https://github.com/Tonystarkw12/molecular-dynamics-coursework) covering AMBER system building, minimization, heating, equilibration, production MD, trajectory analysis, free-energy calculations, and visualization, with reproducible MAD2/KRAS case scripts and reports
  * Core Coursework: Advanced Mathematics A, Linear Algebra A, General Physics B, General Chemistry A, Computer Programming A (Python), Computational Biology, Biostatistics, Biochemistry, Molecular Biology, Cell Biology, Genetics, etc.

Research Experience
-------------------
{: .cv-history }
* 2023 – Present: Doctoral Researcher, Tsinghua University (Advisor: Prof. Yi Xue)
  * Fine-tuning domain LLMs for NMR pulse programs (Qwen3.5-27B, SFT + DPO, 1,800+ curated preference pairs)
  * Training an NMR pulse program RLHF reward model (pp_rm) on ModernBERT-large for pairwise quality scoring; completed five training runs and a run2/run5 ensemble, with final weights, training code, and evaluation data published to a private ModelScope repository
  * Using SwanLab to monitor NMR post-training metrics, hyperparameters, and runtime status throughout training, maintaining traceable experiment records ([SwanLab project](https://swanlab.cn/@tonykw12/NMR-PostTrain))
  * Contributed DPO algorithm optimization to the LLaMA-Factory community: small-VRAM (8GB+) DPO training optimization fork ([LLaMA-Factory-personal](https://github.com/Tonystarkw12/LLaMA-Factory-personal), including NMR pulse program training data)
  * Developing multi-tier NMR pulse program benchmarks: observable matching + strict statement scoring + simulation coverage, covering 50 files / 2,192 valid statements with bit-level reproducibility
  * Establishing NMRSIM validation loop: evaluating physical equivalence between AI-generated and official Bruker programs across normalized pulse patterns
  * Developed the **NMRagent** agent fusing **llmwiki personal knowledge base, hybrid RAG retrieval (BM25 + vector), and JEV intent recognition** (multimodal JEV model **pplx-decider 27b**) — the agent is multimodal, reflecting a systematic command of diverse AI techniques; built a structured knowledge base over 70+ Bruker/NMR manuals supporting generation and retrieval
  * Structural annotation and parsing of Bruker pulse sequences (phase cycles, multi-channel RF, gradients, shape envelopes)
* Oct 2021 – May 2022: Intercellular Adhesion Signaling & IP7-RhoGAP Interaction, SUSTech (Advisor: Prof. Feng Rao)
  * Initiated and led a 5-member student research competition team investigating RhoA/ROCK and IP6K2/IP7 pathways in cell adhesion
  * Conducted multiple sequence alignment and homology domain analysis across 12 RhoGAP family proteins; designed primers and constructed recombinant plasmids verified by sequencing
  * Overexpressed and purified GST-tagged recombinant proteins; quantified small molecule (IP7) binding affinity using Isothermal Titration Calorimetry (ITC)
* Jul 2021 – Aug 2021: Histone Chaperone Gene Cloning & Protein Purification (Summer Research), SUSTech (Advisor: Prof. Hongda Huang)
  * Carried out molecular cloning of histone chaperones to study storage and chaperone mechanisms in nucleosome assembly
  * Performed target screening, vector assembly, competent cell transformation, and blue-white colony screening; induced expression with IPTG and purified target proteins via Ni-NTA affinity chromatography and size-exclusion chromatography (SEC)
* Sep 2020 – Jan 2021: Electrophysiological Study of Gamma Oscillations in Hippocampal Dentate Gyrus, SUSTech (Advisor: Prof. Shengtao Hou)
  * Investigated slow gamma neural oscillations in local field potentials (LFP) during rat novel object exploration
  * Assisted in stereotaxic brain surgery for electrode implantation and multi-channel LFP recording; conducted reverse perturbation experiments using periodic electrical stimulation under anesthesia

Open Source & Engineering
-------------------------
* **NMR models and evaluation**: [NMRagent](https://github.com/Tonystarkw12/NMRagent) (AI agent for NMR), [nmr-posttrain](https://github.com/Tonystarkw12/nmr-posttrain) (pulse program LLM post-training), [evalpulse](https://github.com/Tonystarkw12/evalpulseprogram) (benchmark suite), [nmrlean](https://github.com/Tonystarkw12/nmr-ctp-lean) (machine-checkable Lean 4 proofs for phase cycles, gradient moments and acquisition footers)
* **Parsing and visualization**: [GraphPulse](https://github.com/Tonystarkw12/graphpulse) (pulse sequence visualizer), [pp2ast](https://github.com/Tonystarkw12/pp2ast) (pulse program AST parser), [pp2label](https://github.com/Tonystarkw12/pp2label), [topspincli](https://github.com/Tonystarkw12/topspincli) (TopSpin CLI for inspection, NMRSIM, FID processing, export and benchmarking)
* **Spin dynamics and simulation**: [spinachpython](https://github.com/Tonystarkw12/spinachpython) (.pp → Spinach simulation and FID quality assessment), [pp2sleepy](https://github.com/Tonystarkw12/SLEEPY) (AST/timeline → SLEEPY spin dynamics), pp2po (product operator simulation and semantic scoring), [pomapython](https://github.com/Tonystarkw12/pomapython) (Python wrapper for POMA 2.0 and CLI for product operator simulation)
* **Molecular simulation and computational biology**: [competition](https://github.com/Tonystarkw12/competition) (interpretable RNA energy model), [mts-langevin-evolve](https://github.com/Tonystarkw12/mts-langevin-evolve) (OpenEvolve MTS Langevin integrator benchmark and all-atom OpenMM negative-transfer case study with technical report), [molecular-dynamics-coursework](https://github.com/Tonystarkw12/molecular-dynamics-coursework) (AMBER coursework: MAD2/KRAS simulations, trajectory analysis and free-energy calculations)
* **Other open-source projects**: [ccse](https://github.com/Tonystarkw12/cc-switch-enhanced) (Claude Code Switch Enhanced), [weknoraopenai](https://github.com/Tonystarkw12/weknoraopenai) (OpenAI-compatible gateway for WeKnora agents: /v1/models, /v1/chat/completions, SSE streaming and sessions), prodopy-wt
* Scientific cloud platforms: [NMR Pulse Program AI Platform](https://nmr.201014.xyz), [ccse Service](https://ccswitch.201014.xyz/), [NMRagent Web Assistant](https://nmragent.201014.xyz), [GraphPulse Timing Visualizer](https://graphpulse.201014.xyz)
* Packaged lazy wake-up, idle unloading, high-occupancy refusal, and router fallback / cooldown handling for local inference engines; submitted [Strata PR #9208](https://github.com/Niko1221/Strata/pull/9208) (draft GPU occupancy guard) and [Basalt PR #2191](https://github.com/jesdga95/basalt/pull/2191) (strict before-load guard), both pending merge
* Researched and integrated vLLM multi-GPU communication optimizations covering hierarchical NVLink reduction and shared-memory / Copy Engine paths for non-NVLink systems, distinguishing third-party RTX 3090 baselines from unverified RTX 4090 gains
* Help maintain the open-source [GPU unlock Ada project](https://github.com/JustAResearcher/gpu-unlock-ada), completing Linux firmware integration, numerical validation, and multi-driver reproduction on RTX 4090; measured gains are limited to specific tensor instruction paths, with application-level limits, power costs, and hardware risks documented

Honors & Competitions
---------------------
* **Excellence Award (优秀奖)**, 1st Global College Students Life Science Challenge, September 2026
  * Track: North China Division · Graduate Track · Track 2: AI Gene Editing & Nucleic Acid Tool Design
  * Project: AI-Driven Interpretable RNA Energy Model and Its Application in Nucleic Acid Tool Design
  * Team: Jianning Kang (Lead), Zihang Zhou, Yaxuan Yuan, Yu Shi
  * Core Achievements: Overcame limitations of classic Turner 2004 nearest-neighbor models in free energy precision and temperature dependence; designed `MotifCorrectionNet` / `Turner-Energy-AI`, significantly improving near-degenerate decoy discrimination (60.34% → 80.28%), applied to rational design and experimental testing of temperature-responsive RNA switches/thermometers
  * Links: [GitHub Repository](https://github.com/Tonystarkw12/competition) · [Official Site](https://competition.openlifesci-alliance.org)
* **Outstanding Student Scholarship (2nd Prize)**, Southern University of Science and Technology, Academic Year 2019 – 2020
* **Outstanding Student Scholarship (3rd Prize)**, Southern University of Science and Technology, Academic Year 2020 – 2021
* **Outstanding Freshman Scholarship**, Southern University of Science and Technology, Nov 2019

{% include research-support.md lang="en" %}

Technical Skills
----------------
* **Deep Learning & Model Architectures**: Familiar with **CNN, RNN, GNN**, and classic deep learning paradigms; deep understanding of the **Transformer** architecture (attention mechanisms, positional encoding, training dynamics), capable of implementing and training models from scratch
* **AI & LLM Alignment / Post-Training**: Expert in SFT, DPO, GRPO, RLHF, RLVR, and domain LLM post-training pipelines; proficient in mainstream fine-tuning and alignment frameworks including **LLaMA-Factory** and **ms-swift**; familiar with end-to-end **SwanLab** training monitoring for metrics, hyperparameters, and runtime status; expert in multimodal fine-tuning and OPSD online/sequential distillation; dataset curation & auditing, model alignment, and multi-tier benchmark evaluation
* **AI Agents & RAG Frameworks**: Proficient in **LangChain, LangGraph, RAG (Retrieval-Augmented Generation)**, multi-agent orchestration, complex reasoning/planning workflows, tool calling/function execution, and domain knowledge base engineering
* **AI Local Deployment & Inference Engine Adaptation**: Familiar with local inference engines including Ollama, vLLM, sglang, Strata, and Basalt; experienced in CUDA builds, model quantization, multi-GPU communication-path analysis, GPU-memory tier debugging, speculative decoding, and service lifecycle management; familiar with workflow software such as Dify and n8n, ComfyUI image/video generation, and personal agents software
* **Agent Ecosystem & Toolchain Adaptation (Skills / CLI / MCP / Plugins)**: Expert in designing, building, and adapting Skills, CLI developer toolchains, MCP (Model Context Protocol) servers/clients, and custom Plugins; specialized in deep multi-agent platform adaptation across **Claude Code, OpenClaw, Pi, DSH, Codex**, etc.; proficient in using the **CodexHost** mobile app to review session progress, dispatch tasks, send follow-up instructions, and take over agent work remotely from anywhere
* **Social Platform Agent Integration & Multi-Agent Collaboration**: Connect LLM capabilities to social platforms including **WeChat, QQ, Feishu, DingTalk, and Xiaohongshu (RED)** through Agents; deploy Agent bots using **AstrBot**; proficient in multi-agent collaboration software such as **Orca** and **Multica**
* **Full-Stack Development & Engineering**: Proficient in modern full-stack engineering across Frontend (React, TypeScript, Vite, Modern CSS), Desktop (Rust, Tauri), Mobile (HarmonyOS, iOS), Backend (Python, FastAPI, Node.js), Data (PostgreSQL, SQLite, Vector DB, Redis, Elasticsearch, Neo4j), and DevOps (Docker containerization, Linux sysadmin, Git, and self-hosted cloud platform deployment), expert in CI/CD workflows (GitHub Actions, CNB Pipelines, etc.) for build & automated delivery
* **Server Security & Data Reliability Operations**: Hands-on self-hosted server and NAS operations covering ClamAV virus scanning, Restic backups, RAID 5 / RAID 6 disk fault tolerance, Fail2ban brute-force protection, and BaoTa panel alerts; see the [project record]({{ base_path }}/portfolio/portfolio-7/)
* **Knowledge Base & LLM Wiki**: Expert in building and maintaining llmwiki personal knowledge base (Tolaria vault + Postgres vector store DB9), familiar with BM25 + vector hybrid retrieval and knowledge graph management
* **Mobile & Mini-Program Development**: Proficient in HarmonyOS, iOS, and Android client development plus three-end desktop (Windows / macOS / Linux) delivery, with independent development and deployment experience across WeChat, Alipay, and Douyin mini-programs
* **Computational Biology & Molecular Simulation**: Proficient in Molecular Docking (traditional AutoDock-Vina and AI-based Boltz2, etc.) and Molecular Dynamics (MD / OpenMM); familiar with DNA / RNA secondary structure prediction tools (Turner-parameter-based RNAstructure, ViennaRNA package such as RNAfold, deep-learning-based mxfold / mxfold2, etc.) and 3D molecular visualization such as PyMOL (including Agent-driven automation of PyMOL to generate molecular images and animations); expert in Bruker TopSpin, NMR pulse sequence design/parsing, and NMRSIM simulation loops

Publications
------------
{: #publications-1 }
<ul class="cv-publications">
{% for post in site.publications reversed %}
  {% include archive-single-cv.html lang="en" %}
{% endfor %}
</ul>

Open Source & Services
----------------------
* Dedicated to long-term maintenance of NMR × AI scientific repositories, documentation, and user support

</div>
