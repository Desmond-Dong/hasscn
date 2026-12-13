---
title: 上传 AI Art Frame 图像
action: switchbot_cloud.upload_art_frame_image
domain: switchbot_cloud
description: 从网址上传图像到一个或多个 SwitchBot AI Art Frame 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
since: 2026.7
search: false
---

# 上传 AI Art Frame 图像

使用此动作可在 SwitchBot AI Art Frame 上显示新图像。你提供图像的网址，SwitchBot 云会下载图像并将其发送到画框。

你可以用它按计划轮换展示艺术作品、在有人回家时显示照片，或在自动化中将生成的图像显示在画框上。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本上传图像：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在别处调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **SwitchBot Cloud: Upload AI Art Frame image**。
6. 在 **设备** 下，选择一个或多个 AI Art Frame 设备。
7. 在 **Image URL** 中，输入要显示的图像的网址。
8. 选择 **保存**。

### 界面中的选项

- **`Devices`**：要显示图像的一个或多个 AI Art Frame 设备。
- **`Image URL`**：要上传的图像的网址。该地址必须可从互联网访问，因为 SwitchBot 云会下载该图像。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `switchbot_cloud.upload_art_frame_image`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: switchbot_cloud.upload_art_frame_image
  data:
    device_id: 1234567890abcdef1234567890abcdef
    image_url: "https://example.com/artwork.png"
```

</details>

要在多个画框上显示同一图像，请传入设备 ID 列表：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: switchbot_cloud.upload_art_frame_image
  data:
    device_id:
      - 1234567890abcdef1234567890abcdef
      - fedcba0987654321fedcba0987654321
    image_url: "https://example.com/artwork.png"
```

</details>

### YAML 中的选项

- **`device_id`**（`[string, list]`，必需）：要显示图像的 AI Art Frame 设备的 ID。要使用多个画框， 请传入设备 ID 列表。
- **`image_url`**（`string`，必需）：要上传的图像的网址。该地址必须可从互联网访问， 因为 SwitchBot 云会下载该图像。

## 须知

- SwitchBot 云会自行获取图像，因此本地 Home Assistant 地址在这里不起作用。请使用可从互联网访问的地址。
- 每次上传都会计入 SwitchBot Cloud API 请求限制。请参阅集成页面上的[重要注意事项](/home-assistant/integrations/switchbot_cloud/#important-considerations)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
