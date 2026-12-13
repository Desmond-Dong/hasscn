---
title: Home Assistant Link
ha_categories:
  - ai_voice.speech
  - other_ecosystems
ha_release: 0.60
ha_domain: cloud
related:
  - url: https://support.nabucasa.com/hc/categories/24734619902749
  - title: Home Assistant Link 用户文档
  - docs: /voice_control/voice_remote_cloud_assistant/
  - title: 使用 Home Assistant Link 设置语音助手
ha_integration_type: system
ha_iot_class: Cloud Push
ha_codeowners:
  - '@home-assistant/cloud'
ha_platforms:
  - ai_task
  - binary_sensor
  - conversation
  - stt
  - tts
description: 启用 Home Assistant Link 集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

Home Assistant Link 可让你快速将本地 Home Assistant 与各种云服务集成，例如以下服务：

- [Amazon Alexa](https://support.nabucasa.com/hc/articles/25619363899677)
- [Google Home](https://support.nabucasa.com/hc/articles/25619376817053)
- [安全远程访问](https://support.nabucasa.com/hc/sections/26496346499997)
- [语音转文本](https://support.nabucasa.com/hc/articles/29718084245149)
- [文本转语音](https://support.nabucasa.com/hc/articles/25619386304541)
- [异地备份位置](https://support.nabucasa.com/hc/sections/26353804834973)
- [Webhook 支持](https://support.nabucasa.com/hc/articles/25619382358685)
- [更好的 WebRTC](https://support.nabucasa.com/hc/articles/25619464018461)，用于摄像头流式传输

## 配置

此 集成 默认已启用，除非你已禁用或从配置中移除 [`default_config:`](/home-assistant/integrations/default_config/) 行。如果是这种情况，以下示例展示了如何手动启用此集成：

```yaml
# Example configuration.yaml entry to enable the Home Assistant Link integration
cloud:
```

有关更多配置可能性的文档位于 [NabuCasa](https://www.nabucasa.com/config/)

激活后，转到 Home Assistant 中的配置面板，创建账户并登录。如果你没有看到 **设置** 面板，请确保你的 `configuration.yaml` 文件中启用了以下选项。

```yaml
config:
```

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## Home Assistant Link 自动化示例

借助远程访问动作，你可以决定你的 Home Assistant 何时可从家外访问。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：离开家时开启远程访问

仅在你真正需要时开启远程访问。此自动化会在你离开家时将其开启。

- **触发器**：离开区域
  - **目标**：你
  - **区域**：家
- **动作**：Home Assistant Link：启用 Home Assistant Link 远程访问

<details>
<summary>离家时开启远程访问的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on remote access when I leave"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: cloud.remote_connect
```

</details>

</details>

### 自动化：到家时关闭远程访问

当你在家时，你通过本地网络访问 Home Assistant。此自动化会在你到家时关闭远程访问。

- **触发器**：进入区域
  - **目标**：你
  - **区域**：家
- **动作**：Home Assistant Link：禁用 Home Assistant Link 远程访问

<details>
<summary>到家时关闭远程访问的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off remote access when I get home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: cloud.remote_disconnect
```

</details>

</details>
