---
title: 设置 Shelly KVS 值
action: shelly.set_kvs_value
domain: shelly
description: 将一个值存储到 Shelly 设备的键值存储（Key-Value Storage）中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - shelly.get_kvs_value
search: false
---

# 设置 Shelly KVS 值

使用此操作将一个值存储到 Shelly 设备的键值存储（KVS）中。KVS 是设备上的一个小型存储空间，Shelly 脚本会在其中保存值。一个常见的用途是将值从 Home Assistant 传递给设备脚本，例如脚本在下一次运行时读取的设定值。该值可以是文本、数字、布尔值、空值、映射或列表。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置 KVS 值：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Shelly: Set Shelly KVS value**。
6. 将 **设备** 设置为 Shelly 设备，将 **键** 设置为存储该值所用的名称，并将 **值** 设置为要存储的值。
7. 选择 **保存**。

### 用户界面中的选项

- **`Device`**：要存储该值的 Shelly 设备。
- **`Key`**：存储该值所用的键的名称。
- **`Value`**：要存储的值。可以是文本、数字、布尔值、空值、映射或列表。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作写作 `shelly.set_kvs_value`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: shelly.set_kvs_value
  data:
    device_id: e4c0e031f68a8fbe08c50eda5e189a70
    key: "target_temperature"
    value: 21
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要存储该值的 Shelly 设备。
- **`key`**（`string`，必需）：存储该值所用的键的名称。
- **`value`**（`string`，必需）：要存储的值。可以是文本、数字、布尔值、空值、映射或列表。

## 了解更多

- KVS 操作仅适用于非休眠的 Shelly 第二代及更新版本的设备。
- 设置一个已存在的键会覆盖其当前值。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [获取 Shelly KVS 值](/home-assistant/actions/shelly.get_kvs_value/)：从 Shelly 设备的键值存储（Key-Value Storage）中读取一个值。
