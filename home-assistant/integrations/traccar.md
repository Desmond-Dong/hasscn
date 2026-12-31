> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Traccar Client

`Traccar` 使用 GPS 进行追踪，支持超过 1500 种不同类型的设备。您可以通过 `webhook` 在智能手机上使用 [Traccar Client](https://www.traccar.org/client/) 应用。

:::tip
正在寻找如何与 Traccar Server 通信的文档？请参阅 [Traccar Server](/home-assistant/integrations/traccar_server/index.md) 集成文档。
:::

要配置 Traccar Client，您必须在配置界面的集成面板中进行设置。这将为您提供在移动设备配置期间使用的 webhook URL。此 URL 需要在 Traccar 应用中设置。

## 配置

要将 Traccar Client integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=traccar)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=traccar) 按钮。

- 搜索 **Traccar Client** 并选择它。

- 按照屏幕上的说明完成设置。

</details>
