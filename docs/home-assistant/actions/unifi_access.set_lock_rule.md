---
title: 设置门锁规则
action: unifi_access.set_lock_rule
domain: unifi_access
description: 为 UniFi Access 门禁应用临时门锁规则。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 设置门锁规则

使用此动作（action）可以在自动化或脚本中为特定的 UniFi Access 门禁应用临时门锁规则。它是对**门锁规则**（Door Lock Rule）选择实体的补充，并增加了设置规则生效时长的支持。

此动作适用于支持临时门锁规则的控制器。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置门锁规则：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **UniFi Access: Set lock rule**。
6. 选择要更新的 UniFi Access 门禁对应的**设备**。
7. 选择要应用的**规则**。
8. 可选：设置**间隔**以控制自定义规则的生效时长。
9. 选择**保存**。

此动作不支持目标。在用户界面中，您需要通过**设备**字段选择门禁，而不是选择区域、设备、实体或标签作为目标。

### 用户界面中的选项

- **`Device`**（必需）：要更新的 UniFi Access 门禁。
- **`Rule`**（必需）：要应用的门锁规则：`keep_lock`、`keep_unlock`、`custom`、`reset` 或 `lock_early`。
- **`Interval`**（可选）：`custom` 规则的生效时长，以持续时间表示。留空时默认为 10 分钟。最小值为 1 分钟，最大值为 8 小时。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `unifi_access.set_lock_rule`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: unifi_access.set_lock_rule
  data:
    device_id: 0123456789abcdef0123456789abcdef
    rule: keep_lock
```

</details>

这会使门保持锁定状态。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要更新的 UniFi Access 门禁。
- **`rule`**（`string`，必需）：要应用的门锁规则：`keep_lock`、`keep_unlock`、`custom`、`reset` 或 `lock_early`。
- **`interval`**（`string`，可选）：`custom` 规则的生效时长。使用持续时间格式，例如 "00:30:00" 表示 30 分钟。省略时默认为 10 分钟。最小值为 1 分钟， 最大值为 8 小时。

### 自动化：让门保持解锁半小时

在自动化运行时应用一条自定义规则，让门保持解锁 30 分钟。

- **触发器**：状态改变
  - **实体**：配送模式（`input_boolean.delivery_mode`）
  - **到**：打开
- **动作**：UniFi Access: Set lock rule
  - **门**：前门
  - **规则**：自定义
  - **间隔**：`00:30:00`

<details>
<summary>定时自定义门锁规则的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Unlock front door for deliveries"
  triggers:
    - trigger: state
      entity_id: input_boolean.delivery_mode
      to: "on"
  actions:
    - action: unifi_access.set_lock_rule
      data:
        device_id: 0123456789abcdef0123456789abcdef
        rule: custom
        interval:
          hours: 0
          minutes: 30
```

</details>

</details>

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
