---
title: 获取数据点
action: myuplink.get_datapoints
domain: myuplink
description: 从 myUplink 设备获取数据点。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取数据点

使用此动作从 myUplink 热泵获取数据点列表。该动作允许获取 API 输出中可用的任意数据点，无论其是否被集成过滤掉。myUplink 并未记录这些数据点的确切格式，但通常可以从该动作的输出中推断出键和值的含义。

此动作不会更改热泵上的任何设置。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取数据点列表：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索动作 **myuplink: Get datapoints** 并选择它。
6. 在 **设备** 字段中选择设备，并添加一个或多个 **数据点 ID**。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `datapoints`。
8. 选择 **保存**。

## 界面中的选项

- **`Device`**：要设置数据点的 myuplink 设备。
- **`Datapoints`**：要获取的数据点列表。要查找 ID，请下载诊断信息并找到相应的 datapoint_id。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `myuplink.get_datapoints`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: myuplink.get_datapoints
  data:
    device_id: abcde1234567890abcde1234567890ab
    datapoints:
      - datapoint_id: 80000
      - datapoint_id: 80001
  response_variable: datapoints
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要从中获取数据点的 myuplink 设备的 ID。
- **`datapoints`**（`list`，必需）：要获取的数据点列表。要查找 ID，请下载诊断信息并找到相应的 datapoint_id。

此动作不支持目标。请通过 **设备** 字段选择设备。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
