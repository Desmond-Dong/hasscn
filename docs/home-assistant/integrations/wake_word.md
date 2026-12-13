---
title: Wake-word detection
ha_release: 2023.9
ha_domain: wake_word
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
  - '@synesthesiam'
description: 在流式音频中检测唤醒词。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Wake-word detection

唤醒词检测（wake-word-detection）实体 允许其他 集成 或应用程序在流式音频中检测唤醒词。

唤醒词检测实体无法手动创建，但可以由诸如 [Wyoming](/home-assistant/integrations/wyoming) 之类的集成提供。[Assist Pipelines](https://contributors.home-assistant.io/core/internals/assist-pipelines/) 中的 API 使唤醒词检测成为 [Assist](/home-assistant/voice_control/) 的一部分。

:::note
**构建块集成**

此 wake-word detection 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 wake-word detection 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 wake-word detection 构建块所提供的功能。
:::

## 唤醒词检测状态

唤醒词检测 实体 的 状态 是一个时间戳，显示上次检测到唤醒词的日期和时间。Home Assistant 以 UTC 格式存储该时间戳，例如 `2026-01-01T12:00:00.123456+00:00`。Home Assistant 界面会以您本地的日期和时间格式显示它。

此外，该实体还可以具有以下状态。每一项都显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。
