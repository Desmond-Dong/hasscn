---
title: Google Drive
ha_release: 2025.2
ha_domain: google_drive
api: Google Drive API
api_link: https://console.cloud.google.com/apis/library/drive.googleapis.com
related:
  - docs: /common-tasks/general/backups/
  - title: 在 Home Assistant 中创建备份
  - url: https://drive.google.com
  - title: Google Drive
  - url: https://console.cloud.google.com/apis/library/drive.googleapis.com
  - title: Google Cloud 控制台
ha_integration_type: service
ha_category:
  - Cloud & developer tools
  - Documents & photos
ha_iot_class: Cloud Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@tronikos'
ha_platforms:
  - diagnostics
  - sensor
description: 在 Home Assistant 中使用 Google Drive 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Google Drive

此集成可让您将 [Google Drive](https://drive.google.com) 与 [Home Assistant Backups](/home-assistant/common-tasks/general/backups/) 连接。

设置此集成后，您的 Google Drive 中会出现一个名为 `Home Assistant` 的新文件夹，所有备份都将存储在其中。系统会为您的每个 Home Assistant 实例分别创建一个文件夹。您可以随时在 Google Drive 中将该文件夹重命名为任意名称。如果您删除了该文件夹，只要集成处于启用状态，它就会自动重新创建。

要打开备份文件夹，请前往 **设置** > **设备与服务** > **Google Drive**，然后选择 **访问**。

有关设置步骤的视频演示，请观看此视频的 13:50 至 19:20 部分
<lite-youtube videoid="pZlYu9bN72U" videoStartAt="830" videotitle="Automate Your Home Assistant Backups Like A Pro!" posterquality="maxresdefault"></lite-youtube>

## 前提条件

您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。
这些凭据与 [Google Sheets](/home-assistant/integrations/google_sheets)、[Nest](/home-assistant/integrations/nest)、[YouTube](/home-assistant/integrations/youtube) 和 [Google Mail](/home-assistant/integrations/google_mail) 所使用的凭据相同。
它们与之前为 [Google Calendar](/home-assistant/integrations/google) 推荐的*设备授权*（Device Auth）凭据不同。

### 场景 1：您已有凭据

在这种情况下，您只需启用 API：

1. 转到 Google Cloud 控制台的 [Google Drive API](https://console.cloud.google.com/apis/library/drive.googleapis.com) 。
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
4. 转到 [Google Drive API](https://console.cloud.google.com/apis/library/drive.googleapis.com) ，然后选择**启用**。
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

要将 Google Drive service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=google_drive)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=google_drive) 按钮。

- 搜索 **Google Drive** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

集成设置接下来会指导你输入[应用凭据](/home-assistant/integrations/application_credentials/)（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 连接到 Google Drive。

<details>
<summary>OAuth 与设备授权步骤</summary>

1. 继续执行选择你想要授权的账户的步骤。

2. **注意**：你可能会收到一条消息，告知该应用尚未通过验证，你需要确认该消息才能继续。

3. 现在，你可以看到你授权 Home Assistant 访问的内容的详细信息，底部有两个选项。选择**继续**。

4. 页面此时将显示**是否将账户链接到 Home Assistant？**，请记下**你的实例 URL**。如果不正确，请参阅 [My Home Assistant](/home-assistant/integrations/my)。如果一切看起来正常，请选择**链接账户**。

5. 你可以关闭该窗口，然后返回 Home Assistant，此时你应该会看到来自 Home Assistant 的**成功！**消息。

</details>

## 传感器
该集成提供以下传感器，每 6 小时更新一次：

- **总可用存储空间**：存储空间上限（如适用）。如果用户拥有无限存储空间，则此值未知。
- **已用存储空间**：所有 Google 服务的总存储使用量。
- **Drive 中已用存储空间**：Google Drive 中所有文件的使用量。此实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **Drive 回收站中已用存储空间**：Google Drive 回收站中文件的使用量。此实体默认禁用。
- **备份总大小**：当前 Home Assistant 安装的所有备份大小之和。

对于属于使用共享存储空间的组织的用户，有关可用存储空间和所有服务已用存储空间的信息是针对整个组织，而非个人用户。

## 示例

通过以下自动化示例开始使用。

### 当 Drive 存储空间接近上限时发送提醒

当 Drive 使用量接近存储上限并需要清理时，发送提醒。

<details>
<summary>YAML 配置示例</summary>

使用以下代码创建一个自动化。请记得将 `your_email_gmail_com` 替换为您传感器的实际 ID（可在 **设置** > **设备与服务** > **实体** 中找到），并将 `notify.my_device` 替换为您实际的通知器。

```yaml
alias: Alert when Google Account is close to storage limit
description: Send notification to phone when drive needs clean up.
triggers:
  - trigger: template
    value_template: >
      {% set used = states('sensor.your_email_gmail_com_used_storage') | float(0) %}
      {% set total = states('sensor.your_email_gmail_com_total_available_storage') | float(0) %}
      {{ used > (total * 0.9) }}
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: Google Account is almost full!
      message: >
        Google Account has used up {{ states('sensor.your_email_gmail_com_used_storage') }}GB of {{
        states('sensor.your_email_gmail_com_total_available_storage') | float }}GB.
```

</details>

## 移除集成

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

- 如果您移除该集成，Google Drive 中的备份文件夹不会自动删除。您需要在 Google Drive 中手动删除它。

## 已知限制

- 该集成只能访问它在备份文件夹中创建的文件。它无法访问或修改您 Google Drive 中的任何其他文件。

## 故障排除

如果您的凭据出现错误，可以在[应用凭据](/home-assistant/integrations/application_credentials/)用户界面中删除它们。
