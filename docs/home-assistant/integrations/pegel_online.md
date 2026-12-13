---
title: PEGELONLINE
ha_release: 2023.8
ha_domain: pegel_online
ha_integration_type: service
ha_category:
  - Weather & alerts
ha_iot_class: Cloud Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@mib1185'
ha_platforms:
  - diagnostics
  - sensor
description: 如何将 PEGELONLINE 测量数据集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# PEGELONLINE

此集成使用德国联邦水道与航运管理局（_Wasserstraßen- und Schifffahrtsverwaltung des Bundes_）的 [PEGELONLINE](https://www.pegelonline.wsv.de/) 数据，根据所选测量站的可用数据提供不同的[传感器](#sensors)。

## 数据获取与限制

数据每 5 分钟轮询一次。您可以添加任意数量的测量站，无需身份验证，也没有官方的使用限制，但请牢记“合理使用”原则。

## 配置

要将 PEGELONLINE service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=pegel_online)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=pegel_online) 按钮。

- 搜索 **PEGELONLINE** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 步骤 1 - 位置选择

选择您想要搜索可用水位测量站的区域

- **`Latitude`**：搜索区域中心的纬度（_由位置选择器自动填充_）。
- **`Longitude`**：搜索区域中心的经度（_由位置选择器自动填充_）。
- **`Radius`**：搜索半径（_单位为 km_）

### 步骤 2 - 测量站选择

- **`Station`**：选择您想要添加的测量站。

## 传感器

根据所选测量站的功能，将创建以下传感器：

| 传感器名称 | 常用计量单位 |
| --- | --- |
| Air temperature | °C |
| Clearance height（_仅适用于桥梁_） | cm |
| Oxygen level | mg/l |
| pH | `None` |
| Water flow speed | m/s |
| Water level | cm |
| Water temperature | °C |
| Water volume flow | m³/s |

## 使用示例

### 洪水警戒水位通知

创建一个自动化，当您当地的河流达到特定的洪水警戒水位时收到通知。

```yaml
mode: single
triggers:
  - trigger: numeric_state
    entity_id:
      - sensor.dresden_elbe_water_level
    above: 500
actions:
  - action: notify.persistent_notification
    metadata: {}
    data:
      message: Flood alert level 2 reached!
```

## 故障排除

无论如何，在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启该集成，并在问题再次出现时立即停止调试日志（_调试日志文件将自动开始下载_）。此外，_如果仍然可行_，请同时下载[诊断](/home-assistant/integrations/diagnostics)数据。如果您已收集了调试日志和诊断数据，请在问题报告中一并提供。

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
