> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Blockchain.com

**Blockchain.com** 集成 集成显示来自 [blockchain.com](https://blockchain.com) 的比特币钱包余额。

要将 Blockchain 传感器添加到您的安装中，请在 `configuration.yaml` 文件中指定要监视的比特币地址列表。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。
。传感器的状态将是所列所有地址余额的总和。

目前，仅支持原始的比特币地址格式。
例如，较新的 Segwit 和 Taproot 格式不受支持。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: blockchain
    addresses:
      - '1BMsHFczb2vY1BMDvFGWgGU8mkWVm5fupp'
      - '183J5pXWqYYsxZ7inTVw9tEpejDXyMFroe'
```

```yaml
addresses:
  description: 要监视的比特币钱包地址列表。
  required: true
  type: [string, list]
```
