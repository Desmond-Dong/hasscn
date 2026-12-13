---
title: 设置锁配置
action: zwave_js.set_lock_configuration
domain: zwave_js
description: 设置 Z-Wave 锁的配置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - zwave_js.set_lock_usercode
  - zwave_js.clear_lock_usercode
search: false
---

# 设置锁配置

使用此动作设置 Z-Wave 锁的配置，例如操作类型、自动重新上锁时间和转动辅助。当您希望锁在设定时间后自动重新上锁，或想微调电机的运行方式时，此功能非常实用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置锁配置：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择要配置的锁。
6. 在该目标显示的动作中，在 **Z-Wave** 下，选择 **Set lock configuration**。
7. 设置 **Operation type** 以及您想使用的其他选项。
8. 选择 **Save**。

### UI 中的选项

- **`Operation type`**（必需）：锁的操作类型，可以是定时（timed）或持续（constant）。
- **`Lock timeout`**（可选）：锁模式超时前的秒数。仅与定时操作类型一起使用。
- **`Autorelock time`**（可选）：锁返回到已锁定状态前的秒数。仅在持续操作类型下生效。
- **`Hold and release time`**（可选）：锁舌保持缩回的秒数。
- **`Twist Assist`**（可选）：电机是否应在锁定和解锁时提供辅助。
- **`Block to Block`**（可选）：锁是否应运行电机直到遇到阻力。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `zwave_js.set_lock_configuration`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zwave_js.set_lock_configuration
  target:
    entity_id: lock.front_door
  data:
    operation_type: constant
    auto_relock_time: 30
```

</details>

### YAML 中的选项

- **`operation_type`**（`string`，必需）：锁的操作类型，可以是定时（timed）或持续（constant）。
- **`lock_timeout`**（`integer`，可选）：锁模式超时前的秒数。仅与定时操作类型一起使用。
- **`auto_relock_time`**（`integer`，可选）：锁返回到已锁定状态前的秒数。仅在持续操作类型下生效。
- **`hold_and_release_time`**（`integer`，可选）：锁舌保持缩回的秒数。
- **`twist_assist`**（`boolean`，可选，默认 `false`）：电机是否应在锁定和解锁时提供辅助。
- **`block_to_block`**（`boolean`，可选，默认 `false`）：锁是否应运行电机直到遇到阻力。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 lock 实体 运行动作。

- **实体**：一个特定的 lock 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 lock 实体。
- **区域**：某个房间或区域中的所有 lock 实体。
- **楼层**：某个楼层上的所有 lock 实体。
- **标签**：共享某个标签的所有 lock 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 lock 实体。

## 了解更多

- 锁超时与定时操作类型一起使用，自动重新上锁时间与持续操作类型一起使用。
- 并非每个锁都支持所有选项。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [设置门锁用户码](/home-assistant/actions/zwave_js.set_lock_usercode/)：在 Z-Wave 门锁的码槽中设置用户码。




- [清除锁用户代码](/home-assistant/actions/zwave_js.clear_lock_usercode/)：清除 Z-Wave 锁上某个代码槽位中的用户代码。
