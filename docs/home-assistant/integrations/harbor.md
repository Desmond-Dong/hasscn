---
title: Harbor Sleep
ha_release: 2026.8
ha_domain: harbor
ha_integration_type: device
ha_category:
  - Health & wellbeing
  - Cameras
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@Lash-L'
  - '@afgarcia86'
ha_platforms:
  - select
  - sensor
  - switch
description: 在 Home Assistant 中设置 Harbor Sleep 婴儿监视器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Harbor Sleep

**Harbor Sleep** 集成 集成（integration）让您可以在 Home Assistant 中监控 [Harbor Sleep](https://harbor.co/) 婴儿监视器。

如需了解设置流程的完整演示，请观看下方视频。

<lite-youtube videoid="2HrpScE2vLw" videotitle="Harbor Home Assistant Setup"></lite-youtube>

## 支持的设备

支持以下设备：

- Harbor Sleep 婴儿监视器

## 前提条件

在设置集成之前，请确保您已具备：

- 已在 Harbor 应用中设置好的 Harbor Sleep 婴儿监视器
- 印在 Harbor 摄像头上的 10 位序列号
- 来自 Harbor 应用的客户端证书
- 与客户端证书匹配的私钥
- Harbor 设备在您网络中的本地 IP 地址

### 获取客户端证书和私钥

要从 Harbor 应用获取客户端证书和私钥：

1. 打开应用。
2. 前往 **Live**。
3. 打开 **Camera Settings**。
4. 一直向下滚动，直到找到 **Advanced Settings**。
5. 选择 **Request Client Certs**。
6. 将证书保存在您在集成设置过程中可以访问的位置。集成设置完成后请将其删除。

## 配置

要将 Harbor Sleep device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=harbor)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=harbor) 按钮。

- 搜索 **Harbor Sleep** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Serial number`**：印在 Harbor 设备上的 10 位序列号。
- **`Client certificate`**：来自 Harbor 应用的客户端证书。请粘贴完整的 PEM 证书，包括 `-----BEGIN CERTIFICATE-----` 和 `-----END CERTIFICATE-----` 行。
- **`Private key`**：来自 Harbor 应用的私钥。请粘贴完整的 PEM 私钥，包括 `-----BEGIN PRIVATE KEY-----` 和 `-----END PRIVATE KEY-----` 行。
- **`IP address`**：Harbor 设备的本地 IP 地址。

## 支持的功能

Harbor Sleep 集成为已连接的 Harbor 设备提供选择（select）、传感器（sensor）和开关（switch）实体。

### 选择实体

- **夜间模式**：将摄像头的夜间模式设置为 **Auto**、**On** 或 **Off**。

### 传感器

- **观看者**：当前活跃观看者的数量。
- **温度**：Harbor 设备报告的温度。
- **比特率**：当前视频流的比特率。
- **Wi-Fi 强度**：Harbor 设备报告的 Wi-Fi 信号强度。
- **视频流质量**：当前视频流的质量。可能的值为 **Excellent**、**Good**、**Fair**、**Poor** 和 **Unknown**。

### 开关

- **摄像头**：开启或关闭摄像头视频流。
- **翻转图像**：将摄像头图像旋转 180 度，或恢复为正向。
- **时钟叠加**：显示或隐藏烧录在视频中的时钟叠加层。

## 数据更新

Harbor Sleep 集成使用本地推送。Home Assistant 与 Harbor 设备保持本地连接，并在设备发送新数据时更新实体。

## 动作

此集成不提供额外的动作。

## 已知限制

该集成不提供摄像头实体。要获取摄像头视频流，您必须在 `go2rtc`、`frigate` 或类似平台上设置 WHIP 端点，然后添加一个连接到接收该 WHIP 端点的服务器的摄像头实体。更多信息请参阅 [Harbor Python README](https://github.com/Harbor-Systems/harbor-python#whip-endpoint)。

## 故障排除

### 无法连接

如果 Home Assistant 在设置过程中无法连接到 Harbor 设备，请尝试以下步骤：

1. 确保 Harbor 设备已通电。
2. 确保 Harbor 设备和 Home Assistant 处于同一本地网络。
3. 确保序列号恰好为 10 位数字。
4. 确保客户端证书和私钥已完整复制。
5. 确保您输入的本地 IP 地址属于 Harbor 设备，并且可以从 Home Assistant 访问。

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
