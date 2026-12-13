---
title: 更新空调时间表
action: renault.ac_set_schedules
domain: renault
description: 更新 Renault 车辆的空调时间表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - renault.ac_start
  - renault.ac_cancel
search: false
---

# 更新空调时间表

使用此动作更新 Renault 车辆的空调时间表，让车内在您选择的时间达到适宜温度。您可以在一次调用中更新一个或多个时间表。

空调控制可能需要有效的订阅，例如 *Pack EV Remote Control*，并且并非所有车辆都支持。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中更新空调时间表：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索动作 **Renault: Update A/C schedule** 并选择它。
6. 在 **车辆** 字段中选择车辆，并输入 **时间表**。
7. 选择 **保存**。

### 用户界面中的选项

- **`Vehicle`**：要向其发送命令的 Renault 车辆。
- **`Schedules`**：要设置的一个或多个时间表。结构请参见[须知](#good-to-know)。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `renault.ac_set_schedules`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: renault.ac_set_schedules
  data:
    vehicle: abcde1234567890abcde1234567890ab
    schedules:
      - id: 1
        activated: true
        monday:
          readyAtTime: "T12:00Z"
```

</details>

### YAML 中的选项

- **`vehicle`**（`string`，必需）：要向其发送命令的 Renault 车辆 ID。
- **`schedules`**（`list`，必需）：要设置的一个或多个时间表。结构请参见[须知](#good-to-know)。

此动作不支持目标。请通过 **车辆** 字段选择车辆。

## 须知

`schedules` 选项接受一个或多个时间表，它们会在同一次调用中全部设置。每个时间表是一个包含以下键的映射：

- `id`：必填。时间表编号，根据车辆不同，范围为 1 到 5。
- `activated`：可选。该时间表是否启用。如果省略，则保留当前设置。
- `monday` 到 `sunday`：可选。每天的时间表。如果省略某一天，则保留其当前设置。如果将某一天设置为空值，则清除其设置。设置某一天时，必须包含一个 UTC 时间的 `readyAtTime` 键，格式为 `THH:MMZ`。

```yaml
- id: 1
  activated: true
  monday:
    readyAtTime: "T12:00Z"
- id: 2
  activated: false
  monday:
    readyAtTime: "T12:00Z"
  tuesday:
    readyAtTime: "T12:00Z"
```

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



- [启动空调](/home-assistant/actions/renault.ac_start/)：启动 Renault 车辆的空调。




- [取消空调](/home-assistant/actions/renault.ac_cancel/)：取消 Renault 车辆的空调。
