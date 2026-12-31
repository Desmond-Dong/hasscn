> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Home Assistant Alerts

**Home Assistant Alerts** 集成 集成将
[Home Assistant Alerts](https://alerts.home-assistant.io) 网站集成到
您的 Home Assistant 实例中。

此集成会获取 Home Assistant 团队发布的警报，如果发现影响您系统的警报，
会在 [Home Assistant 修复](/home-assistant/integrations/repairs/index.md)
仪表盘中显示。

## 配置

此集成默认启用，除非您从 `configuration.yaml` 文件中禁用或移除了
[`default_config:`](/home-assistant/integrations/default_config/index.md) 行。
如果是这种情况，以下示例展示了如何手动启用此集成：

```yaml
# Example configuration.yaml entry
homeassistant_alerts:
```
