---
title: LlamaLab Automate
ha_release: 0.27
ha_domain: llamalab_automate
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Push notifications
ha_iot_class: Cloud Push
ha_quality_scale: legacy
ha_platforms:
  - notify
description: 关于如何将 LlamaLab Automate 通知添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**LlamaLab Automate** 集成 使用 Google 云消息服务将消息从 Home Assistant 推送到运行 LlamaLab [Automate](https://llamalab.com/automate/) 应用的 Android 设备。这可以作为 Tasker + AutoRemote 的替代方案。

## 前提条件

前往 [https://llamalab.com/automate/cloud/](https://llamalab.com/automate/cloud/) 并创建一个新的 API 密钥/密钥（secret）。

## 配置

要在你的安装中使用此通知 集成，请将以下内容添加到你的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: llamalab_automate
    api_key: YOUR_API_KEY
    to: YOUR_EMAIL_ADDRESS
```

```yaml
name:
  description: 设置可选参数 `name` 可以创建多个通知器（notifier）。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: notify
  type: string
api_key:
  description: 输入 Automate 的 API 密钥。
  required: true
  type: string
to:
  description: Automate-Fiber 所配置的电子邮件地址。
  required: true
  type: string
device:
  description: 接收消息的目标设备名称。
  required: false
  type: string
```

自动化示例：

```yaml
- action: notify.entity_id
      data:
        message: "This is the message"
        data:
          priority: Normal
```

嵌套 `data` 部分中的消息传递 `priority` 是可选的（默认值：Normal）。值 "High" 会尝试唤醒接收设备。

在 Automate 中接收云消息：

1. 添加一个新的流程（flow）
2. 插入 "Messaging -> Cloud message receive" 模块
3. 插入 "Interface -> Toast show" 模块
4. 将流程起点的 OK 连接到 Cloud receive 的 IN
5. 将 Cloud receive 的 OK 连接到 Toast show
6. 将 Toast show 的 OK 连接到 Cloud receive 的 IN
7. 点击 Cloud receive 并选择你在配置中设置的电子邮件账户
8. 为 Payload 指定一个变量名
9. 点击 Toast show 并将消息值设置为你指定的变量

如果你有多台设备配对到同一个 Google Mail 账户，并且希望单独控制每台设备上的 Automate 实例，可以将通知器设置为面向特定设备。要确定你的设备名称，请在流程中添加一个 Cloud Message send 模块，点击它并一直滚动到底部。设备名称区分大小写。
