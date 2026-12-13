---
title: Flic (legacy)
ha_release: 0.35
ha_domain: flic
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Buttons & remotes
ha_iot_class: Local Push
ha_quality_scale: legacy
ha_platforms:
  - binary_sensor
description: 如何在 Home Assistant 中集成 flic 按钮的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Flic** 集成 允许你接收来自 [flic](https://flic.io) 智能按钮的点击事件。

该 集成 不会直接与按钮交互，*而是与一个管理这些按钮的 flic 服务通信*。该服务可以运行在与 Home Assistant 相同的实例上，也可以运行在任何可访问的机器上。

## 动作设置

如果你使用的是 Home Assistant Operating System，可以通过从 [pschmitt 的仓库](https://github.com/pschmitt/home-assistant-addons) [安装](/home-assistant/common-tasks/os/apps/#adding-an-app-repository) Home Assistant flicd 加载项，在本地运行该服务。

有关如何手动安装该服务的说明，请访问该服务的 GitHub 仓库：[Linux](https://github.com/50ButtonsEach/fliclib-linux-hci)、[macOS](https://github.com/50ButtonsEach/flic-service-osx) 或 [Windows](https://github.com/50ButtonsEach/fliclib-windows)。

## 配置

要在你的安装中使用 flic 按钮，请将以下内容添加到你的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: flic
```

```yaml
host:
  description: flic 服务服务器的 IP 或主机名。
  required: false
  type: string
  default: localhost
port:
  description: flic 服务的端口。
  required: false
  type: integer
  default: 5551
discovery:
  description: 如果为 `true`，则该集成会持续扫描新按钮。
  required: false
  type: boolean
  default: true
ignored_click_types:
  description: 点击类型列表，这些点击类型的发生不应触发 `flic_click` 事件。点击类型包括 `single`、`double` 和 `hold`。
  required: false
  type: list
timeout:
  description: 事件在按钮上本地排队的最长时间（秒），超过该时间后事件将被丢弃。
  required: false
  type: integer
  default: 3
```

## 发现

如果启用了发现，你可以按住新按钮至少 7 秒来添加它。该按钮将与 flic 服务配对，并被添加到 Home Assistant。否则，你必须手动将其与 flic 服务配对。Home Assistant 平台不会扫描新按钮，只会连接已配对的按钮。

## 超时

当 flic 按钮在与 flic 服务断开连接的状态下被触发时，它会将所有事件排队，并尽快尝试连接并传输它们。timeout 变量可用于在动作与 Home Assistant 中的通知之间相隔太久时阻止事件触发。

## 事件

flic 集成会在总线上触发 `flic_click` 事件。你可以捕获这些事件，并在自动化脚本中像这样响应它们：

```yaml
# Example configuration.yaml automation entry
automation:
  - alias: "Turn on lights in the living room when flic is pressed once"
    triggers:
      - trigger: event
        event_type: flic_click
        event_data:
          button_name: flic_81e4ac74b6d2
          click_type: single
    actions:
      - action: homeassistant.turn_on
        target:
          entity_id: light.living_room
```

事件数据：

- **button_name**：触发该事件的按钮名称。
- **button_address**：触发该事件的按钮的蓝牙地址。
- **click_type**：点击类型。可能的值有 `single`、`double` 和 `hold`。
- **queued_time**：该事件在按钮上排队的时间，单位为秒。

为了帮助检测和调试 flic 按钮点击，你可以使用这个自动化：它在每个按钮的每种点击类型上发送通知。此示例使用 [HTML5 推送通知平台](/home-assistant/integrations/html5)。有关设置通知的更多信息，请访问[通知集成页面](/home-assistant/integrations/notify/)。

```yaml
automation:
  - alias: "FLIC Html5 notify on every click"
    triggers:
      - trigger: event
        event_type: flic_click
    actions:
      - action: notify.html5
        data:
          title: "flic click"
          message: "flic {{ trigger.event.data.button_name }} was {{ trigger.event.data.click_type }} clicked"
```

### 忽略点击类型

在某些场景下，将某种特定的点击类型排除在触发点击事件之外可能是有意义的。例如，在忽略双击时，快速按两次按钮会产生两个 `single` 点击事件，而不是一个 `double` 点击事件。这对于需要快速点击的应用非常有用。
