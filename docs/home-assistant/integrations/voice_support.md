---
title: 语音支持
ha_release: 2026.12
ha_domain: voice_support
related:
  - docs: /integrations/labs/
  - title: Home Assistant Labs
  - docs: /voice_control/
  - title: Assist
ha_integration_type: service
ha_category:
  - Voice assistants
ha_iot_class: Local Push
ha_quality_scale: internal
ha_config_flow: true
ha_codeowners:
  - '@synesthesiam'
  - '@arturpragacz'
description: 测试 Home Assistant 中的下一代语音功能。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 语音支持

**语音支持**（Voice support）集成 集成让您可以测试 Home Assistant 中的下一代语音功能。

它将 Home Assistant 连接到 **Voice Support** 应用，该应用会对您的语音卫星设备听到的内容提供第二重判断：

- **唤醒词验证**：您的卫星设备在设备本身上检测唤醒词。这一检测必须快速完成，所以它有点过于敏感。当卫星设备被唤醒时，Home Assistant 会将音频发送给该应用，由它使用一个大得多的模型进行校验。如果实际上并不是唤醒词，例如电视说出了听起来像 "Okay Nabu" 的话，该命令就会被丢弃，什么也不会发生。
- **唤醒词后无需停顿**：您可以将唤醒词和命令连在一起说，例如 "Okay Nabu, turn on the lights"。在没有下一代语音的情况下，您的卫星设备会播放唤醒提示音，您需要等它播放完再说话。开启下一代语音后，则没有唤醒提示音。
- **命令结束检测**：该应用还会监听您何时停止说话。它更擅长听清较小的声音和儿童的声音，因此您的命令被截断的情况会更少。

下一代语音是 [Home Assistant Labs](/home-assistant/integrations/labs/) 中的预览功能。它仍在开发中，可能会有所变化。

## 前提条件

- 一个会向 Home Assistant 发送其被唤醒前那一段音频的语音卫星设备。[Home Assistant Voice Preview Edition](https://www.home-assistant.io/voice-pe/) 需要为此安装 beta 固件。请参阅[在 Voice Preview Edition 上安装 beta 固件](#installing-the-beta-firmware-on-the-voice-preview-edition)。
- 该应用可以验证的唤醒词。它目前可以验证 **Okay Nabu**、**Hey Jarvis** 和 **Hey Mycroft**。卫星设备上启用的每个唤醒词都必须是其中之一。如果卫星设备还启用了其他唤醒词，例如自定义唤醒词，Home Assistant 将不会验证它的任何唤醒词。

不受支持的卫星设备和唤醒词将继续完全按照今天的方式工作，没有第二重判断。

### 在 Voice Preview Edition 上安装 beta 固件

1. 前往 [![Open **设置** > **设备与服务** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，打开您的 Voice Preview Edition 的设备页面。
2. 在**配置**下，启用 **Beta 固件**开关。它默认是禁用的。请参阅[启用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
   - 您可以通过它的试管图标 [mdi:test-tube] 识别该开关。
3. 打开 **Beta 固件**开关。
   - 结果：稍等片刻后，该设备的固件更新实体将提供 beta 固件。
4. 在**配置**下，选择该固件更新实体。
   - 这个实体没有自己的名称，因此它会以您的设备名称列出。其状态为**已是最新**或**有可用更新**。
5. 选择**更新**。

## 开启下一代语音

1. 前往 [![Open **设置** > **系统** > **Labs** in your Home Assistant instance.](https://my.home-assistant.io/badges/labs.svg)](https://my.home-assistant.io/redirect/labs/)。
2. 打开**下一代语音**。

接下来会发生什么取决于您运行 Home Assistant 的方式：

- **Home Assistant OS**：Home Assistant 会为您安装并启动 Voice Support 应用，并设置好集成。无需其他操作。
- **Home Assistant Container**：您需要自己运行 Voice Support 应用。请按照[在容器中运行应用](#running-the-app-in-a-container)中的步骤操作。

应用首次启动时，会下载一个约 174&nbsp;MB 的语音模型。在下载完成之前，唤醒词的检查将在没有该模型的情况下进行。

## 在容器中运行应用

如果您在容器中运行 Home Assistant，Home Assistant 无法为您安装应用。请改为在同一台机器或网络中的另一台机器上运行该应用的独立镜像。

### Docker Compose

```yaml
services:
  voice-support:
    container_name: voice-support
    image: ghcr.io/ohf-voice/app-voice-support-standalone:latest
    network_mode: host
    volumes:
      - ./voice-support:/data
    restart: unless-stopped
```

### Docker CLI

```bash
docker run -d \
  --name voice-support \
  --network=host \
  -v /PATH_TO_YOUR_DATA:/data \
  --restart=unless-stopped \
  ghcr.io/ohf-voice/app-voice-support-standalone:latest
```

该应用监听端口 `10900`。`/data` 卷用于保存已下载的语音模型，这样在容器重建时就不会重新下载。

Home Assistant 与该应用之间通过未加密的 HTTP 通信，这些流量包含来自您卫星设备麦克风的音频。请在可信的网络上运行该应用，并且不要将端口 `10900` 暴露到互联网上。

使用主机网络时，该应用会在您的网络上自我宣告，Home Assistant 会发现它。如果您无法使用主机网络，请改用 `-p 10900:10900`（或在 Docker Compose 中使用 `ports: ["10900:10900"]`）发布端口，并手动添加集成。

### 将 Home Assistant 连接到应用

请先在 Labs 中开启**下一代语音**。在此之前，Home Assistant 会忽略该应用。如果您在开启该功能之前应用已经在运行，请重启 Home Assistant 或手动添加集成。

您可以将 Home Assistant 连接到一个 Voice Support 应用。如果 Home Assistant 发现了该应用，它会显示在 [![Open **设置** > **设备与服务** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下。选择**添加**来进行设置。否则，请手动添加集成：

## 配置

要将 语音支持 service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=voice_support)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=voice_support) 按钮。

- 搜索 **语音支持** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：运行 Voice Support 应用的机器的主机名或 IP 地址。
- **`Port`**：Voice Support 应用监听的端口。默认为 `10900`。

请保持应用为最新版本。如果 Home Assistant 和该应用使用的协议版本不同，集成将无法连接，并会要求您更新应用或 Home Assistant。在 Home Assistant OS 上，Home Assistant 会自动保持其安装的应用为最新版本。

## 如果应用已停止

一切都不会停止工作。唤醒词将在没有第二重判断的情况下被接受，Home Assistant 会自行检测您命令的结束。这就是没有该应用时您的卫星设备的行为方式。

## 关闭下一代语音

在 [![Open **设置** > **系统** > **Labs** in your Home Assistant instance.](https://my.home-assistant.io/badges/labs.svg)](https://my.home-assistant.io/redirect/labs/) 中关闭**下一代语音**。

在 Home Assistant OS 上，Home Assistant 会自动移除集成并卸载它所安装的 Voice Support 应用。它会先为该应用创建备份。

如果您自己安装了该应用，或在容器中运行它，Home Assistant 会将其保留在原处。请自行移除集成，并卸载该应用或停止其容器。

## 故障排除

### 无法设置 Voice Support 应用

在 Home Assistant OS 上，当 Home Assistant 无法安装或启动该应用时，会创建一个修复问题。请在 [![Open **设置** > **应用** > **安装应用** in your Home Assistant instance.](https://my.home-assistant.io/badges/supervisor_store.svg)](https://my.home-assistant.io/redirect/supervisor_store/) 中检查该应用，然后重启 Home Assistant 再试一次。

### Home Assistant 无法连接到应用

- 检查应用的容器是否正在运行，以及其日志中是否没有错误。
- 检查 Home Assistant 是否可以通过端口 `10900` 访问该应用，例如使用 `curl http://HOST:10900/info`。
- 如果您发布端口而不是使用主机网络，请输入运行该容器的机器的 IP 地址，而不是容器的名称。

## 移除集成

请先按照[关闭下一代语音](#turning-off-next-generation-voice)中的说明关闭**下一代语音**。在 Home Assistant OS 上，这已经会移除集成。如果您在该功能仍然开启时移除集成，Home Assistant OS 会在下次 Home Assistant 启动时重新设置它。

此集成遵循标准的集成移除流程。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。

在 Home Assistant OS 上，如果是 Home Assistant 安装的 Voice Support 应用，移除集成时也会备份并卸载该应用。
