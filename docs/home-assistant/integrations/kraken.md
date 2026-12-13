---
title: Kraken
ha_release: 2021.6
ha_domain: kraken
ha_integration_type: service
ha_category:
  - Finance
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@eifinger'
ha_platforms:
  - sensor
description: 将 Kraken.com 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Kraken

**Kraken** 集成 允许您监控 [kraken.com](https://www.kraken.com/) 上的汇率。
有关可交易资产对的列表，请查看[这篇 Kraken 支持文章](https://support.kraken.com/articles/kraken-markets)。

## 配置

要将 Kraken service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=kraken)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=kraken) 按钮。

- 搜索 **Kraken** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 选项

要为 Kraken 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Kraken 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Tracked Asset Pairs`**：选择您想要跟踪的资产。此列表会自动更新为 kraken.com 上可交易资产的列表

## 数据更新

该集成 轮询 每 60 秒轮询一次 kraken.com。
