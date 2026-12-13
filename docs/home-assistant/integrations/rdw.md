---
title: RDW
ha_release: 2021.12
ha_domain: rdw
ha_integration_type: service
ha_category:
  - Cars & EVs
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@frenck'
  - '@joostlek'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
description: 将 RDW 车辆信息与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# RDW

**RDW** 集成 集成连接 [RDW](https://www.rdw.nl)（荷兰车辆管理局）的开放数据服务，以在 Home Assistant 中检索并监控您在荷兰注册车辆的信息。RDW 是荷兰负责车辆注册、许可、监督和执法的政府机构。

## 使用场景

通过此集成，您可以直接在 Home Assistant 仪表盘中跟踪重要的车辆信息，例如定期检验（<abbr title="Algemene Periodieke Keuring">APK</abbr>）到期日期、保险状态和召回通知。这使您无需手动访问 RDW 网站或等待邮寄的纸质通知。您可以设置自动化，在车辆需要关注时及时收到提醒。

## 前提条件

要使用此集成，您需要：

1. 一辆在荷兰注册（有车牌）的车辆
2. 您想要监控的车辆的车牌号

## 配置

要将 RDW service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rdw)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rdw) 按钮。

- 搜索 **RDW** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`License plate`**：您车辆的荷兰车牌号。输入时不要包含空格或连字符（例如，输入 AB123C 而不是 AB-123-C）。

## 支持的功能

### 实体

**RDW** 集成为您的车辆提供以下实体：

#### 二进制传感器

- **Liability insured**（责任险已投保）：显示您的车辆是否拥有有效的责任保险。
- **Pending recall**（待处理召回）：指示您的车辆是否有需要关注的未处理召回通知。

#### 传感器

- **APK expiration**（APK 到期）：您车辆定期技术检验（APK）的到期日期。
- **Ascription date**（登记日期）：您的车辆登记到当前车主名下的日期。

## 示例

### 创建车辆召回提醒自动化

当 RDW 报告您的车辆存在安全召回时，此自动化会向您发送重要通知：

```yaml
automation:
  - alias: "Vehicle recall alert"
    triggers:
      - trigger: state
        entity_id: binary_sensor.rdw_ab123c_pending_recall
        to: "on"
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          title: "Vehicle recall alert"
          message: "Your vehicle has a pending safety recall. Please contact your dealer."
```

## 数据更新

**RDW** 集成每小时从 RDW 开放数据库 轮询 一次数据。这种更新频率适用于车辆相关信息，因为此类数据通常不会频繁变化。

## 已知限制

- 此集成仅适用于荷兰车辆车牌。

## 故障排除

### 找不到车辆信息

#### 症状：“Unknown license plate”（未知车牌）

在尝试设置集成时，表单显示消息“Unknown license plate”（未知车牌）。

##### 描述

当车牌有效但 RDW 数据库中没有该车辆的信息时，会发生这种情况。

##### 解决方法

1. 仔细检查您输入的车牌号是否正确。
2. 确保车辆已在荷兰注册。
3. 非常新的注册可能需要一些时间才会出现在开放数据中。
4. 访问 [RDW 网站](https://www.rdw.nl)查看该车辆是否显示在那里。

## 移除集成

此集成遵循标准的集成移除流程，无需执行其他步骤。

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
