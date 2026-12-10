---
title: "折腾记：我的 NAS 与家庭实验室"
excerpt: "科研之外的时间，我的大部分都花在 NAS 和家庭实验室上——从群晖到 TrueNAS，从软路由到 HAOS，全自动智能家居与自动化运维的一手经验。"
date: 2026-12-08
permalink: /nas-home-lab/
track: personal
categories:
  - personal-lab
---

## 为什么玩 NAS

白天在实验室和 NMR 谱仪与大模型打交道，晚上回家就是另一副面孔：我是重度 NAS 玩家。对我来说自托管不只是"存东西"，而是一套完整的自动化体系——影视、媒体、智能家居、监控告警，全部自己掌控。

## 影视自动化：MoviePilot + workflows

影音库是 MoviePilot 打主力，配合 workflows 编排实现全自动影视刮削：媒体入库、命名规范、字幕下载、追剧追番提醒一条龙。配合 Alist + 各类网盘自动化管理工具，远程媒体库随手可得。

## NAS 系统折腾史

玩过的 NAS 系统一只手数不过来：

- **群晖** Synology —— 启蒙系统，DSM 的生态确实省心
- **TrueNAS** —— ZFS 党的信仰，存储正确性优先
- **CasaOS / ZimaOS / Olares / FnOS** —— 国产与轻量系统的各种尝鲜，从 Docker 应用商店到极简 UI 各有玩法

虚拟机层面，PVE（Proxmox VE）是我的主力底座，懂虚拟机化、熟悉 Kubernetes 与 Docker Swarm，HA 集群运维（多节点高可用、故障转移）是日常。玩软路由网络环境搭建更是家常便饭，甚至有过刷 OpenWrt（filiperzero 黑）入门禁卡的经历——虽然最后还是老老实实回到正经固件。

## 监控与告警

- **Prometheus + Grafana**：指标采集与可视化看板的老搭档
- **Beszel agent**：轻量探针，容器与主机的健康状态一目了然
- **宝塔面板 + 微信告警器**：面板化管理 + 微信推送，故障第一时间到人

## 智能家居：HAOS

HAOS（Home Assistant OS）搭配米家生态和各种插件，实现全自动智能家居运维：传感器联动、自动化场景、设备状态面板，全部本地化运行，断网也能跑。

## 写在最后

这些折腾细节大多记在我自己的 Obsidian 笔记里（自托管运维、智能家居自动化、NAS 选型对比都有存档），这里只挑了些值得分享的。科研与折腾看似两条线，其实共享同一套底层能力：Linux、Docker、自动化、可观测性——把实验室的 benchmark 思维搬到家里，效果意外地好。

---

本站博客记录 NMR × AI 的工程细节与自托管折腾，欢迎常来。
