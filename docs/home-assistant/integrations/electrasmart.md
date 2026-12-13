---
title: Electra Smart
ha_release: 2023.6
ha_domain: electrasmart
ha_integration_type: hub
ha_category:
  - Heat pumps & air conditioning
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@jafar-atili'
  - '@noamokman'
ha_platforms:
  - climate
  - sensor
description: 将 Electra Smart 空调与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Electra Smart

**Electra Smart** 集成 集成可让您控制已在 **Electra Smart** 移动应用中注册的 [Electra Air](https://www.electra-air.co.il) 空调。Electra 账户中的每台空调都会作为 climate 实体 实体添加到 Home Assistant 中。

## 使用场景

您可以使用该集成来：

- 通过 自动化 自动化在设定时间开关空调，使房间保持舒适的温度。
- 在家中无人时关闭空调，并在您回家前不久重新打开。
- 根据设备报告的温度做出反应，例如在房间过热时切换到其他风扇模式。

## 支持的设备

任何可以添加到 **Electra Smart** 应用中的空调均受支持。空调需要在 Electra Smart 应用中处于在线状态，Home Assistant 才能对其进行控制。

## 前提条件

1. 空调必须已在 **Electra Smart** 应用中添加并能正常工作。
2. 您需要注册 Electra Smart 账户时使用的电话号码。在设置过程中，Electra 会通过短信向该号码发送一次性密码。

## 配置

要将 Electra Smart hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=electrasmart)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=electrasmart) 按钮。

- 搜索 **Electra Smart** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Phone number`**：您在 Electra Smart 应用中注册时使用的电话号码。
- **`One-time password`**：开始设置时，Electra 通过短信发送到该电话号码的验证码。

## 支持的功能

Electra 账户中的每台空调都会作为一个 climate 实体 实体添加。

### 空调

- **HVAC 模式**：关闭、制热、制冷、除湿、仅送风或自动。
- **目标温度**：介于 17 °C 到 30 °C 之间，步长为 1 °C。
- **风扇模式**：自动、高、中或低。
- **摆风**：开或关。
- **预设**：`Shabat`，对应 Electra Smart 应用中的 Shabat（安息日）选项。
- **当前温度**：空调测量的温度。

### 传感器

空调会将其自身的测量数据报告给 Electra 云。不同型号报告的数据不同，因此空调只会获得其上报数据对应的传感器。

- **Wi-Fi 信号**：空调网络模块的 Wi-Fi 连接强度。
- **室内盘管温度**：空调室内盘管的温度。
- **室外盘管温度**：空调室外盘管的温度。不上报该数据的空调不会获得此传感器。

这些测量传感器属于诊断实体，因此在设备页面中归入“诊断”分组下。

## 数据更新

该集成每 30 秒 轮询 一次 Electra 云，并使用云端报告的设置。空调仅在其网络模块唤醒时才向云端上报，因此通过遥控器或 Electra Smart 应用所做的更改可能需要一点时间才会显示在 Home Assistant 中。

## 已知限制

- 该集成通过 Electra 云控制空调，因为设备本身不提供本地 API。控制空调需要互联网连接和厂商的云服务，两者中任一不可用时均无法控制。
- 命令不会立即得到确认。由于设备会定期向云端上报，Home Assistant 可能会短暂显示略滞后于设备实际状态的状态。
- 该集成为您的 Electra 账户创建一个配置条目，该账户下的所有空调都会自动添加。无法单独添加或移除某台空调。

## 故障排除

<details>
<summary>空调显示为不可用</summary>

### 症状：climate 实体不可用

Home Assistant 将空调报告为不可用，且无法控制该实体。

#### 描述

Home Assistant 未从 Electra 云收到该设备的更新。这通常意味着空调本身已离线：断路器处已断电、网络连接丢失，或厂商的云服务暂时不可用。

#### 解决方法

1. 打开 **Electra Smart** 应用，检查它是否仍能连接到空调。
2. 如果应用也无法连接，请检查设备的电源和网络连接。
3. 如果应用可以连接到设备但 Home Assistant 不能，请从集成条目的 [mdi:dots-vertical] 菜单中选择 **重新加载** 以重新连接。

</details>

<details>
<summary>一次性密码无效导致设置失败</summary>

### 症状：一次性密码被拒绝

在设置过程中，表单提示电话号码或一次性密码无效。

#### 描述

一次性密码在 Electra 发送后很快就会过期，且电话号码必须是 **Electra Smart** 应用中注册的号码。

#### 解决方法

1. 确保电话号码与 **Electra Smart** 应用中注册的号码一致。
2. 取消当前设置并重新开始添加集成，以请求新的一次性密码。收到新验证码后请尽快输入。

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

移除集成条目后，空调仍会在 Electra Smart 应用中保持设置状态，并且可以随时重新添加到 Home Assistant。
