---
title: Supervisor 设置失败
description: 有关设置阶段失败为何导致安装处于不健康状态的更多信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Supervisor 设置失败

## 问题所在

当任何设置任务未能完成时就会发生这种情况，原因可能是 Supervisor 启动时主机尚未完全就绪，或者 [DBUS] 未正常工作。

## 解决方案

如果问题与 DBUS 有关，你还会看到一条关于此问题的不受支持提示；你可以查看[这里][DBUS]了解如何解决。

如果 DBUS 不是问题所在，你首先应该尝试重启 Supervisor。

也可以通过 CLI 运行以下命令来完成此操作：

```bash
ha supervisor restart
```

如果这没有帮助，或者你无法访问 CLI，可以尝试重启主机。可以通过前往 [![Open **Settings** > **System** > **Hardware** in your Home Assistant instance.](https://my.home-assistant.io/badges/hardware.svg)](https://my.home-assistant.io/redirect/hardware/) 来完成。然后，选择右上角的电源 [mdi:power] 图标，选择 **More options**，然后选择 **Reboot system**。

为帮助我们使设置更加稳健，请在 [![Open **Settings** > **System** > **Analytics** in your Home Assistant instance.](https://my.home-assistant.io/badges/analytics.svg)](https://my.home-assistant.io/redirect/analytics/) 面板中启用诊断和崩溃日志的共享。

[DBUS]: /more-info/unsupported/dbus
