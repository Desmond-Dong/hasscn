---
title: iRobot Roomba and Braava
ha_release: 0.51
ha_domain: roomba
ha_integration_type: device
ha_category:
  - Cleaning
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@pschmitt'
  - '@cyr-ius'
  - '@shenxn'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
  - vacuum
description: 有关如何在 Home Assistant 中集成支持 Wi-Fi 的 Roomba 和 Braava 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# iRobot Roomba and Braava

**Roomba** 集成 集成允许您控制 [iRobot Roomba](https://www.irobot.com/roomba) 扫地机器人或 [iRobot Braava](https://www.irobot.com/braava) m 系列拖地机器人。

<p class='img'>
<img src='/home-assistant/images/screenshots/more-info-dialog-roomba.png' />
</p>

:::note
此 集成 集成已经过测试，确认可与 iRobot Roomba s9+、Roomba 980、Roomba 960、Roomba 890、Roomba Combo Essential 和 Braava jet m6 型号正常工作，但也应该适用于任何较旧的支持 Wi-Fi 的 Roomba 或 Braava，例如 690。目前它不适用于较新的 x05 Wi-Fi 型号，例如 Roomba 105、405 和 505。要进行自动发现，您需要重启 Roomba。例如，在 i7 或 980 上按住 clean 按钮最多 20 秒。[有关重启机器人的更多信息](https://homesupport.irobot.com/s/article/9087)。
:::

## 配置

要将 iRobot Roomba and Braava device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=roomba)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=roomba) 按钮。

- 搜索 **iRobot Roomba and Braava** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

:::warning
Roomba 的 MQTT 服务器只允许单个连接。Home Assistant 会保持该连接打开，因此 iRobot 应用程序会改为通过云端连接到您的 Roomba。有关更多信息，请参阅 [Roomba 980 仓库](https://github.com/NickWaterton/Roomba980-Python#firmware-2xx-notes)。
:::

## 集成实体

**Roomba** 集成 集成将添加以下传感器。

传感器：

- **Battery（电池）**：电池的状态
- **Bin full（尘盒已满）**（如果 Roomba 具备该功能）：尘盒是否已满
- **Canceled missions（已取消的任务）**：已取消任务的总数
- **Charging（充电中）**：机器人当前是否正在充电
- **Failed missions（失败的任务）**：失败任务的总数
- **Successful missions（成功的任务）**：成功任务的总数
- **Average mission time（平均任务时间）**：任务平均耗时
- **Total missions（任务总数）**：所有任务的总数
- **Scrubs（擦洗次数）**：机器人执行“擦洗”的总次数
- **Total cleaning time（总清洁时间）**：机器人用于清洁的总小时数
- **Total cleaned area（总清洁面积）**：机器人已清洁的总面积（平方米）
- **Signal strength（信号强度）**：机器人报告的 Wi-Fi 信号强度，单位为 dBm。[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

### 获取您的凭据

Home Assistant 会在设置过程中发现机器人的 BLID（其设备标识符）并尝试获取其密码。您的 iRobot 账户密码并不是该集成所要求的密码。

要在设置过程中获取密码：

1. 关闭手机上的 iRobot 应用程序以及其他任何设备上的该应用。
2. 按照集成设置中的说明，让您的机器人进入获取密码所需的模式。按钮因型号而异：设置屏幕会要求您按住 **Home**，或同时按住 **Home** 和 **Spot**，直到机器人发出声音。
3. 在 30 秒内提交表单。然后 Home Assistant 会尝试从机器人获取密码。

如果 Home Assistant 要求您输入密码，则说明它无法从机器人获取密码。
某些型号（包括 Roomba j7）不通过这种本地方式提供其密码。

#### 使用第三方工具获取机器人密码

第三方 `dorita980` 工具提供了[获取机器人凭据的云端方法](https://github.com/koalazak/dorita980#how-to-get-your-usernameblid-and-password)。
Home Assistant 不维护、审查或支持此工具。
其说明要求您向该工具提供您的 iRobot 账户凭据。
如果您选择使用它，请在继续之前查看其仓库中的说明和安全影响。
您无需在 Home Assistant 设备上安装该工具。

如果您通过外部方法获取了机器人密码，请在 Home Assistant 设置表单中输入该密码，而不是您的 iRobot 账户密码。
Home Assistant 在发现过程中已经找到了 BLID。

## 故障排除

- **提交密码后集成向导显示“无法连接”**：在尝试恢复出厂设置（这可能是一个繁琐的过程）之前，请尝试在 Roomba 正在运行（即正在清洁）时在集成向导中提交密码。为便于操作，请避免打开应用程序来启动手动任务，而是直接按下设备上的物理 clean 按钮来启动手动任务。这在某些型号上似乎可以解决该问题，因为它们只在主动运行时才响应查询。

  如果这仍然无法解决问题，请对该型号进行恢复出厂设置。
