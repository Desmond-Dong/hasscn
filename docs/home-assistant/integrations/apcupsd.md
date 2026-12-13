---
title: APC UPS Daemon
ha_release: 0.13
ha_domain: apcupsd
ha_integration_type: device
ha_category:
  - Backup power
ha_iot_class: Local Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@yuxincs'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
description: 如何将 apcupsd 状态集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# APC UPS Daemon

**APC UPS Daemon** 集成 用于在 APC 设备上配置了网络信息服务器（Network Information Server，[apcupsd](http://www.apcupsd.org/)）时，与来自 [APC](www.apc.com) 的 UPS 设备集成。使用场景：在 Home Assistant 中设置通知集成后，你可以发送通知。例如，当 UPS 切换到电池供电时，或电池电量过低时。你也可以用它来跟踪 UPS 负载。

## 支持的设备

一般来说，[apcupsd](http://www.apcupsd.org/) 支持的任何设备也受此集成支持。这包括大多数 APC UPS 型号，例如 Smart-UPS 型号以及 Back-UPS 型号等简单信号型号。

## 先决条件

1. 安装 apcupsd。

    首先，在与 UPS 连接的机器上安装 [apcupsd](http://www.apcupsd.org/)。它可在 Linux、macOS、Windows、BSD、Solaris 等系统上运行。
    通常可以通过操作系统的包管理器安装。

2. 配置 apcupsd 以允许网络访问。

    - 打开 `apcupsd.conf` 文件（通常位于 `/etc/apcupsd/`），并确保其设置为监听网络连接。
    - 查找以下行：`NISIP 0.0.0.0` 和 `NISPORT 3551`。
    - 此设置允许其在端口 3551 上接受所有网络接口的连接。
    - 如果愿意，也可以将其设置为 Home Assistant 可访问的特定 IP 地址和端口。

3. 启动 apcupsd 服务。

## 配置

要将 APC UPS Daemon device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=apcupsd)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=apcupsd) 按钮。

- 搜索 **APC UPS Daemon** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`主机`**：上述配置的 APC UPS Daemon 的 IP 地址。
- **`端口`**：上述配置的 APC UPS Daemon 的端口。

## 支持的功能

### 实体

APC UPS Daemon 集成提供以下实体。

#### 二进制传感器

- **在线状态**
  - **描述**：指示 UPS 是否在线，即是否由市电线路而非电池为连接的设备供电。
  - **适用机型**：所有

#### 传感器

:::note
某些传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，因为它们主要用于诊断或故障排除。你可以在 **[![Open **Settings** > **Devices & services** > **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/)** > 要启用的传感器实体 > [mdi:cog] > **启用** 中手动启用它们。
:::

- **警报延迟**
  - **描述**：UPS 警报的延迟时间。
  - **适用机型**：所有

- **电池更换日期**
  - **描述**：上次更换电池的日期。
  - **适用机型**：所有

- **电池电压**
  - **描述**：UPS 提供的电池电压。
  - **适用机型**：所有

- **电池**
  - **描述**：电池的充电百分比。
  - **适用机型**：所有

- **电池供电总时间**
  - **描述**：自 apcupsd 启动以来使用电池供电的总（累计）时间，以秒为单位。
  - **适用机型**：所有

- **切换电压上限**
  - **描述**：UPS 切换到电池供电的线路电压上限。
  - **适用机型**：所有

- **输入电压**
  - **描述**：UPS 返回的当前线路电压。
  - **适用机型**：所有

- **负载**
  - **描述**：UPS 估算的负载容量百分比。
  - **适用机型**：所有

- **切换电压下限**
  - **描述**：UPS 切换到电池供电的线路电压下限。
  - **适用机型**：所有

- **电池超时**
  - **描述**：如果电池供电时间超过此值，apcupsd 将关闭你的系统。值为零表示禁用此功能。该值在配置文件中设置（TIMEOUT）。
  - **适用机型**：所有

- **电池关机**
  - **描述**：如果电池充电百分比（BCHARGE）低于此值，apcupsd 将关闭你的系统。该值在配置文件中设置（BATTERYLEVEL）。
  - **适用机型**：所有

- **关机时间**
  - **描述**：如果剩余运行时间等于或低于此值，apcupsd 将关闭你的系统。该值在配置文件中设置（MINUTES）。
  - **适用机型**：所有

- **电池标称电压**
  - **描述**：标称电池电压。
  - **适用机型**：所有

- **标称输入电压**
  - **描述**：UPS 配置为期望的输入电压。
  - **适用机型**：所有

- **标称输出功率**
  - **描述**：UPS 设计提供的最大功率，以瓦特为单位。
  - **适用机型**：所有

- **切换次数**
  - **描述**：自 apcupsd 启动以来切换到电池供电的次数。
  - **适用机型**：所有

- **上次自检**
  - **描述**：UPS 上次执行自检的日期和时间。
  - **适用机型**：所有
  - **备注**：仅在执行自检（自动或手动）后才可用。

- **自检结果**
  - **描述**：上次自检的结果，可能为以下值：
    - OK：自检表明电池良好
    - BT：自检因电池容量不足而失败
    - NG：自检因过载而失败
    - NO：无结果
  - **适用机型**：所有

- **启动时间**
  - **描述**：apcupsd 启动的时间/日期。
  - **适用机型**：所有

- **状态**
  - **描述**：UPS 的当前状态（例如 ONLINE、CHARGING 或 ONBATT）
  - **适用机型**：所有

- **剩余时间**
  - **描述**：UPS 估算的电池剩余运行时间。
  - **适用机型**：所有

- **电池供电时间**
  - **描述**：当前使用电池供电的时间（秒），或 0。
  - **适用机型**：所有

- **模式**
  - **描述**：apcupsd 按配置文件（UPSMODE）中指定的模式运行
  - **适用机型**：所有

- **从电池切换**
  - **描述**：上次从电池切换的时间/日期。
  - **适用机型**：所有

- **切换到电池**
  - **描述**：上次切换到电池供电的时间/日期。
  - **适用机型**：所有
  - **备注**：此实体仅在发生切换到电池供电事件后才可用。

- **电池状态**
  - **描述**：电池的状态。
  - **适用机型**：Back-UPS Pro 和 Smart-UPS

- **线路频率**
  - **描述**：UPS 给出的线路频率，以赫兹为单位。
  - **适用机型**：Back-UPS Pro 和 Smart-UPS

- **负载视在功率**
  - **描述**：“视在负载”状况，表示根据电压和电流计算出的 UPS 负载。这是衡量 UPS 向连接设备提供多少功率的指标，通常以其容量的百分比表示。
  - **适用机型**：Back-UPS Pro 和 Smart-UPS

- **输出电压**
  - **描述**：UPS 向你的设备提供的电压
  - **适用机型**：Back-UPS Pro 和 Smart-UPS

- **故障电池组**
  - **描述**：故障电池组的数量。
  - **适用机型**：Smart-UPS

- **DIP 开关设置**
  - **描述**：带有 DIP 开关的 UPS 上的当前 DIP 开关设置。
  - **适用机型**：Smart-UPS

- **低电量信号**
  - **描述**：UPS 发出低电量信号时的剩余运行时间下限。此时 apcupsd 将强制立即紧急关机。
  - **适用机型**：Smart-UPS

- **关机延迟**
  - **描述**：UPS 在收到来自 apcupsd 的断电命令后，在关闭你的设备电源之前提供的宽限延迟。
  - **适用机型**：Smart-UPS

- **唤醒延迟**
  - **描述**：在断电状况后恢复供电时，UPS 在恢复你的设备电源之前等待的时间。
  - **适用机型**：Smart-UPS

- **外部电池**
  - **描述**：用户定义的外部电池数量。此处填写正确的数量有助于 UPS 更准确地计算剩余运行时间。
  - **适用机型**：Smart-UPS

- **内部温度**
  - **描述**：UPS 提供的内部温度。
  - **适用机型**：Smart-UPS

- **输入电压状态**
  - **描述**：输入线路电压状态。“OK”表示正常运行。
  - **适用机型**：Smart-UPS

- **主站更新**
  - **描述**：主设备上次向该设备发送更新的时间。
  - **适用机型**：Smart-UPS

- **输入电压最高值**
  - **描述**：自 UPS 启动以来 UPS 报告的最高线路电压。
  - **适用机型**：Smart-UPS

- **输入电压最低值**
  - **描述**：自 UPS 启动以来 UPS 返回的最低线路电压。
  - **适用机型**：Smart-UPS

- **标称输出电压**
  - **描述**：UPS 在使用电池供电时尝试提供的输出电压。
  - **适用机型**：Smart-UPS

- **标称视在功率**
  - **描述**：额定视在功率容量。
  - **适用机型**：Smart-UPS

- **输出电流**
  - **描述**：UPS 向连接设备提供的输出电流
  - **适用机型**：Smart-UPS

- **恢复供电要求**
  - **描述**：断电状况后，UPS 在恢复你的设备电源之前电池必须达到的充电百分比。
  - **适用机型**：Smart-UPS

- **自检间隔**
  - **描述**：自动自检之间的间隔，以小时为单位。
  - **适用机型**：Smart-UPS

- **从电池切换**
  - **描述**：自 apcupsd 启动以来上次离开电池供电的日期和时间。
  - **适用机型**：Smart-UPS

- **环境湿度**
  - **描述**：UPS 测得的环境湿度。
  - **适用机型**：带可选配件（例如温度/湿度传感器或 SNMP 网络卡）的 Smart-UPS。

- **环境温度**
  - **描述**：UPS 测得的环境温度。
  - **适用机型**：带可选配件（例如温度/湿度传感器或 SNMP 网络卡）的 Smart-UPS。

- **电缆类型**
  - **描述**：配置文件中指定的电缆（UPSCABLE）。
  - **适用机型**：所有
  - **备注**：默认禁用。

- **驱动程序**
  - **描述**：用于与 UPS 通信的驱动程序。
  - **适用机型**：所有
  - **备注**：默认禁用。

- **主机名**
  - **描述**：收集 UPS 数据的机器名称。
  - **适用机型**：所有
  - **备注**：默认禁用。

- **上次切换**
  - **描述**：上次切换到电池供电的原因。
  - **适用机型**：所有
  - **备注**：默认禁用。

- **制造日期**
  - **描述**：UPS 的制造日期。
  - **适用机型**：Smart-UPS
  - **备注**：默认禁用。

- **寄存器 1 故障**
  - **描述**：UPS 故障寄存器 1 的值。
  - **适用机型**：Smart-UPS
  - **备注**：默认禁用。

- **寄存器 2 故障**
  - **描述**：UPS 故障寄存器 2 的值。
  - **适用机型**：Smart-UPS
  - **备注**：默认禁用。

- **寄存器 3 故障**
  - **描述**：UPS 故障寄存器 3 的值。
  - **适用机型**：Smart-UPS
  - **备注**：默认禁用。

- **灵敏度**
  - **描述**：UPS 对线路电压波动的灵敏度级别。
  - **适用机型**：所有
  - **备注**：默认禁用。

- **状态标志**
  - **描述**：状态标志。英文版本由 STATUS 给出。
  - **适用机型**：所有
  - **备注**：默认禁用。

## 示例

### 自动化：UPS 负载过高时通知

此示例在 UPS 负载升至 80% 以上时发送通知。

```yaml
alias: "APC UPS load high notification"
triggers:
  - trigger: numeric_state
    entity_id: sensor.apc_ups_load
    above: 80
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "APC UPS load is above 80%."
```

## 数据更新

该集成默认每 60 秒从你的 APC UPS Daemon 轮询 数据。

## 已知限制

此集成不允许你控制 UPS。例如，你不能运行自检。要运行自检，请使用 [apcupsd](http://www.apcupsd.org/) 提供的 `apctest` 命令。

## 故障排除

### 无法连接

如果在设置集成时遇到 **Failed to connect** 错误（和/或在 Home Assistant 日志中遇到 `ConnectionRefusedError: Connection refused` 错误），这意味着 Home Assistant 无法连接到 APC UPS 守护进程。请检查 apcupsd 配置文件中的 `NISIP`/`NISPORT` 是否已正确配置。此外，尝试在主机上运行 `apcaccess`，以查看守护进程是否正常工作。

### 某些实体不再提供

如果 Home Assistant 重启后某些实体缺失，很可能是因为它们表示基于事件的数据，仅在特定 UPS 事件（例如切换到电池供电）后才出现。APC UPS Daemon 重启时这些实体会被清除，并且在相应事件再次发生之前不会重新出现。

## 移除集成

此集成遵循标准集成移除流程。无需额外步骤。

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
