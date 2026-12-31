> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# StatsD

**StatsD** 集成 可以将所有状态变化传输到外部的 [StatsD](https://github.com/etsy/statsd) 实例。

要在您的安装中使用 `statsd` 集成，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。

```yaml
# Example configuration.yaml entry
statsd:
```

```yaml
host:
  description: "您的 StatsD 主机的 IP 地址，例如 192.168.1.10。"
  required: true
  default: localhost
  type: string
port:
  description: 要使用的端口。
  required: false
  default: 8125
  type: integer
prefix:
  description: 要使用的前缀。
  required: false
  default: "`hass`"
  type: string
rate:
  description: 采样率。
  required: false
  default: 1
  type: integer
log_attributes:
  description: 记录状态和属性的变化。这会更改默认的统计路径。
  required: false
  default: false
  type: boolean
value_mapping:
  description: 将非数值映射为数值。
  required: false
  type: list
```

完整示例：

```yaml
# Example configuration.yaml entry
statsd:
  prefix: home
  rate: 5
  value_mapping:
    cooling: 1
    heating: 10
```

StatsD 支持多种[后端](https://github.com/etsy/statsd/blob/master/docs/backend.md)。
