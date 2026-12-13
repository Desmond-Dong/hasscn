---
title: Azure DevOps
ha_release: 0.114
ha_domain: azure_devops
ha_integration_type: service
ha_category:
  - Cloud & developer tools
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@timmo001'
ha_platforms:
  - sensor
description: 将 Azure DevOps 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Azure DevOps

**Azure DevOps** 集成允许您在 Home Assistant 中控制和监控您的 Azure DevOps 实例。

## 配置

要将 Azure DevOps service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=azure_devops)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=azure_devops) 按钮。

- 搜索 **Azure DevOps** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

此集成为 Azure DevOps 提供一个传感器：

- 最新构建 - 最新构建的构建编号。
- 最新构建 ID - 最新构建的 ID。
- 最新构建原因 - 触发构建的原因。
- 最新构建结果 - 构建结果。
- 最新构建源分支 - 源 git 分支。
- 最新构建源版本 - 这是版本，即如果设置了标签则为标签，否则为提交。
- 最新构建状态 - 构建状态。
- 最新构建排队时间 - 最新构建排队了多长时间。
- 最新构建开始时间 - 最新构建实际开始的时间。
- 最新构建完成时间 - 最新构建完成的时间。
- 最新构建 URL - 指向最新构建的 URL。
- 工作项数量 - 项目中每种工作项类型和状态的工作项数量。
