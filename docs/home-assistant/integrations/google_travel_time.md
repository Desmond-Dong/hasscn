---
title: Google Maps Travel Time
ha_release: 0.19
ha_domain: google_travel_time
ha_integration_type: service
ha_category:
  - Vehicles & transport
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@eifinger'
  - '@tronikos'
ha_platforms:
  - sensor
description: 关于如何将 Google Maps 出行时间添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Google Maps Travel Time

**Google Maps Travel Time** 集成 集成（integration）可提供来自 [Google Maps Routes API](https://developers.google.com/maps/documentation/routes/overview) 的出行时间。

## 设置

您需要按照[此处](https://developers.google.com/maps/documentation/routes/get-api-key-v2)的说明注册 API 密钥。您只需启用 Routes API。

Google 要求启用结算功能（并加载有效的信用卡）才能访问 Google Maps API。

默认情况下，该集成会请求考虑路况的路线规划，这会触发使用 Compute Routes Pro SKU（每月 5,000 次免费请求）。传感器每 10 分钟更新一次出行时间，每天大约调用 144 次。请注意，按照此频率，使用超过 1 个传感器将超出免费额度。由于无法降低更新频率，如果您需要更频繁的数据更新，请考虑触发按需更新（参见下方的自动化示例）。

该集成还支持不考虑实时路况的路线规划。这些请求按 Compute Routes Essentials 计费，每月提供 10,000 次免费请求。要对某个传感器使用此选项，请前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，选择 **Google Maps Travel Time** 集成，选择 **Configure**，并将 **Travel routing preference** 设置为 **Traffic-unaware**。对于动作（action）调用，请在 [Get travel times](/home-assistant/actions/google_travel_time.get_travel_times/) 动作中设置 **Travel routing preference**。

可以为 API 设置配额以限制成本。将“每日配额”设置为不超过 161 以避免超出 Pro 的免费额度，如果仅使用 Essentials 则可设置为 322。有关如何配置配额的详细信息，请参见[此处](https://developers.google.com/maps/documentation/routes/report-monitor#quotas)。

## 配置

要将 Google Maps Travel Time service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=google_travel_time)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=google_travel_time) 按钮。

- 搜索 **Google Maps Travel Time** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

注意：

- 起点和目的地可以是地址，也可以是位置的 GPS 坐标（GPS 坐标必须用逗号分隔）。您也可以输入一个在其状态（state）中提供此信息的实体（entity）ID、一个带有纬度和经度属性的实体 ID，或地理区域（zone）的友好名称（区分大小写）。
- 当选择 **Traffic-aware** 或 **Traffic-unaware** 作为 **Travel routing preference** 时，不得指定 **Traffic model**。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 动态配置

可以设置跟踪 `device_tracker`、`zone`、`sensor` 和 `person` 类型的实体。如果将一个实体放在起点或目的地，那么每当平台每 5 分钟更新时，它都会使用该实体的最新位置。

### 示例

#### 跟踪实体到实体

Origin: device_tracker.mobile_phone
Destination: zone.home

#### 跟踪实体到地理区域友好名称（例如 "Eddies House"）

Origin: zone.home
Destination: Eddies House

## 实体跟踪

- **device_tracker**
  - 如果状态是一个地理区域，则将使用该地理区域的位置
  - 如果状态不是地理区域，则会查找经度和纬度属性
- **zone**
  - 使用经度和纬度属性
  - 也可以仅通过属性中找到的地理区域友好名称来引用。
- **sensor**
  - 如果状态是地理区域或地理区域友好名称，则将使用该地理区域的位置
  - 所有其他状态将直接传递给 Google API
    - 这包括*配置变量*中列出的所有有效位置

## 使用自动化按需更新传感器

使用自动轮询可能导致调用次数超出您的 API 限制，尤其是在使用同一个 API 密钥跟踪多个出行时间时。要使用更精细的轮询，请禁用自动轮询。

您可以使用 `homeassistant.update_entity` 动作按需更新传感器。例如，如果您想在每个工作日早上每 2 分钟更新一次 `sensor.morning_commute`，可以使用以下自动化：

```yaml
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

有关如何定义自定义轮询间隔的更详细步骤，请按照以下步骤操作。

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
