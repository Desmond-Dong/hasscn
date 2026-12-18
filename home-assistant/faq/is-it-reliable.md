> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Home Assistant 可靠吗？

可靠。Home Assistant 的设计目标就是在你家中日常使用的可靠性。

[Zigbee](/home-assistant/integrations/zha/index.md)、[Z-Wave](/home-assistant/integrations/zwave_js/index.md)、[Matter](/home-assistant/integrations/matter/index.md)、[Thread](/home-assistant/integrations/thread/index.md) 和 [ESPHome](/home-assistant/integrations/esphome/index.md) 等本地协议完全在你自己的网络上运行，因此即使你的互联网连接或厂商的云服务中断，它们也能继续工作。这种本地控制也意味着你的 自动化 会继续运行。

Home Assistant 的新版本在每月的第一个星期三发布。你可以在[每次更新前创建 backup](/home-assistant/common-tasks/general/backups/index.md#setting-up-an-automatic-backup-process)，内置的[修复系统](/home-assistant/integrations/repairs/index.md)会主动标记问题，让你在它们成为麻烦之前解决。

了解更多：

- [Home Assistant 更新会破坏功能吗？](/home-assistant/faq/do-updates-break-things/index.md)
- [备份](/home-assistant/common-tasks/general/backups/index.md)
- [修复](/home-assistant/integrations/repairs/index.md)
- [浏览所有集成](/home-assistant/integrations/index.md)
