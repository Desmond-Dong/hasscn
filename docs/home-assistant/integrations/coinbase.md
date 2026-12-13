---
title: Coinbase
ha_release: 0.61
ha_domain: coinbase
ha_integration_type: service
ha_category:
  - Finance
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@tombrien'
ha_platforms:
  - diagnostics
  - sensor
description: 如何将 Coinbase 传感器添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Coinbase

**Coinbase** 集成 集成（integration）可让您从 [Coinbase](https://coinbase.com) 访问账户余额和汇率。

您需要在 Coinbase 的[用户设置](https://www.coinbase.com/settings/api)的 API 部分获取一个 API 密钥才能使用此集成。您的 API 密钥和密钥应分别为 `organizations/XXXXX/apiKeys/XXXXX` 和 `-----BEGIN EC PRIVATE KEY-----\nXXXXXXXXXXXXXXXXX\n-----END EC PRIVATE KEY-----\n` 的形式。创建 API 密钥时，强烈建议确保在 **API restrictions** 部分中仅勾选 **View** 复选框。

## 配置

要将 Coinbase service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=coinbase)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=coinbase) 按钮。

- 搜索 **Coinbase** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API Key`**：由 Coinbase 生成的 API 密钥，此项为必填。
- **`API Secret`**：由 Coinbase 生成的 API 密钥，此项为必填。

## 选项

要为 Coinbase 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Coinbase 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Wallet balances to report`**：用于创建账户钱包传感器的货币代码列表。
- **`Exchange rates to report`**：用于创建汇率传感器的可选货币列表。
- **`Base currency for exchange rate sensors`**：用作汇率传感器货币单位的货币。默认为美元（USD）。
- **`Number of decimal places for exchange rates`**：汇率传感器中计算的小数位数。当来自 Coinbase 的上游数据精度不足时，可能会返回较少的小数位数，这通常发生在汇率远大于基础货币的情况下，因此对计算不会有显著影响。
