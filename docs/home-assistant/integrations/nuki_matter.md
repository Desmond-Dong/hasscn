---
title: Nuki Matter
ha_categories:
  - security_safety.locks_access
ha_domain: nuki_matter
ha_release: 2025.5
ha_codeowners:
  - '''@home-assistant/matter'''
ha_config_flow: true
ha_platforms:
  - lock
ha_iot_class: Local Push
ha_integration_type: virtual
ha_iot_standard:
  - matter
works_with:
  - matter
description: 通过 Matter 集成控制您的 Nuki Matter 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Nuki Matter

[Nuki](https://nuki.io) 是 Works with Home Assistant 合作伙伴计划的成员，其 Matter 产品均属该计划。Nuki 致力于确保其产品保持最新状态，并可在 Home Assistant 中随时使用。

  Nuki Matter 设备在本地运行，可与 Home Assistant 中的 Matter 集成无缝集成。由于所有连接均在本地进行，状态更新和设备控制都会在 Home Assistant 中即时完成。

  [![Open **Add device** in your Home Assistant instance.](https://my.home-assistant.io/badges/add_matter_device.svg)](https://my.home-assistant.io/redirect/add_matter_device/?domain=nuki_matter)

  [了解有关 Home Assistant 中 Matter 的更多信息。](/home-assistant/integrations/matter/)

## 通过 Matter 集成设置您的 Nuki 需要 Thread

要使用此集成，您需要一个支持 Matter 的 Thread 边界路由器。更多信息请参阅 [Thread 文档](/home-assistant/integrations/thread/)。您可以将您的 Home Assistant 安装转变为 Thread 边界路由器，例如使用 [Home Assistant Connect ZBT-2](https://www.home-assistant.io/connect/zbt-2/)。有关设置的更多信息，请前往[将 Home Assistant 转变为 Thread 边界路由器部分](/home-assistant/integrations/thread/#turning-home-assistant-into-a-thread-border-router)。

有关使用 Nuki 设备设置 Matter 的更多信息，请参阅 [Nuki Matter 设置指南](https://help.nuki.io/hc/en-001/articles/14596875392017-Setting-up-your-Matter-integration)。

## 经 Works with Home Assistant 认证的设备
