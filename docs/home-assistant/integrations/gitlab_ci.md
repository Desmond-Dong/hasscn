---
title: GitLab-CI
ha_release: 0.8
ha_domain: gitlab_ci
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Cloud & developer tools
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 如何在 Home Assistant 中集成 GitLab-CI 作业状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**GitLab-CI** 集成 集成 [GitLab](https://gitlab.com/) 中 CI/CD 流水线作业报告的结果。

## 设置

您需要一个 GitLab 仓库 ID。在 GitLab 仓库的 **Details** 页面上，项目名称下方就是 **Project ID:**。

或者，您也可以使用 `GitLab_Username/GitLab_RepositoryName`，例如 `MyCoolUsername/MyCoolRepository`。

需要一个至少具有 API 权限范围的 GitLab 令牌，可以在 GitLab 用户设置中的 [GitLab Personal Access Tokens](https://gitlab.com/profile/personal_access_tokens) 页面创建。

## 配置

要启用此 集成，请在您的 `configuration.yaml` 文件中添加以下内容。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: gitlab_ci
    gitlab_id: YOUR_GITLAB_ID
    token: YOUR_GITLAB_TOKEN
```

```yaml
gitlab_id:
  description: GitLab 仓库标识符。
  required: true
  type: string
token:
  description: GitLab API 令牌。
  required: true
  type: string
name:
  description: 在 Home Assistant 中显示的传感器名称。
  required: false
  type: string
  default: GitLab CI Status
url:
  description: GitLab 仓库 URL。用于自托管的仓库。
  required: false
  type: string
  default: https://gitlab.com
```
