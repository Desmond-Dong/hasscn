> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 我想在主机或 SD 卡上查找我的文件，它们在哪里？

在 Home Assistant Operating System 安装中，你的文件位于 `/mnt/data/supervisor/` 内的数据分区中。
在 SD 卡本身上，这是一个标签为 `hassos-data` 的 EXT4 分区。

有关文件访问的信息，请参阅[配置文件访问](/home-assistant/common-tasks/os/index.md#configuring-access-to-files)部分。
