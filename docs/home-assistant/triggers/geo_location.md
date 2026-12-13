---
title: 地理位置
trigger: geo_location
domain: geo_location
description: 当地理位置事件（如天气警报或地震）进入或离开某个区域时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - zone.entered
  - zone.left
search: false
---

# 地理位置

**地理位置**触发器会在来自[提供地理位置实体的集成](/home-assistant/integrations/geo_location/#integrations-that-provide-geolocation-entities)的事件（例如丛林火灾或地震）进入或离开某个区域时作出反应。这包括出现在该区域中的新事件以及从该区域消失的事件。请将其用于您家附近的真实世界事件，例如天气警报、丛林火灾或地震。

对于人员和被追踪的设备，请改用[进入区域](/home-assistant/triggers/zone.entered/)或[离开区域](/home-assistant/triggers/zone.left/)触发器。

要告诉触发器监视哪些实体，您需要输入创建这些实体的集成的来源（source），例如 `gdacs`。每个集成的来源请参阅[提供地理位置实体的集成](/home-assistant/integrations/geo_location/#integrations-that-provide-geolocation-entities)。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**地理位置**。
5. 在**来源**下，输入创建这些实体的集成的来源，例如 `nsw_rural_fire_service_feed`。
6. 在**区域**下，选择该区域。
7. 在**事件**下，选择**进入**或**离开**。
8. 选择**保存**。

### 用户界面中的选项

- **`Source`**（必需）：创建这些实体的集成的来源，例如 `gdacs`。
- **`Zone`**（必需）：要监视的区域。
- **`Event`**：触发器何时作出反应：

  - **进入**：当事件出现在该区域或移入该区域时。这是默认值。
  - **离开**：当事件从该区域消失或移出该区域时。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。



当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#geolocation-triggers)。

在 YAML 中，使用 `trigger: geo_location`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: geo_location
  source: nsw_rural_fire_service_feed
  zone: zone.bush_fire_alert_zone
  event: enter
```

</details>

当新南威尔士州乡村消防局的新事件出现在丛林火灾警报区域时，此配置会作出反应。

### YAML 中的选项

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，使用 `geo_location`。
- **`source`**（`string`，必需）：创建这些实体的集成的来源。
- **`zone`**（`string`，必需）：要监视的区域的实体 ID。
- **`event`**（`string`，可选，默认 `enter`）：`enter` 在事件出现在或移入该区域时作出反应。`leave` 在事件从该区域消失或移出该区域时作出反应。

## 了解更多

- 地理位置实体是临时性的，因此您无法提前选择某个特定实体。这就是触发器使用来源的原因。
- 要仅对某些事件作出反应，请添加一个[模板条件](/home-assistant/conditions/template/)来检查它们的属性，例如事件的类型。[丛林火灾示例](#automation-get-a-notification-about-a-bush-fire-near-your-home)展示了具体做法。
- 有关可在模板中使用的数据，请参阅[地理位置触发器变量](/home-assistant/docs/automation/trigger-data/#geolocation-triggers)。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：收到家附近丛林火灾的通知

此示例使用 [NSW Rural Fire Service Incidents](/home-assistant/integrations/nsw_rural_fire_service_feed/) 集成和一个名为 **Bush fire alert zone** 的被动区域。当该区域内报告丛林火灾时，Home Assistant 中会显示一条通知。

- **触发器**：地理位置
  - **来源**：`nsw_rural_fire_service_feed`
  - **区域**：Bush fire alert zone
  - **事件**：进入
- **条件**：模板
  - 事件类型为 `Bush Fire`。
- **动作**：创建持久通知
  - **消息**：事件名称和状态

在 [![Open **设置** > **区域、标签与地理位置区域** in your Home Assistant instance.](https://my.home-assistant.io/badges/zones.svg)](https://my.home-assistant.io/redirect/zones/) 中创建该区域，并开启**被动**。

<details>
<summary>集成和区域的 YAML 示例</summary>

```yaml
geo_location:
  - platform: nsw_rural_fire_service_feed
    latitude: -36.666667
    longitude: 149.833333
    radius: 15
    categories:
      - "Emergency Warning"
      - "Watch and Act"
      - "Advice"

zone:
  - name: Bush fire alert zone
    latitude: -36.666667
    longitude: 149.833333
    radius: 15000
    passive: true
```

</details>

<details>
<summary>自动化的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Bush fire alert"
  triggers:
    - trigger: geo_location
      source: nsw_rural_fire_service_feed
      zone: zone.bush_fire_alert_zone
      event: enter
  conditions:
    - condition: template
      value_template: "{{ trigger.to_state.attributes.type == 'Bush Fire' }}"
  actions:
    - action: persistent_notification.create
      data:
        title: "Bush fire alert"
        message: >
          {{ trigger.to_state.name }} - {{ trigger.to_state.attributes.status }}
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



- [进入地理位置区域](/home-assistant/triggers/zone.entered/)：当一个或多个人员或设备追踪器进入某个地理位置区域（zone）时触发。




- [离开地理位置区域](/home-assistant/triggers/zone.left/)：当一个或多个人员或设备跟踪器离开某个地理位置区域（zone）时触发。
