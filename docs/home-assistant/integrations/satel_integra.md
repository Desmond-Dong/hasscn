---
title: Satel Integra
ha_release: 0.54
ha_domain: satel_integra
ha_integration_type: device
ha_category:
  - Alarm systems
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@Tommatheussen'
ha_platforms:
  - alarm_control_panel
  - binary_sensor
  - diagnostics
  - sensor
  - switch
description: 有关如何使用 Satel 的 ETHM 网络扩展模块将 Satel Integra 报警主机集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Satel Integra

**Satel Integra** 集成 允许您将 [Satel Integra 报警系统](https://www.satel.pl/en/product-category/intruder-alarms/integra/) 连接到 Home Assistant，以控制和监控您的报警系统。

目前 Home Assistant 支持以下设备类型：

- 二进制传感器：报告防区或输出状态，以及报警主机的服务模式和系统故障
- 开关：允许设置所选输出的状态
- 报警控制面板：代表防区（波兰语："strefa"）。报告其状态，并可用于布防/撤防分区
- 传感器：报告支持温度功能的防区的温度

该模块通过 Satel 在其网站上发布的开放 TCP 协议进行通信。它订阅来自报警系统的新事件并立即对其做出响应。

## 支持的设备

该集成仅支持 **ETHM-1 Plus**，固件版本需为 2.00 或更高。仅支持 Integra 系列报警系统。

## 前提条件

1. 打开 [DLOADX](https://www.satel.eu/nl/product/343/DLOADX,INTEGRA-en-VERSA-Alarmsysteem-installatie-programma) 安装程序。
2. 打开您现有的项目文件。
3. 打开 **System and hardware structure**（系统和硬件结构）选项卡。
4. 导航到 **Hardware**（硬件）部分，展开树形结构并选择 **ETHM-1 Plus** 模块。
5. 勾选 **Integration**（集成）复选框。
6. 配置加密：
    - 如果您想使用未加密的连接，请取消勾选 **Encrypted integration**（加密集成）复选框。
    - 如果您想使用加密连接，请勾选 **Encrypted integration**（加密集成）复选框，并记下您在导航树中 **Keypads**（键盘）模块里配置的集成加密密钥。

:::note
如果您无法访问 DLOADX 程序或您的项目文件，请让您的安装人员为您调整设置。
:::

## 配置

要将 Satel Integra device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=satel_integra)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=satel_integra) 按钮。

- 搜索 **Satel Integra** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 配置参数

- **`Host`**：Satel Integra ETHM 模块的 IP 地址。
- **`Port`**：ETHM 模块使用集成协议监听客户端的端口。
- **`Integration encryption key`**：使用加密连接时所需的加密密钥，需在 DLOADX 中为 ETHM-1 Plus 模块进行配置。如果不使用加密连接，请留空。

## 选项

要为 Satel Integra 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Satel Integra 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Code`**：在报警主机上配置的 4 到 16 位用户码。该集成使用此用户码来切换可开关的输出。如果您不需要控制可开关的输出，请将此字段留空。

## 配置分区、防区和输出

设置好连接详情后，您可以在 [![Open **Satel Integra** in your Home Assistant instance.](https://my.home-assistant.io/badges/integration.svg)](https://my.home-assistant.io/redirect/integration/?domain=satel_integra) 集成页面上将分区、防区和输出配置为 **Subentries**（子条目）。

所有分区、防区和输出 ID 的列表可以通过运行 DLOADX 程序并连接到您的报警系统来获取。要创建相应的实体，请选择 **Add partition**（添加分区）、**Add zone**（添加防区）、**Add output**（添加输出）或 **Add switchable output**（添加可开关输出）按钮。按照 UI 中的说明设置各个实体。

结果：每个分区都将拥有自己的报警控制面板。每个防区将拥有一个用于报告其触发状态的主二进制传感器，以及默认禁用的 **Tamper**（防拆）和 **Bypass**（旁路）二进制传感器。每个输出将拥有一个二进制传感器，并且会为每个可开关输出创建一个开关。对于启用了温度传感器支持的防区，将创建传感器。

配置好防区和输出后，您可以将它们用于自动化，例如对卧室内的移动做出响应。
例如：

```yaml
  alias: "Flick the input switch when movement in bedroom detected"
  triggers:
    - trigger: state
      entity_id: "binary_sensor.bedroom"
      to: "on"
  actions:
    - action: input_boolean.turn_on
      target:
        entity_id: input_boolean.movement_detected
```

## 支持的功能

### 二进制传感器

#### 防区传感器

每个已配置的防区都有一个以该防区命名的主二进制传感器。它报告主机是否检测到防区被触发，例如移动或门被打开。该传感器使用配置防区时选择的类型（如移动或门）来显示其状态。防区被触发并不等同于报警被触发。

每个防区还有以下额外的二进制传感器：

- **Tamper**（防拆）：主机是否报告该防区存在防拆状态。
- **Bypass**（旁路）：主机是否报告该防区已被旁路。此传感器仅报告旁路状态；它无法旁路或取消旁路该防区。

:::tip
**Tamper**（防拆）和 **Bypass**（旁路）传感器默认处于禁用状态。请参阅[启用和禁用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)来启用它们。
:::

#### 系统状态传感器

- **Service mode**（服务模式）：主机是否处于维护期间激活的服务模式。在主机维护期间，可使用它暂停自动化。
- **System trouble**（系统故障）：报警主机上是否有任何系统故障处于活动状态。

#### 单项故障传感器

:::tip
单项故障传感器默认处于禁用状态。请参阅[启用和禁用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)来启用它们。
:::

<details>
<summary>各项故障 sensor</summary>

- **Panel AC trouble**（主机交流电故障）：主机是否失去了交流电源供应。
- **Panel battery trouble**（主机电池故障）：主机备用电池是否存在故障。
- **Panel battery missing**（主机电池缺失）：主机是否未连接备用电池。
- **Output {number} trouble**（输出 {number} 故障）：指定输出（输出 1–4）是否存在故障状态。
- **Keypad power supply trouble**（键盘电源故障）：键盘电源是否存在故障。
- **Expander power supply trouble**（扩展模块电源故障）：扩展模块电源是否存在故障。
- **DT1 trouble**（DT1 故障）：第一条扩展总线数据线上是否存在故障。
- **DT2 trouble**（DT2 故障）：第二条扩展总线数据线上是否存在故障。
- **DTM trouble**（DTM 故障）：键盘总线数据线上是否存在故障。
- **RTC trouble**（RTC 故障）：主机上的实时时钟是否存在故障。
- **EEPROM or RTC access trouble**（EEPROM 或 RTC 访问故障）：访问主机的 EEPROM 或 RTC 存储器时是否存在故障。
- **RAM trouble**（RAM 故障）：主机上的 RAM 存储器是否存在故障。
- **Panel restart memory trouble**（主机重启存储器故障）：主机的重启存储器是否存在故障。
- **External device DTR trouble**（外部设备 DTR 故障）：主机是否未检测到来自外部设备的 DTR（数据终端就绪）信号。
- **External modem initialization trouble**（外部调制解调器初始化故障）：外部调制解调器初始化过程中是否发生失败。
- **External modem command trouble**（外部调制解调器命令故障）：向外部调制解调器发送命令是否失败。
- **Telephone line bad signal trouble**（电话线信号不良故障）：电话线上是否存在较差的信号质量。
- **Telephone line no signal trouble**（电话线无信号故障）：电话线上是否未检测到信号。
- **Telephone line voltage or auxiliary processor trouble**（电话线电压或辅助处理器故障）：根据主机型号，是否存在电话线电压故障或辅助处理器故障。
- **Monitoring station {number} trouble**（监控站 {number} 故障）：与指定监控站（监控站 1–2）的通信是否存在故障。

</details>

## 移除集成

此集成遵循标准的集成移除流程。移除集成后，建议使用 DLOADX 禁用 ETHM-1 Plus 模块的通信功能，以降低安全风险。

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
