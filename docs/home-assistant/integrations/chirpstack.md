---
title: ChirpStack
ha_release: 2026.11
ha_domain: chirpstack
ha_integration_type: hub
ha_category:
  - Wireless protocols
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@balloob'
description: 将 ChirpStack LoRaWAN 应用连接到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# ChirpStack

**ChirpStack** 集成 可将您的 [ChirpStack](https://www.chirpstack.io/) LoRaWAN 网络连接到 Home Assistant。选择一个租户及其应用，使其设备可供 [LoRaWAN](/home-assistant/integrations/lorawan/) 设备集成使用。

## 支持的设备

安装 LoRaWAN 设备集成，为其支持的型号添加传感器或控制项。

## 前提条件

- 一个正在运行的 ChirpStack v4 服务器，且设备已注册在某个应用中。
- Home Assistant 能够访问服务器的 gRPC API。如果使用反向代理，请将其配置为转发 gRPC 流量。
- 在 ChirpStack 中启用了设备事件保留。
- 一个 ChirpStack API 密钥，可访问该租户及其应用、设备和设备配置文件。
- 如果您的密钥仅限一个租户，则需要该租户的 UUID。在 ChirpStack 中打开该租户后，可从 URL 中找到它。

在 ChirpStack 的 **API keys** 页面创建 API 密钥，可在服务器级别或租户内部创建。只读密钥可以接收数据，但设备命令需要写入权限。

使用与 ChirpStack 全局设备目录中匹配型号相关联的设备配置文件，以便 Home Assistant 能够识别制造商和型号。

## 配置

要将 ChirpStack hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=chirpstack)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=chirpstack) 按钮。

- 搜索 **ChirpStack** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Endpoint`**：ChirpStack 服务器地址，例如 `http://192.168.1.20:8080`。您可以粘贴 ChirpStack Web 界面中的 URL；Home Assistant 会保留协议、主机和端口。使用 `https://` 可通过受信任证书建立安全连接。
- **`API key`**：在 ChirpStack 中创建的 API 密钥。
- **`Tenant`**：从列表中选择一个租户。对于限定租户范围的密钥，请改为输入其 UUID。当密钥只能列出一个租户时，将跳过此步骤。
- **`Applications`**：选择一个或多个应用。只有这些应用中的设备才可供 Home Assistant 使用。

Home Assistant 会为所选应用发现设备集成。确认后即可添加支持的设备。要连接另一个租户，请再添加一个 ChirpStack 条目。

## 数据更新

设备读数通过 ChirpStack 的实时事件流到达。该集成每 30 秒检查一次新增和移除的设备。如果连接失败，Home Assistant 会自动重试。如果 ChirpStack 拒绝该 API 密钥，Home Assistant 会要求您重新进行身份验证。

## 已知限制

- 不支持 ChirpStack v3 和 gRPC-Web 端点。
- 设备的配置文件必须使用可识别的制造商和型号标识。
- Home Assistant 离线期间发送的测量值不会被恢复。

## 故障排查

<details>
<summary>无法连接</summary>

### 现象：设置报告连接错误

#### 描述

Home Assistant 无法访问 ChirpStack gRPC API。

#### 解决方法

检查端点协议和端口、防火墙规则以及反向代理配置。代理必须同时转发 gRPC 流量和 Web 界面流量。

</details>

<details>
<summary>API 密钥被拒绝</summary>

### 现象：设置拒绝 API 密钥

#### 描述

该密钥无法访问所选租户或应用。

#### 解决方法

检查该密钥是否有权访问所选租户、应用、设备和设备配置文件。限定租户范围的密钥无法列出租户，因此被要求时请提供租户 UUID。

</details>

<details>
<summary>没有设备或读数</summary>

### 现象：设备缺失或传感器读数保持未知

#### 描述

Home Assistant 无法识别设备型号，或尚未收到读数。

#### 解决方法

检查应用中是否包含设备，以及其配置文件是否标识了某个受 Home Assistant 设备集成支持的型号。自定义载荷格式化器不提供制造商和型号标识。

如果设备出现但读数保持未知，请检查 ChirpStack 是否保留设备事件，以及 Home Assistant 和 ChirpStack 的时钟是否同步。读数会在上行链路到达时更新。

</details>

## 移除集成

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

移除 ChirpStack 条目会将该租户与 Home Assistant 断开连接，并从相应的设备集成中移除其设备。它不会从 ChirpStack 中删除设备或应用。
