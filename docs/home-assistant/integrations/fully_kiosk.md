---
title: Fully Kiosk Browser
ha_release: 2022.9
ha_domain: fully_kiosk
ha_integration_type: device
ha_category:
  - Computers & network
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@cgarwood'
ha_platforms:
  - binary_sensor
  - button
  - camera
  - diagnostics
  - image
  - media_player
  - notify
  - number
  - sensor
  - switch
description: 将 Fully Kiosk Browser 与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Fully Kiosk Browser

[Fully Kiosk Browser](https://www.fully-kiosk.com) 是一款适用于 Android 设备的强大 Kiosk 浏览器。它提供了多种用于监控和控制 Android 设备的功能。此集成让您能够在 Home Assistant 中控制您的设备并查看其状态。

## 要求

此集成要求在 Fully Kiosk Browser 应用中启用 Fully Remote Admin 功能。该功能需要付费的 Fully Plus 许可证。您可以免费试用，但 Fully Kiosk Browser 会在您的设备上显示水印。

您需要设备的 IP 地址，以及在 Fully Kiosk Browser 应用中设置的 Fully Remote Admin 密码。

## 配置

要将 Fully Kiosk Browser device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fully_kiosk)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fully_kiosk) 按钮。

- 搜索 **Fully Kiosk Browser** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`主机`**：设备的 IP 地址或主机名。
- **`密码`**：来自 Fully Kiosk Browser 应用的 Fully Remote Admin 密码。
- **`使用 SSL 证书`**：Fully Kiosk Browser 是否配置为使用 SSL 证书进行连接。
- **`验证 SSL 证书`**：连接到 Fully Kiosk Browser 时是否验证 SSL 证书。对于自签名证书，此项应关闭。

## 功能

以下内容以传感器形式提供：

- 设备已插入
- Kiosk 模式启用/禁用
- 电池电量
- 当前页面
- 当前前台应用
- 设备可用存储空间
- 设备可用 RAM

以下控件可用：

- 将 Fully Kiosk 调至前台
- 将 Fully Kiosk 调至后台
- 加载起始 URL
- 重启 Fully Kiosk Browser 应用
- 重启您的设备（需要 root 权限）
- 维护模式开/关
- 锁定/解锁 Kiosk 模式
- 运动检测开/关
- 屏幕保护程序开/关
- 屏幕保护程序计时器
- 屏幕保护程序亮度
- 屏幕开/关
- 屏幕关闭计时器
- 屏幕亮度
- 播放和停止媒体文件
- 设置设备音量
- 清除 Fully Kiosk Browser 缓存

以下内容以摄像头实体形式提供：

- 摄像头（仅当**运动检测**设置为**开启**时，Fully Kiosk 中的摄像头才起作用）。

以下内容以图像实体形式提供：

- 截图

以下通知实体可用，可传递给 `notify.send_message` 动作：

- 文本转语音
- 覆盖消息

:::note
Fully Kiosk Browser 应用不提供有关设备音量或媒体播放状态的反馈，因此我们无法显示当前音量级别或播放状态。
:::

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 数据更新

此集成每 30 秒对每台 Fully Kiosk Browser 设备 轮询 一次。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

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
