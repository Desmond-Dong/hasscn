> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# TRIGGERcmd

**TRIGGERcmd** 集成 允许您通过 Home Assistant 在计算机上运行 [TRIGGERcmd](https://triggercmd.com/) 命令。

## 前提条件

要使用 TRIGGERcmd，您需要以下内容：

- 一个 [TRIGGERcmd 账户](https://www.triggercmd.com/user/auth/signup)
- 一台运行着 TRIGGERcmd 代理程序的计算机
- 有关安装和使用 TRIGGERcmd 本身的说明，请参阅 [TRIGGERcmd 快速入门指南](https://docs.triggercmd.com/#/./QuickStart)。
- 添加 TRIGGERcmd 集成后，系统会提示您输入 **user token**（用户令牌）。您可以在 TRIGGERcmd 个人资料页面或说明页面的底部找到它。

## 配置

要将 TRIGGERcmd hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=triggercmd)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=triggercmd) 按钮。

- 搜索 **TRIGGERcmd** 并选择它。

- 按照屏幕上的说明完成设置。

</details>

## 在 Home Assistant 中使用 TRIGGERcmd

您的所有 TRIGGERcmd 命令都应显示为 **switch**（开关）设备。您可以更改设备的房间，或者选择 **Finish**（完成）以将其保留为无房间状态。

使用该开关将触发相应的命令。如果您启用了 **Allow parameters**（允许参数），则命令将带有 "on" 或 "off" 参数运行，具体取决于您在 Home Assistant 中将开关打开还是关闭。
