---
title: Monoprice 6-Zone Amplifier
ha_release: 0.56
ha_domain: monoprice
ha_integration_type: hub
ha_category:
  - Speakers & audio
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@etsinko'
  - '@OnFreund'
ha_platforms:
  - media_player
description: 将 Monoprice 6-Zone Home Audio Controller 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Monoprice 6-Zone Amplifier

**Monoprice 6-Zone Amplifier** 集成 允许您通过串口连接控制 [Monoprice 6-Zone Amplifier](https://www.monoprice.com/product?p_id=10761)。

## 配置

要将 Monoprice 6-Zone Amplifier hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=monoprice)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=monoprice) 按钮。

- 搜索 **Monoprice 6-Zone Amplifier** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 配置说明

如果您使用的是 IP232 模块而不是直接串口连接，请在端口设置中使用 `socket://<host>:<port>`。

音源之后也可以在集成选项中进行编辑（选择该集成时右上角的齿轮图标）。请注意，编辑音源将删除您可能已保存的快照。

## 区域管理

系统会为所有可能的 18 个区域创建设备和实体，并可以通过常规的 Home Assistant 方法启用、禁用和重命名它们。
默认情况下，前 6 个区域（11..16）处于启用状态，并且在首次运行时会尝试自动检测 12 个扩展区域（21..26 和 31..36）。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
