---
title: OS-Agent 问题
description: 关于缺少 OS-Agent 导致安装被标记为不受支持的更多信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# OS-Agent 问题

## 问题所在

OS-Agent 是 Supervisor 在主机上处理额外任务的方式，
没有它，Supervisor 将无法完成其任务和职责。

## 解决方法

Home Assistant Operating-System 自 6.0 版本起已预装此组件——你可能需要重启系统。

如果 OS-Agent 守护进程未运行，请启动它。
如果[未安装 OS-Agent](https://github.com/home-assistant/os-agent)，你需要安装它。
