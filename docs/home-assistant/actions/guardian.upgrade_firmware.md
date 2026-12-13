---
title: 升级固件
action: guardian.upgrade_firmware
domain: guardian
description: 升级设备固件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - guardian.pair_sensor
  - guardian.unpair_sensor
search: false
---

# 升级固件

**Elexa Guardian: 升级固件** 动作用于升级 Guardian 阀门控制器的固件。

默认情况下，阀门控制器会升级到 Guardian 发布的最新固件。如果需要安装特定的固件镜像，可以将该动作指向自定义的 URL、端口和文件名。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中升级固件：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Elexa Guardian: 升级固件**。
6. 选择要升级的 **阀门控制器**。可选地，输入自定义的 **URL**、**端口** 和 **文件名**。
7. 选择 **保存**。
此动作不支持目标。在用户界面中，系统不会提示您选择区域、实体或标签。您需要通过 **阀门控制器** 选项来选择阀门控制器。
### 用户界面中的选项

- **`Valve controller`**（必需）：要升级的阀门控制器。
- **`URL`**（可选）：托管固件镜像的服务器的 URL。如果未提供，则使用 Guardian 的最新固件。
- **`Port`**（可选）：托管固件镜像的服务器上的端口。
- **`Filename`**（可选）：服务器上固件镜像的文件名。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `guardian.upgrade_firmware`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: guardian.upgrade_firmware
  data:
    device_id: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
```

</details>

这会将所选阀门控制器升级到 Guardian 的最新固件。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要升级的阀门控制器设备的 ID。
- **`url`**（`string`，可选）：托管固件镜像的服务器的 URL。如果未提供，则使用 Guardian 的最新固件。
- **`port`**（`integer`，可选）：托管固件镜像的服务器上的端口。
- **`filename`**（`string`，可选）：服务器上固件镜像的文件名。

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



- [配对传感器](/home-assistant/actions/guardian.pair_sensor/)：将新的已配对传感器添加到阀门控制器。




- [取消配对传感器](/home-assistant/actions/guardian.unpair_sensor/)：从阀门控制器中移除已配对的传感器。
