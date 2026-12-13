---
title: 需要重启
trigger: homeassistant.restart_required
domain: homeassistant
description: 当 Home Assistant 需要重启以应用已安装的更新或更改的设置时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - homeassistant.host_reboot_required
search: false
---

# 需要重启

当 Home Assistant 开始需要重启时，**需要重启**触发器就会触发，例如在您安装了自定义集成的更新之后，或更改了仅在重启后才会生效的设置之后。

使用它可以在不打开 Home Assistant 的情况下获知这一情况，例如向您的手机发送通知，以便您在合适的时间进行重启。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当…时**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**需要重启**。
5. 选择**保存**。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `homeassistant.restart_required`。它没有任何选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: homeassistant.restart_required
```

</details>

在模板中，`trigger.sources` 保存了触发器触发时请求重启的集成。

## 触发器变量

当触发器响应时，`trigger` 变量包含以下数据：

- `trigger.sources`：请求重启的集成列表，按其域名以字母顺序排列。

有关所有触发器都包含的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)。

## 谨记

- 触发器只触发一次，即第一个集成请求重启时。之后其他集成再请求重启不会再次触发，因为重启已经处于待处理状态。
- 重启会一直保持待处理状态，直到 Home Assistant 重启。没有其他操作可以清除它。
- 如果在自动化开启时重启已经处于待处理状态，触发器不会为此触发。要检查是否有待处理的重启，请使用[需要重启](/home-assistant/conditions/homeassistant.restart_required/)条件。
- 如果主机需要重启（reboot），请使用[主机重启请求](/home-assistant/triggers/homeassistant.host_reboot_required/)触发器。重启主机也会重启 Home Assistant。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

对于此触发器，没有可以更改的目标实体。要测试它，请安装一个需要重启的更新，或者在构建自动化的其余部分时，临时切换到一个您可以控制的触发器。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：需要重启时通知

当 Home Assistant 需要重启时，发送一条包含请求重启的集成的通知。

- **触发器**：需要重启
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

<details>
<summary>系统重启通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when a restart is needed"
  triggers:
    - trigger: homeassistant.restart_required
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Home Assistant needs a restart for: {{ trigger.sources | join(', ') }}"
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::




## 相关触发器

探索相关触发器：



- [需要重启主机](/home-assistant/triggers/homeassistant.host_reboot_required/)：当主机需要重启以应用已安装的更新或更改的设置时触发。
