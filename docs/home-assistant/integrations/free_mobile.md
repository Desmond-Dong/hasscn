---
title: Free Mobile
ha_release: 0.11
ha_domain: free_mobile
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Email, SMS & calls
ha_iot_class: Cloud Push
ha_quality_scale: legacy
ha_platforms:
  - notify
description: 将 Free Mobile 短信通知添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Free Mobile** 集成 集成使用法国移动运营商 [Free Mobile](http://mobile.free.fr/) 向您自己的手机发送短信。

## 前提条件

在开始之前，您必须在 Free Mobile 账户中启用短信 API 选项（位于“Gérer mon compte -> Mes Options”）。启用此选项后会自动生成一个令牌（token），配置中需要用到它。

<p class='img'>
<img src='/home-assistant/images/integrations/free_mobile/token.png' />
</p>

此 API 只发送普通短信，并且只能发送到账户所有者的手机。因此，您只需在负载（payload）中提供一条文本消息即可。

:::note
如果您禁用后又重新启用短信 API 选项，请务必更新配置中的令牌。
:::

## 配置

要在您的安装中使用此通知平台，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: free_mobile
    username: YOUR_ACCOUNT_ID
    access_token: TOKEN
```

```yaml
name:
  description: "可选参数 name 允许创建多个通知器。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。"
  required: false
  type: string
  default: notify
username:
  description: 这是 FreeMobile 提供的用于访问您在线账户的 id。
  required: true
  type: string
access_token:
  description: 您可以通过在在线账户中启用短信 API 来获取此令牌。
  required: true
  type: string
```
