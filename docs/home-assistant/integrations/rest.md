---
title: RESTful
ha_release: 0.7.4
ha_domain: rest
ha_integration_type: service
ha_category:
  - Web & data connectors
ha_iot_class: Local Polling
ha_platforms:
  - binary_sensor
  - notify
  - sensor
  - switch
description: 关于如何将 REST 传感器和二进制传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**RESTful** 集成 集成会访问由设备、应用程序或 Web 服务的 [RESTful API](https://en.wikipedia.org/wiki/Representational_state_transfer) 所提供的指定端点。该传感器支持 GET 和 POST 请求。

如果每个端点只有一个传感器，[RESTful 传感器](/home-assistant/integrations/sensor.rest)和 [RESTful 二进制传感器](/home-assistant/integrations/binary_sensor.rest)也可以作为平台进行设置。

```yaml
# Example configuration.yaml entry
rest:
  - authentication: basic
    username: "admin"
    password: "password"
    scan_interval: 60
    resource: http://192.168.1.12/status.xml
    sensor:
      - name: "Adult Pool Data System"
        json_attributes_path: "$.response.system"
        value_template: "OK"
        json_attributes:
          - "runstate"
          - "model"
          - "opmode"
          - "freeze"
          - "time"
          - "sensor1"
          - "sensor2"
          - "sensor3"
          - "sensor4"
          - "sensor5"
          - "version"
      - name: "Adult Pool Data Equipment"
        json_attributes_path: "$.response.equipment"
        value_template: "OK"
        json_attributes:
          - "circuit1"
          - "circuit2"
          - "circuit3"
          - "circuit4"
          - "circuit5"
          - "circuit6"
          - "circuit7"
          - "circuit8"
      - name: "Adult Pool Data Temp"
        json_attributes_path: "$.response.temp"
        value_template: "OK"
        json_attributes:
          - "htstatus"
          - "poolsp"
          - "spasp"
          - "pooltemp"
          - "spatemp"
          - "airtemp"
  - authentication: basic
    username: "admin"
    password: "password"
    scan_interval: 60
    resource: "http://192.168.1.13/status.xml"
    sensor:
      - name: "Kiddie Pool Data System"
        json_attributes_path: "$.response.system"
        value_template: "OK"
        json_attributes:
          - "runstate"
          - "model"
          - "opmode"
          - "freeze"
          - "time"
          - "sensor1"
          - "sensor2"
          - "sensor3"
          - "sensor4"
          - "version"
      - name: "Kiddie Pool Data Equipment"
        json_attributes_path: "$.response.equipment"
        value_template: "OK"
        json_attributes:
          - "circuit1"
          - "circuit2"
          - "circuit3"
          - "circuit4"
          - "circuit5"
          - "circuit6"
          - "circuit7"
          - "circuit8"
      - name: "Kiddie Pool Data Temp"
        json_attributes_path: "$.response.temp"
        value_template: "OK"
        json_attributes:
          - "htstatus"
          - "poolsp"
          - "spasp"
          - "pooltemp"
          - "spatemp"
          - "airtemp"
```

```yaml
resource:
  description: 包含该值的资源或端点。
  required: true
  type: string
resource_template:
  description: 包含该值的资源或端点，支持模板。
  required: true
  type: template
method:
  description: 请求的方法。`POST` 或 `GET`。
  required: false
  type: string
  default: GET
payload:
  description: 随 POST 请求发送的有效载荷。取决于服务，但通常为 JSON 格式。
  required: false
  type: string
payload_template:
  description: 随 POST 请求发送的有效载荷，支持模板。取决于服务，但通常为 JSON 格式。
  required: false
  type: template
verify_ssl:
  description: 是否验证端点的 SSL 证书。
  required: false
  type: boolean
  default: true
ssl_cipher_list:
  description: 此端点可接受的 SSL 加密套件列表。`python_default`（_默认_）、`modern` 或 `intermediate`（_灵感来自 [Mozilla Security/Server Side TLS](https://wiki.mozilla.org/Security/Server_Side_TLS)_）。
  required: false
  type: string
  default: default
timeout:
  description: 等待端点数据的最长时间（秒）。如果超时，传感器将变为 `unavailable`。
  required: false
  type: integer
  default: 10
authentication:
  description:  HTTP 身份验证的类型。`basic` 或 `digest`。
  required: false
  type: string
username:
  description: 访问 REST 端点的用户名。
  required: false
  type: string
password:
  description: 访问 REST 端点的密码。
  required: false
  type: string
headers:
  description: 请求的标头。
  required: false
  type: [list, template]
params:
  description: 请求的查询参数。
  required: false
  type: [list, template]
scan_interval:
  description: 调用 REST 端点的频率（秒）。
  required: false
  type: integer
  default: 30
encoding:
  description: 当共享数据的标头中未提供时要使用的字符编码。
  required: false
  type: string
  default: UTF-8
sensor:
  description: 要从共享数据创建的传感器列表。上面未列出的、[RESTful 传感器](/home-assistant/integrations/sensor.rest#configuration-variables)支持的所有配置选项都可以在此使用。
  required: false
  type: list
binary_sensor:
  description: 要从共享数据创建的二进制传感器列表。上面未列出的、[RESTful 二进制传感器](/home-assistant/integrations/binary_sensor.rest#configuration-variables)支持的所有配置选项都可以在此使用。
  required: false
  type: list
```

:::important
请使用 `resource` 或 `resource_template` 之一。
:::

### 使用模板

对于传入的数据，值模板会将传入的 JSON 或原始数据转换为有效的载荷。
传入的载荷会连同可能的 JSON 值一起渲染，因此在渲染时，可以使用 `value_json` 来访问基于 JSON 的载荷中的属性，否则可以使用 `value` 变量来处理非 JSON 的数据。

此外，`this` 可以作为模板中的变量使用。`this` 属性指的是该实体当前的[实体状态](/home-assistant/docs/configuration/state_object)。
关于 `this` 变量的更多信息，请参阅[模板文档](/home-assistant/integrations/template/#template-and-action-variables)。

:::note
**使用 JSON 的值模板示例：**

给定以下载荷：

```json
{ "state": "ON", "temperature": 21.902 }
```

模板 `{{ value_json.temperature | round(1) }}` 渲染为 `21.9`。
:::

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
