---
title: 获取行程时间
action: google_travel_time.get_travel_times
domain: google_travel_time
response: required
description: 获取两个地点之间的路线备选方案和行程时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - google_travel_time.get_transit_times
search: false
---

# 获取行程时间

**Google Maps Travel Time: Get travel times**（获取行程时间）动作可获取两个地点之间的路线备选方案和行程时间，并将其作为响应数据返回。它支持驾车、步行和骑行。如需公共交通，请改用 [Get transit times](/home-assistant/actions/google_travel_time.get_transit_times/)（获取公交时间）动作。

此动作不针对实体（entity）。相反，您需要选择使用 [Google Maps Travel Time](/home-assistant/integrations/google_travel_time/) 集成的哪个配置条目，并提供起点和终点。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中获取行程时间：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Google Maps Travel Time: Get travel times**。
6. 选择要使用的 **Config entry**，输入 **Origin** 和 **Destination**，并根据需要设置其他选项。
7. 在 **Response variable** 字段中，输入一个用于存储结果的名称，例如 `travel_times`。
8. 选择 **Save**。

### UI 中的选项

- **`Config entry`**（必需）：此动作要使用的 Google Maps Travel Time 配置条目。
- **`Origin`**（必需）：路线的起点。您可以使用地址、GPS 坐标或实体 ID。
- **`Destination`**（必需）：路线的终点。您可以使用地址、GPS 坐标或实体 ID。
- **`Mode`**（可选）：出行方式，可以是驾车、步行或骑行。
- **`Units`**（可选）：要使用的单位制，可以是公制或英制。
- **`Language`**（可选）：响应所使用的语言。
- **`Avoid`**（可选）：要避开的路线特征，可以是收费路段、高速公路、轮渡或室内路段。
- **`Travel routing preference`**（可选）：计算路线时需要考虑的因素，对应于 [RoutingPreference](https://developers.google.com/maps/documentation/routes/reference/rest/v2/RoutingPreference)。默认值为 traffic-aware optimal，可提供最高质量的行程时间。Traffic-unaware 路线规划使用 Compute Routes Essentials SKU，其免费使用额度更高。
- **`Traffic model`**（可选）：计算驾车路线时使用的交通模型，可以是 best guess、pessimistic 或 optimistic。
- **`Departure time`**（可选）：期望的出发时间，以时间字符串表示，例如 `08:00:00`。
- **`Response variable`**（可选）：用于存储结果的变量名称。如果未提供，则不会存储结果。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `google_travel_time.get_travel_times`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: google_travel_time.get_travel_times
  data:
    config_entry_id: "013713c172577bada2874a32dbe44feb"
    origin: "1600 Amphitheatre Parkway, Mountain View, CA"
    destination: "1 Infinite Loop, Cupertino, CA"
  response_variable: travel_times
```

</details>

这会获取行程时间并将其存储在 `travel_times` 响应变量中。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：此动作要使用的 Google Maps Travel Time 配置条目。
- **`origin`**（`string`，必需）：路线的起点。您可以使用地址、GPS 坐标或实体 ID。
- **`destination`**（`string`，必需）：路线的终点。您可以使用地址、GPS 坐标或实体 ID。
- **`mode`**（`string`，可选，默认 `driving`）：出行方式。可以是 `driving`、`walking` 或 `bicycling` 之一。
- **`units`**（`string`，可选，默认 `metric`）：要使用的单位制。可以是 `metric` 或 `imperial` 之一。
- **`language`**（`string`，可选）：响应所使用的语言。
- **`avoid`**（`string`，可选）：要避开的路线特征。可以是 `tolls`、`highways`、`ferries` 或 `indoor` 之一。
- **`travel_routing_preference`**（`string`，可选，默认 `traffic_aware_optimal`）：计算路线时使用的路线规划偏好。可以是 `traffic_aware_optimal`、`traffic_aware` 或 `traffic_unaware` 之一。
- **`traffic_model`**（`string`，可选）：计算驾车路线时使用的交通模型。可以是 `best_guess`、`pessimistic` 或 `optimistic` 之一。当 `travel_routing_preference` 为 `traffic_unaware` 或 `traffic_aware` 时不允许使用。
- **`departure_time`**（`string`，可选）：期望的出发时间，以时间字符串表示，例如 `08:00:00`。
- **`response_variable`**（`string`，可选）：用于存储结果的变量名称。 如果未提供，则不会存储结果。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应数据是一个包含 `routes` 列表的映射。每条路线具有以下字段：

- `duration`：以秒为单位的行程时间。
- `duration_text`：以易读文本表示的行程时间，例如 `27 mins`。
- `static_duration_text`：不含交通状况的行程时间，以易读文本表示。
- `distance_meters`：以米为单位的距离。
- `distance_text`：以易读文本表示的距离，例如 `15.2 km`。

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



- [获取公交出行时间](/home-assistant/actions/google_travel_time.get_transit_times/)：使用公共交通检索两个地点之间的路线备选方案和出行时间。
