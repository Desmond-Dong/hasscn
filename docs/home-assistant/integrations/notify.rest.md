---
title: RESTful 通知
ha_release: 0.13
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
description: 有关如何向 Home Assistant 添加 RESTful 通知的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**RESTful 通知**集成集成允许您将 [RESTful](https://en.wikipedia.org/wiki/Representational_state_transfer) 通知从 Home Assistant 发送给另一方。

要在您的安装中启用 REST 通知，请将以下内容添加到您的 `configuration.yaml` 文件中：

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: rest
    resource: http://IP_ADDRESS/ENDPOINT
```

```yaml
name:
  description: 设置可选参数 `name` 可以创建多个通知器。通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: notify
  type: string
resource:
  description: 接收该值的资源或端点。
  required: true
  type: string
method:
  description: 请求的方法。有效选项为 `GET`、`POST` 或 `POST_JSON`。
  required: false
  default: GET
  type: string
verify_ssl:
  description: 验证端点的 SSL 证书。
  required: false
  type: boolean
  default: true
authentication:
  description:  HTTP 身份验证的类型。`basic` 或 `digest`。
  required: false
  default: basic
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
  type: string
message_param_name:
  description: 消息的参数名称。
  required: false
  default: message
  type: string
title_param_name:
  description: 标题的参数名称。
  required: false
  type: string
target_param_name:
  description: 目标的参数名称。
  required: false
  type: string
data:
  description: 要发送到资源的额外参数字典。
  required: false
  type: string
data:
  description: 要发送到资源的额外参数模板字典。
  required: false
  type: template
```

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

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
