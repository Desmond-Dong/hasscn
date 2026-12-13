---
title: Huawei LTE
ha_release: 0.79
ha_domain: huawei_lte
ha_integration_type: device
ha_category:
  - Routers & network
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@fphammerle'
ha_platforms:
  - binary_sensor
  - button
  - device_tracker
  - diagnostics
  - notify
  - select
  - sensor
  - switch
description: 将华为 LTE 路由器和调制解调器设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Huawei LTE

Home Assistant 的 **Huawei LTE** 路由器和调制解调器集成允许您观察和控制 [Huawei LTE 设备](https://consumer.huawei.com/en/routers/)。

目前 Home Assistant 支持以下平台：

- 在线检测 - 用于已连接设备的设备跟踪器
- 通知 - 通过短信
- 传感器 - 设备、网络、信号、短信数量、流量和电池信息
- 开关 - 移动数据开/关、Wi-Fi 访客网络开/关
- 二元传感器 - 移动和 Wi-Fi 连接状态、短信存储是否已满
- 按钮 - 清除流量统计、重启
- 选择 - 首选网络模式

## 设置

可以通过前端启用该集成，详情见下文。
此外，如果 Home Assistant 中启用了 [SSDP 集成](/home-assistant/integrations/ssdp)，
支持并启用了 UPnP 的 Huawei LTE 设备会被自动发现，
并可在前端进行进一步的可选配置。

该集成在初始配置时需要使用路由器凭据进行身份验证，
但之后可以在有或没有身份验证的情况下运行。
经过身份验证的模式会启用所有可用的集成功能和实体，
但在集成处于活动状态时，可能会干扰从其他来源（如浏览器）访问设备
Web 界面，反之亦然。需要身份验证才能使用的功能的具体列表
因设备和固件版本而异。
该集成会尝试使用所有已配置的功能，如果它在未经过身份验证的模式下
检测到需要身份验证的功能，则会优雅地失败。

默认情况下，目标设备提供的实体中只有一部分被启用：

- WAN IP 地址传感器
- LTE 信号传感器 RSRQ、RSRP、RSSI 和 SINR
- 移动数据和 Wi-Fi 访客网络开关
- 移动连接二元传感器
- 设备跟踪器条目

其余的会被添加到实体注册表中，但[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

对不同类别信息的支持（即可用实体）因设备型号和固件版本而异。

## 配置

要将 Huawei LTE device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=huawei_lte)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=huawei_lte) 按钮。

- 搜索 **Huawei LTE** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`URL`**：路由器 API 的基础 URL。通常类似于 `http://192.168.X.1`，其中 `X` 例如是 `1`、`8` 或 `100`。这是通过浏览器访问路由器 Web 界面时所示地址的开头部分。
- **`Verify SSL certificate`**：访问路由器时是否验证其 SSL 证书。仅当通过 HTTPS 访问路由器时适用。换句话说，即配置的 URL 以 `https://` 开头的情况。
- **`Username`**：用于访问路由器 API 的用户名。通常为 `admin`，或留空（如果可行，建议留空）。
- **`Password`**：用于访问路由器 API 的密码。

## 选项

要为 Huawei LTE 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Huawei LTE 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Notification service name`**：通知服务的名称。用于在配置了多个 Huawei LTE 设备的情况下区分不同的通知服务。此处输入的名称将加上 `notify.` 前缀。例如，指定 `huawei_lte` 将得到 `notify.huawei_lte` 作为完整的服务名称。
- **`Notification recipients`**：通知服务的默认收件人短信电话号码列表，以逗号分隔，在通知发送方未指定收件人时使用。可接受的格式可能因设备型号和订阅类型而异，但包含 `+` 前缀和国家代码、仅含数字的国际 [E.164](https://en.wikipedia.org/wiki/E.164) 格式是一个不错的首选。
- **`Track wired network clients`**：设备跟踪器实体除了跟踪无线客户端外，是否还跟踪连接到路由器有线以太网网络的客户端。
- **`Unauthenticated mode`**：是否以未经过身份验证的模式运行。有关经过身份验证和未经过身份验证模式之间的更多信息，请参见上文。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 已测试的设备

该集成很可能可以与所有[在底层 huawei-lte-api 库中被报告可正常工作的设备](https://github.com/Salamek/huawei-lte-api#tested-on)配合使用。

在该列表中被标记为无法工作的设备则无法使用。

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
