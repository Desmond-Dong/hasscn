> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# MQTT Eventstream

**MQTT Eventstream** 集成 通过 MQTT 连接两个 Home Assistant 实例。

## 配置

要将 MQTT Eventstream 集成到 Home Assistant 中，请将以下部分添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。

```yaml
# Example configuration.yaml entry
mqtt_eventstream:
  publish_topic: MyServerName
  subscribe_topic: OtherHaServerName
```

```yaml
publish_topic:
  description: 用于发布本地事件的主题。
  required: false
  type: string
subscribe_topic:
  description: 用于从远程服务器接收事件的主题。
  required: false
  type: string
ignore_event:
  description: 不会通过 MQTT 发送的[事件](/home-assistant/docs/configuration/events/)列表。
  required: false
  type: list
```

## 多个实例

通过在父实例上订阅通配符主题，可以将来自多个实例的事件聚合到一个父实例中。

```yaml
# Example parent instance configuration.yaml entry
mqtt_eventstream:
  publish_topic: parent/topic
  subscribe_topic: child/#
  ignore_event:
    - call_service
    - state_changed
```

在多实例设置中，每个子实例都会发布到自己的主题。

```yaml
# Example child instance configuration.yaml entry
mqtt_eventstream:
  publish_topic: child/upstairs
  subscribe_topic: parent/topic
```

```yaml
# Example child instance configuration.yaml entry
mqtt_eventstream:
  publish_topic: child/downstairs
  subscribe_topic: parent/topic
```
