> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Wi-Fi 需要一直插着 USB 存储棒吗？

不需要。USB `CONFIG` 存储棒只使用一次，用于将网络配置文件导入 `/etc/NetworkManager/system-connections/`。之后，你就可以安全地将其移除。没有存储棒，Home Assistant 也会记住你的 Wi-Fi 设置。
