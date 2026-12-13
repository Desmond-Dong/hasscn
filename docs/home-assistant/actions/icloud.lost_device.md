---
title: 丢失设备
action: icloud.lost_device
domain: icloud
description: 将 Apple 设备置于丢失模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - icloud.play_sound
  - icloud.display_message
  - icloud.update
search: false
---

# 丢失设备

**Apple iCloud: 丢失设备** 动作会将兼容的 Apple 设备置于丢失模式。该设备会显示一条消息和一个电话号码，以便拾到设备的人能够联系到您。

当设备丢失时，若您希望将其锁定并显示联系方式，此动作非常有用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中将设备置于丢失模式：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Apple iCloud: 丢失设备**。
6. 输入 **账户**、**设备名称**、要拨打的 **号码** 以及要显示的 **消息**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

- **`账户`**（必需）：设备所属的 Apple 账户用户名（电子邮件）。
- **`设备名称`**（必需）：要设置为丢失的 Apple 设备名称，与“查找”中显示的名称一致。
- **`号码`**（必需）：从丢失设备拨打的电话号码。请包含国家/地区代码。例如，+33450020100。
- **`消息`**（必需）：在丢失设备上显示的消息。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `icloud.lost_device`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: icloud.lost_device
  data:
    account: "steve@apple.com"
    device_name: "Bob's iPhone"
    number: "+33450020100"
    message: "Please call me to return this phone."
```

</details>

这会将设备置于丢失模式，并显示给定的消息和电话号码。

### YAML 中的选项

- **`account`**（`string`，必需）：设备所属的 Apple 账户用户名（电子邮件）。
- **`device_name`**（`string`，必需）：要设置为丢失的 Apple 设备名称，与“查找”中显示的名称一致。
- **`number`**（`string`，必需）：从丢失设备拨打的电话号码。请包含国家/地区代码。例如，+33450020100。
- **`message`**（`string`，必需）：在丢失设备上显示的消息。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：平板电脑离开家时将其设为丢失

当设备已有一段时间不在家时，将其置于丢失模式并显示您的联系信息。

- **触发器**：状态改变
  - **实体**：家庭 iPad 设备跟踪器
  - **到**：离家
  - **持续至少**：`01:00:00`
- **动作**：Apple iCloud: 丢失设备

<details>
<summary>将设备设为丢失的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Mark tablet as lost"
  triggers:
    - trigger: state
      entity_id: device_tracker.family_ipad
      to: "not_home"
      for:
        hours: 1
  actions:
    - action: icloud.lost_device
      data:
        account: "steve@apple.com"
        device_name: "Family iPad"
        number: "+33450020100"
        message: "Please call me to return this iPad."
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



- [播放声音](/home-assistant/actions/icloud.play_sound/)：在 Apple 设备上播放丢失设备提示音。




- [显示消息](/home-assistant/actions/icloud.display_message/)：在 Apple 设备上显示一条消息。




- [更新](/home-assistant/actions/icloud.update/)：为 Apple 账户上的设备请求位置和状态更新。
