---
title: Google Tasks
ha_release: 2023.11
ha_domain: google_tasks
related:
  - docs: /integrations/todo
  - title: 待办事项列表集成文档
  - docs: /integrations/#to-do-list
  - title: 待办事项列表集成列表
  - docs: /dashboards/todo-list/
  - title: 待办事项列表卡片
  - url: https://support.google.com/tasks/answer/7675772
  - title: Google Tasks
  - url: https://console.cloud.google.com/apis/library/tasks.googleapis.com
  - title: Google Cloud 控制台
api: Google Tasks API
api_link: https://console.cloud.google.com/apis/library/tasks.googleapis.com
ha_integration_type: service
ha_category:
  - Calendars & to-dos
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@allenporter'
ha_platforms:
  - todo
description: 在 Home Assistant 中使用 Google Tasks 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Google Tasks

**Google Tasks** 集成 允许你将 [Google Tasks](https://support.google.com/tasks/answer/7675772) 连接到 Home Assistant。该集成会为每个任务列表添加一个[待办事项列表实体](/home-assistant/integrations/todo)（to-do list entity），让你可以从**待办事项列表**仪表盘创建、更新或删除列表中的项目。

你可以在自动化中使用待办事项列表，例如当 Home Assistant 检测到设备电池电量低时添加一个新任务。结合 Home Assistant 语音助手使用时，你可以通过说类似 *Add clean out garage to personal task list* 的话来管理你的 Google Tasks。

## 前提条件

你需要配置开发者凭据，以允许 Home Assistant 访问你的 Google 账户。这些凭据与 [Nest](/home-assistant/integrations/nest)、[Google Mail](/home-assistant/integrations/google_mail) 以及大多数其他 Google 集成所使用的凭据相同。它们与之前为 [Google 日历](/home-assistant/integrations/google)推荐的 *Device Auth* 凭据不同。

### 场景 1：您已有凭据

在这种情况下，您只需启用 API：

1. 转到 Google Cloud 控制台的 [Google Tasks API](https://console.cloud.google.com/apis/library/tasks.googleapis.com) 。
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
4. 转到 [Google Tasks API](https://console.cloud.google.com/apis/library/tasks.googleapis.com) ，然后选择**启用**。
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

要将 Google Tasks service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=google_tasks)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=google_tasks) 按钮。

- 搜索 **Google Tasks** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

集成设置接下来会指导你输入[应用凭据](/home-assistant/integrations/application_credentials/)（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 连接到 Google Tasks。

<details>
<summary>OAuth 与设备授权步骤</summary>

1. 继续执行选择你想要授权的账户的步骤。

2. **注意**：你可能会收到一条消息，告知该应用尚未通过验证，你需要确认该消息才能继续。

3. 现在，你可以看到你授权 Home Assistant 访问的内容的详细信息，底部有两个选项。选择**继续**。

4. 页面此时将显示**是否将账户链接到 Home Assistant？**，请记下**你的实例 URL**。如果不正确，请参阅 [My Home Assistant](/home-assistant/integrations/my)。如果一切看起来正常，请选择**链接账户**。

5. 你可以关闭该窗口，然后返回 Home Assistant，此时你应该会看到来自 Home Assistant 的**成功！**消息。

</details>

## 支持的功能

### 实体

Google Tasks 集成提供以下实体。

#### 待办事项列表

该集成会为每个任务列表创建一个[待办事项列表实体](/home-assistant/integrations/todo)。例如，一个名为 *My Tasks* 的 Google Tasks 列表将拥有一个名为 *My Tasks* 的 Home Assistant 待办事项列表实体。

Google Tasks 集成可以创建、更新或删除待办事项列表中的项目。待办事项列表实体支持创建、更新和删除待办事项列表中的项目。待办事项列表项目支持以下字段：

- **项目**：该字段对应 Google Task 的 *Title* 字段。
- **截止日期**：Google Tasks 的日期。Google Tasks API 不支持 Google Tasks 中的时间字段。
- **描述**：Google Tasks 的 *Details* 字段。
- **状态**：Google Tasks 的 *Completed* 复选框对应待办事项列表状态，未勾选时为 `needs_action`，勾选时为 `completed`。

## 动作

Google Tasks 集成提供待办事项列表实体支持的所有动作，包括检索、创建、更新和删除待办事项列表项目的动作，以及上述字段。详情请参阅[待办事项列表：动作](/home-assistant/integrations/todo#actions)文档。

## 示例

### 低电量电池维护

你可以使用 Google Tasks 帮助你自动化电池维护。为此，你可以使用此蓝图，向电量低的设备发送通知。该通知包含一个按钮，可以将项目添加到你的 Google Tasks 待办事项列表中。

[低电量电池通知与动作](https://community.home-assistant.io/t/653754)

## 数据更新

Google Tasks 集成初始时会获取一次任务列表，并为每个任务列表创建一个待办事项列表。每个待办事项列表的数据通过每 30 分钟轮询一次来刷新。

在 Home Assistant 中对待办事项列表的更新使用 Google Tasks API，更改会立即反映在 Google Tasks 中。这也会刷新待办事项列表的内容，再次轮询以获取任何新的更改。

## 已知限制

存在一些已知的 Google Tasks API 限制会影响此集成：

- 仅支持轮询。Google Tasks 中的更新不会立即反映在 Home Assistant 中。
- 仅支持查看或设置任务截止日期。不支持任务截止*时间*。

## 故障排除

### 无法设置集成

#### 症状：“The OAuth client was not found.”

在尝试配置集成时，Google OAuth 流程显示消息 *The OAuth client was not found* 和 *Error 401: invalid_client*。

##### 描述

这意味着 Home Assistant 中的应用程序凭据与 Google Cloud 控制台中的 OAuth 凭据不匹配。

##### 解决方法

要解决此问题：

1. 按照[应用程序凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)中的说明删除任何现有的凭据。
1. 按照上面[前提条件](#prerequisites)中的步骤操作。
1. 按照上面[配置](#configuration)中的步骤操作。

#### 症状："Unable to access the Google API: Tasks API has not been used in project before or it is disabled"

Home Assistant 配置集成失败，错误为 *Unable to access the Google API: Google Tasks API has not been used in project before or it is disabled*。

##### 描述

这意味着 Home Assistant 无法使用 Google Tasks API，因为它未在 Google Cloud 控制台中启用。

##### 解决方法

按照上面[前提条件](#prerequisites)中的步骤启用 Google Tasks API。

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

如果没有其他集成使用你在[前提条件](#prerequisites)中在 Google Cloud 控制台创建的凭据，你也可以在那里删除它们。
