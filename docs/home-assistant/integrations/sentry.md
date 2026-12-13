---
title: Sentry
ha_release: 0.104
ha_domain: sentry
ha_integration_type: service
ha_category:
  - Cloud & developer tools
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@dcramer'
  - '@frenck'
description: 将错误记录到 Sentry。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Sentry

**Sentry** 集成 将 Home Assistant 连接到 [Sentry](https://sentry.io/)，这是一项可云端托管或自行托管的错误跟踪服务。它会捕获已记录的错误和未处理的异常，并将其发送到您的 Sentry 实例，您可以在其中浏览、搜索这些错误并接收警报。

如果您开发自定义集成，或者希望深入了解 Home Assistant 实例内部发生的错误，这将非常有用。Sentry 会对重复的错误进行分组，显示堆栈跟踪，并可以在出现新问题时通知您，因此您无需手动查看日志。

:::important
免费的 Sentry 账户每月包含 5000 个事件。根据 Home Assistant 发送的事件数量，您可能需要升级 Sentry 账户，或者接受一段时间内没有数据从 Home Assistant 流向 Sentry。
:::

## 前提条件

您需要一个 Sentry 账户和一个 <abbr title="Data Source Name">DSN</abbr>（数据源名称）。DSN 告诉 Home Assistant 应将错误事件发送到哪里。

获取 DSN 的方法：

1. 前往 **Projects**（项目）。
2. 选择 **Create project**（创建项目）。
3. 填写 **Give your project a name**（为项目命名）字段，分配一个团队，然后选择 **Create project**（创建项目）。
4. 选择页面顶部的 **Get your DSN**（获取您的 DSN）链接。您的 DSN 类似于 `https://examplePublicKey@o0.ingest.sentry.io/0`。

## 配置

要将 Sentry service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sentry)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sentry) 按钮。

- 搜索 **Sentry** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Sentry DSN`**：您的 Sentry 项目的数据源名称（DSN）。它告诉 Home Assistant 应将错误事件发送到哪里。

## 配置选项

设置完成后，您可以微调 Home Assistant 发送到 Sentry 的内容。前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，选择 **Sentry** 集成，然后选择齿轮图标 [mdi:cog-outline]（**Configure**，配置）。

- **The log level Sentry will register an event for**（Sentry 将为其注册事件的日志级别）：创建 Sentry 事件的最低日志级别。默认为 **error**。
- **The log level Sentry will record events as breadcrumbs for**（Sentry 将记录为面包屑的日志级别）：记录为面包屑（breadcrumb）的最低日志级别，面包屑会添加事件发生前的上下文。默认为 **warning**。
- **Optional name of the environment**（可选的环境名称）：用于在 Sentry 中区分事件的标签，例如 `production` 或 `development`。
- **Send handled events**（发送已处理的事件）：同时发送 Home Assistant 已捕获并处理的错误。默认关闭。
- **Send events from custom components**（发送来自自定义组件的事件）：包括源自自定义集成的错误。默认关闭。
- **Send events from third-party packages**（发送来自第三方软件包的事件）：包括源自第三方 Python 软件包的错误。默认关闭。
- **Enable performance tracing**（启用性能跟踪）：向 Sentry 发送性能跟踪数据。默认关闭。
- **Tracing sample rate**（跟踪采样率）：启用跟踪时发送的跟踪比例，介于 0.0 和 1.0 之间（1.0 表示全部发送）。默认为 1.0。

:::note
更改这些选项后，请重启 Home Assistant 以使其生效。
:::

## 支持的功能

Sentry 集成不会添加任何 实体。设置完成后，它会在后台运行，并在错误和未处理的异常发生时将其转发到您的 Sentry 实例。每个事件都会附带有关您安装环境的上下文信息（例如正在使用的集成），以帮助调试。

## 数据更新

Sentry 不会轮询数据。Home Assistant 会在错误发生时将事件发送到您的 Sentry 实例。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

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
