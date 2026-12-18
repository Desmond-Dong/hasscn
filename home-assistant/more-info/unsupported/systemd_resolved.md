> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Systemd-Resolved

## 问题

systemd-resolved 通过 D-Bus 用于解析 Home Assistant、Supervisor 以及应用（apps，以前称为附加组件）发起的 DNS 查询。如果没有它，DNS 将无法在您的安装中正常工作。

## 解决方法

如果您看到关于 D-Bus 问题的消息，请[先解决该问题](/home-assistant/more-info/unsupported/dbus.md#the-solution)。

如果 systemd-resolved 服务未运行或已被禁用，请启用并启动它。

如果这没有帮助，请重新启动您的操作系统。

作为最后的手段，您需要使用受支持的操作系统之一重新安装运行 Supervisor 的主机，[请参阅此处的说明](/home-assistant/more-info/unsupported/os.md)。
