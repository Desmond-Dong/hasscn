---
title: Tankerkoenig
ha_release: 0.107
ha_domain: tankerkoenig
related:
  - docs: /common-tasks/general/#defining-a-custom-polling-interval
  - title: 定义自定义轮询间隔
ha_integration_type: service
ha_category:
  - Local services
ha_iot_class: Cloud Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@guillempages'
  - '@mib1185'
  - '@jpbede'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
description: 在 Home Assistant 中集成 Tankerkoenig 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Tankerkoenig

**Tankerkoenig** 集成 集成允许您在 Home Assistant 中通过 [tankerkoenig.de](https://www.tankerkoenig.de/) 监控燃油价格，并根据这些信息设置自动化。

## 前提条件

要使用此集成，您需要一个来自 tankerkoenig 的 API 密钥。
1. 前往 [tankerkoenig API](https://creativecommons.tankerkoenig.de)，在右上角选择 **API-KEY**。
2. 填写表单并申请一个免费的 API 密钥。

:::important
tankerkoenig.de 的条款与条件规定该 API 不适用于大规模数据抓取，但并未明确提及数量限制。建议最多监控 10 个加油站，否则将发出警告。
如果您考虑[定义自定义轮询间隔](/home-assistant/common-tasks/general/#defining-a-custom-polling-interval)，请记住请求频率应限制为每 5 分钟少于一次。
:::

## 配置

要将 Tankerkoenig service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tankerkoenig)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tankerkoenig) 按钮。

- 搜索 **Tankerkoenig** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Region name`**：要添加的特定区域的名称。
- **`API Key`**：要使用的 tankerkoenig API-KEY（_参见[前提条件](#prerequisites)_）。
- **`Location`**：选择搜索加油站的位置（_默认为在[入门设置](/home-assistant/getting-started/onboarding)期间设置的家庭位置_）
- **`Search radius`**：在所选位置周围搜索加油站的半径，单位为公里（_默认：2 公里_）
- **`Stations`**：选择要添加到 Home Assistant 的加油站。

## 选项

要为 Tankerkoenig 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Tankerkoenig 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Stations`**：选择要添加到 Home Assistant 的加油站。
- **`Show stations on map`**：是否在地图上显示加油站传感器。

## 数据更新

此集成每 30 分钟从 [tankerkoenig API](https://creativecommons.tankerkoenig.de) 获取一次数据。

## 提供的实体

此集成为每个选定的加油站提供一组 二进制传感器和 传感器实体。

| 传感器 | 描述 |
| --- | --- |
| Status | 指示加油站当前是营业中还是已关闭。 |
| Diesel | 柴油的当前价格。 |
| Super | Super 汽油的当前价格。 |
| Super E10 | Super E10 汽油的当前价格。 |

:::note
由于 [tankerkoenig.de](https://www.tankerkoenig.de/) 的数据基于德国燃料市场透明办公室（_[Markttransparenzstelle für Kraftstoffe](https://www.bundeskartellamt.de/DE/Aufgaben/MarkttransparenzstelleFuerKraftstoffe/MTS-K_Infotext/mts-k_node.html) MTS-K_）的数据，因此仅提供 `Diesel`、`Super` 和 `Super E10` 这三种基础燃料类型。
:::

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 使用示例

### 仅在加油站营业时显示当前燃油价格

下面的示例在 frontend 中使用常见的[传感器卡片](/home-assistant/dashboards/sensor/)，并添加了一个可见性条件。

```yaml
graph: line
type: sensor
entity: sensor.my_favorite_gas_station_super
detail: 1
name: Favorite Gas Station
visibility:
  - condition: state
    entity: binary_sensor.my_favorite_gas_station_status
    state: "on"
```

## 故障排除

在报告问题之前，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)并重启该集成。一旦问题再次出现，请停止调试日志记录（_调试日志文件将自动开始下载_）。此外，_如果仍然可能_，请下载 diagnostics 数据。如果您已收集了调试日志和诊断数据，请将它们包含在问题报告中。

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
