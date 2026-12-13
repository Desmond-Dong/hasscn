---
title: 设置供暖时间表
action: bsblan.set_heating_schedule
domain: bsblan
description: 为 BSB-LAN 供暖回路设置供暖时间表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - bsblan.set_hot_water_schedule
  - bsblan.sync_time
search: false
---

# 设置供暖时间表

使用此动作（action）为一个 BSB-LAN 供暖回路设置每周供暖时间表。选择要配置的供暖回路子设备。一周中的每一天可以有一个或多个供暖激活的时间段。您只需设置想要更改的日期。

这在自动化（automation）中非常实用，例如根据季节在冬季和夏季供暖时间表之间切换。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本（script）中设置供暖时间表：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **BSB-LAN: Set heating schedule**。
6. 选择要配置的 **Heating circuit** 子设备。
7. 对于您想要更改的每一天，添加一个或多个带有开始和结束时间的时间段。
8. 选择 **Save**。

### 用户界面中的选项

- **`Device`**（必需）：要配置的 BSB-LAN 供暖回路子设备。
- **`Monday time slots`**（可选）：周一的时间段。可为一天中不同的供暖时段添加多个时间段。
- **`Tuesday time slots`**（可选）：周二的时间段。
- **`Wednesday time slots`**（可选）：周三的时间段。
- **`Thursday time slots`**（可选）：周四的时间段。
- **`Friday time slots`**（可选）：周五的时间段。
- **`Saturday time slots`**（可选）：周六的时间段。
- **`Sunday time slots`**（可选）：周日的时间段。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `bsblan.set_heating_schedule`。每一天的时间段是一个时间段列表，其中每个时间段都有一个 `start_time` 和一个 `end_time`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: bsblan.set_heating_schedule
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    monday_slots:
      - start_time: "06:00:00"
        end_time: "08:00:00"
      - start_time: "17:00:00"
        end_time: "21:00:00"
```

</details>

这为周一设置了两个供暖时段，其他日期保持不变。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要配置的 BSB-LAN 供暖回路子设备。
- **`monday_slots`**（`list`，可选）：周一的时间段。每个时间段都有一个 `start_time` 和一个 `end_time`。可为一天中不同的供暖时段添加多个时间段。
- **`tuesday_slots`**（`list`，可选）：周二的时间段。
- **`wednesday_slots`**（`list`，可选）：周三的时间段。
- **`thursday_slots`**（`list`，可选）：周四的时间段。
- **`friday_slots`**（`list`，可选）：周五的时间段。
- **`saturday_slots`**（`list`，可选）：周六的时间段。
- **`sunday_slots`**（`list`，可选）：周日的时间段。

## 了解更多

- 您只需设置想要更改的日期。未设置的日期将保持其当前的时间表。
- BSB-LAN 每天最多支持三个时间段。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 设置工作日和周末时间表

此示例为工作日设置一个时间表，为周末设置另一个不同的时间表。

<details>
<summary>工作日与周末时间表的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: bsblan.set_heating_schedule
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    monday_slots:
      - start_time: "06:00:00"
        end_time: "08:00:00"
      - start_time: "17:00:00"
        end_time: "21:00:00"
    tuesday_slots:
      - start_time: "06:00:00"
        end_time: "08:00:00"
      - start_time: "17:00:00"
        end_time: "21:00:00"
    wednesday_slots:
      - start_time: "06:00:00"
        end_time: "08:00:00"
      - start_time: "17:00:00"
        end_time: "21:00:00"
    thursday_slots:
      - start_time: "06:00:00"
        end_time: "08:00:00"
      - start_time: "17:00:00"
        end_time: "21:00:00"
    friday_slots:
      - start_time: "06:00:00"
        end_time: "08:00:00"
      - start_time: "17:00:00"
        end_time: "21:00:00"
    saturday_slots:
      - start_time: "08:00:00"
        end_time: "22:00:00"
    sunday_slots:
      - start_time: "08:00:00"
        end_time: "22:00:00"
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



- [设置热水时间表](/home-assistant/actions/bsblan.set_hot_water_schedule/)：为 BSB-LAN 设备设置热水加热时间表。




- [同步时间](/home-assistant/actions/bsblan.sync_time/)：将 Home Assistant 的时间同步到 BSB-LAN 设备。
