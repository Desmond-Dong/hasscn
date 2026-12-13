---
title: 更新个人资料
action: mastodon.update_profile
domain: mastodon
response: optional
description: 更新您的 Mastodon 个人资料信息和图片。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - mastodon.post
  - mastodon.get_account
  - mastodon.mute_account
  - mastodon.unmute_account
search: false
---

# 更新个人资料

**Mastodon: Update profile** 动作会更改您 Mastodon 个人资料上的信息和图片。

当您希望个人资料反映家中的实时情况时，这非常实用，例如用当前室内温度更新您的简介，或根据季节更换页眉图片。您可以更新显示名称、简介、图片以及多项个人资料设置。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中更新您的个人资料：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Mastodon: Update profile**。
6. 选择要更新的 **Mastodon account**，并设置您想要更改的字段。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Mastodon account`**（必需）：要更新其个人资料的 Mastodon 账户。
- **`Display name`**（可选）：要在您的个人资料上设置的显示名称。
- **`Bio`**（可选）：要在您的个人资料上设置的简介。您可以提及其他人或使用话题标签。
- **`Profile picture`**（可选）：要设置为头像的图片。支持 WEBP、PNG 或 JPG。最大 8 MB。会缩小至 400x400px。不能与删除头像同时使用。
- **`Profile picture alt text`**（可选）：为盲人或视障人士描述您头像的替代文本。提示：如果使用个人照片，请用第三人称用几个词描述照片中的人，并避免使用 *Photo of* 之类的冗余短语。例如：*Alex wearing a green shirt and glasses*。
- **`Delete profile picture`**（可选）：永久移除您当前的头像。不能与设置头像同时使用。
- **`Header picture`**（可选）：要设置为个人资料页眉的图片。支持 WEBP、PNG 或 JPG。最大 8 MB。会缩小至 1500x500px。不能与删除页眉图片同时使用。
- **`Header picture alt text`**（可选）：为盲人或视障人士描述您的个人资料页眉的替代文本。
- **`Delete header picture`**（可选）：永久移除您当前的页眉图片。不能与设置页眉图片同时使用。
- **`Lock profile`**（可选）：锁定您的个人资料。锁定的个人资料需要您批准关注者，并向非关注者隐藏您的帖子。
- **`Automated account`**（可选）：向他人表明该账户主要执行自动化操作。
- **`Discoverable`**（可选）：您的个人资料是否应可被发现。公开帖子和个人资料可能会在 Mastodon 上被推荐或精选。
- **`Extra fields`**（可选）：最多四个额外的个人资料字段，以名称和值对的形式提供，例如您的主页或人称代词。这会替换所有现有字段，而不仅仅是您在此处设置的字段。
- **`Attribution domains`**（可选）：允许为您署名的网站，这可以防止虚假署名。这会替换所有现有的署名域名，而不仅仅是您在此处设置的域名。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `mastodon.update_profile`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mastodon.update_profile
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    display_name: "Home Assistant"
    note: "Automated updates from my smart home."
```

</details>

要查找 `config_entry_id`，请前往 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，选择此动作，选择您的 Mastodon 账户，然后切换到 YAML 模式。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要使用的 Mastodon 配置条目的 ID。
- **`display_name`**（`string`，可选）：要在您的个人资料上设置的显示名称。
- **`note`**（`string`，可选）：要在您的个人资料上设置的简介。您可以提及其他人或使用话题标签。
- **`avatar`**（`map`，可选）：要设置为头像的图片。支持 WEBP、PNG 或 JPG。最大 8 MB。 会缩小至 400x400px。不能与 delete_avatar 同时使用。
- **`avatar_description`**（`string`，可选）："为盲人或视障人士描述您头像的替代文本。提示：如果使用个人照片，请用第三人称用几个词描述照片中的人，并避免使用 *Photo of* 之类的冗余短语。例如：*Alex wearing a green shirt and glasses*。"
- **`delete_avatar`**（`boolean`，可选，默认 `false`）：永久移除您当前的头像。不能与 avatar 同时使用。
- **`header`**（`map`，可选）：要设置为个人资料页眉的图片。支持 WEBP、PNG 或 JPG。最大 8 MB。 会缩小至 1500x500px。不能与 delete_header 同时使用。
- **`header_description`**（`string`，可选）：为盲人或视障人士描述您的个人资料页眉的替代文本。
- **`delete_header`**（`boolean`，可选，默认 `false`）：永久移除您当前的页眉图片。不能与 header 同时使用。
- **`locked`**（`boolean`，可选，默认 `false`）：锁定您的个人资料。锁定的个人资料需要您批准关注者， 并向非关注者隐藏您的帖子。
- **`bot`**（`boolean`，可选，默认 `false`）：向他人表明该账户主要执行自动化操作。
- **`discoverable`**（`boolean`，可选，默认 `false`）：您的个人资料是否应可被发现。公开帖子和个人资料 可能会在 Mastodon 上被推荐或精选。
- **`fields`**（`list`，可选）：最多四个额外的个人资料字段，以名称和值对的形式提供。这会替换 所有现有字段，而不仅仅是您在此处设置的字段。
- **`attribution_domains`**（`list`，可选）：允许为您署名的网站，这可以防止虚假署名。 这会替换所有现有的署名域名，而不仅仅是您在此处设置的 域名。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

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



- [发布](/home-assistant/actions/mastodon.post/)：在您的 Mastodon 账户上发布一条状态。




- [获取账户](/home-assistant/actions/mastodon.get_account/)：获取 Mastodon 账户的信息。




- [屏蔽账号](/home-assistant/actions/mastodon.mute_account/)：屏蔽一个 Mastodon 账号。




- [取消静音账户](/home-assistant/actions/mastodon.unmute_account/)：取消静音一个 Mastodon 账户。
