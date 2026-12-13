---
title: Chess.com
ha_release: 2026.4
ha_domain: chess_com
ha_integration_type: service
ha_category:
  - Gaming
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@joostlek'
ha_platforms:
  - diagnostics
  - sensor
description: 如何将 Chess.com 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Chess.com

**Chess.com** 集成 允许你在 Home Assistant 中监控你的 [Chess.com](https://chess.com/) 统计数据。

## 配置

要将 Chess.com service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=chess_com)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=chess_com) 按钮。

- 搜索 **Chess.com** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Username`**：你的 Chess.com 账号的用户名

## 支持的功能

### 实体

**Chess.com** 集成提供以下实体。

#### 传感器

- **关注者**：你的 Chess.com 账号的关注者数量。

对于你玩过的每种游戏模式（每日、快棋、子弹棋、闪电棋和每日 Chess960），提供以下传感器：

- **等级分**：该游戏模式的当前等级分。
- **获胜局数**：该游戏模式中获胜的总局数。
- **失败局数**：该游戏模式中失败的总局数。
- **和棋局数**：该游戏模式中和棋的总局数。

尚未玩过的游戏模式不会创建传感器。

## 数据更新

该集成每隔一小时 轮询 Chess.com API 以更新传感器数据。

## 移除集成

该集成遵循标准的集成移除流程。无需额外步骤。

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
