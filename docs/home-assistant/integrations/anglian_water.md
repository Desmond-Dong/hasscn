---
title: Anglian Water
ha_release: 2025.12
ha_domain: anglian_water
ha_integration_type: service
ha_category:
  - Meters & leak detection
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@pantherale0'
ha_platforms:
  - sensor
description: Anglian Water 集成允许您在 Home Assistant 中访问您的智能水表数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Anglian Water

**Anglian Water** 集成 用于与 [Anglian Water](https://www.anglianwater.co.uk) 的智能水表集成。

## 支持的设备

- 智能水表
- 增强型智能水表

## 不支持的设备

以下设备不受该集成支持：

- 需要手动抄表的基础水表

## 配置

要将 Anglian Water service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=anglian_water)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=anglian_water) 按钮。

- 搜索 **Anglian Water** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Username`**：用于登录您的 Anglian Water 账户的用户名/电子邮箱。
- **`Password`**：用于登录您的 Anglian Water 账户的密码。
- **`Account number`**：如果与您的 Anglian Water 登录账户关联的默认账单账户没有关联有效的智能水表，请准备好您最近的账单。系统会要求您提供位于账单顶部的账户号码。

## 支持的功能

**Anglian Water** 集成提供以下实体（entity）。

### 传感器

- **最新读数**
  - **描述**：您的智能水表的最新读数。

- **昨日费用**
  - **描述**：昨日用水量的总费用。

- **昨日用水量**
  - **描述**：昨日的总用水量，单位为升（可能要到中午 12 点后才会更新）。

## 长期统计

**Anglian Water** 集成允许您将 Anglian Water 账户中的所有历史用水量读数导入长期统计实体。这些实体可以显示在您的 Home Assistant 能源仪表盘中，全面展示您随时间变化的用水数据。

### 识别 Anglian Water 统计实体

通过此集成导入的统计实体带有 `anglian_water:` 前缀。此前缀可帮助您在能源仪表盘中设置长期统计时，识别并区分这些实体与其他传感器统计数据。

### 在能源仪表盘中设置长期统计

要在您的 Home Assistant 能源仪表盘中设置 **Anglian Water** 长期统计，请按照以下步骤操作：

1. 进入您的 Home Assistant 实例的能源配置面板。
   [![打开您的 Home Assistant 实例并显示能源配置面板。](https://my.home-assistant.io/badges/config_energy.svg)](https://my.home-assistant.io/redirect/config_energy/)
2. 进入**用水量**。
3. 选择**添加水源**。
4. 选择**水**实体，例如 `anglian_water:account_meter_usage`。

## 数据更新

**Anglian Water** 集成默认每 60 分钟从服务轮询一次数据。

## 已知限制

数据最多延迟 24 小时（如果智能抄表服务出现问题，延迟时间可能会更长）。

由于您的智能水表不会频繁上报变化，Home Assistant 每 60 分钟只会向 API 轮询一次新数据。

昨日费用传感器由 Anglian Water 提供，截至 2025 年 11 月 25 日，该数据不包含固定费用或污水处理费用。

## 故障排除

### 读数未更新

如果智能抄表服务出现容量问题或中断，可能会发生这种情况。在提交问题之前，请先查看 Anglian Water 网站。

### 智能水表不可用

这意味着检测到（或提供）的账户号码没有关联处于活动状态且受支持的智能水表，因此无法与此集成一起使用。

## 移除集成

此集成遵循标准的集成移除流程。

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
