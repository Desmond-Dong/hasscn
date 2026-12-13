---
title: Input boolean
ha_release: 0.11
ha_domain: input_boolean
ha_integration_type: helper
ha_category:
  - Store a value
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 关于如何在 Home Assistant 中使用开关（input boolean）辅助元素的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**开关（Input boolean）**集成 集成允许您创建一个开关型 辅助元素：一个存储您可以自行设置的开或关 状态 的实体。由于该值不与物理设备绑定，您可以将其用作自动化、脚本和仪表盘的可调节开关。例如，您可以创建一个开关辅助元素来启用或禁用一组自动化，标记访客模式为激活状态，或者跟踪您是否正在度假。

在仪表盘上，开关辅助元素显示为一个可以打开或关闭的开关。每次值发生变化时，Home Assistant 都会记录一个新状态，您可以将其用作自动化中的触发器或 条件。您的自动化和脚本也可以更改该值，这使得开关辅助元素成为在用户界面和自动化之间共享设置的一种便捷方式。

## 配置

1. 前往 [![Open **Settings** > **Devices & services** > **Helpers** in your Home Assistant instance.](https://my.home-assistant.io/badges/helpers.svg)](https://my.home-assistant.io/redirect/helpers/)，然后选择 **Create helper**。
2. 选择 **[![Open Toggle in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=input_boolean)**。
3. 输入 **Name**，并根据需要选择一个 **Icon**。
4. 可选：要选择 Home Assistant 启动时开关的状态，请展开 **More options**。在 **Each time Home Assistant starts** 下，选择以下选项之一：
   - **Restore previous state**：开关保持 Home Assistant 停止前的状态。这是默认选项。
   - **Turn on**：Home Assistant 启动后开关始终为开。
   - **Turn off**：Home Assistant 启动后开关始终为关。

   更改此选项不会更改开关的当前状态。它仅在下次 Home Assistant 启动时生效。
5. 选择 **Create**。

开关（input boolean）也可以通过 `configuration.yaml` 文件进行配置：

```yaml
input_boolean:
    description: 输入项的别名。允许多个条目。
    required: true
    type: map
    keys:
      name:
        description: 输入项的友好名称。
        required: false
        type: string
      initial:
        description: Home Assistant 启动时的初始值。
        required: false
        type: boolean
        default: 如果可用，则恢复之前的值
      icon:
        description: 在前端中显示在输入元素前面的图标。
        required: false
        type: icon
```

```yaml
# Example configuration.yaml entry
input_boolean:
  notify_home:
    name: Notify when someone arrives home
    icon: mdi:car
```

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 恢复状态

默认情况下，开关辅助元素会恢复 Home Assistant 停止前的状态。如果没有可恢复的状态，开关将以关闭状态启动。

要始终以相同状态启动，请将 **Each time Home Assistant starts** 设置为 **Turn on** 或 **Turn off**，如[配置](#configuration)中所述。要为现有的开关辅助元素更改此设置，请前往 [![Open **Settings** > **Devices & services** > **Helpers** in your Home Assistant instance.](https://my.home-assistant.io/badges/helpers.svg)](https://my.home-assistant.io/redirect/helpers/) 并选择该开关辅助元素。选择 **Settings** [mdi:cog-outline]，然后展开 **More options**。在 YAML 中，使用 `initial` 选项。

## 自动化示例

下面是一个使用上述 `input_boolean` 的自动化示例。只有当 `input_boolean` 处于开启状态时，才会执行此动作。

```yaml
automation:
  alias: "Arriving home"
  triggers:
    - trigger: state
      entity_id: binary_sensor.motion_garage
      to: "on"
  conditions:
    - condition: state
      entity_id: input_boolean.notify_home
      state: "on"
  actions:
    - action: notify.pushbullet
      data:
        title: ""
        message: "Honey, I'm home!"
```

您还可以在自动化动作中使用 `input_boolean.turn_on`、`input_boolean.turn_off` 或 `input_boolean.toggle` 来设置或更改 `input_boolean` 的状态。

```yaml
action: input_boolean.turn_on
target:
  entity_id: input_boolean.notify_home
```

## 故障排除

### 用户界面中缺少开关辅助元素选项

#### 症状

当您前往 [![Open **Settings** > **Devices & services** > **Helpers** in your Home Assistant instance.](https://my.home-assistant.io/badges/helpers.svg)](https://my.home-assistant.io/redirect/helpers/) 添加辅助元素时，列表中没有 **Toggle** 选项。

#### 说明

当启用了 [`default_config:`](/home-assistant/integrations/default_config/)（这是默认设置），或者您在 `configuration.yaml` 中手动配置了 `input_boolean:` 时，开关辅助元素才可用。如果您移除了 `default_config:` 且尚未配置 `input_boolean:`，则该选项将不再可用。

#### 解决方法

1. 将 `input_boolean:` 添加到您的 `configuration.yaml` 中。
2. 重启 Home Assistant。
3. 重启后，从用户界面创建您的开关辅助元素。
