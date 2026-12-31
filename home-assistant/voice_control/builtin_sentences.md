> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 与 Assist 对话 - 句子入门包

Home Assistant 自带由社区贡献、支持[数十种语言](https://contributors.home-assistant.io/translate/voice/languages/)的[内置句子](https://github.com/home-assistant/intents/tree/main/sentences)。

## 前提条件

- 你想用 Assist 控制的实体必须已[暴露给 Assist](/home-assistant/voice_control/voice_remote_expose_devices/index.md)。
- 使用实体或区域（area）的名称时，请确保与它们在 Home Assistant 中定义的名称完全一致，或者[创建一个别名](/home-assistant/voice_control/aliases/index.md)。

## 设备控制

### 打开和关闭实体

- _turn on the living room light_
- _turn off ceiling fan_
- _turn on the TV_
- _lock all the doors_
- _open the main door_

### 灯光

- _Change kitchen lights brightness to 50%_
- _Set bed light to green_
- _set bed light brightness to 50%_
- _set living room brightness to 50%_
- _set brightness to 50%_
  - 使用语音卫星所在区域
- _set kitchen lights to red_
- _set lights to red_
  - 使用语音卫星所在区域
- _turn on the lights in the living room_

### 风扇

- _set kitchen fan speed to 50%_
- _kitchen fans 50%_

### 温控

- _what is the temperature in the living room?_
- _set bedroom temp to 21 degrees_
- _set the fan mode to auto_
- _set the bedroom fan mode to low_

### 窗帘

- _Close the garage door_
- _Open kitchen window_
- _Which curtains are closed_
- _Set bedroom curtain to 50%_

### 场景和脚本

- _Run stealth mode script_
- _Activate dinner scene_
- _Turn kitchen dinner scene on_

### 媒体播放器

- _next item on TV_
- _next track_
- _next track in office_
- _previous track_
- _previous track in office_
- _skip song on the TV_
- _skip track on the TV_
- _skip to the next song on the TV_
- _pause|resume_
  - 暂停或恢复语音卫星或当前区域中的音乐
- _pause|resume "area" music_
  - 暂停或恢复某个区域中的音乐
- _pause|resume "entity"_
  - 暂停或恢复媒体播放器上的音乐
- _unpause TV_
- _TV unpause_
- _set TV volume to 90 percent_
- _change the TV volume to 90_
- _turn TV volume down to 90 percent_
- _Mute my TV_
- _Unmute the television_
- _volume up_
- _turn up the volume in the living room_

要按名称播放媒体，请使用能够搜索你想要播放的媒体类型的媒体播放器。[Music Assistant](/home-assistant/integrations/music_assistant/index.md)、[Sonos](/home-assistant/integrations/sonos/index.md) 和 [Jellyfin](/home-assistant/integrations/jellyfin/index.md) 支持不同类型媒体的搜索。

- _play the track Bohemian Rhapsody_
- _play the song Bohemian Rhapsody in the kitchen_

### 吸尘器

- _return rover to base_
- _start rover_

要让吸尘器前往某个区域清扫，吸尘器必须支持区域清扫功能，并且其区域必须已映射到 Home Assistant 区域。具体步骤请参阅[将吸尘器区域映射到 Home Assistant 区域](/home-assistant/integrations/vacuum/index.md#mapping-your-vacuum-areas-to-home-assistant-areas)。

- _clean the living room_
- _vacuum in here_
  - 使用语音卫星所在区域
- _clean living room with rover_

### 割草机

- _start mowing_
- _start clippy_
  - 启动名为 "Clippy" 的割草机
- _dock the mower_
- _stop mowing_
  - 让割草机返回其充电座

### 列表

- _Add bread to my shopping list_
- _check off bread from my shopping list_
- _Add decorating christmas tree to my december chores list_
  - 需要一个名为 "december chores" 的待办列表
- _add clean out garage to weekend list_
  - 需要一个名为 "Weekend" 的待办列表
- _complete clean out garage on my weekend list_
- _delete clean out garage in my weekend list_

## 天气

- _what's the weather?_
- _what's the weather like in London?_
  - 需要一个名为 "London" 的天气实体

## 日期和时间

- _what time is it?_
- _what's the date?_

## 广播

- _broadcast that dinner is ready_
  - 在所有其他可以播放公告的语音卫星上播放该消息。例如，[Home Assistant Voice Preview Edition](https://www.home-assistant.io/voice-pe/) 就可以。通过[网络电话（Voice over IP）](/home-assistant/integrations/voip/index.md)连接的模拟电话则不会收到该消息。

内置对话代理（conversation agent）总是在所有这些语音卫星上播放消息。要只在某个区域或某一层楼播放，请使用带有[**设备控制**](/home-assistant/integrations/llm/index.md#sets-of-ai-tools) AI 工具集的 AI 对话代理。然后你就可以说，例如：

- _tell the kitchen that dinner is ready_
  - 在名为 Kitchen 的区域中的语音卫星上播放该消息。
- _broadcast on the upstairs floor that the movie starts_
  - 在名为 Upstairs 的楼层上所有区域的语音卫星上播放该消息。

如果语音卫星或其设备被分配到某个区域，则该语音卫星就位于该区域。你无需将语音卫星暴露给 Assist。你正在与之对话的语音卫星不会播放该消息。详情请参阅[设备控制 AI 工具列表](/home-assistant/integrations/llm/index.md#list-of-device-control-ai-tools)中的 **Broadcast message** AI 工具。

## 定时器

使用 Assist 创建的定时器是语音定时器。它们与[定时器辅助元素（Timer helper）](/home-assistant/integrations/timer/index.md)实体（`timer.*`）是分开的。在受支持的语音卫星上，例如包括 [Home Assistant Voice Preview Edition](https://www.home-assistant.io/voice-pe/) 在内的 [ESPHome](/home-assistant/integrations/esphome/index.md) 语音卫星，语音定时器会通过一个[定时器列表（Timer list）](/home-assistant/integrations/timer_list/index.md)实体暴露出来，你可以在仪表盘、脚本和自动化中查看和控制它。

语音定时器属于你启动它的那个 voice satellite。该语音卫星必须支持定时器。例如，[Home Assistant Voice Preview Edition](https://www.home-assistant.io/voice-pe/) 支持定时器，而 Home Assistant 中的 Assist 对话框则不支持。如果你在不支持定时器的设备上启动定时器，Assist 会回复该设备不支持定时器。

### 启动

- _set a timer for 5 minutes_
- _5 minute timer_
- _set a 20 minute timer for pizza_
- _set a timer for 1 hour and 3 minutes_
  - 请将其拆分为小时、分钟和秒，而不是使用像 _set a timer for 63 minutes_ 这样的技术性表达。

### 取消

- _cancel timer_
  - 如果有多个定时器正在运行，Assist 会先查找你正在对话的语音卫星上的定时器，然后查找该语音卫星所在区域的定时器，再查找其所在楼层的定时器。如果仍然找到多个定时器，请说出定时器的名称，或取消所有定时器。
- _cancel 5 minute timer_
- _cancel pizza timer_
- _cancel kitchen timer_
  - 必须是由厨房中的语音卫星设置的
- _cancel all timers_
  - 取消所有语音卫星的语音定时器
- _cancel all kitchen timers_

### 暂停和恢复

- _pause timer_
- _resume timer_

### 增加/减少时间

- _add 5 minutes to pizza timer_
- _add 5 minutes to kitchen timer_
- _remove 1 minute from timer_
- _remove 1 minute from 5 minute timer_

### 状态

- _timer status_
- _how much time is left on pizza timer?_
- _how much time is left on kitchen timer?_
- _how much time is left on 5 minute timer?_

<p class='img'><lite-youtube videoid="v3mNdTsX4J0" videotitle="Voice timers with countdown text and loading bar"></lite-youtube>在 S3-Box-3B 上运行的定时器，带有倒计时文本和加载条！</p>

要了解如何进行此设置，请参阅 [ESP32-S3-Box-3B 教程](/home-assistant/voice_control/s3_box_voice_assistant/index.md)。

### 将定时器与设备控制结合以添加延迟

与普通语音定时器不同，延迟命令无法被取消、暂停或更改。它们也可以在不支持语音定时器的地方使用。例如，它们可以在 Home Assistant 的 Assist 对话框中使用。

- _Turn off the lights in the living room in 5 minutes_
- _Pause TV in 10 minutes_
- _Open the blinds in 5 minutes_

## 中止

- _Nevermind_：如果你误触发了唤醒词，想让 Home Assistant 停止监听

## 故障排除

<details>
<summary>Assist 回答“抱歉，我无法理解”</summary>

<h3 class="no_toc">症状</h3>

Assist 回复 "Sorry, I couldn't understand that"。

#### 描述

**Home Assistant** 对话代理 只能理解与其内置的、适用于你的语言的句子之一相匹配的句子，或者你自己创建的句子。措辞上的细微变化就可能导致句子无法匹配。社区一直在添加新句子，数量太多，无法在本页全部列出。

#### 解决方法

要找到适用于你的语言的句子，请按照以下步骤操作。

1. 测试该句子：
   - 前往 [![Open Settings > Tools > Assist in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_assist.svg)](https://my.home-assistant.io/redirect/tools_assist/)。
   - 选择你的语言，输入该句子，然后选择 **Parse sentences**。
   - 如果结果显示 **No intent matched**，则 Assist 无法理解该句子。有关句子解析器的更多信息，请参阅[在不运行的情况下测试句子](/home-assistant/voice_control/troubleshooting/index.md#testing-a-sentence-without-running-it)。
2. 查看适用于你的语言的已测试句子。
   - 在 GitHub 上，打开 [tests](https://github.com/OHF-Voice/intents/tree/main/tests) 文件夹，然后打开你的语言的文件夹。例如，英语为 `en`。
   - 其中的每个文件夹都以一个 intent 命名。例如，`HassTurnOn` 用于打开设备，`HassLightSet` 用于更改灯光的亮度或颜色。
   - 打开该意图文件夹中的一个文件。每个文件测试一种句子。例如，`area_domain.yaml` 测试带有区域和某种实体类型的句子，如 _turn on the lights in the kitchen_。
   - 测试文件中的区域和实体名称只是示例。请改用你家中实际的名称。
3. 要查看 Assist 能为某个意图理解的所有句子，请在你语言的 [sentences](https://github.com/OHF-Voice/intents/tree/main/sentences) 文件夹中打开相同的意图文件夹。
   - 例如，`HassTurnOn/area_domain.yaml` 中包含以下句子（还有其他句子）：

     ```yaml
     - "<turn> on [<all>] [<the>] {area} <light>"
     - "(light up|illuminate) [<the>] {area}"
     ```

   - () 表示可选元素之一。

   - \[] 表示可选元素。

   - \{} 表示一个列表，例如你的区域名称。

   - \<> 表示扩展规则。有关这些英语示例，请参阅[英语扩展规则](https://github.com/OHF-Voice/intents/tree/main/rules/en)。

   - 该语法在[模板句子语法文档](https://contributors.home-assistant.io/translate/voice/template-syntax/)中有详细说明。
4. 改写你的句子以匹配其中某个句子，然后像步骤 1 中那样再次测试。
   - 结果：句子解析器会显示你的句子所针对的意图和实体。
5. 如果没有内置句子符合需求，请添加你自己的句子。具体步骤请参阅[创建你自己的句子](/home-assistant/voice_control/custom_sentences/index.md)。

</details>

<details>
<summary>Assist 回答“抱歉，我不知道有任何名为……的设备”</summary>

<h3 class="no_toc">症状</h3>

Assist 回复 "Sorry, I am not aware of any device called …"，其中包含你使用的名称。对于区域，它会回复 "Sorry, I am not aware of any area called …"。

#### 描述

Assist 理解了该句子，但 Home Assistant 中没有名称与你所用名称相同的实体或区域。

#### 解决方法

1. 请使用与 Home Assistant 中定义完全一致的实体或区域名称。
2. 如果你习惯用其他名称称呼它，请将该名称添加为别名。具体步骤请参阅[创建别名](/home-assistant/voice_control/aliases/index.md)。
3. 再次说出该句子。
   - 结果：Assist 会执行你的要求。

</details>

<details>
<summary>Assist 回答“抱歉，……未公开”</summary>

<h3 class="no_toc">症状</h3>

Assist 回复 "Sorry, … is not exposed"，其中包含实体的名称。

#### 描述

Assist 找到了该实体，但该实体未暴露给 Assist。Assist 只能控制你暴露给它的实体。

#### 解决方法

1. 将该实体暴露给 Assist。具体步骤请参阅[将实体暴露给语音助手](/home-assistant/voice_control/voice_remote_expose_devices/index.md)。
2. 再次说出该句子。
   - 结果：Assist 会执行你的要求。

</details>

<details>
<summary>Assist 控制了其他实体而非你指定的实体</summary>

<h3 class="no_toc">症状</h3>

你使用了某个实体的名称，例如 "turn on the light" 中的 `Light`，但 Assist 却控制了语音卫星所在区域中相匹配的实体。

#### 描述

实体的名称同时也描述了一种设备类型，例如 `Light` 或 `Fan`。如果该实体不在你的句子所指向的区域或楼层中，Assist 会转而控制那里的相匹配实体。如果你没有说出区域或楼层，则默认为语音卫星所在的区域。详情请参阅[当名称同时描述一种设备类型时](/home-assistant/voice_control/aliases/index.md#when-a-name-also-describes-a-kind-of-device)。

#### 解决方法

1. 在句子中说出实体所在的区域或楼层。例如，"turn on the kitchen light"。
2. 如果你想从任何地方控制该实体，请给它起一个不描述设备类型的名称或别名，例如 `Desk lamp`。具体步骤请参阅[为实体添加别名](/home-assistant/voice_control/aliases/index.md#adding-an-alias-of-an-entity)。
3. 再次说出该句子。
   - 结果：Assist 会控制该实体。

</details>

## 更多句子

你可以扩展[内置句子](https://github.com/home-assistant/intents/tree/main/sentences)，或者[添加你自己的句子](/home-assistant/voice_control/custom_sentences.md)，以触发 Home Assistant 中的任何动作。
