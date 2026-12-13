---
title: Daikin Infrared
ha_release: 2026.12
ha_domain: daikin_infrared
ha_integration_type: device
ha_category:
  - Heat pumps & air conditioning
ha_iot_class: Assumed State
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@javitonino'
ha_platforms:
  - climate
description: 通过红外发射器控制大金空调，并通过红外接收器跟随大金遥控器的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Daikin Infrared

**Daikin Infrared** 集成让您可以使用 Home Assistant 中已配置的任何红外发射器来控制大金空调。如果您还有红外接收器，该集成还可以跟随物理大金遥控器，从而在您使用遥控器时保持 Home Assistant 同步。

由于该集成通过红外通信，它以单向方式工作：命令发送到空调，但没有返回通道来确认其当前状态。因此该集成使用假定状态。它会记住最后已知的状态，并在重启后恢复该状态。

如果您的大金空调已连接到您的网络，您还可以使用 [Daikin AC](/home-assistant/integrations/daikin/) 集成，它可以读取设备的状态。

## 使用场景

设置完成后，您可以像使用遥控器一样从 Home Assistant 控制大金空调，并将其纳入您的自动化中。例如，您可以：

- 从仪表盘打开或关闭空调。
- 无需寻找遥控器即可更改模式、目标温度或风扇速度。
- 当有人到家时开始制冷，当所有人都离开时关闭空调。

## 支持的设备

该集成支持随附 ARC43x 或 ARC466 系列遥控器的大金空调。

## 不支持的设备

大金使用多种红外协议，该集成仅支持上述遥控器所使用的协议。以下设备不受支持：

- 随附其他系列遥控器的大金空调，即使外观相似。
- 随附 BRC 系列遥控器的管道式和吸顶式设备，例如 BRC4C。

## 前提条件

此集成需要一个已在 Home Assistant 中设置完成、并提供 [红外](/home-assistant/integrations/infrared/) 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 [红外遥控适配器](/home-assistant/connectivity/infrared/#infrared-remote-adapters)。

要发送命令，您需要一个红外发射器。例如，您可以使用带有指向空调的红外 LED 的 ESPHome 设备。要跟随物理遥控器，您还需要一个红外接收器。

## 配置

要将 Daikin Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=daikin_infrared)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=daikin_infrared) 按钮。

- 搜索 **Daikin Infrared** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Infrared emitter`**：用于向空调发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、已设置红外发射器的实体。每个红外发射器只能用于一台空调。
- **`Infrared receiver`**：用于接收大金遥控器命令的红外接收器实体。这必须是由硬件集成（如 ESPHome）提供的、已设置红外接收器的实体。它是可选的，可让 Home Assistant 与物理遥控器保持同步。每个红外接收器只能用于一台空调。

要控制多台大金空调，请为每台设备再次添加该集成，并每次选择不同的红外发射器。

## 支持的功能

### Climate

该集成为您的空调创建一个 climate 实体。

- **Daikin AC**
  - **描述**：代表大金空调，并允许您通过红外命令控制它。
  - **支持的功能**：打开、关闭、设置 HVAC 模式、设置目标温度、设置风扇模式、设置摆风模式、设置水平摆风模式以及设置预设模式。

#### HVAC 模式

打开空调会恢复其上次所处的模式。

- **Heat/Cool（制热/制冷）**：设备自动在制热和制冷之间选择。
- **Cool（制冷）**：制冷到设定温度。
- **Heat（制热）**：制热到设定温度。
- **Dry（除湿）**：对空气进行除湿。在此模式下设备不使用目标温度。
- **Fan only（仅送风）**：循环空气而不制热或制冷。在此模式下设备不使用目标温度。

#### 目标温度

目标温度在每种模式下使用与大金遥控器相同的范围，步长为 1 °C：

- **Heat/Cool（制热/制冷）**：18 °C 至 30 °C
- **Cool（制冷）**：18 °C 至 32 °C
- **Heat（制热）**：10 °C 至 30 °C

每种模式都会记住自己的目标温度，与遥控器的行为相同。例如，从 **Cool（制冷）** 切换到 **Heat（制热）** 会恢复上次制热时使用的温度。

#### 风扇速度

- **Auto（自动）**：设备自动选择速度。
- **Silence（静音）**：最安静的风扇速度。
- **1** 到 **5**：固定风扇速度，从最低到最高。

#### 摆风模式

- **Swing mode（摆风模式）**：打开或关闭导风板的上下摆动。
- **Horizontal swing mode（水平摆风模式）**：打开或关闭导风板的左右摆动。并非所有大金型号都具备此功能。

#### 预设

- **None（无）**：无预设。
- **Eco（节能）**：限制设备使用的功率。它对应遥控器上的 **Econo** 按钮。
- **Boost（强力）**：以最大输出运行设备。它对应遥控器上的 **Powerful** 按钮。与遥控器一样，选择它会关闭 Eco 和 **Quiet（静音）** 模式。设备会在 20 分钟后自行退出此模式。重启 Home Assistant 后，预设显示为 **None（无）**，因为 Home Assistant 无法知道设备在此模式下已运行多久。

### 物理遥控器状态跟踪

如果您在设置期间选择了红外接收器，该集成会解码物理大金遥控器的命令，并更新 climate 实体以保持一致。

### 从遥控器保留的设置

每条大金命令都携带设备的所有设置，包括 climate 实体不显示的设置：定时器、每周计划、舒适气流、显示屏亮度以及 **Quiet（静音）** 和 **Sensor（传感器）** 模式。

如果您选择了红外接收器，这些设置会跟随遥控器，并且来自 Home Assistant 的命令会保持它们为遥控器最后设置的状态。如果没有接收器，Home Assistant 不知道遥控器设置了什么，因此其命令会关闭这些设置并将显示屏设置为最亮。这也会取消在遥控器上设置的任何定时器或每周计划。

每条命令还会将空调的时钟设置为 Home Assistant 的本地时间，因此设备的定时器会在正确的时间运行。

## Daikin Infrared 自动化示例

以下示例展示了如何自动化大金空调。更多想法，请参阅 climate [动作参考](/home-assistant/integrations/climate/#list-of-actions)。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：有人到家时为房屋制冷

当第一个人到家时，此自动化会以制冷模式打开空调。

- **触发器**：检测到地理位位置区域有人
  - **Zone（地理位置区域）**：Home（`zone.home`）
- **动作**：设置恒温器 HVAC 模式
  - **目标**：Daikin AC（`climate.daikin_ac`）
  - **HVAC 模式**：Cool

<details>
<summary>有人回家时给房屋降温的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Cool the house when someone gets home"
  triggers:
    - trigger: zone.occupancy_detected
      options:
        zone: zone.home
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.daikin_ac
      data:
        hvac_mode: cool
```

</details>

</details>

## 已知限制

- climate 实体使用假定状态，这意味着 Home Assistant 无法读取空调的实际状态。状态显示的是从 Home Assistant 发送的最后一条命令，或从遥控器接收的最后一条命令，因此当命令未到达设备时，状态会不同步。
- 每条大金命令都携带设备的所有设置，因此从 Home Assistant 更改一个设置也会按 Home Assistant 最后已知的状态重新发送所有其他设置。
- 如果没有红外接收器，来自 Home Assistant 的命令会关闭在遥控器上进行的、climate 实体不显示的设置，包括任何定时器或每周计划。详情请参阅[从遥控器保留的设置](#settings-kept-from-the-remote)。
- 大金空调会响应范围内任何大金遥控器。如果多台设备在同一房间内，发送给其中一台的命令也可能到达其他设备。
- 设置完成后，您无法更改红外发射器或红外接收器。要使用不同的设备，请从集成中移除空调并重新添加。

## 故障排除

<details>
<summary>空调不响应命令</summary>

### 症状：空调不响应命令

您从 Home Assistant 发送命令，但空调没有反应。

#### 描述

红外信号可能没有到达空调。红外依赖于发射器与设备接收器之间清晰的视线。

#### 解决方法

确保红外发射器指向室内机，并且两者之间没有任何障碍物。更多步骤，请参阅[设备不响应命令](/home-assistant/connectivity/infrared/#the-device-does-not-respond-to-commands)。

</details>

<details>
<summary>Home Assistant 不跟随实体遥控器</summary>

### 症状：Home Assistant 不跟随物理遥控器

您使用大金遥控器，但 Home Assistant 中的 climate 实体没有变化。

#### 描述

只有当您在设置期间选择了红外接收器，并且接收器能够接收到遥控器的信号时，Home Assistant 才会跟随遥控器。

#### 解决方法

检查您在设置期间是否选择了红外接收器。如果没有，请从集成中移除空调，并使用接收器重新添加。然后确保在使用遥控器时接收器能够看到它，例如将其放置在室内机附近。更多步骤，请参阅[红外接收器无法接收信号](/home-assistant/connectivity/infrared/#an-infrared-receiver-does-not-pick-up-signals)。

</details>

### 报告问题

如果您需要报告问题，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，然后重新加载集成。重现问题，禁用调试日志，并将自动下载的调试日志附加到您的报告中。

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
