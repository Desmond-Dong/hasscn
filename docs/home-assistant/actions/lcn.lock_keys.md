---
title: 锁定按键
action: lcn.lock_keys
domain: lcn
description: 设置按键锁定状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lcn.send_keys
  - lcn.relays
  - lcn.pck
search: false
---

# 锁定按键

此动作可锁定或解锁 LCN 模块上某个表的按键。您需要以八个字符组成的字符串提供锁定状态，其中每个字符控制一个按键锁。

每个字符代表一个按键锁的状态变化：

- `1`：开
- `0`：关
- `T`：切换
- `-`：不改变

您可以无限期地锁定按键，也可以设定一个时间段。若要设定时间段，请设置 **Time**（时间）和 **Time unit**（时间单位）。时间段仅对表 `a` 有效。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中锁定按键：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation**（创建自动化）> **Create new automation**（创建新自动化）。
3. 如果您正在设置新的自动化，请在 **When**（当）部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 在搜索框中搜索并选择 **LCN: Lock keys**（LCN：锁定按键）。
6. 在 **Device**（设备）字段中选择 LCN 模块或分组，并输入按键锁 **State**（状态）字符串。
7. 选择 **Save**（保存）。

此动作不支持目标（target）。您需要通过 **Device**（设备）字段来选择 LCN 模块或分组。

### UI 中的选项

- **`Device`**（必需）：接收命令的 LCN 模块或分组。
- **`Table`**（可选）：包含要锁定按键的表。默认为 `a`。时间段仅对表 `a` 有效。
- **`State`**（必需）：以八个字符组成的字符串表示的按键锁定状态，使用 `1`（开）、`0`（关）、`T`（切换）和 `-`（不改变）。
- **`Time`**（可选）：锁定按键的时间段。设置后，按键将被锁定该段时间。
- **`Time unit`**（可选）：锁定时间段的时间单位。默认为秒。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `lcn.lock_keys`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lcn.lock_keys
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    state: "1---T0--"
```

</details>

这会将按键锁定状态变化应用到所选模块的表 `a`。

要将表 `a` 的按键锁定一段时间：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lcn.lock_keys
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    state: "1---T0--"
    time: 10
    time_unit: s
```

</details>

这会将按键锁定状态变化应用到所选模块的表 `a`，持续 10 秒。

### YAML 中的选项

- **`device_id`**（`string`，必需）：LCN 模块或分组的设备 ID。
- **`table`**（`string`，可选，默认 `a`）：包含要锁定按键的表。如果未提供，则默认为 表 `a`。时间段仅对表 `a` 有效。
- **`state`**（`string`，必需）：以八个字符组成的字符串表示的按键锁定状态，使用 `1`（开）、 `0`（关）、`T`（切换）和 `-`（不改变）。
- **`time`**（`integer`，可选，默认 `0`）：锁定按键的时间段。设置后，按键将被锁定该段时间。 如果未提供，则默认为 0。
- **`time_unit`**（`string`，可选，默认 `s`）：锁定时间段的时间单位。请参阅 [变量与单位](/home-assistant/integrations/lcn/#variables-and-units)。如果未提供， 则默认为秒。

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



- [发送按键](/home-assistant/actions/lcn.send_keys/)：发送按键，以执行绑定的命令。




- [继电器](/home-assistant/actions/lcn.relays/)：设置继电器状态。




- [PCK](/home-assistant/actions/lcn.pck/)：发送任意 PCK 命令。
