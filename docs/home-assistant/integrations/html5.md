---
title: HTML5 Push Notifications
ha_release: 0.27
ha_domain: html5
related:
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API
  - title: MDN Notifications API 文档
  - url: https://support.google.com/webmasters/answer/9008080#domain_name_verification
  - title: 域名验证
ha_integration_type: service
ha_category:
  - Push notifications
ha_iot_class: Cloud Push
ha_config_flow: true
ha_codeowners:
  - '@alexyao2015'
  - '@tr4nt0r'
ha_platforms:
  - event
  - notify
description: 关于如何在 Home Assistant 中使用 HTML5 推送通知平台的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# HTML5 Push Notifications

**HTML5 推送通知**集成集成（integration）让您可以在支持的浏览器中接收推送通知。

## 支持的平台

以下平台已知支持 Web 推送通知：

- 在桌面端（Windows/macOS/Linux）和 Android 上：Chrome/Chromium、Firefox、Edge、Brave、Opera、Vivaldi。
- 自 iOS / iPadOS 16.4 起，适用于已安装的 Web 应用（PWA）。

## 前提条件

- 在桌面版 Brave 中，打开 `brave://settings/privacy` 或前往 **设置 > 隐私和安全**，确保已启用 **使用 Google 服务进行推送消息**。
- 您的 Home Assistant 实例必须能够通过 HTTPS 从本地网络外部访问，或者您必须能够为 Home Assistant 使用的域名完成替代的[域名验证方法](https://support.google.com/webmasters/answer/9008080#domain_name_verification)。
- 如果使用反向代理，必须暂时禁用 HTTP 基本认证（HTTP Basic Authentication），以便注册或注销推送通知。之后可以重新启用。
- 您的 Home Assistant 设置必须使用有效的 SSL/TLS 证书。这不需要直接在 Home Assistant 中配置（例如，可以由 Home Assistant 前面的 NGINX 处理）。请参阅[在带认证的 NGINX 反向代理后启用 HTML5 推送通知](#enabling-html5-push-notifications-behind-an-nginx-reverse-proxy-with-authentication)。
- 您必须在浏览器中接受通知权限提示。

## 配置

要将 HTML5 Push Notifications service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=html5)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=html5) 按钮。

- 搜索 **HTML5 Push Notifications** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Email`**：用于联系信息的电子邮件地址。此地址会包含在每条通知的元数据中。
- **`VAPID private key`**：用于推送通知认证的私钥。如果省略，将自动生成一个密钥。

### 设置您的浏览器

假设您已经配置好了该平台：

[![Open Browser ID in your Home Assistant instance.](https://my.home-assistant.io/badges/profile_browser.svg)](https://my.home-assistant.io/redirect/profile_browser/)

1. 在[受支持的浏览器](#supported-platforms)中，前往 [![Open **用户资料** > **此浏览器** in your Home Assistant instance.](https://my.home-assistant.io/badges/profile_browser.svg)](https://my.home-assistant.io/redirect/profile_browser/)。
   - 要在 Home Assistant 中打开您的个人资料，请选择侧边栏底部的您的名字。然后选择 **此浏览器**。
2. 假设您已满足上述所有[要求](#prerequisites)，您应该会看到一个 **接收通知** 开关。
   - 如果开关呈灰色不可用，请确保您是通过其外部 HTTPS 地址访问 Home Assistant 的。
   - 另外，请确保您已将 [![Open **HTML5 推送通知** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/?domain=html5) 集成添加到 Home Assistant。
3. 打开该开关并为设备命名。
4. 几秒钟内，系统应该会提示您允许来自 Home Assistant 的通知。
5. 假设您接受了，就大功告成了！

**注意：** 如果在启用通知时没有提示您输入设备名称，请打开配置目录中的 `html5_push_registrations.conf` 文件。您会看到刚刚添加的浏览器对应的新条目。将其从 `unnamed device` 重命名为您选择的名称，以便日后更容易识别。_不要更改此文件中的任何其他内容！_ 对文件进行任何更改后，您需要重启 Home Assistant。

## 支持的功能

### 通知器

**HTML5 推送通知**集成集成会为您配置的设备添加一个 notify 实体实体（entity）。要发送通知，您可以使用 **Notify: Send message**（`notify.send_message`）动作动作（action）。如需更可自定义的通知，您可以改用 [**HTML5 Push Notifications: Send message**（`html5.send_message`）](/home-assistant/actions/html5.send_message/)动作。有关在自动化（automation）中使用 **HTML5 推送通知** 的更多说明，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: html5.send_message
  data:
    title: "Reminder"
    message: "Have you considered frogs?"
  target:
    entity_id: notify.my_desktop
```

</details>

### 事件

**HTML5 推送通知**集成集成为每个已配置的设备创建一个 **event**（事件）实体实体。每当通知发生以下情况时，Home Assistant 都会更新事件状态：

- `received`：通知到达设备。
- `clicked`：接收者与通知进行了交互。
- `closed`：通知在未交互的情况下被关闭。

每个事件都包含提供额外上下文的 **状态属性**：

- `tag`：通知的标识符。
- `action`：动作的标识符（如果接收者在通知中选择了动作按钮）。
- 通知负载中包含的任何额外数据。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 在带认证的 NGINX 反向代理后启用 HTML5 推送通知

如果您的 Home Assistant 实例位于启用了认证的 NGINX 反向代理之后，设备事件可能无法到达 Home Assistant。这是因为 HTML5 推送通知集成使用的认证令牌可能无法正确通过代理。

要允许来自设备的回调请求，请将以下 location 块添加到您的 NGINX 配置中：

```bash
location /api/notify.html5/callback {
    if ($http_authorization = "") { return 403; }

    allow all;
    proxy_pass http://localhost:8123;

    proxy_set_header Host $host;
    proxy_redirect http:// https://;
}
```

此配置允许对回调端点的请求绕过 `htpasswd` 认证，同时仍要求存在 `Authorization` HTTP 头。

如果回调仍然无法工作，请通过添加以下内容将 Authorization 头显式转发给 Home Assistant：

```bash
    proxy_set_header Authorization $http_authorization;
    proxy_pass_header Authorization;
```

## 数据更新

**HTML5 推送通知**集成通过推送消息服务向目标设备发送通知，而来自设备的事件则直接推送到您的 Home Assistant 实例。

## 已知限制

支持的功能可能因您使用的浏览器和平台而异。有关各环境兼容性的详细概述，请参阅 [MDN Notifications API 文档](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API#browser_compatibility)。

## 故障排除

**HTML5 推送通知**集成依赖活动的互联网连接来发送通知和接收事件。如果遇到问题，请验证您的网络连接是否稳定，以及您的 Home Assistant 实例是否可以从互联网访问。

无论如何，在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启该集成，一旦问题再次出现，立即停止调试日志（_调试日志文件将自动开始下载_）。如果您已收集了调试日志，请将其与问题报告一起提供。

## 移除集成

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
