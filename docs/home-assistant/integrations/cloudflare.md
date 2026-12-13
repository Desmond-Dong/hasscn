---
title: Cloudflare
ha_release: 0.74
ha_domain: cloudflare
ha_integration_type: service
ha_category:
  - Cloud & developer tools
ha_iot_class: Cloud Push
ha_config_flow: true
ha_codeowners:
  - '@ludeeus'
  - '@ctalkington'
ha_platforms:
  - diagnostics
description: 自动更新您的 Cloudflare DNS 记录。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Cloudflare

通过 **Cloudflare** 集成，您可以让您的 Cloudflare DNS 记录保持最新。

该集成每小时运行一次，也可以通过运行 [![Open `cloudflare.update_records` action in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/) 来手动触发。

## 前提条件

设置需要一个 API 令牌（Token），该令牌需为账户中的所有区域（Zone）授予 `Zone:Zone:Read` 和 `Zone:DNS:Edit` 权限。

创建此令牌的简便方法是使用“Edit zone DNS”模板，然后在权限中添加 `Zone:Zone:Read`。

[Cloudflare API 令牌指南](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/)

## 配置

要将 Cloudflare service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=cloudflare)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=cloudflare) 按钮。

- 搜索 **Cloudflare** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 更多信息

### 使用外部服务

此集成使用来自 [home-assistant/services.home-assistant.io](https://github.com/home-assistant/services.home-assistant.io) 的 whoami 服务来获取公网 IP 地址。

### 限制

#### 不可用的顶级域名（TLD）

由于 Cloudflare API 的限制，您无法将此集成用于以下任何顶级域名（TLD）：

- `.cf`
- `.ga`
- `.gq`
- `.ml`
- `.tk`

#### 记录类型

此集成只能更新 A 记录。

#### 区域（Zone）

此集成只能有 1 个实例，并且只能管理 1 个区域/顶级域名（Zone/TLD）。

#### 重新配置

如需更改区域和 A 记录的选择，必须删除并重新添加此集成。
集成配置完成后，您无法查看选择了哪些记录，也无法查看 API 令牌。
