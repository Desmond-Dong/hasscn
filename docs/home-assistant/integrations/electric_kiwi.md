---
title: Electric Kiwi
ha_release: 2023.8
ha_domain: electric_kiwi
ha_integration_type: hub
ha_category:
  - Energy prices
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@mikey0000'
ha_platforms:
  - select
  - sensor
description: 在 Home Assistant 中设置 Electric Kiwi 服务的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Electric Kiwi

[Electric Kiwi](https://www.electrickiwi.co.nz/) 是新西兰一家独立的电力和宽带公司，提供高峰、平段和低谷的可变电价，并可选择一小时免费用电。

此集成使用官方的 [Electric Kiwi API](https://developer.electrickiwi.co.nz) 提供账户信息，包括余额和节省金额，并显示和选择您的免费用电时段。

## 配置

要将 Electric Kiwi hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=electric_kiwi)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=electric_kiwi) 按钮。

- 搜索 **Electric Kiwi** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

:::note
配置使用提供给 Home Assistant 的 `client_id` 和 `client_secret`，因此您只需安装该集成并使用您的账户凭据进行身份验证即可。
:::

## 支持的功能

该集成提供包含账户余额、账单以及免费用电时段开始和结束时间的 `sensor` 实体。它还提供一个 `select` 实体，用于更改免费用电时段。

## 使用场景

此集成可以用作自动化的一部分，例如自动开启/关闭电器。

## 自动化示例

<details>
<summary>在免费用电时段运行热泵</summary>

```yaml
alias: "Turn on expensive heat pump"
description: "Turn on the heat pump when the hour of free power starts"
triggers:
  - at: sensor.hour_of_free_power_start
    trigger: time
actions:
  - action: climate.turn_on
    target:
      entity_id: climate.heat_pump
    data: {}
```

```yaml
alias: "Turn off expensive heat pump"
description: "Turn off the heat pump when the hour of free power ends"
triggers:
  - at: sensor.hour_of_free_power_end
    trigger: time
actions:
  - action: climate.turn_off
    target:
      entity_id: climate.heat_pump
    data: {}
```

</details>

## 数据更新

该集成每 20 分钟轮询一次 Electric Kiwi 以获取您的免费用电时段，每 6 小时获取一次您的账户余额。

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
