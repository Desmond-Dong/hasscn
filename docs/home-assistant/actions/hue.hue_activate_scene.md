---
title: 激活场景
action: hue.hue_activate_scene
domain: hue
description: 通过 Hue 应用中存储的分组名称和场景名称来激活 Hue 场景。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - hue.activate_scene
search: false
---

# 激活场景

使用此动作（action）激活 Hue 场景时，需要输入其分组（房间）名称和场景名称，且必须与 Hue 应用中显示的完全一致。这主要用于旧版 V1 Hue 桥接器（圆形），因为此类桥接器不会自动创建场景实体（entity），所以无法使用标准的[场景动作](/home-assistant/integrations/scene/)或[激活 Hue 场景](/home-assistant/actions/hue.activate_scene/)动作来激活 Hue 场景。

在 V2 桥接器（方形）上，请改用[激活 Hue 场景](/home-assistant/actions/hue.activate_scene/)动作，因为它直接针对场景实体，并提供更多选项。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化（automation）或脚本（script）中按名称激活场景：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Philips Hue: Activate scene**。
6. 将 **Group** 设置为房间名称，将 **Scene** 设置为场景名称，两者都必须与 Hue 应用中显示的完全一致。
7. 选择 **Save**。

### 界面中的选项

- **`Group`**：Hue 分组或房间的名称，与 Hue 应用中显示的完全一致。
- **`Scene`**：Hue 场景的名称，与 Hue 应用中显示的完全一致。
- **`Dynamic`**（可选）：启动场景的动态调色板。这适用于支持该功能的 V2 桥接器上的场景。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `hue.hue_activate_scene`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hue.hue_activate_scene
  data:
    group_name: "Living room"
    scene_name: "Energize"
```

</details>

### YAML 中的选项

- **`group_name`**（`string`，必需）：Hue 分组或房间的名称，与 Hue 应用中显示的完全一致。
- **`scene_name`**（`string`，必需）：Hue 场景的名称，与 Hue 应用中显示的完全一致。
- **`transition`**（`integer`，可选）：灯光达到场景状态所需的时间（以秒为单位）。
- **`dynamic`**（`boolean`，可选，默认 `false`）：启动场景的动态调色板。这适用于支持该功能的 V2 桥接器上的场景。

## 其他须知

- 分组和场景名称必须与 Hue 应用中的名称完全一致，包括大小写。
- 如果没有桥接器能够激活该场景，此动作将不执行任何操作，并记录一条警告。如果场景未激活，请仔细检查名称。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [激活 Hue 场景](/home-assistant/actions/hue.activate_scene/)：激活 Hue 场景，并可额外控制动态模式和亮度等选项。
