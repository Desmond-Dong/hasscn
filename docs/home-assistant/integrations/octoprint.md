---
title: OctoPrint
ha_release: 0.19
ha_domain: octoprint
ha_integration_type: service
ha_category:
  - Printers
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@rfleming71'
ha_platforms:
  - binary_sensor
  - button
  - camera
  - diagnostics
  - number
  - sensor
description: OctoPrint 与 Home Assistant 之间的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# OctoPrint

[OctoPrint](https://octoprint.org/) 是一个用于 3D 打印机的网页界面。这是集成 OctoPrint 传感器的主要集成。

## 配置

要将 OctoPrint service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=octoprint)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=octoprint) 按钮。

- 搜索 **OctoPrint** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`username`**：服务器的用户名。
- **`host`**：服务器地址，例如 `192.168.1.32`。
- **`port`**：服务器端口。
- **`path`**：服务器的 URL 路径
- **`ssl`**：通信时是否使用 SSL。
- **`verify ssl`**：是否应验证 SSL 证书。

### API 密钥

要使集成正常工作，请检查在 OctoPrint 中是否启用了 [Discovery 插件](https://docs.octoprint.org/en/master/bundledplugins/discovery.html)，并在 **Settings** > **Printer Notifications** 菜单中勾选了 **Enable popups**。
OctoPrint 集成将尝试通过 [Application Keys 插件](https://docs.octoprint.org/en/master/bundledplugins/appkeys.html) 注册自身。在 Home Assistant 中提交配置界面后，请使用您刚刚在 Home Assistant 中输入的凭据对应的用户登录 OctoPrint，并在提示中选择 **Allow**。

注意：您*必须*以要添加到 Home Assistant 的用户身份登录 OctoPrint。如果您以其他任何用户身份登录 OctoPrint，将不会看到允许访问的提示。

## 二进制传感器

OctoPrint 集成提供以下二进制传感器：

- 正在打印
- 打印错误

## 传感器

OctoPrint 集成让您可以监控 3D 打印机及其打印任务的多种状态。

支持的传感器：

- 实际热床温度
- 实际喷头温度
- 当前打印机状态
- 预计完成时间
- 任务完成百分比
- 预计开始时间
- 目标热床温度
- 目标喷头温度
- 当前文件名
- 当前文件大小

## 摄像头

如果在 OctoPrint 中配置了摄像头，OctoPrint 集成将提供摄像头画面。

## 按钮

OctoPrint 集成提供以下按钮：

- 暂停任务
- 重启系统
- 重启 OctoPrint
- 恢复任务
- 关闭系统
- 停止任务

## 数字

OctoPrint 集成让您可以设置目标热床和喷头温度。这些可写属性返回与目标温度传感器相同的数据，并且还允许通过自动化、脚本或实体卡片交互来更改目标温度。

- 设置目标热床温度
- 设置目标喷头温度

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 故障排除

### 设备已为第二个实例配置

这通常是由于在 OctoPrint 实例之间复制/备份/恢复部分配置文件导致的。

1. 通过 SSH 连接到正在添加的 OctoPrint 实例。
2. 编辑该实例的 `config.yaml`（通常位于 `/home/pi/.octoprint`）
3. 在 `plugins/discovery` 下，将 `upnpUuid` 的值更改为不同的 uuid。
4. 重启 OctoPrint 服务
5. 再次尝试添加该实例。
