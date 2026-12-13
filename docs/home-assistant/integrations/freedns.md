---
title: FreeDNS
ha_release: 0.67
ha_domain: freedns
ha_category:
  - Routers & network
ha_iot_class: Cloud Push
ha_quality_scale: legacy
description: 使用 FreeDNS 保持您的 DNS 记录保持最新。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

通过 **FreeDNS** 集成，您可以让您的 [FreeDNS](https://freedns.afraid.org) 记录保持最新。

## 设置（默认 API V1）

您需要确定您的更新 URL 或访问令牌（access token）。

1. 前往 [FreeDNS](https://freedns.afraid.org) 网站并登录您的账户。
2. 选择菜单 "Dynamic DNS"
3. 现在您应该能在页面底部的表格中看到您的更新候选记录。
4. 复制 "Direct URL" 的链接目标。
5. 访问令牌是链接末尾的部分：`https://freedns.afraid.org/dynamic/update.php?YOUR_UPDATE_TOKEN`
6. 将令牌作为 `access_token`，_或者_将整个 URL 填入 `url` 属性。

## 配置（API V1）

要在您的安装中使用该 集成，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。

```yaml
# Example configuration.yaml entry
freedns:
  access_token: YOUR_TOKEN
```

## 设置（API V2）

您需要确定您的更新 URL 或访问令牌。

1. 前往 [FreeDNS](https://freedns.afraid.org) 网站并登录您的账户。
2. 选择菜单 "Dynamic DNS"
3. 现在您应该能在页面底部的表格中看到您的更新候选记录。
4. 前往 [Version 2](https://freedns.afraid.org/dynamic/v2/) 页面，并启用该候选记录。
5. 访问令牌是链接末尾的部分：`http://sync.afraid.org/u/RANDOMIZED_TOKEN/`
6. 将整个 URL 填入 `url` 属性。
7. （除了使用 Version 2 中的随机令牌 URL 外，还有其他可用于 URL 的选项）

## 配置（API V2）

要在您的安装中使用该集成，请将以下内容添加到您的 `configuration.yaml` 文件中：

```yaml
# Example configuration.yaml entry
freedns:
  url: http://sync.afraid.org/u/RANDOMIZED_TOKEN/
```

```yaml
access_token:
    description: 您的访问令牌。此项与 `url` 互斥。
    required: false
    type: string
  url:
    description: 完整的更新 URL。此项与 `access_token` 互斥。
    required: false
    type: string
  scan_interval:
    description: 调用更新服务的频率。
    required: false
    type: time
    default: 10 minutes
```
