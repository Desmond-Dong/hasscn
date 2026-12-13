---
title: 屏蔽账号
action: mastodon.mute_account
domain: mastodon
description: 屏蔽一个 Mastodon 账号。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - mastodon.unmute_account
  - mastodon.get_account
  - mastodon.post
  - mastodon.update_profile
search: false
---

# 屏蔽账号

**Mastodon: Mute account** 动作会屏蔽（mute）你关注的一个账号，使其帖子不再出现在你的时间线中。

当你想暂时让时间线安静下来时，这个功能非常实用，例如在度假期间屏蔽一个更新频繁的新闻账号，回来后再取消屏蔽。你可以无限期屏蔽，也可以设置一段时长。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中屏蔽一个账号：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Mastodon: Mute account**。
6. 选择要使用的 **Mastodon 实例**，并输入要屏蔽的 **账号名称**。可选设置 **时长** 以及是否 **隐藏通知**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Mastodon instance`**（必需）：要在其上屏蔽此账号的 Mastodon 实例。
- **`Account name`**（必需）：要屏蔽的 Mastodon 账号用户名，格式为 `@user@instance`。
- **`Duration`**（可选）：屏蔽该账号的时长。如果省略，则无限期屏蔽。
- **`Hide notifications`**（可选）：在该账号被屏蔽期间隐藏来自它的通知。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `mastodon.mute_account`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mastodon.mute_account
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    account_name: "@account@instance.online"
```

</details>

要找到 `config_entry_id`，请前往 [![Open **设置** > **工具** > **动作** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，选择此动作，选择你的 Mastodon 实例，然后切换到 YAML 模式。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要使用的 Mastodon 配置条目的 ID。
- **`account_name`**（`string`，必需）：要屏蔽的 Mastodon 账号用户名，格式为 `@user@instance`。
- **`duration`**（`time`，可选）：屏蔽该账号的时长。如果省略，则无限期屏蔽。
- **`hide_notifications`**（`boolean`，可选，默认 `true`）：在该账号被屏蔽期间隐藏来自它的通知。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在你外出时屏蔽一个账号

此自动化会查找你日历中的事件，并在事件进行期间屏蔽指定账号，事件结束后再取消屏蔽。

- **触发器**：日历事件开始或结束
- **动作**：Mastodon: Mute account，或 Mastodon: Unmute account

<details>
<summary>日历事件期间静音账号的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Mute a Mastodon account during an event"
  triggers:
    - trigger: calendar.event_started
      target:
        entity_id: calendar.holiday
      id: "start"
    - trigger: calendar.event_ended
      target:
        entity_id: calendar.holiday
      id: "end"
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: "start"
          sequence:
            - action: mastodon.mute_account
              data:
                config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
                account_name: "@commute-news@mytown.online"
        - conditions:
            - condition: trigger
              id: "end"
          sequence:
            - action: mastodon.unmute_account
              data:
                config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
                account_name: "@commute-news@mytown.online"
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



- [取消静音账户](/home-assistant/actions/mastodon.unmute_account/)：取消静音一个 Mastodon 账户。




- [获取账户](/home-assistant/actions/mastodon.get_account/)：获取 Mastodon 账户的信息。




- [发布](/home-assistant/actions/mastodon.post/)：在您的 Mastodon 账户上发布一条状态。




- [更新个人资料](/home-assistant/actions/mastodon.update_profile/)：更新您的 Mastodon 个人资料信息和图片。
