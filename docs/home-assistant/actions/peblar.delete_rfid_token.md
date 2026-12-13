---
title: 删除 RFID 令牌
action: peblar.delete_rfid_token
domain: peblar
description: 从 Peblar 充电桩的独立授权列表中删除一个 RFID 令牌。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related:
  - docs: /integrations/peblar/
  - title: Peblar
  - action: peblar.list_rfid_tokens
  - action: peblar.add_rfid_token
search: false
---

# 删除 RFID 令牌

**Peblar: Delete RFID token**（Peblar：删除 RFID 令牌）动作会从 Peblar 充电桩的独立授权列表中删除一个 RFID 令牌。删除后，该令牌将无法再用于在充电桩上授权充电会话。

:::note
此动作仅在配备 RFID 读卡器的 Peblar 充电桩上可用。独立授权列表存储在该读卡器上。
:::

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中删除 RFID 令牌：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create**（创建）来新建一个。
3. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
4. 在搜索框中搜索并选择 **Peblar: Delete RFID token**（Peblar：删除 RFID 令牌）。
5. 在 **Peblar EV charger**（Peblar 电动汽车充电桩）下，选择要从中删除令牌的 Peblar 充电桩。
6. 输入要删除的 RFID 令牌的 **UID**。
7. 选择 **Save**（保存）。

### 用户界面中的选项

- **`Peblar EV charger`**（必需）：要从中删除 RFID 令牌的 Peblar 电动汽车充电桩。
- **`UID`**（必需）：要删除的 RFID 令牌的唯一标识符。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `peblar.delete_rfid_token`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: peblar.delete_rfid_token
  data:
    config_entry_id: "01234567890abcdef01234567890abcd"
    uid: "04A1B2C3D4E5F6"
```

</details>

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要从中删除 RFID 令牌的 Peblar 充电桩配置条目的 ID。
- **`uid`**（`string`，必需）：要删除的 RFID 令牌的唯一标识符（UID）。

## 了解更多

- 只有管理员才能运行此动作。
- 删除令牌是永久性的。如需恢复访问权限，请重新添加该令牌。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在访客模式结束时撤销访客访问权限

当您关闭访客模式时，删除访客的 RFID 令牌，使该卡片不再能授权充电会话。

删除令牌是永久性的。请只删除您不再希望授予访问权限的令牌，并在需要时重新添加。

<details>
<summary>撤销访客 RFID 令牌的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  triggers:
    - trigger: state
      entity_id: input_boolean.guest_mode
      to: "off"
  actions:
    - action: peblar.delete_rfid_token
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
        uid: "04A1B2C3D4E5F6"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
