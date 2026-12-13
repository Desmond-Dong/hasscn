---
title: Ness Alarm
ha_release: 0.85
ha_domain: ness_alarm
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Alarm systems
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@nickw444'
  - '@poshy163'
ha_platforms:
  - alarm_control_panel
  - binary_sensor
description: 将 Ness D8x/D16x 报警系统与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Ness Alarm

**Ness Alarm** 集成 集成让拥有 Ness D8x/D16x 报警系统的 Home Assistant 用户能够利用其报警系统及其传感器，为 Home Assistant 提供有关家庭的信息。Home Assistant 与报警系统之间的连接通过一个必须连接到报警系统的 IP232 模块来实现。

目前 Home Assistant 支持以下设备类型：

- 二进制传感器（binary sensor）：报告区域（zone）状态
- 报警控制面板：报告报警状态，并可用于布防/撤防系统

该模块通过 [Ness D8x/D16x ASCII 协议](https://ia802202.us.archive.org/16/items/ness-d-8x-d-16x-serial-interface.-ascii-protocol/Ness%20D8x%20D16x%20Serial%20Interface.%20ASCII%20Protocol.pdf)进行通信。

## 前提条件

在安装 IP232 模块的过程中，需要为设备配置正确的设置。根据 [iComms Manual](https://ness.zendesk.com/hc/en-us/articles/360021989074-iComms-Manual)，有 3 个关键步骤：

1. 为 IP232 模块设置正确的波特率（9600）。
2. 确保设备通过 DHCP 分配的 IP 地址或静态 IP 地址保持连接。
3. 设置报警面板以允许串口控制。在 D8x/D16x 面板上，需要将 `P 199 E` `1E` 设置为 `6E` 并设为 `ON`（仅 v6 及更新版本的面板支持 6E）。

如果步骤 1 和 2 中的设置不正确，该集成将无法与设备正常通信。如果步骤 3 中的 `P 199 E` 配置不当，事件发生时数据将不会发送到该集成。

:::important
这些设置配置错误将导致该集成无法正常运行。
:::

## 配置

要将 Ness Alarm integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ness_alarm)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ness_alarm) 按钮。

- 搜索 **Ness Alarm** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：IP232 模块在您家庭网络中的主机名或 IP 地址。
- **`Port`**：IP232 模块监听客户端的端口。
- **`Infer arming state`**：仅通过系统状态事件推断撤防状态。这可以解决某些面板（`<v5.8`）在布防时会发出 `update.status = []` 的缺陷。

### 管理区域

添加区域（zone）可以让您监控家中的各个独立区域，例如门、窗和移动传感器。每个区域在 Home Assistant 中都会显示为一个二进制传感器。

设置好集成后，您可以通过 UI 添加区域：

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 找到 **Ness Alarm** 集成并选择 **Configure**。
3. 选择 **Add zone** 以添加新区域。
4. 输入区域编号（1-32）并选择区域类型（设备类别）。
5. 该区域将作为独立设备显示在 Home Assistant 中。

您随时可以通过选择区域的配置按钮来重新配置区域的设备类别。

## 选项

要为 Ness Alarm 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Ness Alarm 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Show arm home mode`**：在报警面板上显示 **Arm home** 选项。默认开启。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
