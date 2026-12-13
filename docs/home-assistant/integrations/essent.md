---
title: Essent
ha_release: 2025.12
ha_domain: essent
ha_integration_type: service
ha_category:
  - Energy prices
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@jaapp'
ha_platforms:
  - sensor
description: 监控来自荷兰 Essent 的动态能源价格 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Essent

**Essent** 集成 集成为荷兰拥有动态合同（Dynamic Contracts）的 Essent 客户监控动态能源价格。

价格数据从 Essent 的公开 API 获取，无需身份验证。该集成提供实时的电力和天然气价格信息。

:::note
这是一个使用 Essent 公开 API 的社区集成，并非由 Essent 官方提供。
:::

## 配置

要将 Essent service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=essent)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=essent) 按钮。

- 搜索 **Essent** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

该集成提供以下传感器：

### 电力

为电力价格创建以下传感器：

- **当前电价** - 当前每小时的电价（每千瓦时，含增值税）
- **下一时段电价** - 下一小时的电价（每千瓦时）（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）
- **今日平均电价** - 今日所有小时电价的平均值
- **今日最低电价** - 今日的最低电价（默认禁用）
- **今日最高电价** - 今日的最高电价（默认禁用）
- **当前电价（不含增值税）** - 当前每小时价格（不含增值税）（默认禁用）
- **当前电力增值税** - 当前价格中的增值税部分（默认禁用）
- **当前电力市场价格** - 当前价格中的现货市场部分（默认禁用）
- **当前电力采购费** - 供应商采购费部分（默认禁用）
- **当前电力税** - 当前价格中的税费部分（默认禁用）

### 天然气

为天然气价格创建以下传感器：

- **当前天然气价格** - 当前的每日天然气价格（每立方米，含增值税）
- **下一时段天然气价格** - 下一日的天然气价格（每立方米）（默认禁用）
- **当前天然气价格（不含增值税）** - 当前的每日价格（不含增值税）（默认禁用）
- **当前天然气增值税** - 当前价格中的增值税部分（默认禁用）
- **当前天然气市场价格** - 当前价格中的现货市场部分（默认禁用）
- **当前天然气采购费** - 供应商采购费部分（默认禁用）
- **当前天然气税** - 当前价格中的税费部分（默认禁用）

## 数据更新

API 每小时轮询一次以获取价格数据。每次调用会获取今天和明天（如有）的所有小时价格。明天的价格通常在中欧时间（CET）12:00 之后发布电力价格，19:00 之后发布天然气价格。

传感器在整点使用缓存的 API 数据进行更新，因此它们会推进到当前价格，而无需在轮询之间进行额外的 API 调用。

## 示例

### 智能电动汽车充电

在电价最低时为您的电动汽车充电：

```yaml
alias: Charge EV at lowest price
triggers:
  - trigger: template
    value_template: >-
      {{ states('sensor.essent_current_electricity_price') ==
      states('sensor.essent_lowest_electricity_price_today') }}
actions:
  - action: switch.turn_on
    target:
      entity_id: switch.ev_charger
```

## 故障排除

### 传感器显示“不可用”或“未知”

如果您的传感器显示不可用或未知状态，请检查以下内容：

1. **网络连接**：验证 Home Assistant 是否可以访问 `essent.nl`
   - 检查您的网络和防火墙设置
   - 验证互联网连接

2. **API 服务状态**：Essent 的 API 可能暂时不可用
   - 检查 [![Open Settings → System → Logs in your Home Assistant instance.](https://my.home-assistant.io/badges/logs.svg)](https://my.home-assistant.io/redirect/logs/) 中的错误信息
   - 等待并检查数据是否在一小时内恢复

### 价格与我的 Essent 账户不符

该集成显示的是来自 Essent 公开 API 的基础价格。您的实际账单可能因以下原因而有所不同：

- 个人合同调整
- 您账户特有的额外费用
- 舍入差异

如需与账单一致的价格，请参考您的 Essent 客户门户。

## 移除集成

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
