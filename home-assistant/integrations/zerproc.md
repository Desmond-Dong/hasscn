> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Zerproc

此集成会发现附近的 Zerproc 灯并将其添加到 Home Assistant。

## 配置

要将 Zerproc hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zerproc)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zerproc) 按钮。

- 搜索 **Zerproc** 并选择它。

- 按照屏幕上的说明完成设置。

</details>

该集成会扫描附近的设备，如果找到任何设备即完成配置。无需额外配置。该集成将每 60 秒执行一次 BLE 扫描以搜索新设备。
