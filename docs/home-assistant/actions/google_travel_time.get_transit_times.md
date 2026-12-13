---
title: 获取公交出行时间
action: google_travel_time.get_transit_times
domain: google_travel_time
response: required
description: 使用公共交通检索两个地点之间的路线备选方案和出行时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - google_travel_time.get_travel_times
search: false
---

# 获取公交出行时间

**Google Maps Travel Time: Get transit times**（获取公交出行时间）动作使用公共交通检索两个地点之间的路线备选方案和出行时间，并将其作为响应数据返回。如果是驾车、步行或骑行，请改用 [Get travel times](/home-assistant/actions/google_travel_time.get_travel_times/) 动作。

此动作不针对实体（entity）。相反，您需要选择要使用的 Google Maps Travel Time 配置条目，并提供起点和终点。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取公交出行时间：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Google Maps Travel Time: Get transit times**。
6. 选择要使用的 **Config entry**，输入 **Origin** 和 **Destination**，并根据需要设置其他选项。
7. 在 **Response variable** 字段中，输入一个名称来存储结果，例如 `transit_times`。
8. 选择 **Save**。

### UI 中的选项

- **`Config entry`**（必需）：此动作要使用的 Google Maps Travel Time 配置条目。
- **`Origin`**（必需）：路线的起点。您可以使用地址、GPS 坐标或实体 ID。
- **`Destination`**（必需）：路线的终点。您可以使用地址、GPS 坐标或实体 ID。
- **`Units`**（可选）：要使用的单位制，公制或英制。
- **`Language`**（可选）：响应使用的语言。
- **`Transit mode`**（可选）：首选的公共交通方式，可以是 bus、subway、train、tram 或 rail。
- **`Transit routing preference`**（可选）：公共交通路线偏好，可以是 less walking（少步行）或 fewer transfers（少换乘）。
- **`Departure time`**（可选）：期望的出发时间，以时间字符串表示，例如 `08:00:00`。
- **`Arrival time`**（可选）：期望的到达时间，以时间字符串表示，例如 `08:00:00`。
- **`Response variable`**（可选）：存储结果的变量名称。如果未提供，结果将不会被存储。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `google_travel_time.get_transit_times`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: google_travel_time.get_transit_times
  data:
    config_entry_id: "013713c172577bada2874a32dbe44feb"
    origin: "1600 Amphitheatre Parkway, Mountain View, CA"
    destination: "1 Infinite Loop, Cupertino, CA"
  response_variable: transit_times
```

</details>

这会检索公交出行时间并将其存储在 `transit_times` 响应变量中。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：此动作要使用的 Google Maps Travel Time 配置条目。
- **`origin`**（`string`，必需）：路线的起点。您可以使用地址、GPS 坐标或实体 ID。
- **`destination`**（`string`，必需）：路线的终点。您可以使用地址、GPS 坐标或实体 ID。
- **`units`**（`string`，可选，默认 `metric`）：要使用的单位制。为 `metric` 或 `imperial` 之一。
- **`language`**（`string`，可选）：响应使用的语言。
- **`transit_mode`**（`string`，可选）：首选的公共交通方式。为 `bus`、`subway`、`train`、`tram` 或 `rail` 之一。
- **`transit_routing_preference`**（`string`，可选）：公共交通路线偏好。为 `less_walking` 或 `fewer_transfers` 之一。
- **`departure_time`**（`string`，可选）：期望的出发时间，以时间字符串表示，例如 `08:00:00`。
- **`arrival_time`**（`string`，可选）：期望的到达时间，以时间字符串表示，例如 `08:00:00`。
- **`response_variable`**（`string`，可选）：存储结果的变量名称。 如果未提供，结果将不会被存储。

:::note
您可以设置出发时间或到达时间，但不能在同一次动作调用中同时设置两者。
:::

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应数据是一个包含 `routes` 列表的映射。每条路线具有以下字段：

- `duration`: 以秒为单位的出行时间。
- `duration_text`: 以可读文本表示的出行时间，例如 `27 mins`。
- `static_duration_text`: 不含交通状况的出行时间，以可读文本表示。
- `distance_meters`: 以米为单位的距离。
- `distance_text`: 以可读文本表示的距离，例如 `15.2 km`。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [获取行程时间](/home-assistant/actions/google_travel_time.get_travel_times/)：获取两个地点之间的路线备选方案和行程时间。
