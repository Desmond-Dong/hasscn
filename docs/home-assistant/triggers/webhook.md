---
title: Webhook
trigger: webhook
domain: homeassistant
description: 当 Home Assistant 收到发送到 webhook 地址的网络请求时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - event
  - template
search: false
---

# Webhook

当其他应用或服务需要在 Home Assistant 中启动自动化时，**Webhook** 触发器非常有用。每个 webhook 都有自己的保密地址。当应用或服务向该地址发送网络请求时，触发器就会做出反应。例如，构建服务器可以通知你构建失败，或者手机快捷方式可以启动一个场景。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当…时** 部分，选择 **添加触发器**。
4. 搜索并选择 **Webhook** 触发器。
   - 结果：Home Assistant 会填入一个难以猜测的 **Webhook ID**。
5. 要复制 webhook 的地址，请选择 **复制 URL 到剪贴板** [mdi:content-copy]。
   - 在应该启动该自动化的应用或服务中使用此地址。
6. 可选：要更改 webhook 接受哪些请求，请选择 **Webhook 设置** [mdi:cog]。
   - 选择要允许的请求方法：**GET**、**HEAD**、**POST** 或 **PUT**。
   - 要接受来自本地网络之外的请求，请关闭 **仅可从本地网络访问**。
7. 选择 **保存**。

### 用户界面中的选项

- **`Webhook ID`**（必需）：webhook 的 ID。webhook 的地址是 `/api/webhook/` 加上此 ID。请像对待密码一样对待此 ID，并保密。
- **`Webhook settings`**（可选）：- webhook 接受的请求方法：**GET**、**HEAD**、**POST** 和 **PUT**。默认为 **POST** 和 **PUT**。
  - **仅可从本地网络访问**：开启后，webhook 仅接受来自本地网络的请求。默认开启。

## 在 Home Assistant Link 中使用 webhook

使用 [Home Assistant Link](https://www.home-assistant.io/link/)，webhook 会获得一个公开地址。应用和服务随后可以从任何地方访问它，而无需将你的 Home Assistant 暴露在互联网上。

1. 在自动化中，选择触发器上的 **Webhook 设置** [mdi:cog]，并关闭 **仅可从本地网络访问**。然后选择 **保存**。
   - 通过 Home Assistant Link 的请求不算作本地请求，因此 webhook 必须接受来自本地网络之外的请求。仅接受本地请求的 webhook 不会出现在 Home Assistant Link webhook 列表中。
2. 前往 [![Open **设置** > **Home Assistant Link** in your Home Assistant instance.](https://my.home-assistant.io/badges/link.svg)](https://my.home-assistant.io/redirect/link/)，并选择 **Webhooks**。
3. 在你的自动化旁边，打开开关。
   - 结果：对话框会显示 webhook 的 **公开地址**。
4. 在应用或服务中使用该公开地址。以后要再次查看该地址，请选择自动化旁边的 **管理**。

## 向 webhook 发送请求

要启动自动化，请向 webhook 的地址发送网络请求，例如使用 **curl** 命令行程序。在示例中，请将地址替换为你通过 **复制 URL 到剪贴板** 复制的地址。此示例通过 POST 请求发送表单数据：

```shell
curl -X POST -d 'key=value&key2=value2' \
  http://YOUR_HOME_ASSISTANT_ADDRESS/api/webhook/YOUR_WEBHOOK_ID
```

要发送 JSON 数据，请将 `Content-Type` 标头设置为 `application/json`：

```shell
curl -X POST -H "Content-Type: application/json" -d '{ "key": "value" }' \
  http://YOUR_HOME_ASSISTANT_ADDRESS/api/webhook/YOUR_WEBHOOK_ID
```

如果你已使用 SSL/TLS 保护了 Home Assistant，请使用 HTTPS 地址。

自动化可以在模板中使用请求的数据。表单数据位于 `trigger.data` 中，JSON 数据位于 `trigger.json` 中，URL 查询参数位于 `trigger.query` 中。有关所有属性，请参阅 [Webhook 触发器](/home-assistant/docs/automation/trigger-data/#webhook-triggers)。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，使用 `trigger: webhook`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: webhook
  webhook_id: "YOUR_WEBHOOK_ID"
```

</details>

当 Home Assistant 收到对 `/api/webhook/YOUR_WEBHOOK_ID` 的请求时，此配置会运行。默认情况下，webhook 仅接受来自本地网络的 POST 和 PUT 请求。要更改此设置，请使用 `allowed_methods` 和 `local_only`。

### YAML 中的选项

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，使用 `webhook`。
- **`webhook_id`**（`[string, template]`，必需）：webhook 的 ID。webhook 的地址是 `/api/webhook/` 加上此 ID。你也可以使用[模板](/home-assistant/docs/templating/)。
- **`allowed_methods`**（`list`，可选，默认 `[POST, PUT]`）：webhook 接受的请求方法。可以使用 `GET`、`HEAD`、`POST` 和 `PUT`。
- **`local_only`**（`boolean`，可选，默认 `true`）：设置为 `true` 表示仅接受来自本地网络的请求。设置为 `false` 表示也接受来自互联网的请求，包括通过 Home Assistant Link 的请求。

此示例基于触发器变量，为 webhook ID 使用了模板：

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  trigger_variables:
    webhook_id_variable: "template_webhook_id"
  triggers:
    - trigger: webhook
      webhook_id: "{{ webhook_id_variable }}"
      allowed_methods:
        - POST
```

</details>

## Webhook 安全性

webhook 不需要密码或令牌。任何知道 webhook ID 的人都可以向它发送请求。为确保 webhook 的安全：

- 不要将 webhook 用于具有破坏性或可能造成安全问题的自动化。例如，不要使用 webhook 来解锁门锁或打开车库门。
- 像对待密码一样对待 webhook ID：使用难以猜测的唯一值，并保密。
- 不要从公共来源（包括蓝图）复制 webhook ID。始终自己创建。
- 如果不需要从互联网访问，请保持 **仅可从本地网络访问**（`local_only`）开启。

## 值得了解的信息

- Home Assistant 在设置触发器时（即自动化加载、重新加载或开启时）只渲染一次 `webhook_id` 模板。当 webhook 调用到来时，或模板所使用的状态发生变化时，它不会再次渲染该模板。在 **等待触发器** 步骤中，Home Assistant 会在每次等待开始时渲染模板，并且模板可以使用本次运行的变量。
- 多个触发器可以使用相同的 webhook ID，包括在不同自动化中的触发器。它们都会对每个请求做出反应。请为它们设置相同的 webhook 设置，因为 Home Assistant 使用它最先设置的触发器的设置。
- 通过 Home Assistant Link 的请求不算作本地请求。这包括 Home Assistant Link 的 webhook 地址和 Home Assistant Link 的远程访问地址。
- Home Assistant 几乎总是以 `200 OK` 回应 webhook 请求，这样任何人都无法得知某个 webhook ID 是否存在。当 webhook ID 不存在时，或当来自本地网络之外的请求到达仅接受本地请求的 webhook 时，它也会回应 `200 OK`。只有不被允许的请求方法才会得到 `405 Method Not Allowed`。如果 webhook 没有反应，请查看 [![Open **设置** > **系统** > **日志** in your Home Assistant instance.](https://my.home-assistant.io/badges/logs.svg)](https://my.home-assistant.io/redirect/logs/) 中的日志。
- **HEAD** 请求总是得到 `200 OK`，以便应用和服务可以检查该地址是否存在。如果 **HEAD** 不在允许的方法之列，触发器不会对其做出反应。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

对于此触发器，请按照[向 webhook 发送请求](#sending-a-request-to-a-webhook)中所述，向 webhook 的地址发送请求。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：构建失败时发送通知

当你的构建服务器报告构建失败时，向你的手机发送通知。设置构建服务器在构建失败时向 webhook 的地址发送 POST 请求。

- **触发器**：Webhook
  - **Webhook ID**：Home Assistant 生成的 ID
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：构建失败。

<details>
<summary>构建失败时发送通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when a build fails"
  triggers:
    - trigger: webhook
      webhook_id: "YOUR_WEBHOOK_ID"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The build failed."
```

</details>

</details>

### 自动化：转发请求中的消息

当 NAS 上的备份软件完成一个任务时，它可以发送一条带有消息的 JSON 请求，例如 `{ "message": "Backup finished" }`。此自动化会将该消息发送到你的手机。设置备份软件向 webhook 的地址发送带有 JSON 主体的 POST 请求。

- **触发器**：Webhook
  - **Webhook ID**：Home Assistant 生成的 ID
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：来自请求的消息（`{{ trigger.json.message }}`）

<details>
<summary>转发请求中消息的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Forward messages from the NAS"
  triggers:
    - trigger: webhook
      webhook_id: "YOUR_WEBHOOK_ID"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "{{ trigger.json.message }}"
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::







## 相关触发器

探索相关触发器：



- [收到手动事件](/home-assistant/triggers/event/)：当 Home Assistant 事件总线上触发某个事件时触发。




- [模板](/home-assistant/triggers/template/)：当模板从 false 变为 true 时触发。
