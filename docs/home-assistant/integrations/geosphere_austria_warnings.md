---
title: GeoSphere Austria Warnings
ha_release: 2026.8
ha_domain: geosphere_austria_warnings
ha_integration_type: service
ha_category:
  - Public warnings
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@tklecka'
ha_platforms:
  - sensor
description: 如何在 Home Assistant 中集成 GeoSphere Austria 官方天气预警的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# GeoSphere Austria Warnings

**GeoSphere Austria Warnings** 集成 提供由奥地利国家气象服务机构 [GeoSphere Austria](https://www.geosphere.at)（前身为 ZAMG）发布的官方天气预警。

预警按奥地利市镇发布，涵盖风暴、降雨、降雪、道路结冰、雷暴、高温和严寒事件，严重程度分为黄色、橙色和红色。

预警数据由 GeoSphere Austria 根据 [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/) 许可证提供。

## 使用场景

- 当您的家或奥地利其他地点发布官方天气预警时收到通知。
- 当预警级别上升时触发自动化，例如关闭遮阳罩或禁用灌溉。
- 在您的仪表盘上显示当前预警级别。

## 前提条件

预警仅针对奥地利市镇提供。该集成会根据您选择的位置确定所属市镇，因此该位置必须位于奥地利境内。

## 配置

要将 GeoSphere Austria Warnings service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=geosphere_austria_warnings)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=geosphere_austria_warnings) 按钮。

- 搜索 **GeoSphere Austria Warnings** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Location`**：要监控的位置。将针对该位置所在的奥地利市镇提供预警。默认为您的 Home Assistant 位置。

要监控多个市镇，请为每个位置添加单独的条目。每个条目仅覆盖一个市镇。如果您选择的位置位于已监控的市镇内，则不会再次添加该条目。

## 支持的功能

每个条目会添加一个以所监控市镇命名的服务型 设备，提供以下 实体。该设备链接到 [warnungen.zamg.at](https://warnungen.zamg.at/)，您可以在那里查询每条预警的详细信息。

### 传感器

GeoSphere Austria 发布的每条预警都包含开始时间和结束时间。已经开始的预警计为*生效中*。GeoSphere Austria 已发布但稍后才开始生效的预警计为*提前*预警，以便您在其生效前做好准备。

- **生效中预警级别**
  - **描述**：当前所有生效中预警的最高严重程度。
  - **可能的状态**：无预警、黄色、橙色、红色。
- **生效中预警**
  - **描述**：当前生效中预警的数量。
  - **单位**：条
- **提前预警级别**
  - **描述**：所有稍后开始生效的预警中的最高严重程度。
  - **可能的状态**：无预警、黄色、橙色、红色。
- **提前预警**
  - **描述**：稍后开始生效的预警数量。
  - **单位**：条

如果您在 Home Assistant 2026.11 之前添加了位置，其**生效中预警级别**传感器将保留之前的实体 ID，例如 `sensor.innsbruck_warning_level`。

#### 预警详情

**生效中预警级别**和**提前预警级别**会添加属性，用于描述其状态背后所包含预警中的一条选定预警。

选择时优先考虑您可以立即采取行动的预警：高温和严寒预警的优先级比风暴、降雨、降雪、道路结冰和雷暴预警低一个严重程度层级，因为它们描述的是一种环境状况而非突发事件。在优先级相同的预警中，会优先选择最先结束的那一条。传感器状态本身始终报告真实的最高严重程度，不会因该排序而降低。

两个传感器都提供以下属性：

- `type`：天气事件的类型。为 `storm`、`rain`、`snow`、`black_ice`、`thunderstorm`、`heat` 或 `cold` 之一。
- `start`：预警开始的时间，采用 ISO 8601 格式。
- `end`：预警结束的时间，采用 ISO 8601 格式。
- `warning_id`：GeoSphere Austria 分配给该预警的标识符。
- `level`：所选预警的严重程度。为 `yellow`、`orange` 或 `red` 之一。当存在优先级较低但严重程度较高的预警时，此值可能低于传感器状态。

当没有预警时，传感器状态为**无预警**，且这些属性不会被设置。

要获取每条预警的完整文本、影响和建议，请使用 [Get warnings](/home-assistant/actions/geosphere_austria_warnings.get_warnings/) 动作。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 自动化示例

该集成的真正强大之处在于可以基于官方天气预警创建自动化。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：发送天气预警通知

当天气预警生效时收到通知。

实体以所监控的市镇命名，例如 `sensor.innsbruck_active_warning_level`。

- **触发器**：状态改变
  - **实体**：Innsbruck active warning level（`sensor.innsbruck_active_warning_level`）
  - **到**：黄色
  - **到**：橙色
  - **到**：红色
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：`Warning level {{ states('sensor.innsbruck_active_warning_level') }} with {{ states('sensor.innsbruck_active_warnings') }} active warning(s) for Innsbruck.`
  - **标题**：`Weather warning`

<details>
<summary>天气预警通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify on weather warning"
  triggers:
    - trigger: state
      entity_id: sensor.innsbruck_active_warning_level
      to:
        - yellow
        - orange
        - red
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Weather warning"
        message: >-
          Warning level {{ states('sensor.innsbruck_active_warning_level') }}
          with {{ states('sensor.innsbruck_active_warnings') }}
          active warning(s) for Innsbruck.
```

</details>

</details>

### 自动化：在严重预警开始前做好准备

当 GeoSphere Austria 发布一条稍后开始生效的橙色或红色预警时收到通知，并附带天气事件类型及其开始时间。

- **触发器**：状态改变
  - **实体**：Innsbruck advance warning level（`sensor.innsbruck_advance_warning_level`）
  - **到**：橙色、红色
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：`{{ state_attr('sensor.innsbruck_advance_warning_level', 'type') }} warning for Innsbruck starts at {{ state_attr('sensor.innsbruck_advance_warning_level', 'start') | as_datetime | as_local }}.`
  - **标题**：`Weather warning ahead`

<details>
<summary>预警开始前通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify before a severe warning starts"
  triggers:
    - trigger: state
      entity_id: sensor.innsbruck_advance_warning_level
      to:
        - orange
        - red
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Weather warning ahead"
        message: >-
          {{ state_attr('sensor.innsbruck_advance_warning_level', 'type') }}
          warning for Innsbruck starts at
          {{ state_attr('sensor.innsbruck_advance_warning_level', 'start')
             | as_datetime | as_local }}.
```

</details>

</details>

## 数据更新

该集成每 5 分钟轮询一次 GeoSphere Austria 预警服务。每次轮询会先检查 GeoSphere Austria 是否发布了新的预警数据，只有在数据发生变化时才下载完整数据。无需身份验证或 API 密钥。

## 已知限制

- 预警仅适用于奥地利境内的位置。
- 预警按市镇解析。同一市镇内的位置会收到相同的预警，即使当地条件有所不同。
- 该集成按原样报告 GeoSphere Austria 发布的预警；它本身不进行天气预报或对天气数据进行解读。

## 故障排除

### 未找到奥地利市镇

所选位置位于奥地利境外，或距离任何市镇边界太远。请检查纬度和经度，并选择奥地利境内的位置。

如果此消息出现在之前正常工作的条目上，则说明所配置的位置已无法解析到某个市镇。请删除该条目，并使用奥地利境内的位置重新添加。

### 实体不可用

无法访问 GeoSphere Austria 预警服务。请检查您的互联网连接，以及 [warnungen.zamg.at](https://warnungen.zamg.at/) 是否可以访问。一旦服务恢复可用，该集成会自动恢复。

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
