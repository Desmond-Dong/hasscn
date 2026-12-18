> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 我的集成没有显示

如果你设置的集成没有出现在 Home Assistant 中，原因几乎总是在日志里。前往 [![Open Settings > System > Logs in your Home Assistant instance.](https://my.home-assistant.io/badges/logs.svg)](https://my.home-assistant.io/redirect/logs/)，查找提到该集成的错误。

如果你是通过 `configuration.yaml` 配置的集成，而 YAML 文件有错误，Home Assistant 将拒绝加载受影响的部分。你可以在重启之前检查你的配置：

- [Operating System](/home-assistant/common-tasks/os/index.md#configuration-check)
- [Container](/home-assistant/common-tasks/container/index.md#configuration-check)

大多数集成都是通过用户界面设置的，完全不需要任何 YAML。关于何时需要以及何时不需要 YAML 的更多信息，请参阅[使用 Home Assistant 需要学习 YAML 吗？](/home-assistant/faq/index.md#do-i-need-to-learn-yaml-to-use-home-assistant)。
