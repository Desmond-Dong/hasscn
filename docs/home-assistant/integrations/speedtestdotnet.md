---
title: Speedtest.net
ha_release: 0.13
ha_domain: speedtestdotnet
ha_integration_type: service
ha_category:
  - Monitoring
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@rohankapoorcom'
  - '@engrbm87'
ha_platforms:
  - diagnostics
  - sensor
description: 如何在 Home Assistant 中集成 Speedtest.net。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Speedtest.net** 集成 使用 [Speedtest.net](https://speedtest.net/) Web 服务来测量网络带宽性能。

## 配置

要将 Speedtest.net service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=speedtestdotnet)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=speedtestdotnet) 按钮。

- 搜索 **Speedtest.net** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

大多数 Speedtest.net 服务器需要出站 TCP 端口 8080 才能正常工作。如果未开放此端口，您可能会遇到明显的延迟，甚至完全无法获得结果。请参阅其[帮助页面](https://www.speedtest.net/help)中的说明。

默认情况下，每小时会运行一次速度测试。您可以使用系统选项禁用轮询，并使用 `update_entity` 动作来自动控制速度测试的频率。

如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。

要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作：

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，并选择您的集成。
2. 在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择**系统选项**。
3. 关闭**启用变更轮询**，然后选择**更新**。
   - 如果 Home Assistant 要求您重启，请重启它。
4. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，并选择**创建自动化** > **创建新自动化**。
5. 添加您希望轮询数据时的触发器和条件。
6. 选择**添加动作**，选择**按类型**，选择**执行动作**，然后选择**执行动作**旁边的 **+**。
7. 在**动作**下，搜索并选择[**更新实体**](/home-assistant/actions/homeassistant.update_entity/)动作。
8. 在**要更新的实体**下，选择您想要轮询的实体。
   - 您只能选择实体。不支持区域、设备和标签。
9. 选择**保存**。

许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。

## 配置选项

设置完成后，您可以选择速度测试所使用的服务器。转到 [![Open **设置** > **设备与服务** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，选择 **Speedtest.net** 集成，然后选择齿轮图标 [mdi:cog-outline]（**配置**）。

- **`选择测试服务器`**：用于测试的 Speedtest.net 服务器。选择 `*Auto Detect` 可自动选择服务器。默认为 `*Auto Detect`。

## 集成传感器

该集成会添加以下传感器：

sensors:

- Ping 传感器：您的连接的反应时间（单位为毫秒，即发送请求后获得响应的速度）。
- 下载传感器：下载速度（Mbit/s）。
- 上传传感器：上传速度（Mbit/s）。

此集成使用 [speedtest-cli](https://github.com/sivel/speedtest-cli) 从 Speedtest.net 收集网络性能数据。
请注意此集成可能显示的潜在[不一致性](https://github.com/sivel/speedtest-cli#inconsistency)。

## 示例

在本节中，您将找到一些有关如何使用此集成的真实示例。
### 在自动化中用作触发器

```yaml
# Example configuration.yaml entry
automation:
  - alias: Turn On Green Light When Download Speed Is Good
    description: >-
      This automation turns on the Yeelight bulb with a green color when the
      download speed exceeds 10 megabits per second.
      It ensures that the light is an indicator of the health of your
      network connection.
    triggers:
      - trigger: template
        value_template: "{{ states('sensor.speedtest_download') | float >= 10 }}"
    actions:
      - action: light.turn_on
        target:
          entity_id: light.yeelight_bulb
        data:
          rgb_color: [0, 100, 0]

  - alias: Turn On Red Light When Download Speed Is Poor
    description: >-
      This automation turns on the Yeelight bulb with a red color when the
      download speed drops below 10 megabits per second.
      It ensures that the light is an indicator of the health of your
      network connection.
    triggers:
      - trigger: template
        value_template: "{{ states('sensor.speedtest_download') | float < 10 }}"
    actions:
      - action: light.turn_on
        target:
          entity_id: light.yeelight_bulb
        data:
          rgb_color: [255, 0, 0]
```

## 注意事项

- 在 Raspberry Pi 上运行时，最大速度受限于 LAN 适配器。Raspberry Pi 3+ 型号配备千兆 LAN 适配器，支持 [300 Mbit/s 的最大吞吐量](https://www.raspberrypi.org/products/raspberry-pi-3-model-b-plus/)。
- 运行此集成可能会对系统性能产生负面影响，因为它需要相当多的内存。
- 如果频繁运行，此集成可能会消耗大量数据。在带宽受限的连接上应避免频繁更新。
- 速度测试运行时会充分利用您的网络容量。这可能会对使用网络的其他设备（如游戏主机或流媒体盒）产生负面影响。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。
