---
title: 转储 HAP 配置
action: homematicip_cloud.dump_hap_config
domain: homematicip_cloud
description: 转储 Homematic IP 接入点的配置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - homematicip_cloud.set_active_climate_profile
  - homematicip_cloud.set_home_cooling_mode
search: false
---

# 转储 HAP 配置

**HomematicIP Cloud：转储 HAP 配置** 动作会将你的 Homematic IP 接入点的配置写入文件。当你需要原始配置进行故障排查或开发时，这会很有帮助。

此动作仅对 Home Assistant 管理员可用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要通过自动化或脚本转储接入点配置：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HomematicIP Cloud：转储 HAP 配置**。
6. 可选：设置 **配置输出路径**、**配置输出文件前缀**，以及是否 **匿名化** 配置。
7. 选择 **保存**。

此动作不支持目标。在界面中，系统不会提示你选择区域、设备、实体或标签。

### 界面中的选项

- **`Config output path`**（可选）：存储配置的路径。默认为你的 Home Assistant 配置目录。
- **`Config output file prefix`**（可选）：配置文件的名称。接入点的序列化全球贸易项目编号（Serialized Global Trade Item Number，SGTIN）始终会附加在末尾。
- **`Anonymize`**（可选）：开启以匿名化配置。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `homematicip_cloud.dump_hap_config`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homematicip_cloud.dump_hap_config
  data:
    config_output_path: "/config"
    anonymize: true
```

</details>

这会将匿名化的配置转储到你的 Home Assistant 配置目录。

### YAML 中的选项

- **`config_output_path`**（`string`，可选）：存储配置的路径。默认为你的 Home Assistant 配置目录。
- **`config_output_file_prefix`**（`string`，可选，默认 `hmip-config`）：配置文件的名称。接入点的序列化全球贸易项目编号（Serialized Global Trade Item Number，SGTIN）始终会附加在末尾。
- **`anonymize`**（`boolean`，可选，默认 `true`）：开启以匿名化配置。

## 须知

- 如果你想分享配置以便进行故障排查，优先使用集成页面上的 **下载诊断信息** 选项，它会为你匿名化敏感信息。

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



- [设置当前使用的气候配置文件](/home-assistant/actions/homematicip_cloud.set_active_climate_profile/)：设置当前使用的气候配置文件索引。




- [设置家庭制冷模式](/home-assistant/actions/homematicip_cloud.set_home_cooling_mode/)：为整个家庭设置制热或制冷模式。
