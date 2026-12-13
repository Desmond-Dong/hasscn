---
title: 打开灯光
action: light.turn_on
domain: light
description: 打开灯光。可选择设置亮度、颜色、色温、效果或过渡时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
since: 0.7
related_actions:
  - light.turn_off
  - light.toggle
search: false
---

# 打开灯光

**打开灯光** 动作会打开灯光。你可以直接将其打开，也可以进一步同时设置亮度、颜色、色温或效果。

此动作适用于 Home Assistant 中的任何灯光实体，无论是单个灯泡、一组灯光还是智能灯具。如果灯光已经打开，调用该动作会在不先闪烁关闭的情况下更新其属性（例如亮度或颜色）。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中打开灯光：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建** 以开始新的自动化或脚本。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **打开灯光**。
6. 在 **目标** 下，选择要打开的对象：
    - 要打开特定灯光，请选择实体。
    - 要打开房间内的所有灯光，请选择区域。
    - 要打开楼层上的所有灯光，请选择楼层。
    - 要打开共享标签的灯光，请选择标签。
7. _可选_：设置 **过渡**、**颜色**、**色温**、**亮度**、**亮度步进** 或 **效果**。
   - 某些选项仅在所选灯光支持时才会显示。
8. _可选_：如需其他颜色格式、精确的亮度值、白光模式、配置文件或闪烁，请打开 **附加选项**。
9. 选择 **保存**。

### 界面中的选项

- **`Transition`**（可选）：达到下一状态所需的时间，以秒为单位。使用此项可实现平滑淡入淡出，而不是立即切换。
- **`Color`**（可选）：灯光的颜色。从颜色选择器中选取。
- **`Color temperature`**（可选）：暖白或冷白，以开尔文为单位。数值越低越暖（更偏黄），数值越高越冷（更偏蓝）。
- **`Brightness`**（可选）：灯光应有的亮度，从 0%（关闭）到 100%（最亮）。
- **`Brightness step`**（可选）：按百分比更改当前亮度。使用正数使灯光更亮，或使用负数使其变暗。
- **`Effect`**（可选）：要播放的灯光效果，例如颜色循环或烛光闪烁。可用的效果取决于灯光。
- **`RGBW-color`**（可选）：在 **附加选项** 下。RGBW 格式的颜色，红、绿、蓝和白值从 0 到 255。
- **`RGBWW-color`**（可选）：在 **附加选项** 下。RGBWW 格式的颜色，红、绿、蓝、冷白和暖白值从 0 到 255。
- **`Color name`**（可选）：在 **附加选项** 下。按名称指定的颜色，例如 **红色** 或 **蓝绿色**。
- **`Hue/Sat color`**（可选）：在 **附加选项** 下。以色相（0 到 360）和饱和度（0 到 100）表示的颜色。
- **`XY-color`**（可选）：在 **附加选项** 下。以 X 和 Y 坐标表示的颜色，每个坐标值为 0 到 1 之间的小数。
- **`Brightness value`**（可选）：在 **附加选项** 下。灯光应有的亮度，范围为 0（关闭）到 255（最亮）。
- **`Brightness step value`**（可选）：在 **附加选项** 下。按 0 到 255 范围内的数值更改当前亮度。使用正数使灯光更亮，或使用负数使其变暗。
- **`White`**（可选）：在 **附加选项** 下。将灯光切换到白光模式。
- **`Profile`**（可选）：在 **附加选项** 下。要应用的灯光配置文件的名称。配置文件将亮度和颜色组合在一个名称下。
- **`Flash`**（可选）：在 **附加选项** 下。请求灯光短暂闪烁，可选择短闪或长闪。可用作视觉通知。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `light.turn_on`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: light.turn_on
  target:
    entity_id: light.kitchen
```

</details>

这将以之前的亮度和颜色打开 `light.kitchen`。

### YAML 中的选项

- **`transition`**（`integer`，可选）：达到下一状态所需的时间，以秒为单位。使用此项可实现平滑淡入淡出，而不是立即切换。
- **`brightness`**（`integer`，可选）：表示亮度的数字，其中 0 关闭灯光，1 为最小亮度，255 为最大亮度。
- **`brightness_pct`**（`integer`，可选）：表示满亮度百分比的数字，其中 0 关闭灯光，1 为最小亮度，100 为最大亮度。
- **`color_name`**（`string`，可选）：人类可读的颜色名称，例如 `warm_white`、`tomato` 或 `cornflowerblue`。
- **`color_temp_kelvin`**（`integer`，可选）：以开尔文为单位的色温。数值越低越暖（更偏黄），数值越高越冷（更偏蓝）。
- **`rgb_color`**（`list`，可选）：RGB 格式的颜色。由三个 0 到 255 之间的整数组成的列表，分别表示红、绿和蓝的值。
- **`hs_color`**（`list`，可选）：以色相/饱和度格式表示的颜色。由两个整数组成的列表，其中色相为 0 到 360，饱和度为 0 到 100。
- **`xy_color`**（`list`，可选）：以 XY 格式表示的颜色。由两个 0 到 1 之间的小数组成的列表。
- **`effect`**（`string`，可选）：要应用的灯光效果。可用的效果取决于具体的灯光。
- **`flash`**（`string`，可选）：指示灯光短暂闪烁。接受 `short` 或 `long`。
- **`profile`**（`string`，可选）：要应用的灯光配置文件的名称。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 light 实体 运行动作。

- **实体**：一个特定的 light 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 light 实体。
- **区域**：某个房间或区域中的所有 light 实体。
- **楼层**：某个楼层上的所有 light 实体。
- **标签**：共享某个标签的所有 light 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 light 实体。

## 须知

- **打开灯光** 动作适用于任何灯光实体，例如灯泡、灯组、灯具或灯带。
- 如果灯光已经打开，调用该动作会在不先闪烁关闭的情况下更新其属性（亮度、颜色）。
- 并非每种灯光都支持每个字段。仅支持调光的灯泡会忽略颜色字段，而仅支持颜色的灯光会忽略色温。Home Assistant 会静默跳过设备无法处理的字段。
- 要逆转此动作，请使用[关闭灯光](/home-assistant/actions/light.turn_off/)。要通过单次调用在开与关之间切换灯光，请使用[切换灯光](/home-assistant/actions/light.toggle/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 动作：设置舒适的暖白色调

当你在傍晚开始放松时，将厨房灯调暗至暖白色调。

- **动作**：打开灯光
  - **目标**：厨房灯
  - **亮度**：`80`%
  - **颜色名称**：暖白色

<details>
<summary>舒适暖白场景的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: light.turn_on
  target:
    entity_id: light.kitchen
  data:
    brightness_pct: 80
    color_name: warm_white
```

</details>

</details>

### 动作：在十秒内逐渐点亮卧室灯

较长的过渡时间是一种温和的唤醒方式。与其让灯光瞬间亮起，不如让它缓慢淡入。

- **动作**：打开灯光
  - **目标**：卧室灯
  - **过渡**：`10` 秒
  - **亮度**：`100`%

<details>
<summary>日出式淡入的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: light.turn_on
  target:
    entity_id: light.bedroom
  data:
    brightness_pct: 100
    transition: 10
```

</details>

</details>

### 动作：打开房间内的所有灯光

将目标设为一个区域而不是特定实体，Home Assistant 会将其解析为房间内的每一盏灯。

- **动作**：打开灯光
  - **目标**：客厅
  - **亮度**：`60`%

<details>
<summary>打开房间内所有灯光的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: light.turn_on
  target:
    area_id: living_room
  data:
    brightness_pct: 60
```

</details>

</details>

### 自动化：日落时的门廊灯

在太阳落山时以暖白色调打开门廊灯，迎接傍晚的到来。既温馨宜人，又不必让灯光以全功率运行。

- **触发器**：日落
- **动作**：打开灯光
  - **目标**：门廊灯
  - **颜色**：warm_white
  - **亮度**：`60`%
  - **颜色名称**：暖白色

<details>
<summary>日落门廊灯自动化的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Porch light at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
      data:
        brightness_pct: 60
        color_name: warm_white
```

</details>

</details>

### 自动化：温和的工作日唤醒

在工作日早上 7 点，用十秒钟逐渐点亮卧室灯。比起猛然亮起，这是更温和的开启一天的方式。

- **触发器**：时间：07:00
- **条件**：时间
  - **星期几**：星期一、星期二、星期三、星期四、星期五
- **动作**：打开灯光
  - **目标**：卧室灯
  - **过渡**：`10` 秒
  - **亮度**：`100`%

<details>
<summary>工作日日出闹钟的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Gentle weekday wake-up"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: light.turn_on
      target:
        entity_id: light.bedroom
      data:
        brightness_pct: 100
        transition: 10
```

</details>

</details>

### 自动化：回家照明

当天黑后你到家时，以舒适的亮度打开客厅内的所有灯光，让房子迎接你，而不是让你摸黑找开关。

- **触发器**：状态改变
  - **实体**：Paulus 人员
  - **变为**：在家
- **条件**：太阳已落山
- **动作**：打开灯光
  - **目标**：客厅
  - **亮度**：`60`%

<details>
<summary>回家照明的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Welcome home lighting"
  triggers:
    - trigger: state
      entity_id: person.paulus
      to: home
  conditions:
    - condition: sun.is_set
  actions:
    - action: light.turn_on
      target:
        area_id: living_room
      data:
        brightness_pct: 60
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



- [关闭灯](/home-assistant/actions/light.turn_off/)：关闭一盏灯。可选择通过过渡效果使其渐暗，或在熄灭前让其短暂闪烁。




- [切换灯](/home-assistant/actions/light.toggle/)：在开和关之间切换灯的状态。如果灯是关的，就将其打开；如果是开的，就将其关闭。
