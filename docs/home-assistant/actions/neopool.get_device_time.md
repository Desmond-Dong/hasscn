---
title: 获取设备时间
action: neopool.get_device_time
domain: neopool
response: required
description: 读取控制器的实时时钟，并报告其与 Home Assistant 时间的偏差。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - neopool.set_device_time
search: false
---

# 获取设备时间

使用此动作读取控制器实时时钟中的墙上时钟时间，并查看它与 Home Assistant 时间的偏差。调用此动作时会直接从控制器读取时钟，因此无论轮询间隔如何，偏差都是准确的。该动作会返回响应，且不会更改控制器。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取设备时间：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **NeoPool: Get device time**。
6. 可选择要读取的 **Device**。如果只有一个控制器，可以留空。
7. 在 **Response variable** 字段中，输入一个用于存储结果的名称，例如 `pool_time`。
8. 选择 **Save**。

### 用户界面中的选项

- **`Device`**（可选）：要读取的 NeoPool 控制器。仅配置了一个控制器时为可选。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `neopool.get_device_time`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: neopool.get_device_time
  data:
    device_id: abc123device456
  response_variable: pool_time
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，可选）：要读取的 NeoPool 控制器。仅配置了一个控制器时为可选。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

该动作返回以下字段：

- `device_time`：控制器时钟的时间，为 ISO 8601 时间戳。
- `ha_time`：读取时用于对比的 Home Assistant 时间，精确到整秒。
- `drift_seconds`：以秒为单位的差值，当控制器时间快于 Home Assistant 时为正值。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 保持控制器时钟同步

控制器的实时时钟会随时间产生偏差。此自动化不是每天固定覆盖时钟，而是每小时检查一次偏差，仅在超过您选择的阈值时才校正时钟。

<details>
<summary>保持时钟同步的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "NeoPool - keep the controller clock in sync"
  triggers:
    - trigger: time_pattern
      hours: "/1"
  actions:
    - action: neopool.get_device_time
      data:
        device_id: abc123device456
      response_variable: pool_time
    - if:
        - condition: template
          value_template: "{{ pool_time.drift_seconds | abs > 120 }}"
      then:
        - action: neopool.set_device_time
          data:
            device_id: abc123device456
```

</details>

</details>

将 `abc123device456` 替换为您控制器的设备 ID。如果您只有一个 NeoPool 控制器，可以在两个动作中都省略 `device_id`。调高或调低模板中的 `120` 可以更改校正时钟前可容忍的偏差大小。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [设置设备时间](/home-assistant/actions/neopool.set_device_time/)：将当前的 Home Assistant 时间写入控制器的实时时钟。
