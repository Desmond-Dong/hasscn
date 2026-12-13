---
title: Stookwijzer
ha_release: 2023.2
ha_domain: stookwijzer
ha_integration_type: service
ha_category:
  - Air quality & pollen
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@fwestenberg'
ha_platforms:
  - diagnostics
  - image
  - sensor
description: 在 Home Assistant 中使用 Stookwijzer 数据的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Stookwijzer

**Stookwijzer** 集成 集成会查询 [Atlas Leefomgeving Stookwijzer](https://www.atlasleefomgeving.nl/stookwijzer) API 以获取风速和空气质量指数。基于这些数值，Stookwijzer 会建议人们不要燃烧托盘或木柴，或使用烧烤架。这有助于防止该地区的人们出现健康问题。

状态可以提供三种不同级别的建议：

- **黄色预警（Code Yellow）**：请注意：燃烧木柴会造成不适和空气污染。
- **橙色预警（Code Orange）**：建议现在不要燃烧木柴。
- **红色预警（Code Red）**：现在不要燃烧木柴。

此外，还提供多种传感器实体：

- **风速（Windspeed）**：包含所选位置当前风速的传感器。
- **空气质量指数（Air Quality Index）**：包含所选位置空气质量指数的传感器。

该集成还提供一个图像实体：

- **地图（Map）**：显示所选位置周围当前 Stookwijzer 建议区域的地图，并带有建议代码图例。此实体默认处于禁用状态。

## 配置

要将 Stookwijzer service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=stookwijzer)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=stookwijzer) 按钮。

- 搜索 **Stookwijzer** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Location`**：您想要获取 Stookwijzer 信息的位置。在地图上选择它。默认为您 Home Assistant 的家庭位置。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 示例

<details>
<summary>使用 get_forecast 的模板传感器示例</summary>

包含从现在起 6 小时和 12 小时 Stookwijzer 预报的模板传感器示例。

```yaml
template:
  - trigger:
      - trigger: time_pattern
        hours: /1
    action:
      - action: stookwijzer.get_forecast
        data:
          config_entry_id: 1b4a46c6d0f3406c80d275f5b0c6483b
        response_variable: advice_forecast
    sensor:
      - name: Stookwijzer forecast 6 hours
        unique_id: stookwijzer_forecast_6_hours
        state: "{{ advice_forecast['forecast'][0]['advice'] }}"
        attributes:
          final: "{{ advice_forecast['forecast'][0]['final'] }}"
          timestamp: "{{ advice_forecast['forecast'][0]['datetime'] }}"
      - name: Stookwijzer forecast 12 hours
        unique_id: stookwijzer_forecast_12_hours
        state: "{{ advice_forecast['forecast'][1]['advice'] }}"
        attributes:
          final: "{{ advice_forecast['forecast'][1]['final'] }}"
          timestamp: "{{ advice_forecast['forecast'][1]['datetime'] }}"
```

</details>

## 数据更新

该集成每小时轮询一次 Stookwijzer API。**获取预报（Get forecast）**动作在每次运行时都会从 API 获取预报。

## 移除集成

此集成遵循标准的集成移除流程。无需执行额外步骤。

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
