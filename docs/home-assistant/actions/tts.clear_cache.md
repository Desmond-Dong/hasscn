---
title: 清除 TTS 缓存
action: tts.clear_cache
domain: tts
description: 移除缓存的文本转语音（text-to-speech）文件并清空内存。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - tts.speak
  - tts.say
search: false
---

# 清除 TTS 缓存

使用此动作移除缓存的文本转语音文件并清空内存中的缓存。当您想释放空间或强制重新生成消息时，这会很有用。要保留您经常使用的消息，可以只移除若干天内未使用的文件。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中清除缓存：

1. 进入 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **清除 TTS 缓存**。
6. 选择 **保存**。

### 用户界面中的选项

- **`Days unused`**（可选）：只移除这么多天内未使用的文件，范围为 1 到 3650。例如，值为 30 时会保留最近 30 天内播放过的所有消息。如果省略，则移除所有缓存文件。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `tts.clear_cache`。以下示例移除 30 天内未使用的文件：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tts.clear_cache
  data:
    days: 30
```

</details>

### YAML 中的选项

- **`days`**（`integer`，可选）：只移除这么多天内未使用的文件，范围为 1 到 3650。例如，值为 30 时会保留最近 30 天内播放过的所有消息。如果省略，则移除所有缓存文件。

## 了解更多

- 不带 `days` 时，清除缓存会同时移除已存储的文件和内存中的缓存。下次播放消息时会重新生成。更多详情，请参阅[缓存部分](/home-assistant/integrations/tts/#cache)。
- 带 `days` 时，每次从某个文件播放消息，该文件都会被计为已使用。仍在内存缓存中的消息永远不会被移除。
- Home Assistant 不会自行清除缓存。为保持缓存较小，可以在自动化中带 `days` 参数调用此动作，例如每周一次。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [语音播报](/home-assistant/actions/tts.speak/)：使用文本转语音在媒体播放器上播报消息。




- [播放 TTS 消息](/home-assistant/actions/tts.say/)：使用旧版文本转语音平台在媒体播放器上播放一条消息。
