> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Soma Connect

**Soma Connect** 集成 允许用户通过 Soma Connect 集线器将其 Soma Smarthome 设备集成到 Home Assistant 中。

如果你有一台闲置的 Raspberry Pi，可以自己搭建一个 Soma Connect。你只需按照[官方说明](https://support.somasmarthome.com/hc/en-us/articles/360035521234-Install-SOMA-Connect-software)操作即可。准备好 SD 卡后，将 Raspberry Pi 接通电源，并使用以太网线或[设置 Wi-Fi](https://support.somasmarthome.com/hc/en-us/articles/360026210333)。然后通过查看路由器的 DHCP 表找到 IP 地址（我们正在改进这一步骤）。

## 配置

要将 Soma Connect hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=soma)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=soma) 按钮。

- 搜索 **Soma Connect** 并选择它。

- 按照屏幕上的说明完成设置。

</details>
