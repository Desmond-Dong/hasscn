---
title: Sony 红外
ha_release: 2026.12
ha_domain: sony_infrared
ha_integration_type: device
ha_category:
  - TV & streaming
ha_iot_class: Assumed State
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@googanhiem'
ha_platforms:
  - media_player
description: 使用红外发射器控制 Sony 电视。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Sony 红外

**Sony Infrared** 集成 集成允许您使用已在 Home Assistant 中设置好的任意红外发射器来控制 Sony 电视。

红外只能单向传输。命令会发送到电视，但电视不会反馈任何信息，因此 Home Assistant 无法得知电视是否开启或音量大小。该集成使用假定状态（assumed states）。

如果您的 Sony 电视已连接到网络，[Sony Bravia TV](/home-assistant/integrations/braviatv/) 集成可以读取电视的真实状态，通常是更好的选择。本集成适用于未联网的电视，或者您不想使用网络 API 的情况。

## 支持的设备

该集成适用于使用标准 Sony 红外命令集（地址 1 上的 12 位 SIRC）的 Sony 电视。这涵盖了从较旧的 KDL 型号到当前的 Android TV 和 Google TV 型号的 Bravia 电视，以及更早的许多旧款 Sony 电视。

## 前提条件

此集成需要一个已在 Home Assistant 中设置完成、并提供 [红外](/home-assistant/integrations/infrared/) 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 [红外遥控适配器](/home-assistant/connectivity/infrared/#infrared-remote-adapters)。

您需要一个对准电视的红外发射器。例如，带有红外 LED 的 ESPHome 设备。

## 配置

要将 Sony 红外 device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sony_infrared)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sony_infrared) 按钮。

- 搜索 **Sony 红外** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Device type`**：要控制的 Sony 设备类型。请选择 **TV**。
- **`Infrared emitter`**：用于向电视发送命令的红外发射器实体。它必须来自已设置好红外发射器的硬件集成（例如 ESPHome）。

## 支持的功能

### 媒体播放器

- **Sony TV**
  - **描述**：代表该电视，并通过红外对其进行控制。
  - **支持的功能**：打开、关闭、音量增大、音量减小、静音、下一曲（频道加）和上一曲（频道减）。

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
