> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 与

**与**条件会将多个条件组合在一起，只有当所有条件都通过时才会通过。可在[**或**](/home-assistant/conditions/or/index.md)或[**非**](/home-assistant/conditions/not/index.md)条件中使用它。例如，如果天气非常炎热，或者同时温暖且潮湿，自动化就会继续执行。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 转到 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在**与如果**部分中，选择**添加条件**。
4. 选择**积木**，然后选择**与**。
   - 要在**或**或**非**条件中添加**与**，请在该条件内选择**添加条件**，然后选择**积木** > **与**。
5. 在**与**条件内，选择**添加条件**，并添加必须全部通过的条件。
   - 你可以添加任何条件，包括其他**与**、**或**和**非**条件。
6. 选择**保存**。

### 界面中的选项

**与**条件没有自己的选项。它会检查你在其中添加的条件。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，使用 `condition: and`，并将条件放在 `conditions` 下。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: and
  conditions:
    - condition: state
      entity_id: person.alex
      state: "home"
    - condition: numeric_state
      entity_id: sensor.living_room_temperature
      below: 20
```

</details>

如果 Alex 在家且客厅温度低于 20 °C，则此条件通过。

还有一种更简短的形式，将条件放在 `and` 下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  and:
    - condition: state
      entity_id: person.alex
      state: "home"
    - condition: numeric_state
      entity_id: sensor.living_room_temperature
      below: 20
```

</details>

### YAML 中的选项

- **`condition`**（`string`，必需）：条件类型。对于此条件，请使用 `and`。在简短形式中，省略 `condition`，并使用 `and` 代替 `conditions`。
- **`conditions`**（`list`，必需）：必须全部通过的条件。

## 须知

- 条件会按顺序检查。一旦其中一个条件不通过，其余条件就不会再检查。
- 自动化中**与如果**部分中的条件，以及[**如果-那么**](/home-assistant/building-blocks/if/index.md)等积木中的条件，本身就必须全部通过。在这些地方不需要再添加**与**条件。
- 如果至少有一个条件通过就要通过，请使用[**或**](/home-assistant/conditions/or/index.md)。如果所有条件都不通过才通过，请使用[**非**](/home-assistant/conditions/not/index.md)。

## 亲自尝试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：炎热时，或温暖且潮湿时打开风扇

当客厅温度或湿度发生变化时，如果温度高于 26 °C，此自动化会打开风扇。如果温度高于 24 °C 且湿度同时高于 70%，它也会打开风扇。

- **触发器**：状态变化
  - **实体**：客厅温度（`sensor.living_room_temperature`）、客厅湿度（`sensor.living_room_humidity`）
- **条件**：或
  - **条件**：数值状态
    - **实体**：客厅温度（`sensor.living_room_temperature`）
    - **高于**：26
  - **条件**：与
    - **条件**：数值状态
      - **实体**：客厅温度（`sensor.living_room_temperature`）
      - **高于**：24
    - **条件**：数值状态
      - **实体**：客厅湿度（`sensor.living_room_humidity`）
      - **高于**：70
- **动作**：打开风扇
  - **目标**：客厅风扇（`fan.living_room`）

<details>
<summary>用于打开风扇的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on fan when hot, or warm and humid"
  triggers:
    - trigger: state
      entity_id:
        - sensor.living_room_temperature
        - sensor.living_room_humidity
  conditions:
    - condition: or
      conditions:
        - condition: numeric_state
          entity_id: sensor.living_room_temperature
          above: 26
        - condition: and
          conditions:
            - condition: numeric_state
              entity_id: sensor.living_room_temperature
              above: 24
            - condition: numeric_state
              entity_id: sensor.living_room_humidity
              above: 70
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.living_room
```

</details>

</details>

### 自动化：夜间在并非所有门都已上锁时发送提醒

在 22:00，如果前门或后门未上锁，此自动化会发送提醒。如果直接在[**非**](/home-assistant/conditions/not/index.md)条件中放入两扇门，只有两扇门都未上锁时才会通过。在**非**条件内使用**与**条件后，只要有一扇门未上锁，它就会通过。

- **触发器**：时间：22:00
- **条件**：非
  - **条件**：与
    - **条件**：状态
      - **实体**：前门（`lock.front_door`）
      - **状态**：已锁定
    - **条件**：状态
      - **实体**：后门（`lock.back_door`）
      - **状态**：已锁定
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）
  - **消息**：并非所有门都已上锁。

<details>
<summary>门提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Remind me when not all doors are locked"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: not
      conditions:
        - condition: and
          conditions:
            - condition: state
              entity_id: lock.front_door
              state: "locked"
            - condition: state
              entity_id: lock.back_door
              state: "locked"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Not all doors are locked."
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::

## 相关条件

探索相关条件：

- [Or（或）](/home-assistant/conditions/or/index.md)：测试其条件中是否至少有一个通过。

- [Not](/home-assistant/conditions/not/index.md)：测试其所有条件是否均不通过。
