---
title: Trafikverket Camera
ha_release: 2023.9
ha_domain: trafikverket_camera
ha_integration_type: service
ha_category:
  - Vehicles & transport
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@gjohansson-ST'
ha_platforms:
  - binary_sensor
  - camera
  - sensor
description: 有关如何在 Home Assistant 中集成 Trafikverket Camera 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Trafikverket Camera

**Trafikverket Camera** 集成 集成显示来自瑞典交通管理局 [Trafikverket](https://www.trafikverket.se/) 的公共交通摄像头图像。使用它可以直接从 Home Assistant 仪表盘查看您在瑞典的路线上的道路和交通状况。

您添加的每个摄像头都会成为 Home Assistant 中的一个独立条目，包含一个显示最新图片的摄像头实体，以及包含摄像头详细信息的传感器。

## 使用场景

- 出门前查看您日常通勤路线上的道路状况。
- 在仪表盘上将交通摄像头显示在天气旁边，例如与 [Trafikverket Weather Station](/home-assistant/integrations/trafikverket_weatherstation/) 集成一起使用。
- 当您依赖的摄像头停止工作时收到通知。
- 每天在固定时间保存一张道路快照。

## 前提条件

1. 在 [Trafikverket 开放数据门户](https://data.trafikverket.se/) 上注册一个账户。
2. 登录后，创建一个 API 密钥并复制它。
3. 在 [Trafikverket 交通信息地图](https://www.trafikverket.se/trafikinformation/vag/?TrafficType=personalTraffic&map=0%2F650778%2F7200000%2F&Layers=TrafficCameras%2B=) 上找到您想添加的摄像头。记下摄像头的名称或位置。

## 配置

要将 Trafikverket Camera service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=trafikverket_camera)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=trafikverket_camera) 按钮。

- 搜索 **Trafikverket Camera** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API key`**：您在 [Trafikverket 开放数据门户](https://data.trafikverket.se/) 上创建的 API 密钥。
- **`Location`**：摄像头的名称、描述或 ID，或其中的一部分。例如，`Hisingsleden`。请尽可能具体，以便搜索只找到一个摄像头。

如果有多个摄像头与您的搜索匹配，Home Assistant 会显示匹配摄像头的列表。每个摄像头都会列出其 ID、名称和位置。

- **`Choose camera`**：您想从匹配摄像头列表中添加的摄像头。

例如，搜索 [Hisingsleden](https://www.trafikverket.se/trafikinformation/vag/?TrafficType=personalTraffic&map=12%2F312855%2F6401262.65%2F&Layers=TrafficCameras%2B=) 会匹配多个摄像头。要直接定位到一个摄像头，请使用更详细的位置，例如 `Hisingsleden norrut`。

要添加更多摄像头，请为每个摄像头再次添加该集成。

## 重新配置

您可以在不移除集成的情况下更改 API 密钥或切换到另一个摄像头。

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，并选择 **Trafikverket Camera** 集成。
2. 在摄像头条目旁边，选择三个点 [mdi:dots-vertical] 菜单，然后选择 **Reconfigure**。
3. 输入新的 **API key** 或 **Location**，然后选择 **Submit**。

## 支持的功能

**Trafikverket Camera** 集成为每个摄像头提供以下实体。

### 摄像头

- **Camera**
  - **描述**：来自交通摄像头的最新图片。如果 Trafikverket 提供全尺寸图片，集成将使用它。
  - **属性**：
    - **描述**：摄像头的自由文本描述。
    - **位置**：摄像头的放置位置。
    - **摄像头类型**：摄像头的类型。

### 二进制传感器

- **Active**
  - **描述**：显示摄像头是否处于活动状态。

### 传感器

- **Direction**
  - **描述**：摄像头指向的方向，以度为单位。
- **Photo time**
  - **描述**：拍摄最新图片的日期和时间。
- **Modified**
  - **描述**：摄像头信息上次更改的日期和时间。
  - **备注**：[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **Photo URL**
  - **描述**：最新图片的网址。
  - **备注**：默认禁用。
- **Status**
  - **描述**：Trafikverket 报告的摄像头状态。
  - **备注**：默认禁用。
- **Camera type**
  - **描述**：摄像头的类型。
  - **备注**：默认禁用。

## Trafikverket Camera 自动化示例

您可以在自动化中使用摄像头实体，例如了解摄像头何时停止工作，或保存一天中特定时间的道路图片。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：摄像头停止工作时收到通知

如果您依赖某个摄像头来查看路线，了解它何时不再活动会很有用。当 **Active** 二进制传感器关闭 30 分钟后，此自动化会向您的手机发送通知。

- **触发器**：状态改变
  - **目标**：Hisingsleden norrut Active (`binary_sensor.hisingsleden_norrut_active`)
  - **到**：Off
  - **持续**：00:30:00
  - **至少持续**：`00:30:00`
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

<details>
<summary>摄像头停止工作时发送通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when traffic camera stops working"
  triggers:
    - trigger: state
      entity_id: binary_sensor.hisingsleden_norrut_active
      to: "off"
      for:
        minutes: 30
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The Hisingsleden norrut traffic camera is no longer active.
```

</details>

</details>

### 自动化：每天早上保存一张道路图片

此自动化在每个工作日早上保存一张来自摄像头的图片，以便您回顾不同日期的道路状况。

- **触发器**：时间：在 07:00:00
- **条件**：时间：周一至周五（工作日）
- **动作**：拍摄摄像头快照
  - **目标**：Hisingsleden norrut (`camera.hisingsleden_norrut`)
  - **文件名**：`/config/www/traffic/hisingsleden_{{ now().strftime('%Y-%m-%d') }}.jpg`

<details>
<summary>每天早上保存图片的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Save traffic camera picture every morning"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: camera.snapshot
      target:
        entity_id: camera.hisingsleden_norrut
      data:
        filename: "/config/www/traffic/hisingsleden_{{ now().strftime('%Y-%m-%d') }}.jpg"
```

</details>

</details>

## 数据更新

该集成每 5 分钟向 Trafikverket 轮询 一次，以获取新的摄像头信息和最新图片。

Trafikverket 摄像头按照自己的时间表拍摄新图片，可能少于每 5 分钟一次。**Photo time** 传感器显示当前图片的拍摄时间。

## 已知限制

- 仅提供瑞典 Trafikverket 的摄像头。
- 该集成显示静态图片，而不是实时视频流。
- 每个集成条目对应一个摄像头。要关注多个摄像头，请为每个摄像头分别添加一次集成。

## 故障排除

<details>
<summary>找不到具有指定名称的摄像头位置</summary>

### 症状："Could not find a camera location with the specified name"

在设置或重新配置集成时，表单显示消息 "Could not find a camera location with the specified name"。

#### 描述

没有摄像头与您在 **Location** 中输入的文本匹配。

#### 解决方法

1. 打开 [Trafikverket 交通信息地图](https://www.trafikverket.se/trafikinformation/vag/?TrafficType=personalTraffic&map=0%2F650778%2F7200000%2F&Layers=TrafficCameras%2B=)，并选择您想添加的摄像头。
2. 完全按照地图上显示的名称复制摄像头名称。
3. 将其粘贴到 **Location** 中并重试。如果仍然收到该消息，请尝试名称中较短的一部分。

</details>

<details>
<summary>身份验证无效</summary>

### 症状："Invalid authentication"

在设置过程中，表单显示消息 "Invalid authentication"。或者，在设置完成后，Home Assistant 要求您重新验证该集成。

#### 描述

Trafikverket 未接受该 API 密钥。密钥可能输入有误，或者可能已在 Trafikverket 开放数据门户上被删除。

#### 解决方法

1. 登录 [Trafikverket 开放数据门户](https://data.trafikverket.se/)，并检查您的 API 密钥是否仍然存在。
2. 再次复制 API 密钥，或创建一个新的密钥。
3. 在 Home Assistant 中输入 API 密钥。如果 Home Assistant 要求您重新验证，请按照屏幕上的步骤操作。

</details>

<details>
<summary>摄像头图片陈旧或不更新</summary>

### 症状：摄像头图片不更新

摄像头实体一直显示同一张图片。

#### 描述

摄像头可能处于非活动状态，或者尚未拍摄新图片。

#### 解决方法

1. 检查 **Active** 二进制传感器。如果它处于关闭状态，则摄像头当前未在使用中。
2. 检查 **Photo time** 传感器，查看最新图片的拍摄时间。
3. 如果摄像头处于活动状态但图片仍然陈旧，请检查 [Trafikverket 交通信息地图](https://www.trafikverket.se/trafikinformation/vag/?TrafficType=personalTraffic&map=0%2F650778%2F7200000%2F&Layers=TrafficCameras%2B=)，看看那里的图片是否也陈旧。

</details>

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

如果您不再将 API 密钥用于其他用途，也可以从 [Trafikverket 开放数据门户](https://data.trafikverket.se/) 中将其删除。
