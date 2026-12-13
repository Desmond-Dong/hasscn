---
title: 导航至途经点
action: tesla_fleet.navigate_to_waypoints
domain: tesla_fleet
description: 使用 Google Place ID 向您的 Tesla 车辆发送有序行程。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - tesla_fleet.navigate_to_destination
  - tesla_fleet.navigate_to_coordinates
search: false
---

# 导航至途经点

**导航至途经点**（Navigate to waypoints）动作会向您的 Tesla 车辆导航发送一个有序的地点列表。最后一个地点是最终目的地，之前的所有地点都是中途停靠点。

使用 [Google Place ID](https://developers.google.com/maps/documentation/places/web-service/place-id) 来标识地点。您可以通过 Google 的 [Place ID Finder](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder) 查找 ID。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发送行程：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当（When）** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行（Then do）** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Tesla Fleet: Navigate to waypoints**。
6. 选择要接收行程的 **车辆**。
7. 按照行程顺序输入每个 **Place ID**。将最终目的地放在最后。
8. 选择 **保存**。

### 界面中的选项

- **`Vehicle`**：要接收行程的车辆。
- **`Place IDs`**：按行程顺序排列的 Google Place ID。输入不带 `refId:` 前缀的纯 ID。最后一个 ID 是最终目的地。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `tesla_fleet.navigate_to_waypoints`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tesla_fleet.navigate_to_waypoints
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    place_ids:
      - ChIJVTPokywQkFQRmtVEaUZlJRA
      - ChIJQWCmo89rkFQRZQfQ6oJUz7o
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要接收行程的车辆的 ID。
- **`place_ids`**（`list`，必需）：按行程顺序排列的非空 Google Place ID 纯 ID 列表。最后一个 ID 是最终目的地。

## 注意事项

- 在此动作中提供完整行程，包括最终目的地。
- 如有需要，车辆会被唤醒，并且需要 **Vehicle Commands** 权限范围。
- 该动作只发送您提供的 ID。它不会查询地址或坐标，也不会向 Google 验证这些 ID。
- Place ID 可能会发生变化。Google 建议刷新存储超过 12 个月的 ID。如果地点迁移或某个 ID 失效，请更新您保存的 ID。
- 重复的 ID 会原样转发。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：工作日早晨发送送学路线

每个工作日早上 7:30，向汽车发送送孩子上学加办公室的路线，以便您上车前导航已就绪。

- **触发器**：时间：早上 7:30
- **条件**：周一至周五
- **动作**：导航至途经点，包含学校停靠点和办公室目的地

<details>
<summary>工作日早晨发送送学路线的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send school run on weekday mornings"
  triggers:
    - trigger: time
      at: "07:30:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: tesla_fleet.navigate_to_waypoints
      data:
        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        place_ids:
          - ChIJVTPokywQkFQRmtVEaUZlJRA
          - ChIJQWCmo89rkFQRZQfQ6oJUz7o
```

</details>

</details>

### 自动化：从仪表盘启动已保存的行程

在您的仪表盘上添加一个按钮，向汽车发送已保存的多点行程。该按钮是一个需要单独创建的 [input button](/home-assistant/integrations/input_button/) 辅助元素。

- **触发器**：Input button：按下
- **动作**：导航至途经点，包含已保存的停靠点

<details>
<summary>从仪表盘启动已保存行程的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Start saved trip from dashboard"
  triggers:
    - trigger: state
      entity_id: input_button.car_trip
  actions:
    - action: tesla_fleet.navigate_to_waypoints
      data:
        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        place_ids:
          - ChIJVTPokywQkFQRmtVEaUZlJRA
          - ChIJQWCmo89rkFQRZQfQ6oJUz7o
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [导航到目的地](/home-assistant/actions/tesla_fleet.navigate_to_destination/)：将车辆的导航设置为一个地址、地点名称或地图链接。




- [导航到坐标](/home-assistant/actions/tesla_fleet.navigate_to_coordinates/)：将车辆的导航设置为指定的纬度和经度。
