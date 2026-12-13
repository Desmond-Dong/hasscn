---
title: OSRAM Infrared
ha_release: 2026.10
ha_domain: osram_infrared
related:
  - docs: /integrations/infrared/
  - title: 红外集成
ha_integration_type: device
ha_category:
  - Bulbs & lamps
ha_iot_class: Assumed State
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@freeDom-'
ha_platforms:
  - light
description: 使用红外发射器控制 OSRAM 和 LEDVANCE RGB 灯的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# OSRAM Infrared

**OSRAM Infrared** 集成 集成允许您使用之前在 Home Assistant 中配置好的红外发射器来控制兼容的 OSRAM 和 LEDVANCE RGB 灯。

您可以在设置过程中选择配置一个红外接收器。当接收器捕获到物理遥控器发送的受支持命令时，该集成会更新灯实体（entity）以反映遥控器的命令。例如，按下物理遥控器上的关闭按钮，Home Assistant 中的灯实体将更新为 `off` 状态。

由于红外是单向信号，Home Assistant 无法确认灯是否收到了命令。Home Assistant 中显示的状态反映的是最后发送的值，而不是从灯确认读取到的状态。

## 支持的设备

该集成支持使用受支持红外遥控命令集的 OSRAM 和 LEDVANCE RGB 灯。受支持的遥控器有 24 个按钮，包括电源、亮度、预设颜色和效果的控制按钮，以及一个模式按钮。

![受支持的遥控器](/home-assistant/images/integrations/osram_infrared/supported_remote.png)

## 前提条件

在设置 OSRAM Infrared 集成之前，您需要在 Home Assistant 中已经设置好一个可用的红外发射器。该发射器必须提供一个[红外（Infrared）](/home-assistant/integrations/infrared/)实体，并且其摆放位置需确保其红外 LED 能够照射到灯。

您可以选择配置一个红外接收器。该接收器也必须提供一个[红外（Infrared）](/home-assistant/integrations/infrared/)实体，并且其摆放位置需确保能够捕获物理遥控器发出的命令。当使用物理遥控器时，接收器可以改善状态跟踪，但从 Home Assistant 控制灯并不需要它。

例如，您可以使用一个 ESPHome 设备，配备用于发送命令的红外 LED，以及用于捕获物理遥控器命令的红外接收器模块。

## 配置

要将 OSRAM Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=osram_infrared)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=osram_infrared) 按钮。

- 搜索 **OSRAM Infrared** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Infrared emitter`**：用于向 OSRAM 或 LEDVANCE 灯发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已经设置了红外发射器的实体。
- **`Infrared receiver`**：用于检测物理遥控器发送的受支持命令的可选红外接收器实体。这必须是由硬件集成（如 ESPHome）提供的、且已经设置了红外接收器的实体。

## 支持的功能

### 灯

该集成会创建一个具有以下功能的灯实体：

- 打开和关闭灯。
- 从色轮中选择颜色。所请求的颜色会被映射到物理遥控器最接近的受支持预设。
- 选择 **Flash**、**Strobe** 或 **Smooth** 效果。

## 数据更新

该集成不会轮询灯。发送命令后，它会更新灯实体以反映预期的结果。

如果您配置了红外接收器，当接收器捕获到物理遥控器发送的受支持命令时，该集成也会更新假定状态。与受支持的 OSRAM 红外协议不匹配的信号将被忽略。

## 已知限制

- 红外通信无法确认灯是否收到了发送的命令。如果信号丢失，报告的状态可能与实际状态不同。
- 目前不支持亮度控制。
- 色轮会将颜色映射到物理遥控器上可用的离散预设。因此，所选颜色可能与请求的颜色略有不同。
- 只有在配置了红外接收器并成功捕获信号的情况下，使用物理遥控器发送的命令才会更新 Home Assistant 状态。

## 故障排除

### 无法设置该集成

请确保 Home Assistant 中已经存在红外发射器实体。设置过程中需要该发射器。

### 灯对命令没有反应

请确保红外发射器位于有效范围内并朝向灯。如果发射器不可用，请检查提供红外实体的硬件集成。

### 物理遥控器的命令不会更新灯的状态

请确保您在设置过程中选择了红外接收器，并且接收器的摆放位置能够捕获物理遥控器发出的信号。

## 移除集成

此集成遵循标准的集成移除流程。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。
