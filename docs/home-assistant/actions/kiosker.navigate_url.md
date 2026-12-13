---
title: 导航到 URL
action: kiosker.navigate_url
domain: kiosker
description: 将您的 Kiosker 设备导航到指定的 URL。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
since: 2026.5
related_actions:
  - kiosker.set_blackout
search: false
---

# 导航到 URL

**Kiosker: Navigate to URL** 动作会在您的 Kiosker 设备上打开指定的网页。在自动化中使用它，可以根据时间、在家状态、传感器读数或任何其他触发器来显示页面。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中将 Kiosker 设备导航到某个 URL：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Kiosker: Navigate to URL**。
6. 在 **设备** 下，选择您的 Kiosker 设备。
7. 输入要导航到的 URL。
8. 选择 **保存**。

### 用户界面中的选项

- **`Device`**（必需）：要导航的 Kiosker 设备。
- **`URL`**（必需）：要在设备上打开的网址。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `kiosker.navigate_url`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: kiosker.navigate_url
  data:
    device_id: YOUR_DEVICE_ID
    url: "https://www.home-assistant.io"
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要导航的 Kiosker 设备的 ID。
- **`url`**（`string`，必需）：要导航到的网址。

## 了解更多

- 如果此动作触发时屏幕保护程序处于活动状态，导航到 URL 不会自动将其关闭。
- 您可以导航到任何有效的 URL，包括 Home Assistant 实例上的本地页面。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：有人到家时显示欢迎屏幕

当家庭成员到家时，将走廊显示屏导航到个性化的欢迎页面。

- **触发器**：状态改变
  - **实体**：Jane person
  - **到**：Home
- **动作**：Kiosker: Navigate to URL
  - **设备**：走廊显示屏
  - **URL**：`https://homeassistant.local/lovelace/welcome`

<details>
<summary>到家时显示欢迎屏幕的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Show welcome screen on arrival"
  triggers:
    - trigger: state
      entity_id: person.jane
      to: "home"
  actions:
    - action: kiosker.navigate_url
      data:
        device_id: YOUR_DEVICE_ID
        url: "https://homeassistant.local/lovelace/welcome"
```

</details>

</details>

### 自动化：夜间返回主页仪表盘

晚上 10 点后，将您的自助终端导航回主页仪表盘，以便它每天早上始终显示正确的页面。

- **触发器**：时间：22:00
- **动作**：Kiosker: Navigate to URL
  - **设备**：客厅自助终端
  - **URL**：`https://homeassistant.local/lovelace/home`

<details>
<summary>夜间返回主页仪表盘的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Return kiosk to home dashboard at night"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: kiosker.navigate_url
      data:
        device_id: YOUR_DEVICE_ID
        url: "https://homeassistant.local/lovelace/home"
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



- [设置黑屏](/home-assistant/actions/kiosker.set_blackout/)：在 Kiosker 设备上显示或隐藏黑屏覆盖层，可选带消息、图标和关闭按钮。
