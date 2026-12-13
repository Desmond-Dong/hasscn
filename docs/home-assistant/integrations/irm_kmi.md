---
title: IRM KMI Weather Belgium
ha_release: 2025.10
ha_domain: irm_kmi
related:
  - url: https://community.home-assistant.io/t/660421
  - title: 社区论坛帖子
ha_integration_type: service
ha_category:
  - Forecasts
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@jdejaegh'
ha_platforms:
  - binary_sensor
  - diagnostics
  - image
  - sensor
  - weather
description: 将 IRM KMI 天气集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# IRM KMI Weather Belgium

**比利时皇家气象研究所**（Royal Meteorological Institute of Belgium）集成 将 [IRM KMI (meteo.be)](https://www.meteo.be) 的天气数据与 Home Assistant 集成。

虽然数据提供方是比利时的，但数据覆盖比利时 🇧🇪、卢森堡 🇱🇺 和荷兰 🇳🇱。

此集成提供的数据来自其[移动应用程序](https://www.meteo.be/en/info/faq/products-services/the-rmi-weather-app)。

## 配置

要将 IRM KMI Weather Belgium service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=irm_kmi)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=irm_kmi) 按钮。

- 搜索 **IRM KMI Weather Belgium** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Location`**：您想要获取天气数据的位置。

## 选项

要为 IRM KMI Weather Belgium 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 IRM KMI Weather Belgium 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Language`**：覆盖 Home Assistant 用于预报文本和警告的语言。默认为**跟随 Home Assistant 服务器语言**。如果该语言不是英语、法语、荷兰语或德语，则使用英语。

## 支持的功能

此集成提供一个天气实体以及[天气预报服务](/home-assistant/integrations/weather/#action-weatherget_forecasts)。

## 支持的功能

此集成提供一个天气实体以及[天气预报服务](/home-assistant/integrations/weather/#action-weatherget_forecasts)。

### 传感器

此集成还为您的位置提供以下当前天气传感器。部分传感器[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。您可以在设置集成后启用它们。

- **温度**：当前室外温度。
- **大气压**：当前气压。
- **风速**：当前风速。
- **阵风速度**：最强阵风的速度。默认禁用。
- **风向**：风的来向，以度为单位。
- **紫外线指数**：当前紫外线指数。
- **降水强度**：雷达测得的当前降雨率，单位为 mm/h。
- **下一个警告**：下一个即将开始的天气警告的开始时间。如果没有计划开始的警告，则为未知。

对于数据提供方报告的每种花粉类型，还有一个花粉传感器，例如**草花粉**和**桦树花粉**。颜色遵循数据提供方的[花粉等级](https://www.meteo.be/en/weather/forecasts/pollen-allergy-and-hay-fever)：

- `green`：最低级别。
- `yellow`：低。
- `orange`：中等。
- `red`：高。
- `purple`：非常高。
- `active`：该类型处于当季，但数据提供方未给出级别。
- `none`：该类型不在当季。

### 图像

提供一个图像实体，用于降雨雷达和短期降雨预报。

### 二进制传感器

- **警告**：当至少有一个官方天气警告生效时处于开启状态。所有已发布的警告（包括即将到来的警告）都列在 `warnings` 属性中。

`warnings` 属性中的每一项都包含以下字段：

- `slug`：警告类型，与语言无关，例如 `wind`、`ice_or_snow` 或 `thunder`。如果无法识别警告类型，则为 `unknown`。
- `id`：警告类型的数据提供方 ID。
- `level`：严重程度，从 1 到 3。如果数据提供方未发送，则为空。
- `friendly_name`：以所配置语言表示的警告类型名称。
- `text`：以所配置语言表示的警告描述。
- `starts_at` 和 `ends_at`：警告生效的时间。
- `is_active`：警告当前是否生效。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## IRM KMI 自动化示例

花粉传感器、警告实体以及[雷达预报动作](/home-assistant/actions/irm_kmi.get_forecasts_radar/)让您可以在自动化中对花粉级别、官方天气警告和降雨做出反应。以下是一些帮助您入门的示例。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：草花粉过高时通知

当您所在位置的草花粉级别变为红色或紫色（数据提供方等级中最高的两个级别）时，收到通知。

- **触发器**：状态改变
  - **实体**：您自己的草花粉传感器，例如 Brussels Grass pollen（`sensor.brussels_grass_pollen`）
  - **到**：Red
  - **到**：Purple
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：`Grass pollen level is {{ states('sensor.brussels_grass_pollen') }}.`

<details>
<summary>草花粉过高时通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify on high grass pollen"
  triggers:
    - trigger: state
      entity_id: sensor.brussels_grass_pollen
      to:
        - "red"
        - "purple"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Grass pollen level is {{ states('sensor.brussels_grass_pollen') }}."
```

</details>

</details>

### 自动化：天气警告生效时通知

当**警告**二进制传感器变为开启状态时，为每个生效的警告收到通知。编辑器将此状态显示为 **Unsafe**。通知以警告类型作为标题，以数据提供方的描述作为消息，均使用所配置的语言。

- **触发器**：状态改变
  - **实体**：您自己的警告二进制传感器，例如 Brussels Warning（`binary_sensor.brussels_warning`）
  - **到**：Unsafe
- **动作**：重复
  - **类型**：对每一项
  - **项目**：生效中的警告，参见 YAML 示例
  - **动作**：发送通知消息
    - **目标**：My Device（`notify.my_device`）
    - **标题**：`Weather warning: {{ repeat.item.friendly_name }}`
    - **消息**：`{{ repeat.item.text }}`

<details>
<summary>天气警告时通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify on weather warning"
  triggers:
    - trigger: state
      entity_id: binary_sensor.brussels_warning
      to: "on"
  actions:
    - repeat:
        for_each: >-
          {{ state_attr('binary_sensor.brussels_warning', 'warnings')
             | selectattr('is_active') | list }}
        sequence:
          - action: notify.send_message
            target:
              entity_id: notify.my_device
            data:
              title: "Weather warning: {{ repeat.item.friendly_name }}"
              message: "{{ repeat.item.text }}"
```

</details>

</details>

### 自动化：风力警告时收起遮阳篷

一旦风力警告生效，立即收起遮阳篷。触发器根据 `slug`（与语言无关）过滤 `warnings` 属性。当另一个警告已经生效时又有风力警告开始，它也会触发，而基于二进制传感器的触发器会错过这种情况。如果您也想对其他类型做出反应，可以将其他类型添加到列表中，例如 `thunder_wind_rain`。

- **触发器**：模板
  - **值模板**：YAML 示例中的模板
- **动作**：关闭卷帘
  - **目标**：Awning（`cover.awning`）

<details>
<summary>风力警告时收起遮阳篷的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Close the awning on a wind warning"
  triggers:
    - trigger: template
      value_template: >-
        {{ state_attr('binary_sensor.brussels_warning', 'warnings')
           | default([], true)
           | selectattr('is_active')
           | selectattr('slug', 'in', ['wind', 'thunderstorm_strong_gusts'])
           | list | count > 0 }}
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.awning
```

</details>

</details>

### 自动化：即将下雨时跳过洒水器

在傍晚浇水运行之前，检查雷达，只有当所有帧中都没有出现降雨时才打开洒水器。

- **触发器**：时间，20:00:00
- **动作**：获取雷达预报
  - **目标**：Brussels（`weather.brussels`）
  - **响应变量**：`radar`
- **条件**：模板，没有任何帧有降雨
- **动作**：打开开关
  - **目标**：Sprinklers（`switch.sprinklers`）

<details>
<summary>即将下雨时跳过洒水器的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Water the garden unless rain is coming"
  triggers:
    - trigger: time
      at: "20:00:00"
  actions:
    - action: irm_kmi.get_forecasts_radar
      target:
        entity_id: weather.brussels
      response_variable: radar
    - condition: template
      value_template: >
        {{ radar['weather.brussels'].forecast
           | map(attribute='precipitation')
           | reject('none')
           | select('gt', 0)
           | list
           | count == 0 }}
    - action: switch.turn_on
      target:
        entity_id: switch.sprinklers
```

</details>

</details>

## 限制

1. 天气数据提供方有时会对同一天使用两种天气状况（见下文）。在这种情况下，此集成只考虑第一种天气状况。<br/> <img src="/home-assistant/images/integrations/irm_kmi/monday.png" height="150" alt="两种天气状况的示例">

2. 不显示 14 天的趋势。

3. 数据提供方只有比利时、卢森堡和荷兰的数据。

4. 并非每个位置都有花粉预报。对于荷兰的位置，所有花粉传感器都报告 `none`。

## 数据更新

此集成默认每 7 分钟轮询一次天气数据。

当轮询无法访问 API 时，天气实体将继续显示上一次成功轮询的数据。一旦该次轮询超过 17.5 分钟，下一次失败的轮询会使实体变为不可用，直到某次轮询再次成功。

花粉级别是单独下载的。如果只有该下载失败，其他实体将继续更新，而花粉传感器将保持其上一个级别同样 17.5 分钟，然后变为不可用，直到下载再次成功。Home Assistant 刚启动时，没有更早的级别可以保持，因此它们会立即变为不可用。问题开始时日志会显示“Could not get pollen data from the API”，问题结束时显示“Pollen data is available again”。

## 移除集成

此集成遵循标准的集成移除流程。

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
