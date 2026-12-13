---
title: 设置黑屏
action: kiosker.set_blackout
domain: kiosker
description: 在 Kiosker 设备上显示或隐藏黑屏覆盖层，可选带消息、图标和关闭按钮。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
since: 2026.5
related_actions:
  - kiosker.navigate_url
search: false
---

# 设置黑屏

**Kiosker：设置黑屏** 动作会在你的 Kiosker 设备上显示全屏覆盖层。你可以用它来显示状态消息、在会议期间隐藏屏幕，或在某个条件解除前阻止显示。你可以使用消息、图标、颜色和关闭按钮来自定义覆盖层。

要再次隐藏覆盖层，请在调用此动作时关闭 **可见**，或使用 UI 中的 **清除黑屏** 按钮实体。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本显示黑屏覆盖层：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Kiosker：设置黑屏**。
6. 在 **设备** 下，选择你的 Kiosker 设备。
7. 打开 **可见** 以显示覆盖层，或关闭以隐藏它。
8. _可选_：添加消息、自定义颜色、图标或关闭按钮。
9. 选择 **保存**。

### UI 中的选项

- **`设备`**（必需）：要应用黑屏覆盖层的 Kiosker 设备。
- **`可见`**（可选）：是否显示或隐藏黑屏覆盖层。默认为打开。
- **`文本`**（可选）：要在覆盖层上显示的消息。
- **`背景`**（可选）：覆盖层的背景颜色，采用 RGB 格式，例如 `[10, 10, 60]`。默认为黑色。
- **`前景`**（可选）：覆盖层的文本颜色，采用 RGB 格式。默认为白色。
- **`图标`**（可选）：要在覆盖层上显示的图标。输入图标的 SF Symbols 名称，例如 `person.2.fill`。
- **`过期时间`**（可选）：覆盖层保持可见多少秒后自动消失。设置为 `0` 可使其保持可见，直到手动清除。默认为 60 秒。
- **`可关闭`**（可选）：启用后，覆盖层上会出现一个按钮，用户可通过点击将其关闭。默认为关闭。
- **`按钮背景`**（可选）：关闭按钮的背景颜色，采用 RGB 格式。默认为白色。
- **`按钮前景`**（可选）：关闭按钮的文本颜色，采用 RGB 格式。默认为黑色。
- **`按钮文本`**（可选）：关闭按钮的标签。
- **`声音`**（可选）：覆盖层出现时要播放的声音。输入 SystemSoundID 数字，例如 `1007`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `kiosker.set_blackout`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: kiosker.set_blackout
  data:
    device_id: YOUR_DEVICE_ID
    visible: true
    text: "Be right back"
    expire: 300
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要应用黑屏覆盖层的 Kiosker 设备 ID。
- **`visible`**（`boolean`，可选，默认 `true`）：是否显示或隐藏黑屏覆盖层。
- **`text`**（`string`，可选）：要在黑屏覆盖层上显示的消息。
- **`background`**（`list`，可选）：覆盖层的背景颜色，采用 RGB 格式。由三个 0 到 255 之间的整数组成的列表，分别表示红色、绿色和蓝色。默认为黑色（`[0, 0, 0]`）。
- **`foreground`**（`list`，可选）：覆盖层的文本颜色，采用 RGB 格式。由三个 0 到 255 之间的整数组成的列表，分别表示红色、绿色和蓝色。默认为白色（`[255, 255, 255]`）。
- **`icon`**（`string`，可选）：要在覆盖层上显示的图标。输入 SF Symbols 名称，例如 `person.2.fill`。
- **`expire`**（`integer`，可选，默认 `60`）：覆盖层保持可见多少秒后自动消失。使用 `0` 可使其保持可见，直到手动清除。最大值为 3600 秒。
- **`dismissible`**（`boolean`，可选，默认 `false`）：用户是否可以通过点击按钮关闭覆盖层。
- **`button_background`**（`list`，可选）：关闭按钮的背景颜色，采用 RGB 格式。由三个 0 到 255 之间的整数组成的列表，分别表示红色、绿色和蓝色。默认为白色（`[255, 255, 255]`）。
- **`button_foreground`**（`list`，可选）：关闭按钮的文本颜色，采用 RGB 格式。由三个 0 到 255 之间的整数组成的列表，分别表示红色、绿色和蓝色。默认为黑色（`[0, 0, 0]`）。
- **`button_text`**（`string`，可选）：关闭按钮的标签。
- **`sound`**（`string`，可选）：覆盖层出现时要播放的声音，由其 SystemSoundID 数字标识，例如 `"1007"`。

## 须知

- 覆盖层会覆盖屏幕上的所有内容，包括浏览器和其下方的任何内容。
- 如果设置了 `expire`，覆盖层会在指定秒数后自动消失。显示新的覆盖层始终会重置此计时器。
- 要清除当前的黑屏，请再次调用此动作并设置 `visible: false`。你也可以在 Home Assistant 的 Kiosker 设备页面中使用 **清除黑屏** 按钮实体。
- SF Symbols 是 Apple 设备的图标库。你可以在 [Apple SF Symbols 页面](https://developer.apple.com/sf-symbols/) 浏览可用图标。
- SystemSoundID 是一个用于标识 iOS 系统声音的数字。你可以在 [iOS 系统声音库](https://github.com/TUNER88/iOSSystemSoundsLibrary) 中浏览可用的 ID。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 动作：显示带自定义颜色的可关闭覆盖层

显示一个带样式的覆盖层，用户准备好后可以点击将其关闭。

- **动作**：Kiosker：设置黑屏
  - **设备**：会议室显示屏
  - **可见**：打开
  - **文本**：`Meeting in progress`
  - **图标**：`person.2.fill`
  - **可关闭**：打开
  - **按钮文本**：`Dismiss`
  - **背景颜色**：`[10, 10, 60]`
  - **前景颜色**：`[255, 255, 255]`
  - **过期时间**：`3600` 秒
  - **按钮背景颜色**：`[255, 255, 255]`
  - **按钮前景颜色**：`[10, 10, 60]`
  - **声音**：`1007`

<details>
<summary>自定义颜色可关闭叠加层的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: kiosker.set_blackout
  data:
    device_id: YOUR_DEVICE_ID
    visible: true
    text: "Meeting in progress"
    background:
      - 10
      - 10
      - 60
    foreground:
      - 255
      - 255
      - 255
    icon: "person.2.fill"
    expire: 3600
    dismissible: true
    button_background:
      - 255
      - 255
      - 255
    button_foreground:
      - 10
      - 10
      - 60
    button_text: "Dismiss"
    sound: "1007"
```

</details>

</details>

### 自动化：无人在家时让显示屏黑屏

当所有人都离开时，覆盖屏幕，以便家中无人时显示屏不显示任何内容。

- **触发器**：区域占用已清除
  - **区域**：Home (`zone.home`)
- **动作**：Kiosker：设置黑屏
  - **设备**：客厅信息屏
  - **可见**：打开
  - **过期时间**：`0` 秒

<details>
<summary>无人在家时关闭显示的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Black out display when no one is home"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: kiosker.set_blackout
      data:
        device_id: YOUR_DEVICE_ID
        visible: true
        expire: 0
```

</details>

</details>

### 自动化：有人到家时清除黑屏

当第一个人到家时，移除覆盖层并恢复正常显示。

- **触发器**：检测到区域占用
  - **区域**：Home (`zone.home`)
- **动作**：Kiosker：设置黑屏
  - **设备**：客厅信息屏
  - **可见**：关闭

<details>
<summary>到家时解除熄屏的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Clear kiosk blackout on arrival"
  triggers:
    - trigger: zone.occupancy_detected
      options:
        zone: zone.home
  actions:
    - action: kiosker.set_blackout
      data:
        device_id: YOUR_DEVICE_ID
        visible: false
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



- [导航到 URL](/home-assistant/actions/kiosker.navigate_url/)：将您的 Kiosker 设备导航到指定的 URL。
