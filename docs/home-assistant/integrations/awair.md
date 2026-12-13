---
title: Awair
ha_release: 0.84
ha_domain: awair
ha_category:
  - Air quality
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@ahayworth'
  - '@ricohageman'
ha_platforms:
  - sensor
description: 在 Home Assistant 中设置 Awair 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Awair

**Awair** 集成 将从您的 [Awair 设备](https://getawair.com)获取数据。

## 前提条件

### 本地连接（推荐）

本地连接时，集成将每 30 秒轮询一次设备。Awair 提供了一份支持本地 API 的[设备列表](https://support.getawair.com/hc/articles/360049221014#h_01F40FB3ETMR4TZKPVXJNE86HQ)。此 API 必须通过 Awair 应用按照[这些步骤](https://support.getawair.com/hc/articles/360049221014#h_01F40FBBW5323GBPV7D6XMG4J8)启用。如果您向家中添加了新的 Awair 设备，则必须重新执行这些步骤。

### 通过云端连接

通过云端连接时，数据按 5 分钟间隔汇总。支持所有设备。您需要申请 Awair API 的访问权限，并从 Awair [开发者控制台](https://developer.getawair.com/)获取访问令牌。这是免费的，但获取令牌可能需要长达 24 小时。

此集成每 5 分钟刷新一次，基于每天 300 次 API 调用的[默认每设备配额](https://docs.developer.getawair.com/?version=latest#tiers--quotas)。

## 配置

要将 Awair integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=awair)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=awair) 按钮。

- 搜索 **Awair** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Device`**：仅在本地连接时。选择 Home Assistant 在您的网络上发现的 Awair 设备，或选择 **Manual** 手动输入 IP 地址。
- **`IP address`**：仅在本地连接时。您的 Awair 设备的 IP 地址。当未发现设备时，或在您选择 **Manual** 后，表单会要求输入此项。
- **`Access token`**：仅在通过云端连接时。您从 Awair [开发者控制台](https://developer.getawair.com/)获取的访问令牌。

## 可用传感器

集成将从每台设备获取数据。支持以下传感器：

- 温度
- 湿度
- 绝对湿度
- 露点
- 二氧化碳
- 总挥发性有机化合物
- PM2.5 密度
- PM10 密度
- 声音级别
- 亮度

并非所有设备都支持所有传感器；请查阅 Awair 的文档以了解您的设备上有哪些传感器。对于带有“灰尘”传感器的第一代 Awair 设备，集成将创建相同的 PM2.5 和 PM10 传感器（这反映了该传感器的能力——它可以检测 PM2.5 到 PM10 之间的灰尘，但无法区分二者）。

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
