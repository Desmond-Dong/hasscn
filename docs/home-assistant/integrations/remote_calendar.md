---
title: Remote Calendar
ha_release: 2025.4
ha_domain: remote_calendar
ha_integration_type: service
ha_category:
  - Calendars & to-dos
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@Thomas55555'
  - '@allenporter'
ha_platforms:
  - calendar
  - diagnostics
description: 在 Home Assistant 中使用远程日历的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Remote Calendar

**Remote calendar** 集成 集成允许您在 Home Assistant 中读取日历，以驱动自动化。

## 已知限制

该集成支持 HTTP Basic Authentication，但无法连接到需要其他特殊标头的资源。

## 安装说明

## 配置

要将 Remote Calendar service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=remote_calendar)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=remote_calendar) 按钮。

- 搜索 **Remote Calendar** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

请在配置流程中提供以下信息。

- **`Calendar Name`**：日历的名称，您可以随意选择一个名称。
- **`Calendar URL`**：远程日历的 URL。例如：`https://calendar.google.com/calendar/ical/p07n98go11onamd08d0kmq6jhs%40group.calendar.google.com/public/basic.ics`
- **`Verify SSL certificate`**：通过 HTTPS 连接时启用 SSL 证书验证。

如果日历 URL 需要身份验证，系统将在额外的设置步骤中提示您输入用户名和密码。

- **`Username`**：用于 HTTP Basic Authentication 的用户名。
- **`Password`**：用于 HTTP Basic Authentication 的密码。

## 数据更新

在集成启动时，我们会从远程获取数据。如果更新失败，集成会再次尝试获取数据。之后，日历的更新间隔设置为每 24 小时一次。

### 定义自定义轮询间隔

如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。

要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作：

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，并选择您的集成。
2. 在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择**系统选项**。
3. 关闭**启用变更轮询**，然后选择**更新**。
   - 如果 Home Assistant 要求您重启，请重启它。
4. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，并选择**创建自动化** > **创建新自动化**。
5. 添加您希望轮询数据时的触发器和条件。
6. 选择**添加动作**，选择**按类型**，选择**执行动作**，然后选择**执行动作**旁边的 **+**。
7. 在**动作**下，搜索并选择[**更新实体**](/home-assistant/actions/homeassistant.update_entity/)动作。
8. 在**要更新的实体**下，选择您想要轮询的实体。
   - 您只能选择实体。不支持区域、设备和标签。
9. 选择**保存**。

许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。

## 支持的功能

该集成仅支持读取日历。日历实体（entity）具有表示下一个即将发生的事件（仅限一个）的状态和属性。日历的所有事件都可以显示在日历仪表盘（dashboard）中。

### 已取消的事件

日历可以保留已取消的事件而不是将其删除。Home Assistant 会将其排除在外：它不会出现在日历中，不会改变日历实体的状态，也不会触发[日历自动化](/home-assistant/integrations/calendar/#automation)。

## 日历事件自动化

单个日历*事件*可以驱动如下自动化：

- 在名为*垃圾回收*的事件*开始**前 12 小时*通知我。

请参阅[日历自动化](/home-assistant/integrations/calendar#automation)了解概览，并阅读有关[日历触发器变量](/home-assistant/docs/automation/trigger-data/#calendar-triggers)的更多信息，了解可在条件或动作中使用的信息，例如事件的 `summary`、`description`、`location` 等。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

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
