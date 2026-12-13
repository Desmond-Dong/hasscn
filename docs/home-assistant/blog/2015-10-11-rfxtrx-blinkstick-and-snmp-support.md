---
title: 0.7.5：Blinkstick、SNMP、Telegram
description: Home Assistant 0.7.5 已发布，新增对 RFXtrx、Blinkstick、SNMP 和 Telegram 的支持。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。
search: false
---

# 0.7.5：Blinkstick、SNMP、Telegram

我们发现两个足够烦人的问题，因此值得发布 0.7.5：

- Home Assistant 软件包未包含 CloudMQTT 证书。
- 核心中的一个缺陷会在某些平台被加载两次时引发问题。

本次发布还包含一些新平台（因为它们源源不断地出现！）：

<img src='/home-assistant/images/supported_brands/blinkstick.png' style='border:none; box-shadow: none; float: right;' height='50' /><img src='https://brands.home-assistant.io/rfxtrx/logo.png' style='border:none; box-shadow: none; float: right; clear: right;' height='50' /><img src='/home-assistant/images/supported_brands/telegram.png' style='border:none; box-shadow: none; float: right; clear: right;' height='50' />

 - 灯光：新增 blinkstick 平台（[@alanbowman](https://github.com/alanbowman)）
 - 设备追踪器：新增 [SNMP 平台](/home-assistant/integrations/snmp)（[@tomduijf](https://github.com/tomduijf)）
 - 灯光：新增 [rfxtrx 平台](/home-assistant/integrations/rfxtrx#lights)（[@badele](https://github.com/badele)）
 - 开关：新增 [rfxtrx 平台](/home-assistant/integrations/rfxtrx#switches)（[@badele](https://github.com/badele)）
 - 通知：新增 [telegram 平台](/home-assistant/integrations/telegram_bot)（[@fabaff](https://github.com/fabaff)）

此外，[@maddox](https://github.com/maddox) 扩展了媒体播放器，使其支持播放媒体命令。该功能已在 [iTunes 平台](/home-assistant/integrations/itunes)中实现。
