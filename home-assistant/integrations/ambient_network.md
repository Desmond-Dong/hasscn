> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Ambient Weather Network

**Ambient Weather Network** 集成 通过 [Ambient Weather Network](https://ambientweather.net) 获取本地气象站信息。

与 [Ambient Weather Station](/home-assistant/integrations/ambient_station/index.md) 集成类似，此集成从各个气象站收集传感器数据。不过，与仅允许所有者获取其所拥有气象站数据的 [Ambient Weather Station](/home-assistant/integrations/ambient_station/index.md) 集成不同，此集成直接从 [Ambient Weather Network](https://ambientweather.net) 拉取公开数据，无需 API 密钥，但数据集有所缩减（例如不包含室内传感器）。

## 配置

要将 Ambient Weather Network service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ambient_network)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ambient_network) 按钮。

- 搜索 **Ambient Weather Network** 并选择它。

- 按照屏幕上的说明完成设置。

</details>
