---
title: Alpha Bidet Infrared
ha_release: 2026.11
ha_domain: alpha_bidet_infrared
ha_integration_type: device
ha_category:
  - Health & wellbeing
ha_iot_class: Assumed State
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@eseverson'
ha_platforms:
  - button
  - select
description: 通过红外发射器控制 Alpha Bidet 智能马桶盖的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Alpha Bidet Infrared

**Alpha Bidet Infrared** 集成 集成允许您使用之前在 Home Assistant 中配置的任意红外发射器来控制 Alpha Bidet 智能马桶盖。它发送的红外命令与智能马桶盖的无线遥控器相同。

由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到智能马桶盖，但没有反馈通道来确认当前状态。因此该集成使用假定状态，并在重启后恢复其最后发送的水温和座圈温度。

## 集成的使用方式

设置完成后，您可以从 Home Assistant 启动和停止清洗、运行烘干、调节水压、烘干温度和喷嘴位置，以及设置水温和座圈温度。例如，您可以使用自动化在浴室门关闭时启动预清洗、在夜间关闭座圈加热，或将清洗按钮添加到仪表盘。

## 支持的设备

该集成支持以下 Alpha Bidet 型号：

- JX2

JX2 的座圈形状和颜色变体（EW、EB、RW 和 RB 后缀）使用相同的遥控器，可与 JX2 选项配合使用。红外命令是从 JX2 自带的遥控器采集的，因此在其他 Alpha Bidet 型号的代码经过验证之前，不会列出这些型号。如果您希望支持其他型号，请[在 infrared-protocols 仓库中提交 issue](https://github.com/home-assistant-libs/infrared-protocols/issues)，并附上从您的遥控器采集的红外信号。

## 前提条件

此集成需要一个已在 Home Assistant 中设置完成、并提供 [红外](/home-assistant/integrations/infrared/) 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 [红外遥控适配器](/home-assistant/connectivity/infrared/#infrared-remote-adapters)。

例如，您可以使用带有红外 LED 的 ESPHome 设备，将其对准您的智能马桶盖。

## 配置

要将 Alpha Bidet Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=alpha_bidet_infrared)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=alpha_bidet_infrared) 按钮。

- 搜索 **Alpha Bidet Infrared** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Infrared transmitter`**：用于发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已配置红外发射器的实体。每个红外发射器可以控制一个智能马桶盖。
- **`Bidet model`**：要控制的 Alpha Bidet 型号，它决定了集成使用的红外命令集。

## 重新配置集成

如果您更换了红外发射器，或者希望由另一个发射器控制智能马桶盖，您可以在不删除并重新添加集成的情况下更新设备。

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 找到 **Alpha Bidet Infrared** 集成并选择它。
3. 在要更改的智能马桶盖旁边，选择三个点 [mdi:dots-vertical] 菜单并选择 **Reconfigure**。
4. 选择新的红外发射器并选择 **Submit**。

适用与设置时相同的规则：每个红外发射器只能控制一个智能马桶盖。更换发射器会保留智能马桶盖的实体及其实体 ID，因此您的仪表盘和自动化可以继续正常工作。智能马桶盖型号无法更改。要切换型号，请[移除集成](#removing-the-integration)并重新添加。

## 支持的功能

**Alpha Bidet Infrared** 集成为每个智能马桶盖创建一个设备，包含以下实体。

### 按钮

每个按钮发送遥控器上某个按键的代码：

- **Rear**：与 **REAR** 键相同，用于启动后部清洗。
- **Front**：与 **FRONT** 键相同，用于启动前部清洗。
- **Dry**：与 **DRY** 键相同，用于启动烘干。
- **Wash and dry**：与 **WASH+DRY** 键相同。
- **Easy wash**：与 **EASY WASH** 键相同。
- **Stop**：与 **STOP** 键相同。
- **Stop (hold)**：与长按 **STOP** 键约 3 秒相同。遥控器会为此发送一个单独的代码，因此它是一个独立的按钮。
- **Water/dry up** 和 **Water/dry down**：与 **HI** 和 **LO** 键相同。在清洗过程中，它们用于升高或降低水压；在烘干过程中，它们用于升高或降低烘干温度。
- **Nozzle up** 和 **Nozzle down**：将喷嘴向任一方向移动一个位置。

### 选择器

- **Water temperature**：将清洗水温设置为 **Off**、**Low**、**Medium** 或 **High**。
- **Seat temperature**：将座圈温度设置为 **Off**、**Low**、**Medium** 或 **High**。

遥控器以绝对档位发送这些温度，因此选择某个选项会直接将智能马桶盖设置为该档位，无论之前是什么档位。

## Alpha Bidet Infrared 自动化示例

按钮和选择器可以像任何其他实体一样在自动化中使用。以下是一些入门示例。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：浴室门关闭时进行预清洗

只要有人关闭浴室门就立即启动预清洗，这样在使用时马桶便已准备就绪。

- **触发器**：状态
  - **实体**：浴室门传感器（`binary_sensor.bathroom_door`）
  - **从**：`on`
  - **到**：`off`
- **动作**：按下按钮
  - **目标**：Alpha Bidet JX2 Stop (hold)（`button.alpha_bidet_jx2_stop_hold`）

<details>
<summary>关门时预洗的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Pre-wash the bidet when the bathroom door closes"
  triggers:
    - trigger: state
      entity_id: binary_sensor.bathroom_door
      from: "on"
      to: "off"
  actions:
    - action: button.press
      target:
        entity_id: button.alpha_bidet_jx2_stop_hold
```

</details>

</details>

### 自动化：夜间关闭座圈加热

通过在夜间关闭座圈加热并在早上重新开启来节省电力。

- **触发器**：时间
  - **At**：`23:00:00`，触发器 ID 为 `night`
  - **At**：`06:00:00`，触发器 ID 为 `morning`
- **动作**：选择选项
  - **目标**：Alpha Bidet JX2 Seat temperature（`select.alpha_bidet_jx2_seat_temperature`）
  - **选项**：`night` 触发器使用 `off`，`morning` 触发器使用 `medium`

<details>
<summary>夜间关闭座椅加热的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Bidet seat heating off overnight"
  triggers:
    - trigger: time
      at: "23:00:00"
      id: night
    - trigger: time
      at: "06:00:00"
      id: morning
  actions:
    - action: select.select_option
      target:
        entity_id: select.alpha_bidet_jx2_seat_temperature
      data:
        option: "{{ 'off' if trigger.id == 'night' else 'medium' }}"
```

</details>

</details>

## 已知限制

### 假定状态

该集成使用假定状态，这意味着 Home Assistant 无法读取智能马桶盖的实际状态。水温和座圈温度选择器显示的是 Home Assistant 最后发送的档位。

使用物理遥控器或智能马桶盖控制面板所做的更改不会被跟踪，因此选择器可能会与智能马桶盖的实际设置产生偏差。重新选择某个选项可以使它们重新同步。

### 相对调节

水压、烘干温度和喷嘴位置只能逐级升高或降低，因为遥控器将这些按键作为相对步进发送。Home Assistant 无法将它们设置为特定档位，也无法判断当前处于哪个档位。

### 不支持的控制

仅在智能马桶盖控制面板上提供的功能，如电源、夜灯、节能、静音模式和喷嘴清洁，没有红外代码，无法控制。

### 红外传输

红外发射器需要与智能马桶盖的接收器保持清晰的视线。被阻挡或丢失的命令不会被报告。

## 移除集成

此集成遵循标准的集成移除流程。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。
