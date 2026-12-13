---
title: Swisscom Internet-Box
ha_release: 0.32
ha_domain: swisscom
related:
  - docs: /integrations/device_tracker/
  - title: 设备追踪器
ha_integration_type: hub
ha_category:
  - Network presence
  - Routers & network
ha_iot_class: Local Polling
ha_config_flow: true
ha_platforms:
  - device_tracker
description: 有关如何将 Swisscom Internet-Box 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Swisscom Internet-Box

**Swisscom Internet-Box** 集成 集成通过查看连接到您的 [Internet-Box](https://www.swisscom.ch/en/residential/help/device/internet-router.html) 路由器的设备来提供在线状态检测。Internet-Box 是由瑞士互联网服务提供商 [Swisscom](https://www.swisscom.ch) 提供的路由器。

通过此集成，您可以使用家庭网络中手机、平板电脑和其他设备的在线状态来触发自动化。例如，当所有人都离开家时关闭灯光，或在有人到家时发送通知。

## 支持的设备

支持以下 Internet-Box 型号：

- Internet-Box light
- Internet-Box standard
- Internet-Box plus

所有型号都使用相同的网页界面，因此它们与此集成的工作方式相同。

## 前提条件

要设置此集成，您需要以下内容：

- 您的 Internet-Box 的 IP 地址。默认为 `192.168.1.1`。
- 管理员用户名。默认为 `admin`。
- 您的 Internet-Box 的管理员密码。这是您登录路由器网页界面时使用的密码。

## 配置

要将 Swisscom Internet-Box hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=swisscom)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=swisscom) 按钮。

- 搜索 **Swisscom Internet-Box** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您的 Internet-Box 的 IP 地址。默认为 `192.168.1.1`。
- **`Username`**：您的 Internet-Box 的管理员用户名。默认为 `admin`。
- **`Password`**：您的 Internet-Box 的管理员密码。这是您登录路由器网页界面时使用的密码。

## 从 YAML 配置迁移

如果您之前通过 `configuration.yaml` 配置了 Swisscom Internet-Box：

1. 通过 UI 设置集成，以提供您的管理员凭据。
2. 从您的 `configuration.yaml` 文件中移除 `device_tracker` 的 Swisscom 条目。
3. 重启 Home Assistant。

[![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 中的修复问题将引导您完成相同的步骤。

## 支持的功能

此集成会为您的 Internet-Box 已知的每台设备创建一个 设备跟踪器 实体（entity）。每个实体都会报告该设备当前是否连接到您的网络，以及以下属性：

- 主机名
- IP 地址
- MAC 地址

您可以使用这些实体来追踪家中人员的在线状态。有关如何将追踪的设备分配给人员的更多信息，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。

## 数据更新

Home Assistant 每 30 秒轮询一次您的 Internet-Box，以获取已连接设备的列表并更新它们的连接状态。

## 故障排除

如果设置失败或集成停止工作，请检查以下内容：

- 确保您的 Internet-Box 的 IP 地址正确，并且可以从 Home Assistant 访问。
- 确保管理员密码正确。此集成会登录您的 Internet-Box 以读取已连接设备的列表，因此需要有效的管理员凭据。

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
