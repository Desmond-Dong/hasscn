---
title: Philips Dynalite
ha_release: 0.106
ha_domain: dynalite
ha_category:
  - Lighting systems
  - Building automation
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@ziv1234'
ha_platforms:
  - cover
  - light
  - switch
description: 在 Home Assistant 中设置 Philips Dynalite 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Philips Dynalite

Philips Dynalite 支持已作为集线器（hub）集成到 Home Assistant 中，可驱动灯、开关和窗帘平台。

目前 Home Assistant 中支持以下设备类型：

- 灯
- 开关
- 窗帘

Philips Dynalite 集线器连接到 Dynet 网络，该网络由区域（area）、通道（channel）和预设（preset）组成。

Dynalite 区域通常（但并非一定）定义某个物理区域，例如一个房间。

每个区域可以有一个或多个通道，分别对应其所控制的不同设备。一个通道可以关联一盏可调光灯或其他设备。

此外，每个区域可以有一个或多个预设，用于决定所有通道的行为，有时还会触发额外动作。通常，区域中的预设“1”表示“开”，预设“4”表示“关”。其他预设可用于场景和调光。

## 配置

要将 Philips Dynalite integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dynalite)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dynalite) 按钮。

- 搜索 **Philips Dynalite** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 设置

由于 Philips Dynalite 几乎没有自动发现能力，因此通过 UI 添加后，需要通过 Dynalite 面板进行配置。请注意，该面板仅对“admin”级别的用户可用。

其中包含全局设置参数和高级参数，通常应保持原样。最重要的部分是定义区域。每个区域通常对应一个房间或功能。必须通过 UI 手动添加它们，并与现有 Dynalite 安装的设置相匹配。

## 初始配置与发现

也许 Dynalite 系统最困难的地方在于弄清区域和通道的映射关系。如果你拥有这些信息，或者能访问 Dynalite 软件和你的配置文件，这可能很容易，
但在你的系统很可能由集成商安装的情况下，你就得自行发现它们。

这正是 `autodiscover` 选项的用武之地。如果它处于开启状态，该组件将跟踪 Dynet 网络，每当某个设备被使用时，它就会被添加到 Home Assistant 中。它最初会显示为“Area 123 Channel 7”，但之后你可以将其以正确的配置添加到你的 `configuration.yaml` 中。

例如，你可以走到厨房灯前并将其打开。现在登录 Home Assistant，看看该通道是什么。如果发现了多个通道（例如有人关掉了客厅的灯），你可以尝试其中一个，在 Home Assistant 中将其打开和关闭，看看它影响的是哪盏灯。

初始过程可能有点耗时且繁琐，但只需做一次。完成配置后，最好将 `autodiscover` 设置为 `false`，因为系统会使用许多“虚假”的通道和区域进行内部通信，而你不希望它们显示出来。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 事件

### 事件 `dynalite_preset`

每当在给定 Dynalite 区域中选择某个预设时，就会触发事件 `dynalite_preset`。

| 字段     | 描述                         |
| -------- | ---------------------------- |
| `host`   | Dynalite 网关的主机 IP       |
| `area`   | 选择预设所在的区域编号       |
| `preset` | 所选的具体预设               |

### 事件 `dynalite_packet`

每当 Dynalite 网络上有数据包时，就会触发事件 `dynalite_packet`。

| 字段     | 描述                                                                    |
| -------- | ----------------------------------------------------------------------- |
| `host`   | Dynalite 网关的主机 IP                                                  |
| `packet` | 表示 8 字节数据包的整数列表，包括校验和                                 |
