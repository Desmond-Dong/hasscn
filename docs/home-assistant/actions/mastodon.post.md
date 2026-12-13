---
title: 发布
action: mastodon.post
domain: mastodon
response: optional
description: 在您的 Mastodon 账户上发布一条状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - mastodon.get_account
  - mastodon.update_profile
  - mastodon.mute_account
  - mastodon.unmute_account
search: false
---

# 发布

**Mastodon: Post** 动作会向您的 Mastodon 账户发布一条状态。

当您希望 Home Assistant 自动分享某些内容时，这非常实用，例如每天早上发布本地气象站的数据，或在太阳能电池板达到发电里程碑时发布公告。您可以附加媒体、添加内容警告，并控制谁可以看到这条帖子。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发布状态：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Mastodon: Post**。
6. 选择要发布到的 **Mastodon account**，并输入 **Status**。根据需要设置任何可选字段。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Mastodon account`**（必需）：要发布到的 Mastodon 账户。
- **`Status`**（必需）：要发布的状态文本。
- **`Visibility`**（可选）：帖子的可见性：public（公开）、unlisted（不公开列出）、private（仅关注者）或 direct（私信）。如果省略，将使用您账户的默认可见性。
- **`Who can quote`**（可选）：谁可以引用此帖子：public（公开）、followers（关注者）或 nobody（无人）。如果可见性为 private 或 direct，则忽略此项。
- **`Idempotency key`**（可选）：此帖子的唯一键。在长达一小时内，您的 Mastodon 实例会忽略使用相同键的后续发布，从而防止重复。
- **`Content warning`**（可选）：在状态文本之前显示的警告文本。如果省略，则不显示警告。
- **`Language`**（可选）：帖子的语言。如果省略，将使用您的 Mastodon 账户偏好设置。
- **`Media`**（可选）：要附加到帖子的媒体。最多 4 张图片、视频，或 1 个音频文件。
- **`Media warning`**（可选）：将附加的媒体标记为敏感内容。
- **`In reply to`**（可选）：要回复的状态的 ID。设置此项会使新帖子成为回复，让您可以创建或延续一个话题串。
- **`Quote`**（可选）：要在此帖子中引用的状态的 ID。

### 媒体选项

媒体附件在 **Media** 字段中配置。每一项支持：

- **`Media source`**（必需）：要附加到帖子的媒体，例如图片、视频或音频。如果选择了摄像头源，则在发送帖子时会捕获摄像头当前画面的快照。
- **`Alt text`**（可选）：描述所附加媒体的替代文本，供盲人或视障人士使用。提供替代文本可以提升无障碍性，某些 Mastodon 实例可能会要求提供。
- **`Horizontal focus`**（可选）：预览或裁剪图片时使用的水平焦点。最左侧使用 -1.0，中心使用 0.0，最右侧使用 1.0。
- **`Vertical focus`**（可选）：预览或裁剪图片时使用的垂直焦点。顶部使用 -1.0，中心使用 0.0，底部使用 1.0。
- **`Thumbnail`**（可选）：音频附件的自定义缩略图。如果选择了摄像头源，则在发送帖子时会捕获摄像头当前画面的快照。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `mastodon.post`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mastodon.post
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    status: "A toot from Home Assistant"
```

</details>

要查找 `config_entry_id`，请前往 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，选择此动作，选择您的 Mastodon 账户，然后切换到 YAML 模式。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要使用的 Mastodon 配置条目的 ID。
- **`status`**（`string`，必需）：要发布的状态文本。
- **`visibility`**（`string`，可选）：帖子的可见性：public（公开）、unlisted（不公开列出）、private（仅关注者）或 direct（私信）。如果省略，将使用您账户的默认可见性。
- **`quote_approval_policy`**（`string`，可选）：谁可以引用此帖子：public（公开）、followers（关注者）或 nobody（无人）。如果 可见性为 private 或 direct，则忽略此项。
- **`idempotency_key`**（`string`，可选）：此帖子的唯一键。在长达一小时内，您的 Mastodon 实例会忽略使用相同键的后续发布， 从而防止重复。
- **`content_warning`**（`string`，可选）：在状态文本之前显示的警告文本。如果省略，则不显示警告。
- **`language`**（`string`，可选）：帖子的语言。如果省略，将使用您的 Mastodon 账户偏好设置。
- **`media`**（`list`，可选）：要附加到帖子的媒体。最多 4 张图片、视频，或 1 个音频文件。
- **`media_warning`**（`boolean`，可选，默认 `false`）：将附加的媒体标记为敏感内容。
- **`in_reply_to`**（`string`，可选）：要回复的状态的 ID。设置此项会使新帖子成为回复，让您可以创建或延续一个话题串。
- **`quoted_status`**（`string`，可选）：要在此帖子中引用的状态的 ID。

:::note
Mastodon 会将幂等键保留长达一小时。确切的时间范围由您的 Mastodon 实例控制，而不是 Home Assistant。如果您未设置幂等键，帖子将在没有任何重复检查的情况下发布。
:::

### YAML 中的媒体选项

媒体附件在 `media` 字段中配置。每一项支持：

- **`media_source`**（`map`，必需）：要附加到帖子的媒体，例如图片、视频或音频。如果选择了摄像头源，则在发送帖子时会捕获摄像头当前画面的快照。
- **`media_description`**（`string`，可选）：描述所附加媒体的替代文本，供盲人或视障人士使用。提供替代文本可以提升无障碍性，某些 Mastodon 实例可能会要求提供。
- **`focus_x`**（`float`，可选）：预览或裁剪图片时使用的水平焦点。最左侧使用 -1.0，中心使用 0.0，最右侧使用 1.0。
- **`focus_y`**（`float`，可选）：预览或裁剪图片时使用的垂直焦点。顶部使用 -1.0，中心使用 0.0，底部使用 1.0。
- **`thumbnail`**（`map`，可选）：音频附件的自定义缩略图。如果选择了摄像头源，则在发送帖子时会捕获摄像头当前画面的快照。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 发布一条私密状态

这会发布一条只有您的关注者可以看到的状态，因为可见性设置为 `private`。

<details>
<summary>私密发布的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mastodon.post
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    status: "A private toot from Home Assistant"
    visibility: private
```

</details>

</details>

### 发布带媒体、描述和内容警告的帖子

这会发布一条带有附加图片、媒体描述、内容警告的状态，并将可见性设置为 `unlisted`，使其不会出现在公开时间线中。

<details>
<summary>带内容警告的媒体发布的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mastodon.post
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    status: "A media toot from Home Assistant"
    visibility: unlisted
    media:
    - media_source:
        media_content_id: media-source://media_source/local/funny_meme.png
        media_content_type: image/png
      media_description: A funny meme
    content_warning: "This might not be funny enough"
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



- [获取账户](/home-assistant/actions/mastodon.get_account/)：获取 Mastodon 账户的信息。




- [更新个人资料](/home-assistant/actions/mastodon.update_profile/)：更新您的 Mastodon 个人资料信息和图片。




- [屏蔽账号](/home-assistant/actions/mastodon.mute_account/)：屏蔽一个 Mastodon 账号。




- [取消静音账户](/home-assistant/actions/mastodon.unmute_account/)：取消静音一个 Mastodon 账户。
