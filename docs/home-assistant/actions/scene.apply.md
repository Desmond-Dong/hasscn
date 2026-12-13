---
title: 应用场景
action: scene.apply
domain: scene
description: 无需先定义场景即可激活一组实体状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - scene.turn_on
  - scene.create
search: false
---

# 应用场景

使用此动作可以将一组实体设置为你选择的状态，而无需先创建场景。你直接将实体及其目标状态传递给该动作。

这适用于不需要可复用场景的一次性情况，例如只在单个自动化中出现过的灯光设置。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中应用一组状态：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **应用场景**。
6. 在 **实体状态** 中，列出实体以及你希望每个实体具有的状态。
7. _可选_：设置一个 **过渡时间**，使变化逐渐发生而不是立即发生。
8. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。你需要在 **实体状态** 选项中列出实体。

### 用户界面中的选项

- **`Entities state`**（必需）：实体以及你希望每个实体具有的状态。对于每个实体，设置一个状态，例如 `on` 或 `off`，或者设置一个状态以及诸如亮度或颜色等属性。
- **`Transition`**（可选）：设备过渡到你定义的状态所需的时间（以秒为单位）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `scene.apply`。`entities` 选项使用的格式与配置中场景的 `entities` 选项相同：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: scene.apply
  data:
    entities:
      light.tv_back_light:
        state: "on"
        brightness: 100
      light.ceiling: "off"
      media_player.sony_bravia_tv:
        state: "on"
        source: "HDMI 1"
```

</details>

这会调暗电视背光灯、关闭吸顶灯，并将电视切换到第一个 HDMI 输入。

### YAML 中的选项

- **`entities`**（`map`，必需）：实体 ID 到你希望每个实体具有的状态的映射。使用纯值（例如 `"on"`）仅表示状态，或使用包含 `state` 键以及诸如 `brightness` 或 `source` 等属性的映射。
- **`transition`**（`float`，可选）：设备过渡到你定义的状态所需的时间（以秒为单位）。

## 谨慎须知

- 要查看实体接受哪些属性，请前往 [![Open **设置** > **工具** > **状态** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_states.svg)](https://my.home-assistant.io/redirect/tools_states/)。
- 只有灯具支持过渡，且灯具本身也必须支持此功能。
- 如果你想要一个出现在用户界面中并可以从仪表盘激活的可复用场景，请改为创建场景并使用[激活场景](/home-assistant/actions/scene.turn_on/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：电视打开时设置观影灯光效果

一步完成调暗背光灯、关闭吸顶灯并选择正确的电视输入。

- **触发器**：媒体播放器已打开
  - **目标**：Sony Bravia 电视
- **动作**：应用场景
  - **实体状态**：电视背光灯、吸顶灯和电视及对应的状态（参见下方 YAML）

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Set the movie lighting when the TV turns on"
    triggers:
      - trigger: media_player.turned_on
        target:
          entity_id: media_player.sony_bravia_tv
    actions:
      - action: scene.apply
        data:
          entities:
            light.tv_back_light:
              state: "on"
              brightness: 100
            light.ceiling: "off"
            media_player.sony_bravia_tv:
              state: "on"
              source: "HDMI 1"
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



- [激活场景](/home-assistant/actions/scene.turn_on/)：激活一个场景。




- [创建场景](/home-assistant/actions/scene.create/)：即时创建一个新场景。
