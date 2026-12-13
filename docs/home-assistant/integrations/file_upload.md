---
title: File upload
ha_release: 2022.9
ha_domain: file_upload
ha_integration_type: system
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 文件上传（File upload）集成支持 Home Assistant 中的各种前端功能 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# File upload

**文件上传（File upload）**集成 允许前端中的各种功能上传文件。

:::note
**构建块集成**

此 file upload 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 file upload 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 file upload 构建块所提供的功能。
:::
