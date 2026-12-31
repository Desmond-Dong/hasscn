> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Shark IQ

**Shark IQ** 集成 允许您控制您的 [Shark IQ](https://www.sharkclean.com/vacuums/robot-vacuums/) 扫地机器人。

## 配置

要将 Shark IQ hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sharkiq)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sharkiq) 按钮。

- 搜索 **Shark IQ** 并选择它。

- 按照屏幕上的说明完成设置。

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/index.md)。

目前支持的 [Vacuum](/home-assistant/integrations/vacuum/index.md)（吸尘器）动作有：

- `vacuum.start`
- `vacuum.pause`
- `vacuum.stop`
- `vacuum.return_to_base`
- `vacuum.locate`
- `vacuum.set_fan_speed`

## 故障排除

### 集成频繁断开连接

如果该集成频繁断开连接，并且您运行了像 [Pi-hole](https://pi-hole.net/) 或 [AdGuard](https://adguard.com) 这样的广告拦截器，请将 `ads-field.aylanetworks.com` 添加到允许列表中。连接需要此域名，由于子域名中包含 `ads`，它可能会被自动拦截。

如果 `pause` 对您不起作用，则说明您的扫地机器人不支持该功能。`stop` 动作可以提供类似的功能。
