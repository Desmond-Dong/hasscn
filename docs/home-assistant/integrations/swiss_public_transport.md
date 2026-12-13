---
title: Swiss public transport
ha_release: pre 0.7
ha_domain: swiss_public_transport
ha_integration_type: service
ha_category:
  - Public transport
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@fabaff'
  - '@miaucl'
ha_platforms:
  - sensor
description: 在 Home Assistant 中集成瑞士境内出行时刻表数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Swiss public transport

**Swiss public transport** 集成 集成为您提供瑞士的公共交通时刻表数据。
您可以添加两种类型的条目：

- **两个车站之间的连接**：从指定地点到另一地点的接下来三班出发时间。
- **某个车站的出发信息**：来自一个或多个车站的接下来三班出发信息，就像车站里的出发显示屏一样。

数据来自 [Swiss public transport API](https://transport.opendata.ch/)，这是由 Opendata.ch 运营的免费服务。
您无需账户或 API 密钥。
有关数据更新频率的详细信息，请参阅[数据更新](#data-updates)。

添加该集成时，您首先需要选择要设置的内容。以下选项适用于**两个车站之间的连接**。有关**某个车站的出发信息**的选项，请参阅[设置某个车站的出发信息](#set-up-departures-from-a-station)。

- **`Start station`**：连接起点的出发车站（例如，`Zürich HB`）
- **`End station`**：连接终点的到达车站（例如，`Geneva`）
- **`Via stations`**：最多 5 个途经车站的列表（例如，`Bern`、`Lausanne`）
- **`Means of transport`**：仅显示使用所选交通方式的连接（火车、有轨电车、船舶、巴士、缆车）。留空则允许所有交通方式。
- **`Departure or arrival time`**：选择要显示的连接的出发时间或到达时间
- **`Time mode`**：连接的时间模式（例如，`now`、`fixed`、`offset`）
- **`Fixed time of day (only when time mode is set to fixed)`**：连接的相关时间（例如每天早上 7:12:00）。
- **`Offset time from now (only when time mode is set to fixed)`**：添加到最早可能连接的时间偏移量（例如添加 +00:05:00 的偏移量，以考虑步行到车站的时间）

使用 [Stationboard](https://transport.opendata.ch/examples/stationboard.html) 查找确切的车站名称。

## 配置

要将 Swiss public transport service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=swiss_public_transport)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=swiss_public_transport) 按钮。

- 搜索 **Swiss public transport** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

公共时刻表数据来自 [Swiss public transport](https://transport.opendata.ch/)。

## 设置连接

连接的最低配置需要一个_起点_车站和_终点_车站（例如，"Zürich HB"）。

您还可以选择提供最多 5 个额外的_途经_车站，连接必须经过这些车站。

![Config flow](/home-assistant/images/integrations/swiss_public_transport/config_flow.png)

### 交通方式

默认情况下，连接可以使用任何交通方式。这包括以步行到附近站点开始的连接，例如步行几分钟到火车站旁边的巴士站。此时传感器会将该步行的开始时间显示为出发时间。

选择一个或多个_交通方式_，以仅获取使用这些方式的连接。例如，选择**火车**以仅获取某个车站的火车出发信息，即使该车站也有附近的巴士线路。

此选择之后无法更改。要使用不同的选择，请重新添加该连接。

### 时间模式

_时间模式_允许您指定连接的时间。

- 现在（默认）：提供接下来的连接。
- 在一天的固定时间：提供在一天中固定时间出发的连接（例如，晚上 18:15）
- 从现在起的偏移量：提供在指定偏移量之后出发的下一个可能的连接（例如，从现在起 15 分钟，这有助于考虑步行 15 分钟到车站的时间）

![Time mode option](/home-assistant/images/integrations/swiss_public_transport/config_flow_time_mode.png)

#### 使用场景：我附近巴士站的下一班车

通常，从家步行到最近的巴士站需要一些时间，这可以通过_时间模式_下拉菜单中的 `offset` 选项来建模，从而过滤掉已经无法赶上的连接。然后可以在门口或您的移动设备上显示此信息。

![Offset time mode option](/home-assistant/images/integrations/swiss_public_transport/config_flow_time_offset.png)

#### 使用场景：每天回家的火车

对于按工作时间上班的人来说，使用_时间模式_中的 `fixed` 选项进行设置，可以让您每天识别同一班通勤回家的火车。设置一个自动化来发送推送通知，以便提前获知。

![Fixed time mode option](/home-assistant/images/integrations/swiss_public_transport/config_flow_time_fixed.png)

### 出发与到达

通常，人们想知道连接何时**出发**（默认），但在需要相反信息、想知道连接何时**到达**的情况下，请在时间参考下拉菜单中选择"显示终点站的到达时间"。

配置为到达时间后，传感器将显示到达目的地的时间，而不是从起点车站出发的时间。这对于需要根据到达时间触发的自动化特别有用。

![Departure versus arrival option](/home-assistant/images/integrations/swiss_public_transport/config_flow_departure_arrival.png)

#### 使用场景：通知家人火车晚点到达

一个常见的使用场景是了解您的家人是否晚点，并发送推送通知或在家中显示其到达时间。

## 设置某个车站的出发信息

Stationboard 显示某个车站接下来的出发信息，就像车站本身的出发显示屏一样。
当您想知道您的站点接下来有什么车出发（无论开往哪里），或者当多条线路都服务于您想出行的方向时，可以使用它。

要设置 stationboard，请添加该集成并选择**某个车站的出发信息**。

![Setup dialog for departures from a station, with Bern as the station and Bern Wankdorf under Stops at](/home-assistant/images/integrations/swiss_public_transport/config_flow_stationboard.png)

- **`Stations`**：最多 3 个车站的列表，其出发信息合并到一个 stationboard 中（例如，`Bern`）。
- **`Stops at`**：仅显示之后停靠这些车站之一的出发信息（例如，`Bern Wankdorf`）。留空则显示所有出发信息。

车站之后无法更改。
要使用不同的车站，请重新添加 stationboard。

### 连接还是 stationboard

两种类型的条目都可以回答"下一班火车什么时候出发？"，但它们的工作方式不同：

- 连接会规划从起点车站到终点车站的路线。结果可以包括换乘，并且可以以步行到附近站点开始。
- Stationboard 列出从您输入的车站出发的车次。它从不包括步行或换乘，也不需要终点车站。

要获取您的车站开往某个方向的出发信息，请使用带有**停靠站**车站的 stationboard。

### 合并多个车站

如果您输入多个车站，它们的出发信息会合并到一个列表中。
这对于相邻的车站很有用，例如一个火车站和它前面的巴士站。

传感器不会显示某班出发信息是从哪个车站出发的。
在大多数情况下，线路名称可以说明这一点。

### 使用停靠站按方向过滤

如果没有**停靠站**车站，stationboard 会显示所有方向的所有出发信息。
如果有一个或多个**停靠站**车站，它只显示在其路线上之后停靠其中某个车站的出发信息。

- 如果某班出发信息停靠您输入的任何车站，就会显示。它不需要停靠所有车站。这与连接的途经车站不同，连接的路线必须经过每个途经车站。
- 如果您的目的地有多个站点，例如 `Luzern` 和 `Luzern, Bahnhof`，请输入所有站点以查看到达那里的所有方式。
- Home Assistant 会查找您输入的每个车站，并以官方名称保存。例如，`luzern` 会变成 `Luzern`。Stationboard 的名称会显示结果，例如"Bern stops at Bern Wankdorf"。
- 设置了**停靠站**车站时，Home Assistant 会搜索每个车站接下来的 40 班出发信息。在非常繁忙的站点，这些出发信息中可能少于三班停靠您的**停靠站**车站。此时没有匹配出发信息的传感器将显示为未知。

### Stationboard 传感器

Stationboard 提供以下传感器：

- **Departure**：下一班出发的时间。
- **Departure +1**：第二班出发的时间。
- **Departure +2**：第三班出发的时间。
- **Destination**：下一班出发的终点站。
- **Platform**：下一班出发的站台或站点。
- **Delay**：下一班出发的延误时间，以分钟为单位。未报告延误时显示为未知。
- **Line**：下一班出发的线路，例如 `S3` 或 `IC1`。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## Swiss public transport 自动化示例

设置好 stationboard 后，您可以在自动化中使用其传感器和**获取出发信息**动作。
以下是一些帮助您入门的想法。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：下一班出发延误时发送通知

当您的 stationboard 上的下一班出发延误超过 5 分钟时收到通知。
此示例使用上方截图中 stationboard 的传感器，车站为 `Bern`，**停靠站**为 `Bern Wankdorf`。
请将它们替换为您自己 stationboard 的传感器。

- **触发器**：数值状态
  - **实体**：您的 stationboard 的 **Delay** 传感器（`sensor.bern_stops_at_bern_wankdorf_delay`）
  - **高于**：5
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：`{{ states('sensor.bern_stops_at_bern_wankdorf_line') }} to {{ states('sensor.bern_stops_at_bern_wankdorf_destination') }} is {{ states('sensor.bern_stops_at_bern_wankdorf_delay') }} minutes late.`

<details>
<summary>下一班出发延迟时发送通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when the next departure is delayed"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.bern_stops_at_bern_wankdorf_delay
      above: 5
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {{ states('sensor.bern_stops_at_bern_wankdorf_line') }} to
          {{ states('sensor.bern_stops_at_bern_wankdorf_destination') }} is
          {{ states('sensor.bern_stops_at_bern_wankdorf_delay') }} minutes late.
```

</details>

</details>

### 自动化：出门前发送接下来的出发信息

每天早上以通知形式在手机上获取您站点的接下来五班出发信息，以便您知道何时出门。

- **触发器**：时间：在 07:00
- **动作**：获取出发信息
  - **实例**：您的 stationboard
  - **限制**：5
  - **响应变量**：`stationboard`
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：列出每班出发的时间、线路和目的地的模板。从 YAML 示例中复制。

<details>
<summary>早上发送下一班出发信息的 YAML 示例</summary>

粘贴示例后，在**实例**下选择您的 stationboard，以替换 `YOUR_CONFIG_ENTRY_ID`。

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send the next departures in the morning"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: swiss_public_transport.fetch_departures
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
        limit: 5
      response_variable: stationboard
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {% for departure in stationboard.departures %}
          {{ as_timestamp(departure.departure) | timestamp_custom('%H:%M') }}
          {{ departure.line }} to {{ departure.destination }}.
          {% endfor %}
```

</details>

</details>

## 数据更新

该集成每 90 秒对您添加的每个连接和每个 stationboard 轮询 一次 [Swiss public transport API](https://transport.opendata.ch/)。

该 API 对每个客户端的请求数量没有固定限制。
该服务由许多应用程序共享，因此在繁忙或客户端发送请求过于频繁时，仍可能拒绝请求。
发生这种情况时，受影响的连接或 stationboard 的传感器将变为不可用，直到下一次成功更新。

为了保持服务的负载较低：

- 只添加您使用的连接和 stationboard。
- 要获取您的车站开往某个方向的出发信息，优先使用带有**停靠站**车站的 stationboard，而不是连接。连接需要由该服务的路线规划器进行规划，而这是最容易繁忙的部分。Stationboard 则直接从时刻表中读取。
- 如果您不需要每 90 秒更新一次，可以考虑[定义自定义轮询间隔](#defining-a-custom-polling-interval)。

## 定义自定义轮询间隔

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

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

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
