---
title: 获取
action: minio.get
domain: minio
description: 从 MinIO 存储桶下载文件到本地文件系统。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - minio.put
  - minio.remove
search: false
---

# 获取

**Minio: Get** 动作从 MinIO 存储桶下载一个对象，并将其保存到本地文件系统上的文件中。

当你的设置中的其他部分需要 MinIO 中存储的文件时，这很有用，例如获取之前上传的摄像头快照或备份。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

### 前提条件

- 文件路径必须添加到 `configuration.yaml` 中的 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。

要从自动化或脚本中下载文件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在其他内容调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Minio: Get**。
6. 输入 **存储桶**、对象的 **键** 以及保存到的 **文件路径**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，不会提示你选择区域、设备、实体或标签。

### UI 中的选项

- **`Bucket`**（必需）：要从中下载的存储桶名称。
- **`Key`**（必需）：存储桶中文件的对象键。
- **`File path`**（必需）：本地文件系统上用于保存文件的路径。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `minio.get`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: minio.get
  data:
    bucket: "camera-files"
    key: "front_camera/snapshot.jpg"
    file_path: "/data/camera_files/snapshot.jpg"
```

</details>

这会将对象下载到本地文件系统上的给定路径。

### YAML 中的选项

- **`bucket`**（`string`，必需）：要从中下载的存储桶名称。
- **`key`**（`string`，必需）：存储桶中文件的对象键。
- **`file_path`**（`string`，必需）：本地文件系统上用于保存文件的路径。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在文件添加到存储桶时下载它

当 MinIO 报告某个对象已创建时，将其下载到本地文件系统。

- **触发器**：收到手动事件
  - **事件类型**：`minio`
- **动作**：Minio: Get

<details>
<summary>下载新添加对象的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Download new MinIO object"
  triggers:
    - trigger: event
      event_type: minio
  actions:
    - action: minio.get
      data:
        bucket: "{{ trigger.event.data.bucket }}"
        key: "{{ trigger.event.data.key }}"
        file_path: "/tmp/{{ trigger.event.data.key | basename }}"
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



- [上传](/home-assistant/actions/minio.put/)：将本地文件系统中的文件上传到 MinIO 存储桶。




- [移除](/home-assistant/actions/minio.remove/)：从 MinIO 存储桶中删除文件。
