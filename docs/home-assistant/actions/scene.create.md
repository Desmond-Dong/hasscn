---
title: 创建场景
action: scene.create
domain: scene
description: 即时创建一个新场景。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - scene.turn_on
  - scene.delete
  - scene.apply
search: false
---

# 创建场景

使用此动作可以在 Home Assistant 运行期间创建场景，而无需将其添加到配置中。你可以列出 实体 以及你希望它们具有的状态，也可以对它们当前的状态进行快照，或者将两者结合使用。

以这种方式创建的场景是临时的。当你重新加载场景或重启 Home Assistant 时，它就会消失。

快照使此动作非常适合用于这样的自动化：先让某些东西改变一段时间，然后再把一切恢复原样。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本创建场景：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当……时** 部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **创建场景**。
6. 为新场景输入 **场景实体 ID**，使用小写字母，并用下划线代替空格。
7. 填写 **实体状态**、**实体快照**，或两者都填写。
8. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

- **`场景实体 ID`**（必需）：新场景的 ID，使用小写字母，并用下划线代替空格。该场景将以 `scene.your_id` 的形式可用。
- **`实体状态`**（可选）：实体以及你希望每个实体具有的状态。当你明确知道自己想要的状态时使用此项。如果实体已经处于你想要存储的状态，请改用 **实体快照**。
- **`实体快照`**（可选）：你希望将其当前状态存储到场景中的实体。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `scene.create`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: scene.create
  data:
    scene_id: "my_scene"
    entities:
      light.tv_back_light:
        state: "on"
        brightness: 100
      light.ceiling: "off"
```

</details>

这会创建 `scene.my_scene`，当你激活它时，它会将这两盏灯设置为这些状态。

要存储实体当前的状态，请改用快照：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: scene.create
  data:
    scene_id: "before"
    snapshot_entities:
      - climate.ecobee
      - light.ceiling_lights
```

</details>

### YAML 中的选项

- **`scene_id`**（`string`，必需）：新场景的 ID，使用小写字母，并用下划线代替空格。该场景将以 `scene.your_id` 的形式可用。
- **`entities`**（`map`，可选）：实体 ID 与你希望每个实体所具有状态之间的映射。可以使用纯值（例如 `"on"`）来仅指定状态，也可以使用带有 `state` 键以及属性（例如 `brightness`）的映射。
- **`snapshot_entities`**（`list`，可选）：你希望将其当前状态存储到场景中的实体 ID。

## 温馨提示

- 至少设置 `entities` 或 `snapshot_entities` 中的一个。你也可以将两者结合使用，例如，存储某些实体的当前状态，同时为其他实体指定特定状态。同一个实体不能同时出现在两者中，否则动作会失败，并提示 **entities and snapshot_entities must not overlap**。
- 如果之前已使用此动作创建过具有相同 ID 的场景，则该场景会被覆盖。如果具有该 ID 的场景来自场景编辑器或 YAML，则不会发生任何事情，日志中会显示 `The scene scene.my_scene already exists`。
- `snapshot_entities` 中不存在的实体将被排除在场景之外，并且日志会为其中每个实体显示一条警告。如果没有剩余实体，则不会创建场景，也不会报错。此时日志会显示 `Empty scenes are not allowed`。
- 使用此动作创建的场景会在 [重新加载场景](/home-assistant/actions/scene.reload/) 或重启后被再次移除。要按需移除某个场景，请使用 [删除场景](/home-assistant/actions/scene.delete/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：窗户关闭后恢复房间

在关闭设备之前先存储当前状态，然后在窗户再次关闭后激活已存储的场景。

- **触发器**：窗户打开
  - **目标**：窗户
- **动作**：创建场景
  - **场景实体 ID**：`before`
  - **实体快照**：温控器和吸顶灯

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Window opened"
    triggers:
      - trigger: window.opened
        target:
          entity_id: binary_sensor.window
    actions:
      - action: scene.create
        data:
          scene_id: "before"
          snapshot_entities:
            - climate.ecobee
            - light.ceiling_lights
      - action: light.turn_off
        target:
          entity_id: light.ceiling_lights
      - action: climate.set_hvac_mode
        target:
          entity_id: climate.ecobee
        data:
          hvac_mode: "off"

  - alias: "Window closed"
    triggers:
      - trigger: window.closed
        target:
          entity_id: binary_sensor.window
    actions:
      - action: scene.turn_on
        target:
          entity_id: scene.before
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




- [删除场景](/home-assistant/actions/scene.delete/)：删除一个临时创建的场景。




- [应用场景](/home-assistant/actions/scene.apply/)：无需先定义场景即可激活一组实体状态。
