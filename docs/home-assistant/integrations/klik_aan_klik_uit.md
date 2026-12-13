---
title: KlikAanKlikUit
ha_release: 2026.7
ha_domain: klik_aan_klik_uit
ha_integration_type: device
ha_category:
  - Plugs & switches
ha_iot_class: Assumed State
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@Phunkafizer'
ha_platforms:
  - switch
description: 有关如何将 KlikAanKlikUit 及兼容设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# KlikAanKlikUit

**KlikAanKlikUit** 集成 集成让您可以从 Home Assistant 控制自学习型 KlikAanKlikUit 433.92 MHz RF 设备。Home Assistant 通过[射频遥控适配器](/home-assistant/connectivity/radio-frequency/#radio-frequency-remote-adapters)（例如带有 433.92 MHz 发射器的 ESPHome 设备）直接向您的设备发送命令。该集成不会连接到 KlikAanKlikUit 集线器（如 ICS-2000），也不会连接到 KlikAanKlikUit 应用。

## 使用场景

您可以使用此集成来：

- 从 Home Assistant 打开和关闭 KlikAanKlikUit 插座
- 将 KlikAanKlikUit 设备纳入自动化、脚本、场景和仪表盘中

## 支持的设备

以下设备已知兼容：

**KlikAanKlikUit** 自学习型设备，包括但不限于大多数 KlikAanKlikUit 插入式和内置式插座及调光器。

**Intertechno** 自学习型设备：
IT-1500, IT-2300, ITDL-1000, ITDM-250, ITL-1000, ITL-230, ITL-250, ITL-300, ITL-3500, ITL-500, ITLM-1000, ITLR-3500, ITR-1500, ITWR-3500, LBUR-100

**Nexa** 自学习型插入式插座和调光器。

**Telldus** 自学习型插入式插座。

## 前提条件

此集成需要一个已在 Home Assistant 中完成设置、且提供 [射频](/home-assistant/integrations/radio_frequency/) 实体 的射频遥控适配器（代理）。关于可使用的遥控适配器，请参阅[射频遥控适配器](/home-assistant/connectivity/radio-frequency/#radio-frequency-remote-adapters)。

发射器必须支持 433.92 MHz OOK 传输。例如，您可以使用带有 OOK 发射器的 ESPHome 设备。

您还需要知道要控制的设备的以下值：

- 设备 ID
- 通道（单元编号）
- 是否使用组命令

## 配置

要将 KlikAanKlikUit device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=klik_aan_klik_uit)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=klik_aan_klik_uit) 按钮。

- 搜索 **KlikAanKlikUit** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Radio frequency transmitter`**：用于发送命令的 RF 发射器实体。您需要一个支持 433.92 MHz OOK 的兼容发射器。
- **`Device ID`**：目标设备的唯一地址。您可以自由选择 0 到 67,108,863 之间的任意数字，但您添加的每台设备必须使用不同的 ID。例如，123456。
- **`Channel`**：目标设备的通道（单元代码）（1 到 16）。
- **`Group`**：启用后，命令将发送到组地址，该地址控制配对到同一发射器 ID 的所有设备。例如，启用此项可一次性关闭房间内的所有插座。

## 支持的功能

**KlikAanKlikUit** 集成提供以下实体。

### 开关

- **输出**
  - **描述**：打开或关闭设备。
  - **可用条件**：始终可用。

## 数据更新

此集成不会从设备轮询轮询设备的状态。

由于 KlikAanKlikUit RF 控制是单向的，Home Assistant 无法确认设备是否实际改变了状态。该集成使用假定状态，并在重启后恢复最后已知的状态。

## 已知限制

- 该协议是单向的，因此在 Home Assistant 之外进行的状态更改不会反馈回来。
- 调光支持取决于您的设备型号。

## 配对设备
如何配对设备取决于其设计。大多数设备都有一个学习按钮。按住该按钮超过 2 秒，直到其 LED 开始闪烁。然后，在 30 秒内，在配置过程中触发该集成的配对功能。某些设备在重新上电后会进入学习模式。

## 故障排除

### 无法设置设备

#### 症状：未显示可供选择的兼容发射器

尝试添加设备时，配置对话框中无法选择任何发射器。

#### 描述

这意味着不存在支持该设备的频率和调制类型的兼容发射器。

#### 解决方法

添加一个支持 433.92 MHz 频率和 OOK 调制类型的发射器。

### 设备没有反应

#### 症状：发送开/关命令时设备没有反应

#### 描述

这意味着设备没有接收到发射器的命令。

#### 解决方法

缩短发射器与设备之间的距离。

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
