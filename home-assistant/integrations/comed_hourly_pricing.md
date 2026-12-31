> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# ComEd Hourly Pricing

ComEd Hourly Pricing 计划是 ComEd 电力用户可选的一项计划，它根据当前需求而非传统的固定费率，向客户收取可变的电力供应费率。实时价格发布在[此处](https://hourlypricing.comed.com/live-prices/)，也可通过 [API](https://hourlypricing.comed.com/hp-api/) 获取，我们可以将其作为 Home Assistant 中的传感器进行集成。

有两种价格数据源可用：5 分钟价格和当前小时平均价格。

要在你的安装中使用此传感器，请将以下内容添加到你的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: comed_hourly_pricing
    monitored_feeds:
      - type: five_minute
      - type: current_hour_average
```

```yaml
monitored_feeds:
  description: 要监控的数据源。
  required: true
  type: list
  keys:
    type:
      description: 数据源名称。
      required: true
      type: list
      keys:
        five_minute:
          description: 最新的 5 分钟价格（以美分为单位）。
        current_hour_average:
          description: 最新的当前小时平均价格（以美分为单位）。
    name:
      description: 传感器的自定义名称。
      required: false
      type: string
    offset:
      description: 价格数据源仅提供电力的*供应*成本。偏移参数允许你提供一个固定常数，该常数将被添加到价格数据中，以便更准确地表示每 kWh 的总电力成本。
      required: false
      default: 0.0
      type: float
```
