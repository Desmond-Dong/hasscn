---
title: Willow
ha_release: 2026.10
ha_domain: willow
ha_integration_type: hub
ha_category:
  - Garden & plants
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@paxprz'
ha_platforms:
  - sensor
description: 将 Willow 植物监测传感器集成到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Willow

**Willow** 集成允许您在 Home Assistant 中使用 Willow 传感器监测室内植物的健康状况。

Willow 传感器会定期采集环境和土壤测量数据，并将其上传到 Willow 云平台。Home Assistant 从 Willow 云服务获取这些信息，让您可以直观地查看植物状况，并根据传感器读数创建自动化。

该集成使用开源的 [pywillow](https://github.com/PlantWithWillow/pywillow) Python 库（可在 [PyPI](https://pypi.org/project/pywillow/) 上获取）与 Willow 云 API 通信。

## 支持的设备

该集成支持以下设备：

- Willow Sensor

## 前提条件

在设置该集成之前，您需要：

- 一个 Willow 账户。
- 至少一个已与您的账户配对的 Willow 传感器。
- 有效的互联网连接。

## 配置

要将 Willow hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=willow)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=willow) 按钮。

- 搜索 **Willow** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

身份验证完成后，Home Assistant 会自动发现并为与您账户关联的所有 Willow 传感器创建实体（entity）。

## 支持的功能

每个 Willow 传感器在 Home Assistant 中提供以下传感器实体：

### 传感器

- **温度**：植物周围的环境温度。
- **湿度**：环境相对湿度。
- **水分**：土壤湿度水平。
- **照度**：以勒克斯（lux）为单位的光照强度。
- **电池电量**：传感器电池百分比。

## Willow 自动化示例

Willow 实体可以像其他 Home Assistant 传感器一样用于自动化和脚本中。例如，您可以创建一个自动化，在植物需要浇水时通知您。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：土壤水分过低时通知

此示例在土壤水分水平低于 30 时创建一条持久通知。

<details>
<summary>土壤湿度低通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when soil moisture is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.ficus_moisture
      below: 30
  actions:
    - action: persistent_notification.create
      data:
        title: "Willow plant alert"
        message: "The soil moisture level is below 30. Your plant may need watering."
```

</details>

</details>

## 数据更新

**Willow** 集成使用云轮询大约每 15 分钟获取一次最新的传感器读数。

## 已知限制

- 运行需要云连接。
- Willow 平台中存储的历史传感器数据不会通过该集成公开。
- 如果 Willow 传感器离线，Home Assistant 会保留最后一次成功获取的数值，直到有新数据可用。

## 故障排除

### 传感器数据缺失

#### 症状

一个或多个 Willow 传感器在 Home Assistant 中停止更新。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 在 Willow 应用程序中确认传感器已连接。
2. 确认传感器有足够的电量。
3. 确认您的 Willow 账户可以访问该设备。
4. 从 **设置** > **设备与服务** 中重新加载该集成。

## 移除集成

该集成遵循标准的集成移除流程，无需额外的步骤。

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
