---
title: Google Calendar
ha_release: 0.33
ha_domain: google
api: Google Calendar API
api_link: https://console.cloud.google.com/apis/library/calendar-json.googleapis.com
ha_integration_type: service
ha_category:
  - Calendars & to-dos
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@allenporter'
ha_platforms:
  - calendar
  - diagnostics
description: 在 Home Assistant 中使用 Google 日历的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Google Calendar

**Google 日历**（Google Calendar）集成 允许您将 [Google 日历](https://calendar.google.com) 连接到 Home Assistant。该集成会添加 日历 实体（entity），显示在*日历*仪表盘上，并可用于基于任意事件的自动化，或仅限于特定匹配条件。

## 前提条件

您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。目前推荐的做法是为 Google 日历创建 *Web Auth* 凭据，因为
相同的凭据适用于所有 Google 集成。以前，此集成仅支持
*Device Auth*，这些凭据已不再推荐。您可以继续使用 *Device Auth*
凭据，但它们只能用于 Google 日历。

### 场景 1：您已有凭据

在这种情况下，您只需启用 API：

1. 转到 Google Cloud 控制台的 [Google Calendar API](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com) 。
2. 确认已选择正确的项目，然后选择**启用**。
3. 按照[配置](#configuration)部分中所述的步骤继续操作。
### 场景 2：您尚未设置凭据

在这种情况下，您需要先生成客户端密钥：

<details>
<summary>生成客户端 ID 和客户端密钥</summary>

本节介绍如何在 Google Cloud 控制台中生成客户端 ID 和客户端密钥。

1. 转到 [Google Cloud 控制台](https://console.cloud.google.com/)。
2. 选择**创建或选择项目**，然后选择**新建项目**，输入项目名称，再选择**创建**。
3. 项目打开后，请确保它已在顶部的控制台工具栏中被选中。如果没有，请选中它。
4. 转到 [Google Calendar API](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com) ，然后选择**启用**。
5. 转到 Google Auth Platform 控制台中的[品牌页面](https://console.cloud.google.com/auth/branding)。
6. 如果尚未配置 Google Auth Platform，请选择**开始使用**：
   - 在**应用信息**下，输入应用名称（例如 *Home Assistant*），并在**用户支持电子邮件**处选择您的电子邮件地址。然后选择**下一步**。
   - 在**受众群体**下，选择**外部**，然后选择**下一步**。
   - 在**联系信息**下，输入您的电子邮件地址，然后选择**下一步**。
   - 查阅 Google API Services User Data Policy。如果您同意，请勾选复选框，然后选择**继续**和**创建**。
7. 在左侧边栏中，选择**品牌**：
   - 在**应用网域**下，为**应用主页**、**应用隐私权政策链接**和**应用服务条款链接**输入 `https://home-assistant.io`。
   - 在**已获授权的网域**下，添加 `home-assistant.io`。
8. 在左侧边栏中，选择**受众群体**：
   - 在**发布状态**下，选择**发布应用**。
     > 否则，您的凭据将每 7 天过期一次。
   - 如果您将应用保持在**测试**状态，请在**测试用户**下选择**添加用户**，添加您的 Google 账号电子邮件地址，然后选择**保存**。
9. 在左侧边栏中，选择**客户端**：
   - 选择**创建客户端**。
   - 对于**应用类型**，请选择**Web 应用**，并为客户端指定一个名称（例如 `Home Assistant Client`）。
   - 在**已获授权的重定向 URI**下，添加 `https://my.home-assistant.io/redirect/oauth`,，然后选择**创建**。
     > **注意**：这不是占位符。这是必须使用的 URI。
10. 在随后弹出的对话框中，记下**客户端 ID** 和**客户端密钥**。关闭对话框后，您将_无法_再次获取它们。
   - 记下这些字符串后，选择**确定**以关闭。
   - 恭喜！您现在成为了客户端密钥的守护者。请将它珍藏于您的宝箱之中。在大多数情况下，您的新凭据会在几分钟内生效。不过，Google 表示，在某些情况下，激活可能需要长达五个小时。

</details>

## 配置

要将 Google Calendar service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=google)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=google) 按钮。

- 搜索 **Google Calendar** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

集成设置接下来会指导你输入[应用凭据](/home-assistant/integrations/application_credentials/)（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 连接到 Google Calendar。

<details>
<summary>OAuth 与设备授权步骤</summary>

1. 继续执行选择你想要授权的账户的步骤。

2. **注意**：你可能会收到一条消息，告知该应用尚未通过验证，你需要确认该消息才能继续。

3. 现在，你可以看到你授权 Home Assistant 访问的内容的详细信息，底部有两个选项。选择**继续**。

4. 页面此时将显示**是否将账户链接到 Home Assistant？**，请记下**你的实例 URL**。如果不正确，请参阅 [My Home Assistant](/home-assistant/integrations/my)。如果一切看起来正常，请选择**链接账户**。

5. 你可以关闭该窗口，然后返回 Home Assistant，此时你应该会看到来自 Home Assistant 的**成功！**消息。

</details>

## 选项

要为 Google Calendar 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Google Calendar 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Home Assistant access to Google Calendar`**：**读/写访问权限（可创建事件）**是默认选项，允许 Home Assistant 在您可编辑的日历中创建和删除事件。**只读访问权限**仅读取您的日历。更改后，Home Assistant 会要求您重新登录 Google，以使其访问权限与新设置相匹配。

## 故障排除

如果设置过程失败，并且您看到诸如*身份验证代码已过期，请重试*之类的错误消息，您可以尝试重新执行该流程。您还可以查看日志以获取其他错误消息，这些消息可能表明配置有误，例如无效的客户端 ID 或密钥。

如果您的凭据出现错误，可以在[应用凭据](/home-assistant/integrations/application_credentials/)用户界面中删除它们。

### 视频教程
本视频教程讲解了如何在 Home Assistant 中设置 Google 日历，以及如何基于日历事件触发自动化。

<lite-youtube videoid="r2WbpxKDOD4" videotitle="How To Use Calendar Events in Home Assistant - Tutorial" posterquality="maxresdefault"></lite-youtube>

## 日历实体

*我的日历*（My Calendars）中的每个 Google 日历（[更多信息](https://support.google.com/calendar/answer/37095)）在 Home Assistant 中都表示为一个[日历](/home-assistant/integrations/calendar)实体。

例如，您名为 *Personal* 的日历会被创建为实体 `calendar.personal`。您可以重命名实体，或禁用任何不需要的实体。

## 日历事件自动化

单个日历*事件*（Event）是以下自动化运行的基础，例如：

- 在名为 *Front Yard Light* 的事件*开始*时打开灯
- 在*任意事件开始前 5 分钟*发送通知
- 在名为 *Exercise* 的事件*结束后 30 分钟*停止媒体播放器。

请参阅[日历自动化](/home-assistant/integrations/calendar#automation)了解概览，并阅读有关[日历触发器变量](/home-assistant/docs/automation/trigger-data/#calendar-triggers)的更多信息，以了解可在条件或动作中使用的信息，例如事件的 `summary`、`description`、`location` 等。

## 日历实体属性

日历实体具有与下一个即将到来的单个事件相关的附加属性。

:::tip
使用实体状态和属性比使用日历自动化更容易出错且不够灵活。日历实体本身可能只能跟踪一个即将到来的活动事件，无法处理具有相同开始时间的多个事件或重叠的事件。
:::

<details>
<summary>Attributes</summary>

- **all_day**: 如果是全天事件，则为 `true`/`false`。如果未找到事件，则为 `false`。
- **message**: 事件摘要。
- **description**: 事件描述。
- **location**: 事件地点。
- **start_time**: 事件开始时间。
- **end_time**: 事件结束时间。

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 更多配置

<details>
<summary>More Configuration</summary>

:::warning
不建议新用户使用这些设置，因为它们与其他 Home Assistant 功能不兼容，但本文档可供现有用户使用。
:::

该集成支持来自文件 `google_calendars.yaml` 的额外配置，该文件适用于 `2022.06` 版本之前的现有用户。此文件不再自动生成。

```yaml
cal_id:
  description: Google 为此日历*生成*的唯一 ID。
  required: true
  type: string
  default: "**DO NOT CHANGE THE DEFAULT VALUE**"
entities:
  description: 是的，您可以为同一个日历设置多个传感器！
  required: true
  type: list
  keys:
    device_id:
      description: >
        您的所有自动化/脚本将用于引用此设备的名称。
      required: true
      type: string
    name:
      description: 您将在前端看到的传感器名称。
      required: true
      type: string
    search:
      description: 如果设置，将仅对匹配的事件触发。
      required: false
      type: string
    offset:
      description: >
        事件标题中位于数字之前的一组字符，用于指定传感器
        的预触发状态变化。
        其格式应为 HH:MM 或 MM。
      required: false
      type: string
      default: "!!"
    ignore_availability:
      description: "是否应遵守 `free`/`busy` 标志？"
      required: false
      type: boolean
      default: true
```

</details>
