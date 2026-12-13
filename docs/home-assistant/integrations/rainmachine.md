---
title: RainMachine
ha_release: 0.69
ha_domain: rainmachine
ha_integration_type: device
ha_category:
  - Garden & plants
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@bachya'
ha_platforms:
  - binary_sensor
  - button
  - diagnostics
  - select
  - sensor
  - switch
  - update
description: 有关如何在 Home Assistant 中集成 RainMachine 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# RainMachine

**RainMachine** 集成 是用于集成所有与 [RainMachine 智能 Wi-Fi 洒水控制器](https://www.rainmachine.com/) 相关平台的主要集成。

目前 Home Assistant 支持以下设备类型：

- 二进制传感器
- 按钮
- 传感器
- 开关

请注意，某些实体（entity）默认处于[禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。如果您缺少某个传感器或二进制传感器，请检查已配置的集成！

## 配置

要将 RainMachine device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rainmachine)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rainmachine) 按钮。

- 搜索 **RainMachine** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 配置选项

该集成有两个配置选项：

1. “默认区域运行时间”：设置打开区域开关时的默认持续时间（默认：600 秒）。可以通过动作（action）覆盖此设置（见下文）。
2. “使用应用中的运行时间”：如果启用，将使用该区域在 RainMachine 应用中最后一次手动打开时的区域专属运行时间——这允许您使用 RainMachine 应用为每个区域设置默认时间，而不是为所有区域使用相同的默认时间。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 控制您的设备

Home Assistant 加载后，将为每个已启用的程序和区域添加新的开关。它们的工作方式符合预期：

- 程序开/关：启动/停止程序
- 区域开/关：启动/停止区域（使用上述配置选项确定运行时长）

程序和区域是相互关联的。当程序运行时，您会看到程序和区域的开关都处于打开状态；关闭其中任何一个都会关闭另一个（就像在 Web 应用中一样）。

## 实体可用性

许多 RainMachine 实体默认处于启用状态。其他实体（例如与流量传感器相关的实体）如果仅适用于部分控制器，则默认处于禁用状态。您可以在 RainMachine 控制器的设备页面中查看该控制器的所有实体，并根据需要启用/禁用它们。

## 固件更新

该集成包含一个[更新实体](/home-assistant/integrations/update/)，可提供最新可用 RainMachine 固件版本的信息。固件更新可以直接从 Home Assistant 触发并安装到您的 RainMachine 控制器上。
