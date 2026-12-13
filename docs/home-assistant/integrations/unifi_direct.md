---
title: UniFi AP
ha_release: 0.59
ha_domain: unifi_direct
related:
  - docs: /integrations/device_tracker/
  - title: 设备追踪器
ha_integration_type: device
ha_category:
  - Network presence
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@tofuSCHNITZEL'
ha_platforms:
  - device_tracker
description: 有关如何使用 UniFi AP 作为设备追踪器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# UniFi AP

此 集成 允许您通过查看连接到 [UniFi AP](https://www.ui.com/products/#unifi) 的设备来检测是否在家。此设备追踪器与 [Ubiquiti UniFi](/home-assistant/integrations/unifi) 不同，因为它不需要 UniFi Network 应用程序。

## 前提条件

要设置此集成，您需要以下内容：

- 您的 UniFi AP 的 IP 地址。
- SSH 设备用户名和密码。您可以在 UniFi Network 应用程序中的 **Device Updates and Settings** > **Device SSH Settings** 下进行设置。

## 配置

要将 UniFi AP device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=unifi_direct)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=unifi_direct) 按钮。

- 搜索 **UniFi AP** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您的 UniFi AP 的 IP 地址。
- **`Username`**：SSH 设备用户名。
- **`Password`**：SSH 设备密码。
- **`Port`**：您的 UniFi AP 的 SSH 端口（默认：22）。

## 从 YAML 配置迁移

如果您之前通过 `configuration.yaml` 配置了此集成：

1. 通过 UI 设置集成以提供您的凭据。
2. 从您的 `configuration.yaml` 文件中删除 `device_tracker:` 下的 `unifi_direct` 条目。
3. 重启 Home Assistant。

[![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 中的修复问题将引导您完成相同的步骤。

## 支持的功能

此集成会为您的 UniFi AP 已知的每台设备创建一个 设备跟踪器 实体（entity）。
您可以使用这些实体来追踪家中人员的在家状态。有关如何将追踪的设备分配给人员的更多信息，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。

## 数据更新

Home Assistant 每 30 秒 轮询 一次您的 UniFi AP，以获取已连接设备的列表并更新它们的连接状态。

## 故障排除

如果设置失败或集成停止工作，请检查以下内容：

- 确保您的 UniFi AP 的 IP 地址正确，并且可以从 Home Assistant 访问。
- 确保 SSH 设备用户名和密码正确。此集成通过 SSH 登录到您的 UniFi AP 以读取已连接设备的列表，因此需要有效的凭据。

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
