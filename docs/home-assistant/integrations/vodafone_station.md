---
title: Vodafone Station
ha_release: 2023.9
ha_domain: vodafone_station
ha_integration_type: hub
ha_category:
  - Routers & network
ha_iot_class: Local Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@paoloantinori'
  - '@chemelli74'
ha_platforms:
  - button
  - device_tracker
  - diagnostics
  - image
  - sensor
  - switch
description: 将 Vodafone Station 路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Vodafone Station

**Vodafone Station** 集成 集成允许你控制基于 [Vodafone Station](https://www.vodafone.it/privati/area-supporto/assistenza-dispositivi/vodafone-station.html) 的路由器。

该集成提供有关你的互联网连接和已连接设备的信息。

## 支持的设备

该集成支持以下品牌的产品：Sercomm、Technicolor、UltraHub。

### 已测试的型号

此 集成 集成已在以下型号上测试：

Homeware（定制 OpenWrt）：

- Vodafone Ultra Hub Pro II (DGM4980VDF) - 英国
- Vodafone Vox30 WiFi Hub (THG3000) - 英国

Sercomm：

- Vodafone Power Station (SHG3000) - 意大利
- Vodafone Power Station WiFi 6 (SHG3060) - 意大利
- Vodafone WiFi 6 Station (RHG3006) - 意大利
- Vodafone Gigabox (SHG3000) - 爱尔兰（由 [Vodafone Ireland](https://deviceguides.vodafone.ie/vodafone/gigabox-windows-10/) 提供）
- Vodafone H300S - 希腊

Technicolor：

- Vodafone Power Station (THG3000) - 德国
- Vodafone WiFi 6 Station (CGA6444VF) - 德国

UltraHub：

- Vodafone Ultra Hub 7 Fibre - FG4278VF

## 配置

要将 Vodafone Station hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=vodafone_station)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=vodafone_station) 按钮。

- 搜索 **Vodafone Station** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 选项

要为 Vodafone Station 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Vodafone Station 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

## 支持的功能

Home Assistant 中支持以下平台类型：

- **按钮（Button）** - 重启路由器、DSL/光纤/上网卡连接。
- **设备追踪器（Device tracker）** - 通过查看已连接的设备进行在场检测。
- **图像（Image）** - 为访客 Wi-Fi 生成二维码。
- **传感器（Sensor）** - 外部 IP 地址、运行时间、固件、资源和网络监控。
- **开关（Switch）** - 启用/禁用主 Wi-Fi 和访客 Wi-Fi。

## 示例

### 自动化：每晚重新连接 / 获取新 IP

```yaml
automation:
- alias: "Reconnect Vodafone Station (Fiber)"
  triggers:
    - trigger: time
      at: "05:00:00"
  actions:
    - action: button.press
      target:
        entity_id: button.vodafone_station_xxxx_reconnect_fiber
```

### 自动化：通知已连接设备不在家

```yaml
automation:
- alias: "Apple TV disconnect"
  triggers:
    - trigger: state
      entity_id: device_tracker.appletv
      to: "not_home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "TV lost network connection"
```

### 自动化：通知路由器 CPU 使用率过高

```yaml
automation:
- alias: "Vodafone Station CPU high cpu usage"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.vodafone_station_xxxx_cpu_usage
      above: 80
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Router CPU above 80%."
```

## 数据更新

此集成默认每 30 秒从设备轮询一次数据。

## 其他信息

### 设备追踪器

**注意**：如果你不想自动追踪新检测到的设备，请禁用 集成 集成系统选项 `Enable new added entities`。

## 故障排除

### 无法设置设备

#### 症状：“User already logged-in”

在尝试设置集成时，表单显示消息“User already logged-in”。

##### 描述

这意味着已经存在一个登录到 Vodafone Station 路由器的会话。

##### 解决方法

要解决此问题，请从所有活动会话中注销，或者，如果会话被突然关闭，请等待路由器超时（通常为 60 秒）。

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
