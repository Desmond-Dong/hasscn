---
title: 在自动化中使用 Piper TTS
toc: false
description: This procedure shows you how to create a text-to-speech action. For this, we use our local text-to-speech engine, Piper, 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 在自动化中使用 Piper TTS

This procedure shows you how to create a text-to-speech action. For this, we use our local text-to-speech engine, Piper, and the media player entity. Home Assistant can then speak to you over your media player as part of an automation.

1. 前往 **[![Open Settings > Automations & Scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)**，然后选择 **创建自动化**。
2. 选择 **创建新的自动化**，然后选择 **添加动作**。
3. 在下拉菜单中，搜索或选择 **TTS: Speak**。
   ![选择 TTS 动作](/home-assistant/images/assist/speak-action.png)
4. 要使用完全本地的文本转语音处理，请在 **选择实体** 控件中选择 **piper**。
   ![选择 Piper](/home-assistant/images/assist/select-entity.png)
5. 选择您希望自动化使用的媒体播放器。
6. 输入您希望在此自动化中听到的文本。
   ![输入要播报的文本](/home-assistant/images/assist/media-message.png)
7. 您的文本转语音动作现在已可以在脚本或自动化中使用了。
8. 保存您的动作。
