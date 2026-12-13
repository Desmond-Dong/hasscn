---
title: 从 KNX 总线读取
action: knx.read
domain: knx
response: optional
description: 向 KNX 总线发送 GroupValueRead 请求。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - knx.send
  - knx.event_register
  - knx.exposure_register
search: false
---

# 从 KNX 总线读取

**KNX: 从 KNX 总线读取**动作会向一个或多个 KNX 组地址发送 GroupValueRead 请求。响应可以通过 [KNX telegram](/home-assistant/integrations/knx/#telegram-trigger) 触发器在自动化中使用，并在 KNX 实体中进行处理。

当你想主动向 KNX 设备询问其当前值时，这非常有用，例如在窗帘移动一段时间后刷新其位置，而不是等待设备自行上报。

该动作还可以将答案直接作为[响应数据](#response-data)返回。将其存储在响应变量中，即可在同一自动化或脚本的后续步骤中使用该值，而无需为该组地址设置实体或触发器。

要一次性为实体的所有状态地址发出 GroupValueRead 请求，可以改用 [Home Assistant: 更新实体](/home-assistant/integrations/homeassistant/#action-update-entity)动作。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中从 KNX 总线读取：

1. 进入 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **KNX: 从 KNX 总线读取**。
6. 输入要读取的 **Group address**。
7. 可选地，在 **Response variable** 字段中输入一个用于存储答案的名称，例如 `knx_response`。响应数据仅在你读取单个组地址时可用。
8. 选择 **Save**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

- **`Group address`**（必需）：要向其发送读取请求的组地址。提供列表可读取多个组地址。设置响应变量时，仅允许单个组地址。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `knx.read`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: knx.read
  data:
    address: "1/0/15"
```

</details>

这会向组地址 `1/0/15` 发送一个 GroupValueRead 请求。

要获取答案，请添加一个响应变量：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: knx.read
  data:
    address: "1/0/15"
  response_variable: knx_response
```

</details>

这会等待读取请求的答案并将其存储在 `knx_response` 中。

### YAML 中的选项

- **`address`**（`[string, list]`，必需）：要向其发送读取请求的组地址。列表可读取多个组地址。设置 `response_variable` 时，仅允许单个组地址。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

当你设置了 `response_variable` 时，该动作最多等待 2 秒以获取回答读取请求的 GroupValueResponse 或 GroupValueWrite 报文并返回它。响应数据仅适用于单个组地址。如果你提供组地址列表，该动作将因验证错误而失败。如果在超时时间内没有收到答案，该动作将失败并报错 `No response received for {address}`。

响应包含以下字段：

- `value`：解码后的值。它使用 KNX 面板中上传的 ETS 项目文件分配给该组地址的数据点类型（DPT）进行解码。如果项目未为该地址定义 DPT，或未上传项目文件，则此值为 `null`。
- `unit`：根据 DPT 得出的值的单位（如有）。
- `dpt_main`：主数据点类型编号。
- `dpt_sub`：子数据点类型编号。
- `dpt_name`：DPT 值类型名称。参见 [KNX 值类型](/home-assistant/integrations/knx/#value-types)。
- `payload`：原始报文有效载荷。DPT 1、2 和 3 产生一个整数。其他 DPT 产生一个 0-255 的整数列表，每个字节一个。
- `source`：应答设备的物理地址。
- `source_name`：该设备在你的 ETS 项目中的名称。未知时为空。

响应示例如下：

```yaml
value: 21.5
unit: "°C"
dpt_main: 9
dpt_sub: 1
dpt_name: temperature
payload: [12, 51]
source: "1.1.5"
source_name: "MDT Thermostat"
```

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 脚本：读取温度并发送通知

此脚本从 KNX 组地址读取当前温度，并在通知中发送解码后的值。该值使用上传的 ETS 项目文件中的 DPT 进行解码。

<details>
<summary>使用响应数据的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
script: |
  alias: "Report living room temperature"
  sequence:
    - action: knx.read
      data:
        # Living room temperature group address
        address: "5/1/2"
      response_variable: knx_response
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The living room temperature is
          {{ knx_response.value }} {{ knx_response.unit }}.
```

</details>

</details>

### 自动化：移动后更新窗帘位置

此自动化响应窗帘移动报文，并在短暂延迟后读取窗帘位置地址，以保持 Home Assistant 同步。

<details>
<summary>读取窗帘位置的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Update cover position"
  triggers:
    - trigger: knx.telegram
      # Cover move trigger
      destination: "0/4/20"
  actions:
    - delay: "0:0:10"
    - action: knx.read
      data:
        # Cover position address
        address: "0/4/21"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [发送到 KNX 总线](/home-assistant/actions/knx.send/)：将任意数据直接发送到 KNX 总线。




- [注册 knx_event](/home-assistant/actions/knx.event_register/)：在 knx_event 过滤器中添加或移除组地址。




- [暴露到 KNX 总线](/home-assistant/actions/knx.exposure_register/)：添加或删除到 KNX 总线的暴露。
