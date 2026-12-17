---
title: '<span lang="zh-CN" class="lang-zh">本地推理引擎适配与 GPU 性能优化</span><span lang="en" class="lang-en">Local Inference Engine Adaptation and GPU Performance Optimization</span>'
title_zh: "本地推理引擎适配与 GPU 性能优化"
title_en: "Local Inference Engine Adaptation and GPU Performance Optimization"
description_zh: "在 RTX 4090 工作站上完成 Basalt / Strata 部署调优、vLLM 多卡通信优化研究与 GPU 运维实践。"
description_en: "Basalt / Strata deployment and tuning, vLLM multi-GPU communication research, and GPU operations on an RTX 4090 workstation."
excerpt: '<span lang="zh-CN" class="lang-zh">Basalt / Strata 推理调优 · vLLM 通信优化 · GPU 性能探索</span><span lang="en" class="lang-en">Basalt / Strata tuning · vLLM communication optimization · GPU performance exploration</span>'
collection: portfolio
track: professional
modified: 2026-12-12
---

在 4×RTX 4090 工作站上完成 Basalt 与 Strata 本地推理引擎的构建、部署和性能调试，围绕 **Qwen4-35B-A3B MoE 模型**验证了 200–300 tokens/s 的生成速度。

### Basalt

- 使用 GCC 13.3 + CUDA 13.0 构建 Basalt v0.7.0 的 sm_89 单卡版本，部署 `Qwen4-35B-A3B-NVFP4.basalt`（32.0 GiB，SHA-256 校验通过）
- 单张 RTX 4090、INT8 KV、专家全驻显存，启用默认 DFlash2 投机解码
- 两轮基准测试的对话 / 结构化输出 / 散文 decode 分别为 **273.1 / 449.9 / 232.0 tokens/s**，算术平均 **318.3 tokens/s**；HTTP community workload 为 **379.5 tokens/s**
- 完成 OpenAI 兼容 API 冒烟验证，返回 `Basalt is running on RTX 4090.`

### Strata

- 升级并部署 Strata 0.2.28 与 Qwen4-35B-A3B Compact，核查专家显存驻留、PLE 表放置、KV cache 与原生 MTP 投机解码
- 确认 10,240 个专家全部驻留显存、host experts 为 0，排除专家卸载造成的性能瓶颈
- 512-token greedy 复测（关闭 thinking）的纯 decode 为 **240.35 tokens/s**；冷加载等待单独计为 12.95 秒，端到端为 33.95 tokens/s

相关代码与运维脚本见 [strata-ops](https://github.com/Tonystarkw12/strata-ops)。

### vLLM 多卡通信优化研究

研究并集成第三方 [vLLM NVLink / PCIe 通信优化项目](https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm)，用可逆补丁替换 vLLM 的张量并行通信后端，支持 NVLink 点对点、分层卡对归约，以及无 NVLink 环境下的共享内存 / Copy Engine 路径。重点验证通信算子正确性、CUDA Graph 兼容性与多卡拓扑限制。

该项目原始 benchmark 来自 RTX 3090；RTX 4090 没有 NVLink，对应纯 PCIe 路径。因此不将第三方 3090 的算子或端到端提速数字作为本机 4090 实测结果，4090 收益仍需按实际模型、拓扑与负载单独验证。

### RTX 4090 硬件特性解锁实验

参与并维护开源 [GPU unlock Ada 项目](https://github.com/JustAResearcher/gpu-unlock-ada)，完成 Linux 内核模块集成、签名固件事务校验、启动期驱动交接与多版本 NVIDIA 驱动复现。项目在 NVIDIA 驱动绑定 GPU 前执行实验性固件操作，开启特定 Tensor 指令发射路径，不改写 OTP 熔丝或刷写 BIOS。

- 一次同卡配对实验中，FP16 / FP32 累加指令吞吐由 **160.4 → 320.4 TFLOPS**，BF16 / FP32 由 **159.7 → 320.2 TFLOPS**；这是特定指令路径的发射速率，不是整机或推理速度
- 同步记录数值正确性检查、cuBLAS 形状差异、功耗上升与未获益场景；INT8、`dp4a`、标量 FP32 基本不变，量化 MoE 服务也未证明收益
- 实验涉及底层固件权限，存在挂起、数据丢失与硬件损坏风险；结果限于已验证硬件、驱动与启动条件

### 上游 PR 贡献

将本地验证过的 GPU 占用防护能力整理为可复用的上游补丁：

- **Strata [PR #9208](https://github.com/Niko1221/Strata/pull/9208)**（草稿，待合并）：新增可选的 NVIDIA GPU 占用守卫，复用 `before_load` 严格模式；默认 4 张卡显存占用均 ≥90% 时拒绝唤醒，使模型保持未加载并返回 HTTP 503，供路由器回退。
- **Basalt [PR #2191](https://github.com/jesdga95/basalt/pull/2191)**（开放，待合并）：新增严格的 `--before-load` 加载守卫，在冷加载、重载与自动唤醒前执行；守卫超时或失败时拒绝启动并返回 HTTP 503，覆盖显存检查与视觉旁路模型加载之前。

本地 CLI 运维套件另实现按需自动唤醒、30 分钟空闲卸载、高占用拒启，以及由 Magpie 路由器处理的失败回退与冷却重试；这些端到端能力并不等同于上游 PR 已合入。
