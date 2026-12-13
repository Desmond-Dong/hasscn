---
title: Powerfox Local
ha_release: 2026.3
ha_domain: powerfox_local
ha_integration_type: device
ha_category:
  - Meters & monitoring
ha_iot_class: Local Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@klaasnicolaas'
ha_platforms:
  - diagnostics
  - sensor
description: 介绍如何在本地将 Powerfox 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Powerfox Local

**Powerfox Local** 集成 集成允许您通过本地网络直接从 [Poweropti](https://shop.powerfox.energy/collections/frontpage) 设备收集数据，而无需依赖 Powerfox 云端 API。

[Powerfox](https://www.powerfox.energy/) 是一家德国公司，提供用于读取电力、水、燃气和热能的智能电表（Poweropti）。此集成直接与您本地网络上的设备通信，提供更快的更新速度，且不依赖互联网连接或 Powerfox 云服务。

:::note
此集成仅支持**电表**。如果您需要支持水表、燃气表或热能表，或者更倾向于使用 Powerfox 云端 API，请参阅 [Powerfox](/home-assistant/integrations/powerfox) 集成。
:::

## 前提条件

- 使用本地接口需要订阅 **powerfox PRO Service**。PRO Service 可在 [powerfox Shop](https://shop.powerfox.energy/) 购买。
- 您的 Poweropti 设备必须运行 **v2.02.07 或更高版本的固件**。

## 支持的设备

以下 Poweropti 型号支持本地接口：

- PA 201901
- PA 201902
- PB 202001 (poweropti+)

## 配置

要将 Powerfox Local device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=powerfox_local)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=powerfox_local) 按钮。

- 搜索 **Powerfox Local** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 配置参数

- **`Host`**：您的 Poweropti 设备在本地网络上的主机名或 IP 地址。
- **`API key`**：您的 Poweropti 设备的 API 密钥。默认值为设备标签上印制的 12 位设备 ID（例如，`1097bd725557`）。

## 自动发现

如果您的 Poweropti 设备与 Home Assistant 处于同一网络，它将通过 mDNS/Zeroconf 自动被发现。您只需确认设置即可，无需手动输入主机或 API 密钥。

## 数据更新

该集成每 5 秒轮询一次 Poweropti 设备，并提供实时测量数据。

## 动作

此集成不提供额外的动作。

## 示例

### 在用电量激增时收到警报

使用此自动化来关注您的用电量突然出现的峰值。当 Poweropti 传感器报告的功率超过 4 kW 并持续两分钟时，Home Assistant 会发送通知，以便您快速做出反应（例如关闭大功率负载）。

<details>
<summary>YAML 自动化示例</summary>

```yaml
alias: "Powerfox high usage alert"
description: "Notify me when the Poweropti meter reports sustained high power draw."
triggers:
  - trigger: numeric_state
    entity_id: sensor.poweropti_power
    above: 4000
    for:
      minutes: 2
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "High consumption detected"
      message: "Poweropti currently reports {{ states('sensor.poweropti_power') }} W."
```

</details>

请将阈值和 `notify` 目标替换为您安装中实际存在的实体。

## 支持的功能

Powerfox Local 平台提供可在您的[能源仪表盘](https://www.home-assistant.io/energy)中使用的传感器。

### 电表

它将创建以下传感器：

- **Power (W)**：当前测量的有功功率。
- **Energy usage (Wh)**：自安装以来的总用电量。
- **Energy usage - high tariff (Wh)**：高费率时段的用电量。
- **Energy usage - low tariff (Wh)**：低费率时段的用电量。
- **Energy return (Wh)**：回馈到电网的电量。

## 故障排除

<details>
<summary>无法连接到设备</summary>

1. 确保 Poweropti 设备已通电，并与 Home Assistant 连接到同一网络。
2. 验证主机（IP 地址或主机名）和 API 密钥是否正确。
   - 默认 API 密钥是设备标签上印制的 12 位设备 ID。

</details>

<details>
<summary>401 Unauthorized error</summary>

本地接口仅在拥有有效的 **powerfox PRO Service** 订阅时可用。

1. 验证您的设备是否已在 Powerfox 应用或商店中激活 PRO Service。
2. 同时，请确保您设备的固件版本为 *v2.02.07 或更高*。

</details>

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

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
