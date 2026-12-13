---
title: SilverCrest 红外
ha_release: 2026.11
ha_iot_class: Assumed State
ha_codeowners:
  - '@tr4nt0r'
ha_domain: silvercrest_infrared
ha_integration_type: device
ha_categories:
  - climate.fans_ventilation
ha_config_flow: true
ha_platforms:
  - button
  - diagnostics
  - event
ha_quality_scale: silver
ha_category:
  - Fans & ventilation
description: 通过红外发射器控制 SilverCrest 红外设备的集成，并可在自动化中使用红外接收器接收其遥控器的信号。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# SilverCrest 红外

**SilverCrest 红外** 集成 让你可以使用之前在 Home Assistant 中配置的任何红外发射器来控制 SilverCrest 红外设备。配合红外接收器，你还可以使用设备的遥控器来触发自动化。[SilverCrest](https://my-silvercrest.com) 是 Lidl 旗下家用电器和消费电子产品的品牌。产品范围包括厨房电器、电子产品以及智能家居设备。

由于该集成通过红外通信，它以单向、"发送即忘"的方式工作：命令会发送到设备，但没有反馈通道来确认其当前状态。因此，该集成使用假定状态（assumed state）。

## 集成的使用方式

设置完成后，你可以使用创建的实体（entity）从 Home Assistant 控制 SilverCrest 设备。可以用它们打开或关闭设备，或控制其他功能。配合红外接收器，你还可以使用风扇遥控器上的按钮来启动自动化，例如在打开风扇时打开一盏灯。

## 支持的设备

支持以下 SilverCrest 红外设备：

- Portable air cooler SML 330 A1
- Pedestal fan SSVF 45 A1
- Pedestal fan SSVF 45 B1
- Pedestal fan SSVF 45 C1
- Misting pedestal fan SSVS 85 A1
- Misting pedestal fan SSVS 85 B2
- Tower fan STVD 45 A1
- Tower fan STVL 50 B1
- Tower fan STVL 50 C1
- Pedestal fan SV 60 A1
- Pedestal fan SV 60 A2

## 不支持的设备

本集成仅支持通过红外（IR）控制的设备。不支持通过蓝牙和 Wi-Fi 控制的设备。

其他红外控制的设备如果使用兼容的红外命令，也可能可以工作。但是，这些设备尚未经过测试，某些功能或按钮可能不受支持。

### 为更多设备贡献支持

如果你拥有一个不受支持的红外控制设备，你可以通过捕获其红外代码并提交[功能请求](https://github.com/orgs/home-assistant/discussions)来帮助扩展该集成。

提交请求时，请附上设备型号和捕获的红外代码，以及有关其可用功能的任何相关细节。

## 前提条件

此集成需要一个已在 Home Assistant 中设置完成、并提供 [红外](/home-assistant/integrations/infrared/) 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 [红外遥控适配器](/home-assistant/connectivity/infrared/#infrared-remote-adapters)。

例如，你可以使用一个 ESPHome 设备，将其红外 LED 对准你的
- 例如，你可以使用一个 ESPHome 设备，将其红外 LED 对准你的 SilverCrest 设备。
- 要在自动化中使用遥控器，该设备还需要一个红外接收器。

## 配置

要将 SilverCrest 红外 device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=silvercrest_infrared)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=silvercrest_infrared) 按钮。

- 搜索 **SilverCrest 红外** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

选择与你的遥控器匹配的设备类型，然后选择一个红外发射器、一个红外接收器，或两者都选。至少需要其中一个。以后要添加或更改发射器或接收器，请重新配置该集成。

- **`Device type`**：要控制的 SilverCrest 设备类型。
- **`Infrared emitter`**：用于向设备发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的实体，且该集成已使用红外发射器完成设置。只有在你选择了发射器时才会创建按钮实体。
- **`Infrared receiver`**：用于接收遥控器命令的红外接收器实体。这必须是由硬件集成（如 ESPHome）提供的实体，且该集成已使用红外接收器完成设置。只有在你选择了接收器时才会创建事件实体。

## 支持的功能

**SilverCrest** 集成提供以下实体。

### 按钮

- **Power（电源）**
  - **描述**：打开或关闭风扇。
  - **适用范围**：所有支持的风扇。

- **Speed（风速）**
  - **描述**：循环切换可用的风速设置。
  - **适用范围**：所有支持的风扇。

- **Timer（定时）**
  - **描述**：循环切换可用的定时设置和关闭选项。
  - **适用范围**：所有支持的风扇。

- **Oscillation（摆头）**
  - **描述**：切换风扇的摆头功能。
  - **适用范围**：所有支持的风扇。

- **Mode（模式）**
  - **描述**：循环切换可用的风扇模式，如 Sleep（睡眠）和 Nature（自然风），以及关闭选项（如果支持）。
  - **适用范围**：落地扇、塔扇和空调扇。

- **Mist（喷雾）**
  - **描述**：切换喷雾功能。
  - **适用范围**：喷雾落地扇。

### 事件

配置了红外接收器后会创建一个事件实体。每次接收到遥控器命令时它都会触发一个事件，因此你可以使用遥控器在 Home Assistant 中触发自动化。

- **Received command（接收到的命令）**
  - **描述**：当红外接收器成功解码来自遥控器的命令时触发。事件类型对应遥控器上按下的按钮。
  - **事件类型**：
    - Power（电源）(`power`)
    - Speed（风速）(`speed`)
    - Timer（定时）(`timer`)
    - Oscillation（摆头）(`osc`)
    - Mode（模式）(`mode`)
  - **备注**：对于喷雾落地扇，**Mode** 事件对应遥控器上的 **Mist** 按钮。

## SilverCrest 红外自动化示例

在自动化中使用风扇的按钮实体，以便在家中发生某些事情时发送命令。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：房间有人且过热时切换风扇

以下示例在房间变为有人且温度高于 25 °C 时按下风扇的 **Power** 按钮。由于该按钮会切换风扇状态，此示例假设房间变为有人时风扇处于关闭状态。请将示例实体 ID 和温度阈值替换为适合你的 Home Assistant 实例的值。

- **触发器**：检测到房间有人
- **条件**：房间温度高于 25 °C
- **动作**：按下风扇的 **Power** 按钮

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Toggle the fan when the room is occupied and too warm"
  triggers:
    - trigger: state
      entity_id: binary_sensor.room_occupancy
      to: "on"
  conditions:
    - condition: numeric_state
      entity_id: sensor.room_temperature
      above: 25
  actions:
    - action: button.press
      target:
        entity_id: button.silvercrest_tower_fan_power
```

</details>

## 已知限制

### 设备状态

该集成使用假定状态，这意味着 Home Assistant 无法读取设备的实际状态（例如，它是开还是关，或者当前的风速是多少）。

### 多台风扇

每个红外发射器只能使用一台 SilverCrest 风扇。不同的 SilverCrest 风扇型号使用相同的红外代码，因此一个发射器无法独立控制多台风扇。

## 故障排除

<details>
<summary>设备不响应命令</summary>

### 症状

你在 Home Assistant 中按下一个按钮，但设备没有响应。

#### 解决方法

1. 确保为该集成选择的红外发射器在 Home Assistant 中可用。
2. 确保发射器对准设备的红外接收器，并且视线无遮挡。更多详情，请参阅[关于设备摆放与覆盖范围](/home-assistant/connectivity/infrared/#about-device-placement-and-coverage)。

</details>

<details>
<summary>多台风扇响应命令</summary>

### 症状

发送给一台 SilverCrest 风扇的命令也影响了另一台风扇。

#### 解决方法

SilverCrest 风扇型号使用相同的红外代码。要控制多台风扇，请为每台风扇使用单独的发射器，并摆放风扇和发射器，使每个发射器对其对应的风扇有清晰的视线，但对其他风扇没有。例如，将它们放在不同的房间，或彼此视线之外。更多信息，请参阅[多台风扇](#multiple-fans)。

</details>

有关更多故障排除步骤和指导，请参阅[红外故障排除](/home-assistant/connectivity/infrared/#troubleshooting)部分。

如果你需要报告问题，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，然后重新加载该集成。重现问题，然后禁用调试日志。调试日志文件将自动下载。

此外，如果仍然可行，请同时下载[诊断](/home-assistant/integrations/diagnostics)数据。如果你已收集调试日志和诊断数据，请在问题报告中一并提供。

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
