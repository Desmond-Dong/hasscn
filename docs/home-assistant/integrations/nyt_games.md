---
title: NYT Games
ha_release: 2024.10
ha_domain: nyt_games
ha_integration_type: service
ha_category:
  - Gaming
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@joostlek'
ha_platforms:
  - diagnostics
  - sensor
description: 在 Home Assistant 中设置 NYT Games 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# NYT Games

[NYT Games](https://www.nytimes.com/crosswords) 集成 集成会获取你在其每日谜题中的进度数据。

## 前提条件

在设置该集成之前，你需要从浏览器的开发者工具中获取令牌。

1. 在你的电脑上，访问 [NYT Games](https://www.nytimes.com/crosswords)。
2. 使用你的账户登录。
3. 通过右键点击或按 F12 打开开发者工具。
4. 打开网络（network）标签页并刷新页面。
5. 选择一个名称中包含 `.json` 的请求，然后转到 cookie 标签页。
6. 令牌可以在 `NYT-S` cookie 中找到。

## 配置

要将 NYT Games service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nyt_games)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nyt_games) 按钮。

- 搜索 **NYT Games** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Token`**：`NYT-S` cookie 的值。要找到它，请按照[前提条件](#prerequisites)下的步骤操作。

## 数据更新

该集成每 15 分钟对 The New York Times 进行一次 轮询 轮询。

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
