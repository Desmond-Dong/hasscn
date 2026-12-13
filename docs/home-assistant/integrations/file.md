---
title: File
ha_release: pre 0.7
ha_domain: file
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Web & data connectors
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@fabaff'
ha_platforms:
  - notify
  - sensor
description: 将从文件读取数据的传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**File** 集成 允许将通知存储到文件中，或基于文件内容设置传感器。

此集成默认启用，除非您已从配置中禁用或移除了 [`default_config:`](/home-assistant/integrations/default_config/) 行。如果是这种情况，以下示例展示了如何手动启用此集成：

```yaml
# Basic configuration.yaml entry
file:
```


## 配置

要将 File integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=file)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=file) 按钮。

- 搜索 **File** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 通知

请确保您要使用的文件已添加到 [allowlist_external_dirs](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。如果文件不存在将会被创建，但请确保文件夹存在。将您的[配置](/home-assistant/docs/configuration/)文件夹的路径（例如 `/config/file_notifications`）添加进去，以便将文件保存在那里。将 `timestamp` 设置为 `true` 会为每条日志条目添加时间戳。
创建配置条目后，如果您愿意，可以更改条目名称、notify 实体的名称或实体 ID。

要在自动化或脚本中使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

使用 `notify.send_message` 动作来存储通知消息。

## 传感器

`file` 传感器平台从纯文本文件中读取条目并显示找到的值。仅使用文件的最后一行。这类似于在命令行中执行 `$ tail -n 1 sensor.txt`。请注意，文件路径必须添加到 [allowlist_external_dirs](/home-assistant/integrations/homeassistant/#allowlist_external_dirs) 中。

### 示例

在本节中，您可以找到一些使用此传感器的实际示例。

#### 条目为 JSON 格式

假设日志文件包含多个如下所示的 JSON 格式的值：

```text
[...]
{"temperature": 21, "humidity": 39}
{"temperature": 22, "humidity": 36}
```

要提取温度，需要进行以下设置：

- 名称：`Temperature`
- 文件路径：`/config/sensor.json`
- 值模板：`{{ value_json.temperature }}`
- 计量单位：`"°C"`

#### 条目为 CSV 格式

假设日志文件包含多个如下所示的 CSV 格式的值：

```text
timestamp,temperature,humidity
1631472948,21,39
1631472949,22,36
```

要提取温度，需要进行以下设置：

- 名称：`Temperature`
- 文件路径：`/config/sensor.csv`
- 值模板：`{{ value.split(",")[1] }}`
- 计量单位：`"°C"`
