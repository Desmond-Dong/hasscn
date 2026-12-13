---
title: LaCrosse
ha_release: 0.58
ha_domain: lacrosse
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Temperature & humidity
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 关于如何将从 Jeelink 接收到的 LaCrosse 传感器数据集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**LaCrosse** 集成 集成使用由 [Jeelink](https://www.digitalsmarties.net/products/jeelink) USB 加密狗或此 [Arduino sketch](https://svn.fhem.de/trac/browser/trunk/fhem/contrib/arduino/36_LaCrosse-LaCrosseITPlusReader.zip) 提供的数据。

## 已测试的设备

- Technoline TX 29 IT（仅温度）
- Technoline TX 29 DTH-IT（包括湿度）
- TFA Dostmann LaCrosse 传感器（型号 30.3147.IT）

## 设置

由于传感器在每次断电重启或更换电池后会更改其 ID，您可以使用 pylacrosse 软件包中的命令行工具 `pylacrosse` 查看有哪些传感器 ID 可用。

```bash
sudo pylacrosse -d /dev/ttyUSB0 scan
```

或者，在使用 Docker 容器时：

```bash
docker exec -it <containername> pylacrosse -d /dev/ttyUSB0 scan
```

如果您使用的是 Home Assistant OS，则无法使用这些方法。建议使用另一台计算机来确定 ID。

对于 TX 29 DTH-IT 传感器，您还可以从显示屏上读取 ID，并按以下方式计算 ID：`hex2dec(ID_on_display) / 4`。

## 配置

要在您的安装中使用兼容 `lacrosse` 的传感器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: lacrosse
    sensors:
      sensor_identifier:
        type: SENSOR_TYPE
        id: SENSOR_ID
```

```yaml
device:
    description: 串行设备。
    required: true
    type: string
    default: /dev/ttyUSB0
  baud:
    description: 串行波特率。
    required: true
    type: integer
    default: 57600
  led:
    description: 启用或禁用 Jeelink LED。
    required: false
    type: boolean
    default: false
  frequency:
    description: 以 5kHz 为步进的初始频率。
    required: false
    type: integer
  datarate:
    description: "以 kbps 设置数据速率。常见设置的特殊值为：`0`：17.241 kbps，`1`：9.579 kbps，`2`：8.842 kbps。"
    required: false
    type: integer
  toggle_mask:
    description: "以下值可以按位组合：`1` = 17.241 kbps，`2` = 9.579 kbps，`4` = 8.842 kbps"
    required: false
    type: integer
  toggle_interval:
    description: 启用切换模式并设置以秒为单位的间隔。
    required: false
    type: integer
  sensors:
    description: 您的传感器列表。
    required: true
    type: map
    keys:
      name:
        description: 传感器的名称。
        required: false
        type: string
      type:
        description: "传感器的类型。选项：`battery`、`humidity`、`temperature`"
        required: true
        type: string
      id:
        description: 传感器的 LaCrosse ID。
        required: true
        type: integer
```

## 示例

要设置一个包含多个传感器的 LaCrosse 传感器，请将以下内容添加到您的 `configuration.yaml` 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: lacrosse
    device: /dev/ttyUSB0
    baud: 57600
    sensors:
      kitchen_humidity:
        name: Kitchen Humidity
        type: humidity
        id: 72
      kitchen_temperature:
        name: Kitchen Temperature
        type: temperature
        id: 72
      kitchen_lacrosse_battery:
        name: Kitchen Sensor Battery
        type: battery
        id: 72
```
