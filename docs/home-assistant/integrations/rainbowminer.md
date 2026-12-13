---
title: RainbowMiner
ha_categories:
  - computers_network.monitoring
ha_release: 2026.11
ha_iot_class: Local Polling
ha_codeowners:
  - '@El1t3Mult1pl3x0r'
ha_domain: rainbowminer
ha_config_flow: true
ha_platforms:
  - sensor
ha_integration_type: device
ha_quality_scale: bronze
ha_category:
  - Monitoring
description: 从 Home Assistant 监控 RainbowMiner 加密货币挖矿软件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# RainbowMiner

**RainbowMiner** 集成 集成允许您监控 [RainbowMiner](https://github.com/RainbowMiner/RainbowMiner)，这是一款开源加密货币挖矿应用程序，可在算法、矿池和币种之间自动切换，以最大化收益。

RainbowMiner 运行一个本地 HTTP API 服务器，本集成会连接到该服务器。通过此集成，您可以在 Home Assistant 中跟踪您的挖矿状态、收益和功耗。

## 前提条件

1. 确保已在您网络中的某台机器上安装并运行 [RainbowMiner](https://github.com/RainbowMiner/RainbowMiner)。
2. 在 RainbowMiner 配置中启用 RainbowMiner API 服务器。默认情况下，API 服务器监听端口 4000。
3. 如果 RainbowMiner 中启用了 API 身份验证，请准备好您的 API 用户名和密码。只有在启用身份验证时才需要这些信息。

## 配置

要将 RainbowMiner device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rainbowminer)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rainbowminer) 按钮。

- 搜索 **RainbowMiner** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：RainbowMiner 服务器的主机名或 IP 地址。例如，`192.168.1.50` 或 `rainbowminer.local`。
- **`Port`**：RainbowMiner API 服务器监听的端口。默认为 `4000`。
- **`Username`**：API 用户名。仅在 RainbowMiner 中启用了 API 身份验证时才需要。
- **`Password`**：API 密码。仅在 RainbowMiner 中启用了 API 身份验证时才需要。

## 支持的功能

RainbowMiner 集成提供以下实体。

### 传感器

#### 通用传感器

以下传感器始终可用：

- **活跃矿工（Active miners）**：当前正在运行的矿工数量。
- **功耗（Power）**：所有正在运行的矿工的总功耗，单位为瓦特。
- **运行时间（Uptime）**：RainbowMiner 的启动日期和时间。

#### 以 mBTC 计的收益

以下传感器以 mBTC 显示收益，并且始终可用：

- **总收益（mBTC）**：自 RainbowMiner 开始跟踪以来的总收益。
- **未支付余额（mBTC）**：所有矿池中当前的未支付余额。
- **预计每日利润（mBTC）**：基于当前挖矿性能估算的每日利润。
- **每周收益（mBTC）**：过去一周的总收益。
- **每日收益（mBTC）**：过去一天的总收益。
- **每小时收益（mBTC）**：过去一小时的总收益。

#### 以本地货币计的收益

以下传感器显示转换为本地货币的收益。只要 Home Assistant 配置了货币，就会创建这些传感器：

- **总收益**：总收益金额，以您的本地货币计。
- **未支付余额**：当前的未支付余额，以您的本地货币计。
- **预计每日利润**：估算的每日利润，以您的本地货币计。
- **每周收益**：过去一周的总收益，以您的本地货币计。
- **每日收益**：过去一天的总收益，以您的本地货币计。
- **每小时收益**：过去一小时的总收益，以您的本地货币计。

如果 RainbowMiner API 没有您所配置货币的汇率，这些传感器将暂时报告 `unknown`，直到汇率可用为止。

## 数据更新

RainbowMiner 集成每 30 秒向 RainbowMiner API 服务器 轮询 一次以获取更新。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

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
