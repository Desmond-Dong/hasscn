---
title: System Health
ha_release: 0.87
ha_domain: system_health
ha_integration_type: system
ha_quality_scale: internal
description: System Health 集成将报告系统信息，并允许您运行系统诊断。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**System Health**（系统健康）集成 提供了一个 API，用于提供系统及其组件的信息。它还允许您运行诊断工具来排查问题。

这些数据可以在 [![Open **设置** > **系统** > **修复** in your Home Assistant instance.](https://my.home-assistant.io/badges/repairs.svg)](https://my.home-assistant.io/redirect/repairs/) 中查看。从右上角的三个点 [mdi:dots-vertical] 菜单中，选择 **系统信息**。

[![Open **System information** in your Home Assistant instance.](https://my.home-assistant.io/badges/system_health.svg)](https://my.home-assistant.io/redirect/system_health/)

数据包括有关您的系统架构、操作系统及版本、Home Assistant 安装类型和版本、Python 版本、前端版本、您拥有的[仪表盘](/home-assistant/dashboards/dashboards/)和[视图](/home-assistant/dashboards/views/)数量等更多信息。

此集成默认启用，除非您已从配置中禁用或移除了 [`default_config:`](/home-assistant/integrations/default_config/) 行。如果是这种情况，以下示例展示了如何手动启用此集成：

```yaml
# Example configuration.yaml entry
system_health:
```
