---
title: Google Photos
ha_release: 2024.10
ha_domain: google_photos
api: Google Photos Library API
api_link: https://console.cloud.google.com/apis/library/photoslibrary.googleapis.com
related:
  - docs: /integrations/media_source
  - title: 媒体来源集成文档
  - url: https://photos.google.com/
  - title: Google Photos
  - url: https://console.cloud.google.com/apis/library/photoslibrary.googleapis.com
  - title: Google Cloud 控制台
ha_integration_type: service
ha_category:
  - Documents & photos
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@allenporter'
description: 关于如何在 Home Assistant 中使用 Google Photos 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Google Photos

**Google Photos** 集成允许您使用 Home Assistant 将照片上传到 [Google Photos](https://photos.google.com/)。该集成添加了一个用于上传照片的动作（action），以及一个[媒体来源](/home-assistant/integrations/media_source)，用于查看或投屏 Home Assistant 上传的内容。此集成不会让 Home Assistant 访问您的整个 Google Photos 媒体库。

## 前提条件

您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。
这些凭据与 [Nest](/home-assistant/integrations/nest)、[Google Tasks](/home-assistant/integrations/google_tasks) 和 [Google Mail](/home-assistant/integrations/google_mail) 所使用的凭据相同。
它们与之前为 [Google 日历](/home-assistant/integrations/google) 推荐的*设备授权（Device Auth）*凭据不同。

### 场景 1：您已有凭据

在这种情况下，您只需启用 API：

1. 转到 Google Cloud 控制台的 [Google Photos Library API](https://console.cloud.google.com/apis/library/photoslibrary.googleapis.com) 。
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
4. 转到 [Google Photos Library API](https://console.cloud.google.com/apis/library/photoslibrary.googleapis.com) ，然后选择**启用**。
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

要将 Google Photos service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=google_photos)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=google_photos) 按钮。

- 搜索 **Google Photos** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

接下来，集成设置会指导您输入[应用凭据](/home-assistant/integrations/application_credentials/)（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 访问您的 Google Photos。

<details>
<summary>OAuth 和设备授权步骤</summary>

1. 继续执行选择您要授权的账户的步骤。

2. **注意**：您可能会收到一条消息，告知您该应用尚未通过验证，您需要确认后才能继续。

3. 现在，您可以看到您授权 Home Assistant 访问的内容的详细信息，底部有两个选项。选择**继续**。请记住，这将授予对您的私人照片库的敏感访问权限。

4. 页面现在将显示**是否将账户链接到 Home Assistant？**，请记下**您的实例 URL**。如果不正确，请参阅 [My Home Assistant](/home-assistant/integrations/my)。如果一切正常，请选择**链接账户**。

5. 您可以关闭窗口，返回 Home Assistant，在那里您应该会看到来自 Home Assistant 的**成功！**消息。

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 故障排除

如果您的凭据出现错误，您可以在[应用凭据](/home-assistant/integrations/application_credentials/)用户界面中删除它们。
