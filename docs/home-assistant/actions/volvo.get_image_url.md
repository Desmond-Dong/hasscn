---
title: 获取图片 URL
action: volvo.get_image_url
domain: volvo
response: required
description: 获取一个或多个车辆专属图片的 URL。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取图片 URL

**Volvo: Get image URL**（获取图片 URL）动作可从特定角度获取您车辆图片的 URL。您可以一次性请求所有可用图片，也可以选择一个或多个特定角度。

此动作会返回[响应数据](#response-data)，并且不会对您的车辆进行任何更改。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取图片 URL：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create**（创建）以新建一个。
3. 如果您正在设置新的自动化，请在 **When**（当）部分添加触发器。脚本不需要触发器。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 在搜索框中搜索并选择 **Volvo: Get image URL**。
6. 选择您想要获取图片的车辆对应的 **Entry**（条目）。
7. 可选：在 **Images**（图片）中选择一个或多个图片角度。留空则获取所有图片。
8. 选择 **Save**（保存）。

### 用户界面中的选项

- **`Entry`**（必需）：要获取图片的车辆。
- **`Images`**（可选）：要获取的图片角度。留空则获取所有图片。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `volvo.get_image_url`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: volvo.get_image_url
  data:
    entry: 01JVJ0RA387MWA938VE8HGXBMJ
    images:
      - exterior_front
      - interior
  response_variable: vehicle_images
```

</details>

这会获取车头外部和车内图片的 URL，并将响应存储在 `vehicle_images` 变量中。

### YAML 中的选项

- **`entry`**（`string`，必需）：要获取图片的车辆。
- **`images`**（`list`，可选）：要获取的图片角度。留空则获取所有图片。可从以下选项中选择一个或多个： `exterior_back`、`exterior_back_left`、`exterior_back_right`、 `exterior_front`、`exterior_front_left`、`exterior_front_right`、 `exterior_side_left`、`exterior_side_right` 或 `interior`。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回一个包含 `images` 列表的响应。每个条目描述一张您的车辆可用的图片：

- `type`：图片的角度，例如 `exterior_front`。
- `url`：可获取该图片的 URL。

仅返回您的车辆实际存在的图片，因此列表可能比您请求的角度数量要短。

```yaml
images:
  - type: "exterior_front"
    url: "https://www.example.com/vehicle/exterior_front.png"
  - type: "interior"
    url: "https://www.example.com/vehicle/interior.png"
```

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
