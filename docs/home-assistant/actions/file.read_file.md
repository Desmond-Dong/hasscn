---
title: 读取文件
action: file.read_file
domain: file
response: required
description: 读取一个文件并在响应中返回其内容。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 读取文件

使用此动作读取 JSON 或 YAML 文件，并在响应变量中返回其解析后的内容，例如加载由另一个自动化或外部程序保存的数据。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

### 前提条件

- 您需要管理员权限才能运行此动作。
- 文件路径必须添加到 `configuration.yaml` 中的 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。

要在自动化或脚本中读取文件：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **File: Read file**。
6. 输入 **File name**，并选择与您的文件匹配的 **File encoding**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`File name`**（必需）：要读取的文件的名称。路径必须位于您允许的外部目录列表中。
- **`File encoding`**（必需）：文件的编码。选择 JSON 或 YAML。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `file.read_file`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: file.read_file
  data:
    file_name: "/config/www/myfile.json"
    file_encoding: JSON
  response_variable: file_content
```

</details>

这会读取 `myfile.json` 并将响应存储在 `file_content` 变量中。解析后的文件内容位于 `file_content.data` 中。

### YAML 中的选项

- **`file_name`**（`string`，必需）：要读取的文件的名称。路径必须位于您允许的外部目录列表中。
- **`file_encoding`**（`string`，必需）：文件的编码。选择 JSON 或 YAML。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回一个 `data` 字段，其中包含文件的解析内容。例如，读取一个包含以下 JSON 内容的文件：

```json
{
  "latitude": 32.87336,
  "longitude": -117.22743,
  "gps_accuracy": 1.2
}
```

将返回以下响应：

```yaml
data:
  latitude: 32.87336
  longitude: -117.22743
  gps_accuracy: 1.2
```

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
