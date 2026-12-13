---
title: 导航到坐标
action: tesla_fleet.navigate_to_coordinates
domain: tesla_fleet
description: 将车辆的导航设置为指定的纬度和经度。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - tesla_fleet.navigate_to_destination
search: false
---

# 导航到坐标

**导航到坐标**动作会将纬度和经度发送到您的 Tesla 车辆的导航系统。当您需要精确位置而非地址时，请使用此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送目的地：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Tesla Fleet: Navigate to coordinates**。
6. 选择要发送目的地的 **车辆**。
7. 通过在地图上选取位置来设置 **位置**。
8. 选择 **保存**。

### 用户界面中的选项

- **`Vehicle`**：要发送目的地的车辆。
- **`Location`**：要导航到的位置，以纬度和经度表示。在地图上选取它。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `tesla_fleet.navigate_to_coordinates`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tesla_fleet.navigate_to_coordinates
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    gps:
      latitude: -27.9699373
      longitude: 153.4081865
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要发送目的地的车辆的 ID。
- **`gps`**（`map`，必需）：要导航到的位置，以包含 `latitude` 和 `longitude`（单位为度）的映射表示。

## 了解更多

- 如有需要，车辆会被唤醒，并且需要 **Vehicle Commands** 权限范围。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：离开公司时导航回家

当您离开公司地理区域（zone）时，将您的家庭位置发送到汽车，以便您上车时导航已准备就绪。

- **触发器**：地理区域（zone）：您离开公司地理区域
- **动作**：导航到坐标，使用您的家庭地理区域的位置

<details>
<summary>离开公司时导航回家的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Navigate home when leaving work"
  triggers:
    - trigger: zone
      entity_id: person.alex
      zone: zone.work
      event: leave
  actions:
    - action: tesla_fleet.navigate_to_coordinates
      data:
        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        gps:
          latitude: "{{ state_attr('zone.home', 'latitude') }}"
          longitude: "{{ state_attr('zone.home', 'longitude') }}"
```

</details>

</details>

### 自动化：电量低时导航到充电站

当电池电量低于 20% 时，将您首选充电站的位置发送到汽车。充电站位置是您单独创建的[地理区域（zone）](/home-assistant/integrations/zone/)。

- **触发器**：数值状态：电池电量传感器低于 20
- **动作**：导航到坐标，使用您的充电站地理区域的位置

<details>
<summary>电量低时导航到充电站的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Navigate to charger when battery is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_tesla_battery_level
      below: 20
  actions:
    - action: tesla_fleet.navigate_to_coordinates
      data:
        device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
        gps:
          latitude: "{{ state_attr('zone.charger', 'latitude') }}"
          longitude: "{{ state_attr('zone.charger', 'longitude') }}"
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



- [导航到目的地](/home-assistant/actions/tesla_fleet.navigate_to_destination/)：将车辆的导航设置为一个地址、地点名称或地图链接。
