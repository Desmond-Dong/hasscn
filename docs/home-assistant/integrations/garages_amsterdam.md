---
title: Garages Amsterdam
ha_release: 2021.6
ha_domain: garages_amsterdam
ha_integration_type: service
ha_category:
  - Local services
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@klaasnicolaas'
ha_platforms:
  - binary_sensor
  - sensor
description: 在 Home Assistant 中集成 Garages Amsterdam 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Garages Amsterdam

**Garages Amsterdam** 集成 使用阿姆斯特丹市政府提供的 API，来测量荷兰阿姆斯特丹停车库的使用情况。您可以通过多次添加该集成（integration）来跟踪多个停车库。

## 配置

要将 Garages Amsterdam service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=garages_amsterdam)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=garages_amsterdam) 按钮。

- 搜索 **Garages Amsterdam** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Garage name`**：您要监控的停车库名称。

## 数据更新

该集成将每 10 分钟轮询一次阿姆斯特丹的 API，以更新 Home Assistant 中的数据。

### 传感器

当您添加一个停车库时，默认情况下会在您的配置中创建 4 个传感器（sensor）：

- **Free space long** - 供持卡人或预留车位使用的空闲停车位数量
- **Free space short** - 供常规付费停车使用的空闲停车位数量
- **Long capacity** - 供持卡人或预留车位使用的停车位总数
- **Short capacity** - 供常规付费停车使用的停车位总数

:::note
某些停车库没有长期停车位，在这种情况下，将不会创建 2 个特定的 **Long** 传感器。
:::

### 二进制传感器

每个停车库还有一个二进制传感器（binary sensor），用于指示 API 提供的数据是否存在问题。当其显示为 `ok` 时，一切正常。如果状态变为 `problem`，则上游数据可能不是最新的或不可靠，并且将保持此状态，直到有新数据传入。

## 示例

### 自动化：停车位不足时采取行动

此示例在短期停车位少于 25 个时发送通知。

```yaml
alias: "Parking garage availability is low"
triggers:
  - trigger: numeric_state
    entity_id: sensor.garage_free_space_short
    below: 25
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "Fewer than 25 short-term parking spaces are available."
```

### 自动化：车库数据出现问题时采取行动

此示例在车库数据问题传感器打开时发送通知。

```yaml
alias: "Parking garage data problem"
triggers:
  - trigger: state
    entity_id: binary_sensor.garage_data_problem
    to: "on"
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "The parking garage data may be outdated or unreliable."
```

## 移除集成

您可以按照默认的移除流程移除每个停车库实例。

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
