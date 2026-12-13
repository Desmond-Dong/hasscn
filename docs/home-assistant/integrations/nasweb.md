---
title: NASweb
ha_release: 2024.12
ha_domain: nasweb
ha_integration_type: hub
ha_category:
  - Building automation
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@nasWebio'
ha_platforms:
  - alarm_control_panel
  - climate
  - sensor
  - switch
description: 集成 NASweb 设备 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# NASweb

**NASweb** 集成 将该设备的智能家居功能引入 **Home Assistant**，将其转换为用户可以监控、控制并纳入 脚本 和 自动化 的 实体。

NASweb 结合了控制面板的功能和楼宇自动化管理能力。该设备监控来自传感器和可编程开关的信息流，并存储设置、定义和已配置的动作。[更多信息。](https://www.chomtech.pl/produkt/naswebio-multisystemowy-sterownik-automatyki-budynkowej/)

  ![NASweb 智能家居功能图](/home-assistant/images/integrations/nasweb/nasweb_scheme.png)

## 前提条件

在将 NASweb 集成添加到 Home Assistant 之前，您需要创建一个有权访问 NASweb API 的用户。

要创建一个有权访问 NASweb API 的 NASweb 用户，请按照以下步骤操作：

1. 要登录设备的 **NASweb** 页面，请在本地网络中输入设备 IP：
   - `https://<Device IP address>/nasweb`（例如：`https://192.168.117.230/nasweb`）
2. 在右上角，选择您的用户，然后在弹出窗口中选择 **Administrators**。
    ![设备仪表盘](/home-assistant/images/integrations/nasweb/dashboard.png)
3. 找到您希望从 Home Assistant 访问 NASweb API 的用户。选择 **Edit**。
    - `admin` 用户不能用于此目的。请选择其他用户。
    ![设备管理员](/home-assistant/images/integrations/nasweb/users.png)
4. 在左侧的 **Modules** 列中，找到 **API** 模块。
5. 点击 **API** 模块，将其移动到右侧列（`1`），该列列出了为此用户启用的模块。
    - 要保存更改，请选择 **Apply**（`2`）。
    ![管理员用户详情](/home-assistant/images/integrations/nasweb/modules.png)

## 配置

要将 NASweb hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nasweb)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nasweb) 按钮。

- 搜索 **NASweb** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：NASweb 设备地址
- **`User`**：已启用 API 模块的用户登录名
- **`Password`**：已启用 API 模块的用户密码
