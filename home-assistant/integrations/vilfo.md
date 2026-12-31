> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Vilfo Router

**Vilfo 路由器** 集成 集成允许您从 Home Assistant 观察 [Vilfo 路由器](https://www.vilfo.com) 的状态。

它目前支持以百分比报告设备的当前负载，以及以分钟为单位报告当前的运行时间。

## 配置

要将 Vilfo Router device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=vilfo)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=vilfo) 按钮。

- 搜索 **Vilfo Router** 并选择它。

- 按照屏幕上的说明完成设置。

</details>

## 获取访问令牌

API 的访问令牌可以通过 Vilfo 网页界面中名为“general”的面板获取。有关如何查找您的令牌的更多信息，请访问[官方 API 文档](https://www.vilfo.com/apidocs/#header-authorization)。

:::important
在 Vilfo 固件 1.0.13 版本中，当有新的登录到网页界面时，访问令牌会失效。为防止网页界面登录干扰 API 调用，您可以创建一个仅用于 API 目的的单独用户，并使用其访问令牌。
:::
