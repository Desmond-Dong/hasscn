---
title: Docker 网关未受保护
description: 当网关防火墙规则无法应用时，如何解决相关问题。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Docker 网关未受保护

## 问题

Home Assistant Supervisor 未能应用限制访问内部 Docker 网络网关的防火墙规则。作为安全措施，使用主机网络的应用在问题解决前将无法启动。

出现这种情况的原因可能是：

- 主机系统上没有 `iptables` 或 `ip6tables` 命令。
- 负责应用规则的 systemd 服务执行失败。
- 与 systemd 的 D-Bus 通信出现问题。

## 解决方法

尝试重启系统：前往 [![Open **Settings** > **System** > **Hardware** in your Home Assistant instance.](https://my.home-assistant.io/badges/hardware.svg)](https://my.home-assistant.io/redirect/hardware/)，然后选择右上角的电源 [mdi:power] 图标，选择 **More options**，再选择 **Reboot system**。

如果重启后问题仍然存在，请[提交 issue](https://github.com/home-assistant/supervisor/issues)，并附上完整的 Supervisor 日志。您可以在 [![Open **Settings** > **System** > **Logs** in your Home Assistant instance.](https://my.home-assistant.io/badges/logs.svg)](https://my.home-assistant.io/redirect/logs/) 中，从日志源下拉菜单中选择 **Supervisor** 来下载日志。
