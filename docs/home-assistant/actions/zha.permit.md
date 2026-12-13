---
title: 允许入网
action: zha.permit
domain: zha
description: 打开 ZHA Zigbee 网络，以便新设备加入。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - zha.remove
search: false
---

# 允许入网

使用此动作在短时间内打开您的 Zigbee 网络，以便新设备加入。大多数情况下，您通过 UI 中的**添加设备**流程添加设备，但当您想通过自动化或脚本打开网络时（例如按下按钮时），此动作非常实用。

只有拥有管理员权限的用户才能运行此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中打开网络以允许设备加入：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当…时**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 搜索并选择 **Zigbee Home Automation: Permit**。
6. 可选：设置网络保持开放的时间以及入网详情。
7. 选择**保存**。

### UI 中的选项

- **`Duration`**（可选）：网络保持开放以允许设备加入的时长（以秒为单位）。默认为 60 秒。
- **`IEEE`**（可选）：现有路由器设备的 IEEE 地址，新设备应通过该设备加入。当您希望设备通过特定路由器加入时非常有用。
- **`Source IEEE`**（可选）：加入设备的 IEEE 地址。需与安装码一起使用。
- **`Install code`**（可选）：加入设备的安装码。需与源 IEEE 地址一起使用。
- **`QR code`**（可选）：同时包含加入设备的 IEEE 地址和安装码的二维码。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `zha.permit`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zha.permit
  data:
    duration: 120
```

</details>

这将打开网络 120 秒，允许新设备加入。

### YAML 中的选项

- **`duration`**（`integer`，可选）：网络保持开放以允许设备加入的时长（以秒为单位）。默认为 60 秒。
- **`ieee`**（`string`，可选）：现有路由器设备的 IEEE 地址，新设备应通过该设备加入。
- **`source_ieee`**（`string`，可选）：加入设备的 IEEE 地址。需与安装码一起使用。
- **`install_code`**（`string`，可选）：加入设备的安装码。需与源 IEEE 地址一起使用。
- **`qr_code`**（`string`，可选）：同时包含加入设备的 IEEE 地址和安装码的二维码。

## 了解更多

- 要加入使用安装码的设备，请提供二维码，或同时提供源 IEEE 地址和安装码。
- Aqara、Bosch、Consciot 和 Embrighten 支持二维码安装码。
- 对于日常设备配对，UI 中的**添加设备**流程是更简便的方式。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [移除](/home-assistant/actions/zha.remove/)：从 ZHA Zigbee 网络中移除一个节点。
