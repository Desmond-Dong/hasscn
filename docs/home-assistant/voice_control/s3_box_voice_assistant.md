---
title: ESP32-S3-BOX 语音助手
product_name: ESP32-S3-BOX
device_name_entry: ESP32-S3-BOX
config_link: /voice_control/s3_box_voice_assistant/#to-delete-the-configuration-from-esphome
related:
  - docs: /voice_control/troubleshooting/
  - title: Assist 通用故障排除章节
  - docs: /voice_control/troubleshooting_the_s3_box/
  - title: ESP32-S3-BOX-3 故障排除
  - docs: /common-tasks/os/#configuring-access-to-files
  - title: 访问您的配置文件
  - docs: /voice_control/about_wake_word/
  - title: 启用唤醒词
  - docs: /voice_control/s3-box-customize/#customizing-on-device-wake-words-microwakeword
  - title: 使用设备端唤醒词自定义 S3-BOX
  - url: https://esphome.io/projects/
  - title: ESPHome 项目页面
description: 本教程将指导您把 ESP32-S3-BOX、ESP32-S3-BOX-3(B) 或 ESP32-S3-BOX-Lite 变成 Home Assistant 语音助手。注意，术语 ESP32-S3-BOX 可能用于指代这 3 种产品变体中的任 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# ESP32-S3-BOX 语音助手

本教程将指导您把 ESP32-S3-BOX、ESP32-S3-BOX-3(B) 或 ESP32-S3-BOX-Lite 变成 Home Assistant 语音助手。注意，术语 ESP32-S3-BOX 可能用于指代这 3 种产品变体中的任意一种。

<lite-youtube videoid="erf7HqTwCGs" videotitle="Okay Nabu! Open-source voice assistant running on an Espressif ESP32-S3-Box
"></lite-youtube>

## 前提条件

- Home Assistant 2023.12 或更高版本，通过 Home Assistant Operating System 安装。如果您尚未安装 Home Assistant，请参阅[安装页面](/home-assistant/installation/)获取说明。
- [Home Assistant Link](/home-assistant/voice_control/voice_remote_cloud_assistant/) 或手动配置的 [Assist 流水线（pipeline）](/home-assistant/voice_control/voice_remote_local_assistant)
- 您的 2.4&nbsp;GHz Wi-Fi 网络的密码
- 桌面端（非 Android/iOS）的 Chrome 或 Edge 浏览器
- 以下 Espressif ESP32-S3-BOX 变体之一：
  - ESP32-S3-BOX-3B
  - ESP32-S3-BOX-3、ESP32-S3-BOX 或 ESP32-S3-BOX-Lite（目前已不在市场上销售）
- 用于连接 ESP32-S3-BOX 的 USB-C 数据线
- 本流程假设这是您首次在该设备上安装 ESPHome 固件。如果您之前已完成本教程，现在想安装最新软件版本，请按照[更新 S3-BOX 上的软件](#updating-the-software-on-the-s3-box)中的步骤操作。

## 将软件安装到 ESP32-S3-BOX 上

在将此设备与 Home Assistant 一起使用之前，您需要在其上安装一些软件。

## 检查唤醒词设置

1. 确保您的助手已[启用唤醒词](/home-assistant/voice_control/install_wake_word_add_on/)，使用“OK Nabu”。
2. 在 **Devices** 下，在 ESP32-S3-BOX* 条目上选择 **Device** 以打开设备页面。
3. 检查设备设置：
    - 如果您愿意，可以在 ESP32-S3 设备上处理唤醒词，而不是在您的 Home Assistant 服务器上。（服务器是安装了 Home Assistant 的设备，例如 Home Assistant Green）：
    - 在 **Wake word engine location** 下，如果您希望唤醒词在设备本身上处理而不是在 Home Assistant 中处理，请选择 **On device**。
      - 本地处理速度更快。
      - 此时唤醒词为 *Okay Nabu*。

4. 如果您选择了设备端唤醒词，但不想使用 *Okay Nabu*，您可以更改设备端唤醒词。
   - 目前支持的替代选项为 *Hey Jarvis* 或 *Alexa*。
   - 要更改您的唤醒词，请按照[使用设备端唤醒词自定义 S3-BOX-3](/home-assistant/voice_control/s3-box-customize/#customizing-on-device-wake-words-microwakeword) 中的步骤操作。
5. 恭喜！您现在可以通过带有显示屏的 ESP32 设备语音控制 Home Assistant 了。现在试着说几个命令吧。

## 控制 Home Assistant

1. 说出您的唤醒词。在本教程中，请使用“OK Nabu”。
2. 说出一个[受支持的语音命令](/home-assistant/voice_control/builtin_sentences/)。例如，*打开灯*。
   - 意图（intent）处理完成后，LED 会亮起绿灯，Home Assistant 会确认该操作。
      - 请确保您使用的区域名称与您在 Home Assistant 中定义的完全一致。
      - 您也可以提问，例如：
          - *前门锁上了吗？*
          - *客厅里哪些灯开着？*
3. 您的命令不受支持？使用[句子触发器（sentence trigger）](/home-assistant/voice_control/custom_sentences/)添加您自己的命令。

## 关闭麦克风或屏幕

1. 如果您不想让 Assist 在一段时间内监听您，可以关闭麦克风。
   - 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **ESPHome** 集成。
      - 在 **ESP32-S3-BOX-3** 下，选择 **1 device**。
      - 启用 **Mute**。
      - ESP32-S3-BOX-3 的屏幕也会随之关闭。

      ![Toggle to enable/disable Mute](/home-assistant/images/assist/wake_word_disable.png)
2. 如果您只想使用唤醒词，但不想使用屏幕，可以将其关闭。
   - 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **ESPHome** 集成。
     - 在 **ESP32-S3-BOX-3** 下，选择 **1 device**。
     - 禁用 **Screen**。

      ![Toggle to enable/disable wake word](/home-assistant/images/assist/s3-box-disable-screen.png)

## 更新 S3-BOX 上的软件

要更新 S3-BOX 上的软件，请按照以下与您的设置相符的步骤操作。

- **选项 1**：您使用的是 Home Assistant 2024.7 或更高版本，且未手动修改过 S3-BOX 的 ESPHome 配置：
  - 一旦有可用更新，您将收到更新通知，与其他任何更新一样。
  - 要直接在您的盒子上安装预编译的新固件，请确保 S3-BOX 已连接到您的网络，然后在 **ESP32 S3 BOX...Firmware** 下选择 **Install**。
- **选项 2**：您使用的是 Home Assistant 2024.6 或更早版本，且未手动修改过 S3-BOX 的 ESPHome 配置：
  - 按照[将软件安装到 S3-BOX 上](#installing-the-software-onto-the-esp32-s3-box)流程中的第 1-3 步操作。
    - 这将为您的 S3-BOX 安装最新的预编译固件。
- **选项 3**：您已手动修改了 S3-BOX 的配置文件：
  - 您需要编译自己的固件。为此，您可以：
    - 使用 Home Assistant 中的 ESPHome 仪表盘附加组件。这是最简单的选项，但往往速度最慢，并且可能会失败，尤其是在较旧的系统或内存/CPU 资源有限的系统上。
    - 按照 [ESPHome 文档](https://esphome.io/guides/getting_started_command_line/)中的步骤操作，并使用桌面级系统来编译和安装固件。初始设置较为复杂，但过程明显更快、更可靠。
