> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Lidarr

**Lidarr** 集成 会从指定的 [Lidarr](https://lidarr.audio/) 实例中获取数据。

## 配置

要将 Lidarr service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lidarr)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lidarr) 按钮。

- 搜索 **Lidarr** 并选择它。

- 按照屏幕上的说明完成设置。

</details>

要获取您的 API 密钥，请打开 Lidarr 网页界面，导航到 Settings（设置），然后进入 General（常规）选项卡。您的 Lidarr API 密钥将显示在该页面的 Security（安全）部分下。

## 传感器

Lidarr 集成将添加以下传感器：

- 每个根文件夹的可用磁盘空间。
- 队列中的曲目数量。
- 仍处于想要状态的专辑数量。
