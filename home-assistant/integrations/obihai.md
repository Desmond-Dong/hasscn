> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Obihai

**Obihai** 集成 集成允许您查看 [Obihai 设备](https://www.obitalk.com/info/products#home_section) 的通话状态。

## 配置

要将 Obihai device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=obihai)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=obihai) 按钮。

- 搜索 **Obihai** 并选择它。

- 按照屏幕上的说明完成设置。

</details>

- **`host`**：Obihai 设备的 IP 地址
- **`username`**：Obihai 设备的用户名。
- **`password`**：Obihai 设备的密码。

以下是使用 `user` 账户时预期会出现的传感器及其预期状态列表：

- 设备是否需要重启的传感器（`True` 或 `False`）
- 每个已配置服务的传感器（`0` 表示无通话，`1` 表示有通话，`2` 表示呼叫等待/三方通话）
- 上次重启日期的传感器
- 通话方向的传感器（`No Active Calls`、`Inbound Call` 或 `Outbound Call`）

除上述列表外，`admin` 账户还可以看到以下传感器：

- Obihai 服务状态（`Normal`、`Down` 或来自 Obihai 网络的其他状态）
- 每个使用中的电话端口的传感器（`On Hook`、`Off Hook` 和 `Ringing`）
- 最后来电者姓名和号码的传感器（这也是当前来电，如果没有提供数据则显示 `--`）

您还会看到每个已配置 Obihai 的重启按钮，按下该按钮将重启 Obihai。
