> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# currencylayer

**Currencylayer** 集成 会向你显示来自 [Currencylayer](https://currencylayer.com/) 的当前汇率，该服务提供 [170 种货币](https://currencylayer.com/currencies) 的实时汇率。免费账户仅限以 USD 作为基础货币，每月允许 250 次请求，并且每日更新。

## 设置

从[此处](https://currencylayer.com/product)获取你的 API 密钥。

## 配置

要启用此传感器，请将以下行添加到你的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: currencylayer
    api_key: YOUR_API_KEY
    base: USD
    quote:
      - EUR
      - INR
```

```yaml
api_key:
  description: "来自 [Currencylayer](https://currencylayer.com/) 的 API 密钥。"
  required: true
  type: string
quote:
  description: 报价货币或目标货币的符号。
  required: false
  type: [string, list]
  default: Exchange rate
base:
  description: 基础货币的符号。
  required: false
  type: string
  default: USD
```
