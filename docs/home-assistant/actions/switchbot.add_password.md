---
title: 添加密码
action: switchbot.add_password
domain: switchbot
description: 为 SwitchBot Keypad Vision 设备添加密码。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 添加密码

**SwitchBot 蓝牙：添加密码**动作为 SwitchBot Keypad Vision 设备添加密码。添加后，该密码可用于在键盘上解锁关联的设备。

密码长度必须为 6 到 12 位数字。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中添加密码：

1. 进入 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **SwitchBot 蓝牙：添加密码**。
6. 选择**设备**并输入**密码**。
7. 选择**保存**。

### UI 中的选项

- **`Device`**（必需）：要添加密码的 Keypad Vision 设备。
- **`Password`**（必需）：一个 6 到 12 位数字的密码。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `switchbot.add_password`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: switchbot.add_password
  data:
    device_id: c2d01328efd261f586e56d914e3af07e
    password: "123456"
```

</details>

这会向所选的 Keypad Vision 设备添加密码 `123456`。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要添加密码的 Keypad Vision 设备的设备 ID。
- **`password`**（`string`，必需）：一个 6 到 12 位数字的密码。

## 了解更多

- 此动作适用于 SwitchBot Keypad Vision 设备。
- 密码长度必须为 6 到 12 位数字。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
