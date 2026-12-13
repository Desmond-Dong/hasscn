---
title: 加载 URL
action: fully_kiosk.load_url
domain: fully_kiosk
description: 在 Fully Kiosk Browser 上加载 URL。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - fully_kiosk.set_config
  - fully_kiosk.start_application
search: false
---

# 加载 URL

此操作指示 Fully Kiosk Browser 在您的设备上打开特定的网址。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中加载 URL：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建** 以开始新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Fully Kiosk Browser: Load URL**。
6. 选择要加载 URL 的 **设备 ID**。
7. 输入要加载的 **URL**。
8. 选择 **保存**。

### 界面中的选项

- **`Device ID`**（必需）：运行 Fully Kiosk Browser 并要在其上加载 URL 的设备。
- **`URL`**（必需）：要加载的 URL。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此操作引用为 `fully_kiosk.load_url`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: fully_kiosk.load_url
  data:
    device_id: a674c90eca95eca91f6020415de07713
    url: "https://www.home-assistant.io"
```

</details>

这会在所选设备上打开 Home Assistant 网站。

### YAML 中的选项

- **`device_id`**（`string`，必需）：运行 Fully Kiosk Browser 并要在其上加载 URL 的设备。
- **`url`**（`string`，必需）：要加载的 URL。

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



- [设置配置](/home-assistant/actions/fully_kiosk.set_config/)：在 Fully Kiosk Browser 上设置一个配置参数。




- [启动应用程序](/home-assistant/actions/fully_kiosk.start_application/)：在运行 Fully Kiosk Browser 的设备上启动应用程序。
