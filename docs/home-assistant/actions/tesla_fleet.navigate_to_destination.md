---
title: 导航到目的地
action: tesla_fleet.navigate_to_destination
domain: tesla_fleet
description: 将车辆的导航设置为一个地址、地点名称或地图链接。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - tesla_fleet.navigate_to_coordinates
search: false
---

# 导航到目的地

**导航到目的地**动作会向您的 Tesla 车辆的导航发送一个地址、地点名称或地图链接，效果与从手机向汽车分享位置相同。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送目的地：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Tesla Fleet: Navigate to destination**。
6. 选择要发送目的地的 **Vehicle**。
7. 输入 **Destination**。
8. 选择 **Save**。

### 用户界面中的选项

- **`Vehicle`**：要发送目的地的车辆。
- **`Destination`**：要导航到的地址、地点名称或地图链接。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `tesla_fleet.navigate_to_destination`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tesla_fleet.navigate_to_destination
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    destination: "1600 Amphitheatre Parkway, Mountain View, CA"
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要发送目的地的车辆的 ID。
- **`destination`**（`string`，必需）：要导航到的地址、地点名称或地图链接。

## 了解更多

- 如有需要，车辆会被唤醒，并且需要 **Vehicle Commands** 权限范围。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：导航到您的下一个日程

在日历事件开始前半小时，将事件的位置发送到汽车。

- **触发器**：Calendar: 事件开始前 30 分钟
- **条件**：事件有位置信息
- **动作**：导航到目的地，使用事件的位置

<details>
<summary>导航到下一个日程的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Navigate to next appointment"
  triggers:
    - trigger: calendar
      entity_id: calendar.personal
      event: start
      offset: "-0:30:0"
  conditions:
    - condition: template
      value_template: "{{ trigger.calendar_event.location | default('', true) != '' }}"
  actions:
    - action: tesla_fleet.navigate_to_destination
      data:
        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        destination: "{{ trigger.calendar_event.location }}"
```

</details>

</details>

### 自动化：从仪表盘发送目的地

在仪表盘的文本输入框中输入目的地并发送到汽车。该文本输入框是您单独创建的 [input text](/home-assistant/integrations/input_text/) 辅助元素。

- **触发器**：Input text: 值发生变化
- **动作**：导航到目的地，使用新值

<details>
<summary>从仪表盘发送目的地的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send destination to car"
  triggers:
    - trigger: state
      entity_id: input_text.car_destination
  conditions:
    - condition: template
      value_template: "{{ trigger.to_state.state not in ['', 'unknown', 'unavailable'] }}"
  actions:
    - action: tesla_fleet.navigate_to_destination
      data:
        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        destination: "{{ trigger.to_state.state }}"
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



- [导航到坐标](/home-assistant/actions/tesla_fleet.navigate_to_coordinates/)：将车辆的导航设置为指定的纬度和经度。
