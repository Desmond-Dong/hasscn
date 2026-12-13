---
title: 地理位置区域无人占用
trigger: zone.occupancy_cleared
domain: zone
description: 当一个或多个地理位置区域（zone）从有人占用变为无人占用时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - zone.occupancy_detected
  - zone.left
search: false
---

# 地理位置区域无人占用

**地理区域无人占用**触发器在所选地理区域从有人占用变为空置时触发。当自动化需要在所有人都离开某个地方之后运行时，可以使用它，而无需在触发器中逐一列出每个人或每个设备跟踪器。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Zone occupancy cleared**。
5. 在 **Zone** 下，选择要监控的地理区域。
6. 在 **For at least** 下，可以设置该区域必须保持空置多长时间后触发器才触发。保持为零则立即触发。
7. 选择 **Save**。

### 界面中的选项

- **`Zone`**（必需）：要监控的地理区域。
- **`For at least`**（可选）：该区域必须保持空置多长时间后触发器才触发。默认为零，即立即触发。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `zone.occupancy_cleared`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: zone.occupancy_cleared
  options:
    zone: zone.home
```

</details>

当 `zone.home` 从有人占用变为空置时触发。

### YAML 中的选项

- **`zone`**（`string`，必需）：要监控的地理区域。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：该区域必须保持空置多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟、秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

## 了解更多

- 当地理区域的状态为 `0` 时，该区域为空置。
- 如果地理区域的状态为 `unknown` 或 `unavailable`，Home Assistant 不会将该区域视为空置。
- 此触发器在地理区域从有人占用变为空置时触发。区域保持空置期间不会再次触发。
- 若要在地理区域变为有人占用时做出反应，请使用[地理区域有人占用](/home-assistant/triggers/zone.occupancy_detected/)。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：家中无人时关闭办公室风扇

当家庭地理区域空置 5 分钟后，此自动化会关闭办公室风扇。

- **触发器**：Zone occupancy cleared
  - **Zone**：Home（`zone.home`）
  - **For at least**：5 分钟
- **动作**：关闭风扇
  - **目标**：办公室风扇（`fan.office`）

<details>
<summary>家中无人时关闭办公室风扇的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off the office fan when home is empty"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
        for: "00:05:00"
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.office
```

</details>

</details>

### 自动化：所有人离开后关闭门廊灯

当家庭地理区域在日出后变为空置时，此自动化会关闭门廊灯。

- **触发器**：Zone occupancy cleared
  - **Zone**：Home（`zone.home`）
- **条件**：太阳位于地平线之上
- **动作**：关闭灯
  - **目标**：门廊灯（`light.porch`）

<details>
<summary>所有人离开后关闭门廊灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off the porch light after everyone leaves"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  conditions:
    - condition: sun
      before: sunset
      after: sunrise
  actions:
    - action: light.turn_off
      target:
        entity_id: light.porch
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



- [地理位置区域有人被检测到](/home-assistant/triggers/zone.occupancy_detected/)：当一个或多个地理位置区域变为有人时触发。




- [离开地理位置区域](/home-assistant/triggers/zone.left/)：当一个或多个人员或设备跟踪器离开某个地理位置区域（zone）时触发。
