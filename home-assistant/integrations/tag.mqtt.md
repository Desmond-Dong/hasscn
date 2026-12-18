> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# MQTT 标签扫描器

**MQTT 标签扫描器**集成使用 MQTT 消息有效载荷来生成标签扫描事件。

## 配置

MQTT tag scanner 可以通过以下方式设置：

- 通过[设备发现](/home-assistant/integrations/mqtt/index.md#device-discovery-payload)，作为在设备的发现有效载荷中包含 `"platform": "{{ include.platform }}"`(`p`)的组件。
- 通过[单个组件发现](/home-assistant/integrations/mqtt/index.md#single-component-discovery-payload)，在发现主题 `<discovery_prefix>/{{ include.platform }}/[<node_id>/]<object_id>/config` 上。

以下配置变量适用于发现。设备信息的设置方式取决于配置方法。请参阅 [MQTT 设备配置](/home-assistant/integrations/mqtt/index.md#mqtt-device-configuration)。

不支持通过 `configuration.yaml` 进行手动设置。

```yaml
topic:
  description: 订阅用于接收标签扫描事件的 MQTT 主题。
  required: true
  type: string
value_template:
  description: "定义一个返回标签 ID 的[模板](/home-assistant/docs/templating/where-to-use/#mqtt)。"
  required: false
  type: template
{% include integrations/mqtt_device.md item="tag scanner" unique_id=false %}
```

## 示例

在本节中，您将找到一些关于如何使用此传感器的实际示例。

### 从 JSON 数据中提取标签 ID 的完整配置

这是一个从 JSON 格式的 MQTT 消息中提取标签 ID 的配置示例。
要进行测试，您可以使用 `mosquitto` 或 `mosquitto-clients` 软件包附带的命令行工具 `mosquitto_pub` 来发送 MQTT 消息。

发现标签扫描器：

```bash
mosquitto_pub -h 127.0.0.1 -t homeassistant/tag/0AFFD2/config -m '{"topic": "0AFFD2/tag_scanned", "value_template": "{{ value_json.PN532.UID }}"}'
```

生成标签扫描事件：

```bash
mosquitto_pub -h 127.0.0.1 -t 0AFFD2/tag_scanned -m '{"Time":"2020-09-28T17:02:10","PN532":{"UID":"E9F35959", "DATA":"ILOVETASMOTA"}}'
```
