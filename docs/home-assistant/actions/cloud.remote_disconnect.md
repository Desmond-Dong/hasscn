---
title: 禁用 Home Assistant Link 远程访问
action: cloud.remote_disconnect
domain: cloud
description: 关闭通过 Home Assistant Link 对您的 Home Assistant 的远程访问。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - cloud.remote_connect
search: false
---

# 禁用 Home Assistant Link 远程访问

使用此动作可以关闭通过 Home Assistant Link 的远程访问。关闭远程访问后，您将无法再通过 Nabu Casa URL 从家庭网络之外访问您的 Home Assistant。其他 Home Assistant Link 功能（如语音助手和备份）仍可正常使用。

这与 [![Open **设置** > **Home Assistant Link** in your Home Assistant instance.](https://my.home-assistant.io/badges/link.svg)](https://my.home-assistant.io/redirect/link/) > **远程访问** 下 **远程连接** 卡片上的开关作用相同。该设置会被保留，重启后依然有效。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

在自动化或脚本中禁用远程访问：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Home Assistant Link: Disable Home Assistant Link remote access**。
6. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `cloud.remote_disconnect`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: cloud.remote_disconnect
```

</details>

### YAML 中的选项

此动作在 YAML 中没有其他选项。

## 了解更多

- 您需要登录 [Home Assistant Link](/home-assistant/integrations/cloud/) 才能使用远程访问。
- 只有管理员才能运行此动作。
- 如果您在外出时运行此动作，远程访问会立即失效。若要之后能够远程重新开启，请先在 **远程访问** 下启用 **允许远程激活远程访问**。
- 要重新开启远程访问，请使用 [启用 Home Assistant Link 远程访问](/home-assistant/actions/cloud.remote_connect/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：到家时关闭远程访问

当您在家时，您通过本地网络访问 Home Assistant。此自动化会在您到家时关闭远程访问。

- **触发器**：进入地理区域（zone）
  - **目标**：您
  - **地理区域**：家
- **动作**：Home Assistant Link: Disable Home Assistant Link remote access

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

### 自动化：夜间关闭远程访问

每天午夜关闭远程访问。可与早上重新开启远程访问的自动化配合使用。

- **触发器**：时间
  - **时间**：00:00
- **动作**：Home Assistant Link: Disable Home Assistant Link remote access

<details>
<summary>夜间关闭远程访问的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off remote access at night"
  triggers:
    - trigger: time
      at: "00:00:00"
  actions:
    - action: cloud.remote_disconnect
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



- [启用 Home Assistant Link 远程访问](/home-assistant/actions/cloud.remote_connect/)：通过 Home Assistant Link 开启对 Home Assistant 的远程访问。
