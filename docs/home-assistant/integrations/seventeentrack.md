---
title: 17TRACK
ha_release: 0.83
ha_domain: seventeentrack
ha_integration_type: service
ha_category:
  - Productivity & information
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@shaiu'
ha_platforms:
  - sensor
description: 关于如何在 Home Assistant 中使用 17track.net 数据的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 17TRACK

**17TRACK** 集成 允许用户获取与其 [17track.net](https://www.17track.net) 账户关联的包裹数据。该集成会创建汇总传感器（显示处于某种当前状态（例如“运输中”）的包裹数量），同时也会为账户中的每个包裹创建单独的传感器。

:::important
尽管 17track.net 网站声明账户密码不能超过 16 个字符，但用户实际上可以设置超过 16 个字符的密码。这些密码**无法**在所使用的 API 上正常工作。因此，请确保您的 17track.net 密码不超过 16 个字符。
:::

## 配置

要将 17TRACK service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=seventeentrack)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=seventeentrack) 按钮。

- 搜索 **17TRACK** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 包裹状态

[17track 的 API](https://api.17track.net/en/doc) 提供以下追踪状态。该集成为每种状态创建一个传感器，其中包含处于该状态的包裹。传感器显示的值为处于该状态的包裹数量。

- 未找到
- 运输中
- 已过期
- 待取件
- 未送达
- 已送达
- 已退回

## 示例

### 仪表盘汇总卡片

要在仪表盘上显示包裹信息，首先创建一个基于触发器的模板传感器，用于调用 `seventeentrack.get_packages` 动作：

```yaml
template:
  - trigger:
      - trigger: time_pattern
        hours: /1
      - trigger: homeassistant
        event: start
    action:
      - action: seventeentrack.get_packages
        data:
          config_entry_id: YOUR_CONFIG_ENTRY_ID
          package_state:
            - in_transit
        response_variable: result
    sensor:
      - name: "Packages in transit"
        unique_id: packages_in_transit
        state: "{{ result.packages | count }}"
        attributes:
          packages: "{{ result.packages }}"
```

然后使用模板化的 Markdown 卡片列出所有运输中的包裹及其状态：

```yaml
type: markdown
title: Packages in transit
content: >
  {% for package in state_attr('sensor.packages_in_transit', 'packages') %}

  - **{{ package.friendly_name }} ({{ package.tracking_number }}):** {{
  package.info_text }}

  {% endfor %}
```

:::tip
要查找您的 `config_entry_id`，请前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，选择 17Track 集成，点击三点菜单，然后选择 **Copy entry ID**。
:::

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
