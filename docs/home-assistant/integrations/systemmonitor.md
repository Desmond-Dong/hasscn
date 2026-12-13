---
title: System monitor
ha_release: pre 0.7
ha_domain: systemmonitor
ha_category:
  - Monitoring
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@gjohansson-ST'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
description: 关于如何监控 Home Assistant 主机的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# System monitor

**System monitor**（系统监控）集成 允许您监控运行 Home Assistant 的主机上的磁盘使用情况、内存使用情况、网络使用情况、CPU 使用情况以及正在运行的进程。

## 配置

要将 System monitor integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=systemmonitor)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=systemmonitor) 按钮。

- 搜索 **System monitor** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

:::note
所有实体（entity）默认都是禁用的，您需要[启用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)才能使用它们。

所有传感器也被标记为诊断类，不会自动添加到自动仪表盘中。
:::

### 磁盘

每个发现的磁盘/挂载点都会创建一个传感器

- **Disk free**：磁盘上的可用空间量
- **Disk use**：磁盘上的已用空间量
- **Disk usage (%)**：磁盘空间使用百分比

### 网络

每个发现的网络接口都会创建一个传感器

- **IPv4 address**：分配给网络接口的 IPv4 地址
- **IPv6 address**：分配给网络接口的 IPv6 地址
- **Network in**：网络接口接收的数据总量（MiB）
- **Network out**：网络接口发送的数据总量（MiB）
- **Packets in**：网络接口接收的数据包数量
- **Packets out**：网络接口发送的数据包数量
- **Network throughput in**：当前入站网络速度（MB/s）
- **Network throughput out**：当前出站网络速度（MB/s）

### 压力失速信息（PSI）

PSI 可以告诉您系统是否受限于 CPU、内存或 IO。
与内存利用率不同，PSI 实际上可以告诉您系统是否内存不足。

`some` 行表示在给定资源上至少有部分任务失速的时间占比。
`full` 行表示在给定资源上所有非空闲任务同时失速的时间占比。
在这种状态下，CPU 周期实际上被浪费了，长时间处于这种状态的工作负载被认为是颠簸（thrashing）。
这对性能有严重影响，因此将这种情况与部分任务失速但 CPU 仍在做有效工作的状态区分开来是很有用的。
因此，处于失速状态这一子集的时间会被单独跟踪，并在 `full` 平均值中导出。

- 内存压力 Some/Full 10秒、60秒、300秒平均值（%）
- 内存压力 Some/Full 总计（累计微秒）
- IO 压力 Some/Full 10秒、60秒、300秒平均值（%）
- IO 压力 Some/Full 总计（累计微秒）
- CPU 压力 Some 10秒、60秒、300秒平均值（%）
- CPU 压力 Some 总计（累计微秒）

- https://docs.kernel.org/accounting/psi.html
- https://facebookmicrosites.github.io/psi/docs/overview

### 其他

- **Battery**：剩余电池电量百分比
- **Battery empty**：未接电源时电池耗尽的预计时间
- **Charging**：电池正在充电（二进制传感器）
- **Fan speed**：内置风扇转速
- **Load (1 min)**：过去 1 分钟的系统平均负载
- **Load (5 min)**：过去 5 分钟的系统平均负载
- **Load (15 min)**：过去 15 分钟的系统平均负载
- **Memory free**：可用系统内存量
- **Memory use**：已使用的系统内存量
- **Memory usage (%)**：系统内存使用百分比
- **Processor use**：CPU 使用百分比
- **Processor temperature**：处理器当前温度
- **Swap free**：可用交换内存量
- **Swap use**：已使用的交换内存量
- **Swap usage (%)**：交换内存使用百分比
- **Uptime**：系统上次启动的日期和时间

## 添加 `process` 二进制传感器

`process` 二进制传感器需要通过配置项选项进行配置。前往 **[![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)**，选择 **System Monitor** 集成并选择 **Configure**。

您可以从预填充的列表（当前正在运行的进程）中选择，或手动输入进程名称，系统将为每个选定的 `process` 创建一个二进制传感器。

## 磁盘使用情况

:::note
磁盘使用情况传感器不支持监控文件夹/目录大小。它仅针对“磁盘”（更具体地说是 Linux 上的挂载点）。
:::

**Linux `df -H` 命令的输出示例**

```bash

$ df -H
Filesystem      Size  Used Avail Use% Mounted on
/dev/root        29G   12G   16G  42% /
devtmpfs        805M     0  805M   0% /dev
tmpfs           934M     0  934M   0% /dev/shm
/dev/mmcblk0p1  253M   54M  199M  22% /boot

```

## 处理器温度

- 如果没有可用的硬件传感器数据（例如，因为该集成运行在虚拟化环境中），则不会创建该传感器实体。
- 测量单位（摄氏度与华氏度）将根据系统配置进行选择。
- 只读取第一个与处理器相关的硬件传感器，也就是说，无法获取各个核心的温度（即使硬件传感器提供了该级别的详细信息）。
