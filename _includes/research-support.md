{% assign canvas_credit = '2,000' -%}
{% if include.lang == 'en' -%}
## Research Support
{: #research-support .profile-support-title }

- **StepFun Canvas Program**: My application was approved for **RMB {{ canvas_credit }} in usage credits**
- **Step Thesis Program**: Selected for LLM training token support
- **Qoder Research Support Program**: Selected for research model credits
- **Alibaba “Bermuda” (百慕大) Research LLM System**: Successfully obtained an account through my projects, including a container sandbox (**32-core AMD EPYC 9T95, 64 GB RAM**) and a primary research agent · [Platform](https://platform.bermudascope.ai/)
{% else -%}
## 科研资源支持
{% unless include.plain -%}
{: #research-support-zh .profile-support-title }
{% endunless %}
- **阶跃星辰官方 Canvas 计划**：申请通过，获**人民币 {{ canvas_credit }} 元使用额度**
- **Step Thesis 计划入选**：获得大模型训练 token 额度支持
- **Qoder 科研支持计划入选**：获得科研模型积分支持
- **阿里「百慕大」科研大模型系统**：基于个人项目申请账号成功，获得容器沙箱科研资源（**32 核 AMD EPYC 9T95、64 GB 内存**）及一个辅助科研的主智能体 · [平台](https://platform.bermudascope.ai/)
{% endif -%}
