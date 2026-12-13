---
title: 取消静音账户
action: mastodon.unmute_account
domain: mastodon
description: 取消静音一个 Mastodon 账户。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - mastodon.mute_account
  - mastodon.get_account
  - mastodon.post
  - mastodon.update_profile
search: false
---

# 取消静音账户

**Mastodon: 取消静音账户**动作会取消静音你之前静音的账户，使其帖子重新出现在你的时间线中。

这在自动化结束时非常实用，例如在静音账户一段时间后，当你度假归来时取消静音一个新闻账户。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中取消静音账户：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Mastodon: 取消静音账户**。
6. 选择要使用的 **Mastodon 实例**，并输入要取消静音的 **账户名称**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Mastodon instance`**（必需）：要在其上取消静音此账户的 Mastodon 实例。
- **`Account name`**（必需）：要取消静音的 Mastodon 账户用户名，格式为 `@user@instance`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `mastodon.unmute_account`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mastodon.unmute_account
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    account_name: "@account@instance.online"
```

</details>

要查找 `config_entry_id`，请前往 [![Open **设置** > **工具** > **动作** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，选择此动作，选择你的 Mastodon 实例，然后切换到 YAML 模式。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要使用的 Mastodon 配置条目的 ID。
- **`account_name`**（`string`，必需）：要取消静音的 Mastodon 账户用户名，格式为 `@user@instance`。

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



- [屏蔽账号](/home-assistant/actions/mastodon.mute_account/)：屏蔽一个 Mastodon 账号。




- [获取账户](/home-assistant/actions/mastodon.get_account/)：获取 Mastodon 账户的信息。




- [发布](/home-assistant/actions/mastodon.post/)：在您的 Mastodon 账户上发布一条状态。




- [更新个人资料](/home-assistant/actions/mastodon.update_profile/)：更新您的 Mastodon 个人资料信息和图片。
