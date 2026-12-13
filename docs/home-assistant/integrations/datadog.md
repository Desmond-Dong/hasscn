---
title: Datadog
ha_release: 0.45
ha_domain: datadog
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: service
ha_category:
  - Monitoring
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@bm1549'
description: 将数据和事件发送到 Datadog。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Datadog

**Datadog** 集成 使用 [Datadog Agent](https://docs.datadoghq.com/guides/basic_agent_usage/) 将所有状态变更发送到 [Datadog](https://www.datadoghq.com/)。

Datadog 允许你对自己的数据进行分析、监控、交叉引用并设置告警。你可以使用它来检测统计异常、实时查看来自多个数据源的图表，并将关键告警发送到 Slack。

<p class='img'>
  <img src='/home-assistant/images/screenshots/datadog-board-example.png' />
</p>

该集成还会将活动跟踪产生的事件发送到 Datadog，让你能够将这些事件与你的数据关联起来。

<p class='img'>
  <img src='/home-assistant/images/screenshots/datadog-event-stream.png' />
</p>

## 设置

你需要在 Home Assistant 可访问的网络中安装 Datadog agent。

在 [Datadog Agent 配置](https://github.com/DataDog/datadog-agent/blob/main/pkg/config/config_template.yaml#L2203-L2207)中，你必须启用 [DogStatsD](https://docs.datadoghq.com/developers/dogstatsd/) 非本地流量，以允许从 `localhost` 之外收集 StatsD 数据。

## 配置

要将 Datadog service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=datadog)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=datadog) 按钮。

- 搜索 **Datadog** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`host`**：你的 Datadog 主机的 IP 地址或主机名，例如 `192.168.1.23`。
- **`port`**：要使用的端口。
- **`prefix`**：要使用的指标前缀。
- **`rate`**：发送到 Datadog 的 UDP 数据包的采样率。

## 移除集成

该集成遵循标准的集成移除流程。无需额外步骤。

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
