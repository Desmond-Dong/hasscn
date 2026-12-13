---
title: 打开
action: color_extractor.turn_on
domain: color_extractor
description: 将灯光设置为从 URL 或文件路径提供的图像中提取的主色调。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - color_extractor.get_color
search: false
---

# 打开

**ColorExtractor: 打开** 动作会从图像中提取主色调，并打开一个或多个设置为该颜色的灯光。您可以通过网页 URL 或运行 Home Assistant 的系统上的文件路径提供图像，动作会选取最显著的颜色并将其应用为灯光的 RGB 颜色。

由于此动作随后会调用 [`light.turn_on`](/home-assistant/actions/light.turn_on/)，您还可以传入任何有效的 `light.turn_on` 选项，例如 `brightness_pct` 或 `transition`。`rgb_color` 会根据提取的颜色自动设置。

## 前提条件

在使用此动作之前，请确保将所有外部 URL 添加到 [`allowlist_external_urls`](/home-assistant/integrations/homeassistant/#allowlist_external_urls)，并将所有本地文件路径添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。否则，动作将无法访问图像并返回错误。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用提取的颜色打开灯光：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要控制的区域、楼层、设备、标签或灯光实体。
6. 在该目标显示的动作中，在 **ColorExtractor** 下，选择 **打开**。
7. 输入 **图像 URL** 或 **图像路径**，并根据需要设置任何选项。
8. 选择 **保存**。

### UI 中的选项

- **`Image URL`**（可选）：要从中提取颜色的图像的 URL。该 URL 必须在 `allowlist_external_urls` 中被允许。不能与图像路径同时使用。
- **`Image path`**（可选）：要从中提取颜色的图像的完整系统路径。该路径必须在 `allowlist_external_dirs` 中被允许。不能与图像 URL 同时使用。

请提供图像 URL 或图像路径之一。在同一次动作调用中不能同时使用两者。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `color_extractor.turn_on`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: color_extractor.turn_on
  target:
    entity_id: light.shelf_leds
  data:
    color_extract_url: "https://www.example.com/images/logo.png"
```

</details>

这会从图像中提取主色调，并将 `light.shelf_leds` 设置为该颜色后打开。

### YAML 中的选项

- **`color_extract_url`**（`string`，可选）：要从中提取颜色的图像的 URL。该 URL 必须在 `allowlist_external_urls` 中被允许。不能与 `color_extract_path` 同时使用。
- **`color_extract_path`**（`string`，可选）：要从中提取颜色的图像的完整系统路径。该路径 必须在 `allowlist_external_dirs` 中被允许。不能与 `color_extract_url` 同时使用。

请提供 `color_extract_url` 或 `color_extract_path` 之一。这两个选项互斥，不能同时使用。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 light 实体 运行动作。

- **实体**：一个特定的 light 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 light 实体。
- **区域**：某个房间或区域中的所有 light 实体。
- **楼层**：某个楼层上的所有 light 实体。
- **标签**：共享某个标签的所有 light 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 light 实体。

## 温馨提示

- 请确保将所有外部 URL 添加到 [`allowlist_external_urls`](/home-assistant/integrations/homeassistant/#allowlist_external_urls)，并将所有本地文件路径添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。否则，动作将无法访问图像并返回错误。
- 您可以在使用此动作的同时传入任何 [`light.turn_on`](/home-assistant/actions/light.turn_on/) 选项，例如 `brightness_pct` 或 `transition`。RGB 颜色始终根据提取的颜色设置。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：让架子灯光与 Chromecast 专辑封面匹配

使用此自动化，当 Chromecast 上的专辑封面发生变化时，将您的架子灯光设置为专辑封面的主色调。

- **触发器**：状态改变
  - **实体**：Chromecast 媒体播放器
- **动作**：ColorExtractor: 打开
  - **目标**：架子灯光
  - **图像 URL**：Chromecast 专辑封面

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Chromecast to shelf lights"
    triggers:
      - trigger: state
        entity_id: media_player.chromecast
    actions:
      - action: color_extractor.turn_on
        target:
          entity_id: light.shelf_leds
        data:
          color_extract_url: "{{ state_attr('media_player.chromecast', 'entity_picture') }}"
          brightness_pct: 100
          transition: 5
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



- [获取主色调](/home-assistant/actions/color_extractor.get_color/)：返回通过 URL 或文件路径提供的图像中的主色调 RGB 颜色。
