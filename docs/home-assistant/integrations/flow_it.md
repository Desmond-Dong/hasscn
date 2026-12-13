---
title: AriaQ
ha_release: 2026.9
ha_domain: flow_it
related:
  - url: https://www.flow-it.it/en
  - title: Flow-it
ha_integration_type: device
ha_category:
  - Fans & ventilation
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@albertogeniola'
ha_platforms:
  - binary_sensor
  - fan
  - sensor
  - switch
description: 将 Flow-it 通风系统集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# AriaQ

**Flow-it** 集成让您可以在 Home Assistant 中监控和控制您的 Flow-it 通风系统。

您可以控制风扇转速、开启或关闭进风和排风气流、激活 Auto 或 Boost 等预设模式、监控空气质量、温度、湿度、滤网状态和系统警报，并将您的 Flow-it 通风系统与其他智能家居设备一起实现自动化。

## 支持的设备

该集成支持以下设备：

- 配备 Wi-Fi 连接功能的 Flow-it <abbr title="Controlled Mechanical Ventilation">VMC</abbr>（受控机械通风）通风系统。

## 前提条件

在设置该集成之前：

1. 将您的 Flow-it 设备连接到本地网络。
2. 在设备的物理 LCD 屏幕上，进入 **Settings** > **Wi-Fi**，找到密码和 IP 地址（如果手动设置）。

:::tip
建议使用通过 [Zeroconf](/home-assistant/integrations/zeroconf/) 的自动发现。自动发现时，Home Assistant 会使用设备主机名而非 IP 地址来配置集成，从而无需在路由器中设置静态 DHCP 租约。
:::

## 配置

要将 AriaQ device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=flow_it)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=flow_it) 按钮。

- 搜索 **AriaQ** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您的 Flow-it 设备在本地网络中的主机名或 IP 地址。例如 `192.168.1.100` 或 `vmc.local`。您可以在设备物理 LCD 屏幕的 **Settings** > **Wi-Fi** 下找到 IP 地址。
- **`Username`**：用于向设备 API 进行身份验证的用户名。默认用户名为 `api`。
- **`Password`**：在设备物理 LCD 屏幕的 **Settings** > **Wi-Fi** 下显示的密码。

## 支持的功能

**Flow-it** 集成提供以下实体。

### 二进制传感器

- **Bypass active（旁通激活）**
  - **描述**：指示旁通是否处于激活状态。
- **Condensation alert（冷凝警报）**
  - **描述**：指示是否检测到冷凝。
  - **实体类别**：诊断。
- **General issue（一般问题）**
  - **描述**：指示是否检测到一般问题。
  - **实体类别**：诊断。
- **Ice alert（结冰警报）**
  - **描述**：指示是否检测到结冰。
  - **实体类别**：诊断。
- **Service required（需要维护）**
  - **描述**：指示是否需要维护或保养。
  - **实体类别**：诊断。
- **Update reboot pending（更新重启待执行）**
  - **描述**：指示是否有待重启以完成固件更新。
  - **实体类别**：诊断。
- **Warmup mode（预热模式）**
  - **描述**：指示预热模式是否处于激活状态。
  - **实体类别**：诊断。
  - **备注**：默认禁用。

### 风扇

- **Fan（风扇）**
  - **描述**：控制风扇状态、转速（1 至 5 级）和预设模式。
  - **预设**：`Auto`、`Boost`。

### 传感器

- **G4 filter status（G4 滤网状态）**
  - **描述**：显示 G4 滤网的状态。
  - **实体类别**：诊断。
  - **选项**：`Clean`、`0%`、`25%`、`50%`、`75%`。
- **HEPA filter status（HEPA 滤网状态）**
  - **描述**：显示 HEPA 滤网的状态。
  - **实体类别**：诊断。
  - **选项**：`Clean`、`0%`、`25%`、`50%`、`75%`。
- **Indoor air humidity（室内空气湿度）**
  - **描述**：测量室内空气的相对湿度。
- **Indoor air pressure（室内空气压力）**
  - **描述**：测量室内气流的空气压力。
- **Indoor air quality（室内空气质量）**
  - **描述**：测量室内空气质量（CO₂ 浓度）。
- **Indoor air temperature（室内空气温度）**
  - **描述**：测量室内空气的温度。
- **Outdoor air humidity（室外空气湿度）**
  - **描述**：测量室外空气的相对湿度。
- **Outdoor air pressure（室外空气压力）**
  - **描述**：测量室外气流的空气压力。
- **Outdoor air temperature（室外空气温度）**
  - **描述**：测量室外空气的温度。

### 开关

- **Air intake（进风）**
  - **描述**：开启或关闭进风气流。
- **Air exhaust（排风）**
  - **描述**：开启或关闭排风气流。

## 数据更新

Flow-it 集成通过 WebSocket 连接使用本地推送更新来接收设备的实时状态变化，并每 60 秒进行一次本地轮询作为后备方案。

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
