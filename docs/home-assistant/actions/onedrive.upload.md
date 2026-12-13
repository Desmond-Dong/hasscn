---
title: 上传文件
action: onedrive.upload
domain: onedrive
response: optional
description: 将一个或多个文件上传到 OneDrive。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - onedrive.delete
search: false
---

# 上传文件

使用此动作将 Home Assistant 中的一个或多个文件上传到您的 OneDrive，例如保存摄像头快照的副本。

文件会被上传到集成有权访问的应用程序文件夹（`Apps/Home Assistant`，有时显示为 `Apps/Graph`）。如果目标文件夹尚不存在，则会自动创建。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中上传文件：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OneDrive: Upload files**。
6. 选择要上传到的 OneDrive **Config entry**，输入要上传的 **Filenames** 以及 **Destination folder**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Config entry ID`**（必需）：要将文件上传到的 OneDrive。
- **`Filenames`**（必需）：要上传的文件的一个或多个路径。
- **`Destination folder`**（必需）：应用程序文件夹内用于上传文件的目标文件夹。如果不存在则会创建。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `onedrive.upload`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: onedrive.upload
  data:
    config_entry_id: a1bee602deade2b09bc522749bbce48e
    filename: /media/image.jpg
    destination_folder: Snapshots/2025
```

</details>

这会将单个文件上传到 `Snapshots/2025` 文件夹。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要将文件上传到的 OneDrive。
- **`filename`**（`[string, list]`，必需）：要上传的文件的一个或多个路径。路径必须位于您 `homeassistant:` 配置的 `allowlist_external_dirs` 中。支持通配符（glob 模式），因此您可以一次上传多个文件。 使用通配符时，第一个通配符之前的文件夹部分必须位于 `allowlist_external_dirs` 中。
- **`destination_folder`**（`string`，必需）：应用程序文件夹内用于上传文件的目标文件夹。 支持子文件夹，如果文件夹不存在则会创建。文件夹名称必须符合 [OneDrive 命名限制](https://support.microsoft.com/en-us/office/restrictions-and-limitations-in-onedrive-and-sharepoint-64883a5d-228e-48f5-b3d2-eb39e07630fa)（例如，不能包含 `"`, `*`, `:`, `<`, `>`, `?`, `/`, `\` 或 `|`）。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

当您提供响应变量时，该动作会返回一个 `files` 列表。每个条目描述一个已上传的文件，包含 OneDrive 为其返回的元数据，例如其 ID、名称和大小。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 上传多个文件

您可以通过传入路径列表来一次上传多个文件。

<details>
<summary>上传多个文件</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: onedrive.upload
  data:
    config_entry_id: a1bee602deade2b09bc522749bbce48e
    filename:
      - /media/image_1.jpg
      - /media/image_2.jpg
    destination_folder: Snapshots/2025
```

</details>

</details>

### 使用通配符上传文件

`filename` 选项支持通配符（glob 模式），因此您无需逐一列出即可上传多个文件：

- `*` 匹配单个文件夹层级内的任意数量字符。例如，`/media/snapshots/*.jpg` 会上传 `snapshots` 文件夹中的所有 JPG 文件。
- `**` 递归匹配文件夹。例如，`/media/snapshots/**/*.jpg` 会上传 `snapshots` 文件夹及其所有子文件夹中的所有 JPG 文件。
- `?` 匹配单个字符。
- `[` 开始一个字符范围，例如 `[0-9]`。

当通配符匹配到子文件夹中的文件时，这些子文件夹会在 OneDrive 的 `destination_folder` 中重新创建，并保留原始结构。

如果通配符模式未匹配到任何文件，该动作将失败并报错，列出没有匹配项的模式。字符 `*`、`?` 和 `[` 始终被视为通配符。

<details>
<summary>使用通配符上传文件</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: onedrive.upload
  data:
    config_entry_id: a1bee602deade2b09bc522749bbce48e
    filename: /media/snapshots/**/*.jpg
    destination_folder: Snapshots/2025
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [删除文件](/home-assistant/actions/onedrive.delete/)：从 OneDrive 删除一个或多个文件。
