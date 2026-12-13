---
title: 设置控制设定点
action: opentherm_gw.set_control_setpoint
domain: opentherm_gw
description: 在网关上设置中央供暖控制设定点覆盖。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - opentherm_gw.set_central_heating_ovrd
  - opentherm_gw.set_max_modulation
search: false
---

# 设置控制设定点

**OpenTherm Gateway: Set control setpoint** 动作会在您的 OpenTherm Gateway 上设置中央供暖控制设定点覆盖。通常情况下，恒温器会计算并控制锅炉的中央供暖设定点。将此值设置为 0 以外的任何值都会启用覆盖，并让 OpenTherm Gateway 控制此设置。在覆盖生效期间，网关还会请求您的锅炉激活中央供暖回路。有关您的锅炉支持的设定点范围，请参阅 `slave_ch_max_setp` 和 `slave_ch_min_setp` 传感器。由于长时间保持此设置启用可能带来严重后果，因此当 Home Assistant 关闭或重启时，覆盖会被禁用。

只有当您在编写自己的软件恒温器时才需要此功能。

:::caution
不当使用此动作可能会使您的中央供暖系统持续保持运行，导致房屋过热以及燃气或电力消耗大幅增加。
:::

:::warning
在考虑编写自己的软件恒温器之前，请先阅读 OpenTherm Gateway 设计者提供的[此信息](http://otgw.tclcode.com/standalone.html)。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置控制设定点：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OpenTherm Gateway: Set control setpoint**。
6. 输入 **Gateway ID** 和 **Temperature**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Gateway ID`**（必需）：OpenTherm Gateway 的 ID，与配置期间指定的相同。
- **`Temperature`**（必需）：要在网关上设置的中央供暖设定点（0 到 90）。并非所有锅炉都支持此完整范围。值为 0 时禁用覆盖。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `opentherm_gw.set_control_setpoint`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: opentherm_gw.set_control_setpoint
  data:
    gateway_id: opentherm_gateway
    temperature: 60
```

</details>

这会在所选网关上将中央供暖控制设定点设置为 60 度。

### YAML 中的选项

- **`gateway_id`**（`string`，必需）：OpenTherm Gateway 的 ID，与配置期间指定的相同。
- **`temperature`**（`float`，必需）：要在网关上设置的中央供暖设定点（0 到 90）。并非 所有锅炉都支持此完整范围。值为 0 时禁用 覆盖。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [设置中央供暖覆盖](/home-assistant/actions/opentherm_gw.set_central_heating_ovrd/)：在网关上设置中央供暖覆盖选项。




- [设置最大调制](/home-assistant/actions/opentherm_gw.set_max_modulation/)：覆盖网关上的最大相对调制级别。
