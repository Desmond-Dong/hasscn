---
title: Risco
ha_release: 0.115
ha_domain: risco
ha_category:
  - Alarm systems
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@OnFreund'
ha_platforms:
  - alarm_control_panel
  - binary_sensor
  - sensor
  - switch
description: 通过 Risco Cloud 将 Risco 报警主机集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Risco

此集成通过以下两种方式之一连接 Risco 报警主机：

## Risco 云端（推荐）

该集成将通过 [Risco Cloud](https://riscocloud.com/) 连接您的报警主机。
这种方式配置最简单，支持范围广，但基于云端，且需要轮询。

:::important
自 2021 年 1 月起，Risco 对其云功能的使用开始收费。
:::

:::tip
建议在 Risco 应用/网站中使用普通（非所有者）账户，并在集成中使用另一个不同的普通账户。Risco 对不同用户的并发使用有限制，尤其是当他们的权限级别不同时。
:::

将根据类别（Status、Alarm、Trouble 和 Other）创建 4 个传感器来存储事件。每个传感器
以事件时间戳作为状态，并在属性中包含其他事件信息。

如果您有多个站点，则只会使用第一个站点。

## 本地

该集成将在本地连接您的系统。
不依赖云端，更新即时，但设置更复杂。
您需要系统的面板访问码（默认为 5678），此访问码与安装商/分包安装商码不同，对于较旧的型号，
您可能需要将系统与云端断开连接，或者设置一个代理，使您可以同时通过本地和云端连接。

本地版本的集成不支持事件和 `arming` 状态，但会为每个防区提供一个额外的二进制传感器（带有 `_alarmed` 后缀），用于指示该防区当前是否正在触发报警。

## 配置

要将 Risco integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=risco)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=risco) 按钮。

- 搜索 **Risco** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 选项

您可以在集成面板中相应框内点击 **Options** 来配置其他行为：

- **`Require pin code to arm`**：勾选后，通过 Home Assistant 布防时需要输入您的 PIN 码。
- **`Require pin code to disarm`**：勾选后，通过 Home Assistant 撤防时需要输入您的 PIN 码。
- **`Maximum concurrent requests in Risco local`**：数值越低，集成加载越慢。数值越高可能导致错误。仅在使用本地模式时可用。

除了这些选项之外，您还可以在 Home Assistant 报警状态与 Risco 布防模式之间定义自定义映射。
这是可选的，除非您使用分组布防，否则默认映射可能是最佳选择。
这是一个双向映射，意味着您可以映射：

- 当 Risco 以特定模式布防时，您的分区实体将报告的 Home Assistant 状态。
- 从 Home Assistant 使用其某种模式布防时使用哪种布防模式。请注意，在此步骤中，您只能选择在上一步中相互映射的组合。

默认映射：

|Risco 布防模式 | Home Assistant 状态 |
|---|---|
| Arm (AWAY) | Armed Away |
| Partial Arm (STAY) | Armed Home |
| Group A | Armed Home |
| Group B | Armed Home |
| Group C | Armed Home |
| Group D | Armed Home |

反向映射：

|Home Assistant 模式 | Risco 布防模式 |
|---|---|
| Arm Away | Arm |
| Arm Home | Partial Arm |

## 支持的平台

- [报警控制面板](/home-assistant/integrations/alarm_control_panel/)
- [二进制传感器](/home-assistant/integrations/binary_sensor/)
- [传感器](/home-assistant/integrations/sensor/)
- [开关](/home-assistant/integrations/switch/)

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 数据更新

通过 Risco Cloud 连接时，该集成每 30 秒轮询一次云端获取报警状态，每 60 秒获取一次事件。本地连接则会在事件发生时从面板接收更新。
