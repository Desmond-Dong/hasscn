---
title: 更新实体
action: homeassistant.update_entity
domain: homeassistant
description: 强制一个或多个实体立即刷新其数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - homeassistant.reload_config_entry
search: false
---

# 更新实体

使用此动作可强制一个或多个实体立即刷新其数据，而无需等待下一次计划更新。常见用法是从仅每隔几分钟轮询一次的传感器获取最新读数，例如在自动化读取其值之前。

此动作只是请求实体现在更新。它不会改变实体自行更新的频率。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本更新实体：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Core Integration: Update entity**。
6. 在 **要更新的实体** 下，选择一个或多个要刷新的实体。
7. 选择 **保存**。

### UI 中的选项

- **`Entities to update`**：一个或多个要立即刷新的实体。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，请将此动作称为 `homeassistant.update_entity`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homeassistant.update_entity
  data:
    entity_id:
      - sensor.outdoor_temperature
      - sensor.living_room_humidity
```

</details>

### YAML 中的选项

- **`entity_id`**（`list`，必需）：一个或多个要立即刷新的实体。

## 此动作对轮询实体和推送实体的工作方式

每个实体都由某个集成提供，而由该集成决定实体如何获取其数据。
轮询实体获取数据，是因为集成定期向设备或服务请求数据。推送实体则在设备或服务发送数据时获取其数据。
此动作请求实体所属的集成立即更新它，因此当该实体支持按需更新时它就有效，这在轮询实体中很常见。某些集成同时支持推送更新和按需轮询。
实体能否刷新取决于集成的实现，而不仅仅取决于它是否接收推送数据。

要了解你的实体是轮询还是推送数据，请[查看实体如何获取其数据](/home-assistant/common-tasks/general/#checking-how-an-entity-gets-its-data)。

如果你对不进行轮询的实体使用此动作，具体会发生什么取决于其集成的构建方式，可能是以下情况之一：

- 什么也不发生。该实体会忽略该请求。
- Home Assistant 会向日志写入错误，且该实体不会被刷新。

在这两种情况下，动作本身不会失败，你选择的其他实体仍会更新。

## 须知

- 此动作请求立即更新。实体的正常更新计划保持不变。
- 仅对 Home Assistant 轮询 的实体使用此动作。有关详细信息，请参阅[此动作对轮询实体和推送实体的工作方式](#how-this-action-works-for-polled-and-pushed-entities)。
- 要按你自己的计划刷新轮询实体，请参阅[定义自定义轮询间隔](/home-assistant/common-tasks/general/#defining-a-custom-polling-interval)。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [重新加载配置条目](/home-assistant/actions/homeassistant.reload_config_entry/)：在不重启 Home Assistant 的情况下重新加载集成的配置条目。
