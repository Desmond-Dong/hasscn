---
title: Lutron Homeworks
ha_release: 0.85
ha_domain: homeworks
ha_integration_type: hub
ha_category:
  - Lighting systems
ha_iot_class: Local Push
ha_config_flow: true
ha_platforms:
  - binary_sensor
  - button
  - light
description: 如何在 Home Assistant 中使用 Lutron Homeworks Series 4 & 8。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Lutron Homeworks

[Lutron](https://www.lutron.com/) 是一家美国的照明控制公司。Lutron Homeworks Series 4 & 8 系统相对较老（约 2003 年），使用 RS-232 连接与家庭自动化系统通信。Home Assistant 中的 `homeworks` 集成负责与这些系统的主控制器通信。通信通过以太网转串口转换器（例如 NPort）进行。

仅支持 Homeworks 系统的一部分——灯具和键盘面板。

Lutron 多年来创建了许多系统，每个系统都有自己独特的接口协议。Homeworks 系统有三种——QS、Series 4 & 8 和原始版本。此平台仅适用于 Series 4 & 8。还有另一个集成 [lutron](/home-assistant/integrations/lutron/) 用于处理 Lutron RadioRA 2 系统。

Homeworks 键盘面板的按钮是瞬时开关。按钮被按下然后释放，这意味着没有“状态”。按钮会生成 `homeworks_button_press` 和 `homeworks_button_release` 事件。这些事件包含被按下按钮的“id”、“name”和“button”。“id”由“name”派生而来，“button”是按钮在键盘面板上的编号（从 1 开始）。还可以添加二进制传感器实体来指示键盘面板的 LED 是否点亮，以及按钮实体，用于触发绑定到键盘面板按钮的动作。

## 配置

要将 Lutron Homeworks hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=homeworks)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=homeworks) 按钮。

- 搜索 **Lutron Homeworks** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

从控制器自动提取设备信息的协议没有文档说明。灯具和键盘面板需要手动添加。这需要在添加集成后对其进行配置来完成。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
