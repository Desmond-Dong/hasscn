---
title: 获取图片 URL
action: skoda.get_image_url
domain: skoda
response: required
description: 获取车辆渲染图片的 URL。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取图片 URL

**Škoda: Get image URL**（获取图片 URL）动作会获取您的车辆渲染图片的 URL。

此动作会返回[响应数据](#response-data)，并且不会对您的车辆进行任何更改。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取图片 URL：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create**（创建）来新建一个。
3. 如果您正在设置新的自动化，请在 **When**（当）部分添加一个触发器。脚本不需要触发器。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 在搜索框中搜索并选择 **Škoda: Get image URL**。
6. 选择您想要获取图片的 **Vehicle**（车辆）。
7. 在 **Response variable**（响应变量）字段中，输入一个名称来存储结果，例如 `vehicle_image`。
8. 选择 **Save**（保存）。

### 用户界面中的选项

- **`Vehicle`**（必需）：要获取其渲染图片 URL 的车辆。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `skoda.get_image_url`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: skoda.get_image_url
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
  response_variable: vehicle_image
```

</details>

这会获取车辆的渲染图片 URL，并将响应存储在 `vehicle_image` 变量中。

将 `YOUR_CONFIG_ENTRY_ID` 替换为您车辆的配置条目 ID。要找到它，请在用户界面的动作编辑器中选择该车辆，然后切换到 YAML 模式。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要获取其渲染图片 URL 的车辆的配置条目 ID。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回一个包含 `url` 的响应，渲染图片可以从该 URL 获取。

```yaml
url: "https://www.example.com/vehicle/render.png"
```

如果来自 Škoda API 的最新车辆数据不包含渲染图片，该动作将失败并报错。如果车辆的集成条目未加载，该动作也会失败。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
