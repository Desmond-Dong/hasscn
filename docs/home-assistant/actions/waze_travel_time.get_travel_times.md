---
title: 获取行程时间
action: waze_travel_time.get_travel_times
domain: waze_travel_time
response: required
description: 获取两个地点之间的路线备选方案和行程时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取行程时间

**Waze Travel Time: Get travel times**（获取行程时间）动作可获取两个地点之间的路线备选方案和行程时间。

当你希望自动化或脚本按需查询实时行程时间时，这非常有用，例如决定何时出发，或查找沿线的确切街道名称。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体（entity）或标签（label）。相反，你需要提供起点、终点和路线偏好。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取行程时间：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Waze Travel Time: Get travel times**。
6. 输入 **Origin**、**Destination** 和 **Region**，然后可选地设置其他选项。
7. 选择 **Save**。

### 用户界面中的选项

- **`Origin`**（必需）：路线的起点。接受坐标、地址，或人员、地理位置区域（zone）等实体。
- **`Destination`**（必需）：路线的终点。接受坐标、地址，或人员、地理位置区域（zone）等实体。
- **`Region`**（必需）：区域，用于控制使用哪个 Waze 服务器。可选 US、North America、Europe、Israel 或 Australia。
- **`Realtime travel time?`**（可选）：使用实时数据而非统计数据。默认关闭。
- **`Vehicle type`**（可选）：要使用的车辆。可选 car、taxi 或 motorcycle。默认为 car。
- **`Units`**（可选）：要使用的单位制。可选 metric 或 imperial。默认为 metric。
- **`Avoid toll roads?`**（可选）：避开收费公路。默认关闭。
- **`Avoid roads needing a vignette / subscription?`**（可选）：避开需要通行证（vignette）或订阅的公路。默认关闭。
- **`Avoid ferries?`**（可选）：避开轮渡。默认关闭。
- **`Streets to include`**（可选）：一个或多个必须包含在所选路线中的确切街道名称。匹配区分大小写，必须包含空格和特殊字符。
- **`Streets to exclude`**（可选）：一个或多个不得包含在所选路线中的确切街道名称。匹配区分大小写，必须包含空格和特殊字符。
- **`Time delta`**（可选）：相对于当前的时间偏移，用于计算该时间的路线。正值表示未来，负值表示过去。
- **`Base coordinates`**（可选）：当 Waze 为一个地址找到多个匹配地点时，会选择最接近这些坐标的地点。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `waze_travel_time.get_travel_times`。由于此动作会返回数据，请使用 `response_variable` 来捕获结果。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: waze_travel_time.get_travel_times
  data:
    origin: "51.330436, 3.802043"
    destination: "51.445677, 3.749929"
    region: eu
  response_variable: routes
```

</details>

这会查询路线并将结果存储在 `routes` 变量中。

### YAML 中的选项

- **`origin`**（`string`，必需）：路线的起点。接受坐标、地址，或人员、地理位置区域（zone）等实体。
- **`destination`**（`string`，必需）：路线的终点。接受坐标、地址，或人员、地理位置区域（zone）等实体。
- **`region`**（`string`，必需）：区域，用于控制使用哪个 Waze 服务器。可选 `us` （美国）、`na`（北美）、`eu`（欧洲）、`il`（以色列） 或 `au`（澳大利亚）。
- **`realtime`**（`boolean`，可选，默认 `false`）：使用实时数据而非统计数据。
- **`vehicle_type`**（`string`，可选，默认 `car`）：要使用的车辆。可选 `car`、`taxi` 或 `motorcycle`。
- **`units`**（`string`，可选，默认 `metric`）：要使用的单位制。可选 `metric` 或 `imperial`。
- **`avoid_toll_roads`**（`boolean`，可选，默认 `false`）：避开收费公路。
- **`avoid_subscription_roads`**（`boolean`，可选，默认 `false`）：避开需要通行证（vignette）或订阅的公路。
- **`avoid_ferries`**（`boolean`，可选，默认 `false`）：避开轮渡。
- **`incl_filter`**（`list`，可选）：一个或多个必须包含在所选路线中的确切街道名称。匹配区分大小写， 必须包含空格和特殊字符。
- **`excl_filter`**（`list`，可选）：一个或多个不得包含在所选路线中的确切街道名称。匹配区分大小写， 必须包含空格和特殊字符。
- **`time_delta`**（`map`，可选）：相对于当前的时间偏移，用于计算该时间的路线。正值表示未来， 负值表示过去。
- **`base_coordinates`**（`map`，可选）：当 Waze 为一个地址找到多个匹配地点时使用的坐标（纬度和经度）。 例如：`latitude: 52.5200` 和 `longitude: 13.4050`。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回一个 `routes` 列表。每条路线包含：

- `name`：路线的简短描述，通常是沿途的一条主要道路。
- `distance`：路线的距离，使用所选单位制。
- `duration`：路线的行程时间，单位为分钟。
- `street_names`：沿线的街道名称列表。

对于上面的示例，响应类似于：

<details>
<summary>示例 YAML 配置</summary>

```yaml
output: |
  routes:
    - duration: 16.15
      distance: 13.942
      name: B455 - Boelckestraße Wiesbaden
      street_names:
        - Eleonorenstraße
        - Wiesbadener Straße
        - Otto-Suhr-Ring
        - Boelckestraße
    - duration: 16.9
      distance: 15.319
      name: L3482 - Wiesbadener Landstraße Wiesbaden
      street_names:
        - Eleonorenstraße
        - Wiesbadener Landstraße
        - Kasteler Straße
```

</details>

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
