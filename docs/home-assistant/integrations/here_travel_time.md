---
title: HERE Travel Time
ha_release: 0.100
ha_domain: here_travel_time
ha_integration_type: service
ha_category:
  - Vehicles & transport
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@eifinger'
ha_platforms:
  - sensor
description: 有关如何将 HERE travel time 添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**HERE Travel Time** 集成通过 [HERE Routing API](https://www.here.com/docs/bundle/routing-api-developer-guide-v8/page/README.html) 提供行程时间。

## 设置

您需要按照 [API Developer Guide](https://www.here.com/docs/bundle/routing-api-developer-guide-v8/page/topics/send-request.html) 中的说明注册 API 密钥。

HERE 提供的 Base Plan 每月包含 5000 次免费交易。如果您不[按需更新传感器](#updating-sensors-on-demand-using-automation)，则可以跟踪 1 条路线而不会超出限制。

更多信息请参阅[定价页面](https://www.here.com/get-started/pricing)

## 配置

要将 HERE Travel Time service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=here_travel_time)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=here_travel_time) 按钮。

- 搜索 **HERE Travel Time** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

注意事项：

- 起点和目的地可以是地址，也可以是该位置的 GPS 坐标。对于[动态配置](#dynamic-configuration)，您还可以输入一个实体 ID（其状态中提供此信息）、一个带有纬度和经度属性的实体 ID，或者地理区域的友好名称（区分大小写）。

## 选项

要为 HERE Travel Time 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 HERE Travel Time 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

## 动态配置

跟踪功能可以设置为跟踪 `device_tracker`、`zone`、`sensor`、`input_select`、`input_text` 和 `person` 类型的实体。如果将实体放在起点或目的地，那么每次平台更新时，都会使用该实体的最新位置。这意味着它会尽可能直接使用该实体的位置，或者尝试解析实体值，直到找到有效的坐标集。您可以将多个目的地作为 `input_select` 的选项，并将其定义为目的地。

```yaml
# Example entry for configuration.yaml
input_select:
  here_destination_preset:
    options:
      - zone.home
      - zone.office
      - zone.somewheredefault
```

- **device_tracker**
  - 如果状态是一个地理区域（zone），则使用该地理区域的位置
  - 如果状态不是地理区域，则会查找经度和纬度属性
- **person**
  - 如果状态是一个地理区域，则使用该地理区域的位置
  - 如果状态不是地理区域，则会查找经度和纬度属性
- **zone**
  - 使用经度和纬度属性
- **sensor**
  - 如果状态是一个地理区域，则使用该地理区域的位置
  - 如果状态是另一个实体的名称，则会递归解析实体状态，直到找到有效的坐标集
- **input_select**
  - 如果状态是一个地理区域，则使用该地理区域的位置
  - 如果状态是另一个实体的名称，则会递归解析实体状态，直到找到有效的坐标集
- **input_text**
  - 如果状态是一个地理区域，则使用该地理区域的位置
  - 如果状态是另一个实体的名称，则会递归解析实体状态，直到找到有效的坐标集

## 使用自动化按需更新传感器

您还可以使用 `homeassistant.update_entity` 动作按需更新传感器。例如，如果您想在工作日早晨每 2 分钟更新一次 `sensor.morning_commute`，可以使用以下自动化：

```yaml
automation:
- alias: "Commute - Update morning commute sensor"
  initial_state: "on"
  triggers:
    - trigger: time_pattern
      minutes: "/2"
  conditions:
    - condition: time
      after: "08:00:00"
      before: "11:00:00"
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: homeassistant.update_entity
      target:
        entity_id: sensor.morning_commute
```

有关如何定义自定义轮询间隔的更详细步骤，请按照以下流程操作。

### 定义自定义轮询间隔

如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。

要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作：

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，并选择您的集成。
2. 在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择**系统选项**。
3. 关闭**启用变更轮询**，然后选择**更新**。
   - 如果 Home Assistant 要求您重启，请重启它。
4. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，并选择**创建自动化** > **创建新自动化**。
5. 添加您希望轮询数据时的触发器和条件。
6. 选择**添加动作**，选择**按类型**，选择**执行动作**，然后选择**执行动作**旁边的 **+**。
7. 在**动作**下，搜索并选择[**更新实体**](/home-assistant/actions/homeassistant.update_entity/)动作。
8. 在**要更新的实体**下，选择您想要轮询的实体。
   - 您只能选择实体。不支持区域、设备和标签。
9. 选择**保存**。

许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。
