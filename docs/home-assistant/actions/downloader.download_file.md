---
title: 下载文件
action: downloader.download_file
domain: downloader
description: 将文件下载到已配置的下载位置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 下载文件

使用此动作将文件下载到为 Downloader 集成配置的位置。

下载目录必须存在，并且 Home Assistant 对其具有写入权限。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中下载文件：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择 **Downloader: Download file**。
6. 输入要下载的 URL。
7. 根据需要设置其他选项。
8. 选择 **Save**。

### 用户界面中的选项

- **`URL`**：要下载的文件的 URL。
- **`Subdirectory`**（可选）：已配置下载位置内的子目录。
- **`Filename`**（可选）：用于下载文件的文件名。
- **`Overwrite`**（可选，默认 `false`）：是否覆盖已存在的文件。
- **`Headers`**（可选，默认 `{}`）：要添加到请求中的自定义 HTTP 头。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `downloader.download_file`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: downloader.download_file
  data:
    url: "https://example.com/file.txt"
```

</details>

这会将 `file.txt` 下载到已配置的下载位置。

### YAML 中的选项

- **`url`**（`string`，必需）：要下载的文件的 URL。
- **`subdir`**（`string`，可选）：已配置下载位置内的子目录。
- **`filename`**（`string`，可选）：用于下载文件的文件名。
- **`overwrite`**（`boolean`，可选，默认 `false`）：是否覆盖已存在的文件。
- **`headers`**（`map`，可选，默认 `{}`）：要添加到请求中的自定义 HTTP 头。

此动作不支持目标（target）。

## 相关知识

- 如果配置的路径不是绝对路径，Home Assistant 会将其视为相对于配置目录的路径。
- 当下载完成时，Home Assistant 会在事件总线上发出 `downloader_download_completed` 或 `downloader_download_failed` 事件。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
