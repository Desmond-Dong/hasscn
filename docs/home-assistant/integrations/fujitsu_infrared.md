---
title: Fujitsu Infrared
ha_release: 2026.12
ha_domain: fujitsu_infrared
ha_integration_type: device
ha_category:
  - Heat pumps & air conditioning
ha_iot_class: Assumed State
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@Dr-Blank'
ha_platforms:
  - climate
description: 通过红外发射器控制 Fujitsu General 空调，并使用红外接收器接收来自 Fujitsu General 遥控器的命令的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Fujitsu Infrared

**Fujitsu Infrared** 集成允许您使用 Home Assistant 中已配置的任意红外发射器来控制兼容的 Fujitsu General 空调。如果您还设置了红外接收器，它还可以保持气候（climate）实体同步，因此当您使用实体 Fujitsu General 遥控器时，实体会随之更新。

由于该集成通过红外通信，它以单向、“发送即忘”的方式工作：命令会发送到空调，但没有反馈通道来确认当前状态。因此该集成使用假定状态。它会记住最后发送的状态，并在重启后恢复该状态。

## 支持的设备

该集成支持可通过标准 Fujitsu General 空调红外协议控制的兼容 Fujitsu General 空调。这是大多数 Fujitsu General 分体式空调所使用的协议，包括以 General 和 AirStage 名称销售的机型。

## 前提条件

此集成需要一个已在 Home Assistant 中设置完成、并提供 [红外](/home-assistant/integrations/infrared/) 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 [红外遥控适配器](/home-assistant/connectivity/infrared/#infrared-remote-adapters)。

要发送命令，您需要一个位置能够覆盖空调的红外发射器。例如，您可以使用带有红外 LED 的 ESPHome 设备。此外，您还可以选择设置一个红外接收器，以捕获来自 Fujitsu General 遥控器的命令并保持气候实体同步。

## 配置

要将 Fujitsu Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fujitsu_infrared)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fujitsu_infrared) 按钮。

- 搜索 **Fujitsu Infrared** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Infrared emitter`**：用于向空调发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已设置好红外发射器的实体。此项为必填。
- **`Infrared receiver`**：用于接收来自 Fujitsu General 遥控器命令的红外接收器实体。这必须是由硬件集成（如 ESPHome）提供的、且已设置好红外接收器的实体。此项为可选，可使气候实体与实体遥控器保持同步。
- **`Supported modes`**：您的空调支持的运行模式。请至少选择 **Cool**（制冷）、**Heat**（制热）、**Dry**（除湿）、**Fan only**（仅送风）和 **Heat/Cool**（制热/制冷）中的一项。请查看您的遥控器或设备手册以了解其支持哪些模式。仅制冷机型没有制热功能。选择设备不支持的模式不会造成任何问题，空调只是不会响应它。
- **`Temperature steps`**：仅当您的遥控器显示屏显示半度（例如 24.5）时才选择 **Half degrees**（半度）。**Whole degrees**（整度）适用于所有机型，也是默认值。半度需要空调足够新，出厂时附带支持半度的遥控器；在较旧的机型上，这些命令会被完全忽略。无论哪种设置都能达到正确的温度，因为空调会从接收到的每条命令中读取格式。

## 支持的功能

您设置的每台 Fujitsu General 空调设备都会创建一个气候实体。

- **Fujitsu AC**
  - **描述**：代表 Fujitsu General 空调，允许您使用红外命令对其进行控制。
  - **支持的功能**：设置 HVAC 模式、设置目标温度、设置风扇模式和设置摆风模式。

### 支持的模式

气候实体提供您在设置期间选择的模式，以及 **Off**（关闭）。

- **Cool**（制冷）：制冷到设定温度。
- **Heat**（制热）：制热到设定温度。仅制冷机型没有此功能。
- **Dry**（除湿）：除湿模式。
- **Fan only**（仅送风）：不制热也不制冷的风扇循环。
- **Heat/Cool**（制热/制冷）：设备自动在制热和制冷之间选择，以达到目标温度。

### 风扇速度

- **Auto**（自动）：设备自动选择速度。
- **Quiet**（安静）：最低、最安静的风扇速度。
- **Low**（低）：低风扇速度。
- **Medium**（中）：中风扇速度。
- **High**（高）：高风扇速度。

### 摆风

一个设置同时控制两个导风板，有四个选项：**Off**（关闭）、**Vertical**（垂直）、**Horizontal**（水平）和 **Both**（两者）。没有水平导风板的机型会忽略使用它的选项。

关闭摆风会停止导风板，但停在哪个位置由空调决定，而不是由命令决定。

### 温度范围

支持的范围：16 °C 到 30 °C，以 1 °C 为步进；如果您在设置期间选择了半度，则以 0.5 °C 为步进。

并非每种模式都接受整个范围。某些机型在制冷和除湿时只能降到 18 °C，但在制热时可以达到 16 °C。设备不接受的温度会被忽略，设备保持原状。

如果您的遥控器设置为华氏度，气候实体仍以 Home Assistant 配置的单位工作。来自遥控器的命令会被转换，因此实体会跟随设置为任一温标的遥控器。

### 实体遥控器状态跟踪

如果您还有红外接收器实体（来自也能监听的红外发射器），您可以在设置期间选择它。选择后，该集成会解码来自实体 Fujitsu General 空调遥控器的信号并更新气候实体以保持一致，因此模式、目标温度、风扇速度和摆风设置都会保持同步。

## 已知限制

- 空调的气候实体使用假定状态。Home Assistant 无法验证设备的实际状态，而是记住它发送的最后一条命令。
- 即使启用了实体遥控器状态跟踪，接收器报告的也是遥控器发送的内容，而不是设备实际正在执行的操作，因此两者仍可能出现偏差，例如有东西遮挡了视线时。
- 在空调关闭时更改目标温度、风扇速度或摆风设置会被记住而不是发送。它会在下一条打开设备的命令中生效。
- 使用实体遥控器状态跟踪时，来自遥控器的、针对您在设置期间未选择的模式的命令会被忽略，因此实体不会切换到它无法控制的模式。
- 遥控器的其余功能，例如节能（economy）和强力（powerful）模式、导风板位置步进、定时器、室外机低噪音设置以及 10 °C 最低制热模式，均未开放。

## 故障排除

<details>
<summary>空调无法开启</summary>

### 症状：实体已设置为某种模式，但空调保持关闭

您在 Home Assistant 中选择了一种模式，但空调没有启动。

#### 描述

Fujitsu General 协议只有在命令携带专用的开机标志时才会启动处于关闭状态的设备，该集成在将实体从 **Off** 切换出去时会发送此标志。如果空调在 Home Assistant 未跟踪它时被实体遥控器打开或关闭，实体和设备对设备是否正在运行的认识就会不一致，下一条命令可能不包含该标志。

#### 解决方法

1. 将实体设置为 **Off**。
2. 将实体重新设置为您想要的模式。这会发送一条带有开机标志的命令，使实体和设备重新同步。
3. 为避免此问题，请设置一个红外接收器，使实体跟随实体遥控器。

</details>

<details>
<summary>命令被忽略或仅偶尔生效</summary>

### 症状：空调对来自 Home Assistant 的部分或全部命令没有反应

#### 描述

红外信号无法可靠地到达室内机。红外需要发射器与室内机的接收窗口之间有清晰的视线。

#### 解决方法

1. 确保红外发射器对准室内机的接收窗口，并且路径上没有遮挡物。
2. 发送一条命令并聆听提示音。Fujitsu General 设备在接受命令时会发出提示音，这可以确认发射器瞄准得足够好。
3. 有关更多步骤，请参阅[设备不响应命令](/home-assistant/connectivity/infrared/#the-device-does-not-respond-to-commands)。

</details>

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
