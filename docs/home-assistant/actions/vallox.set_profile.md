---
title: 在指定时长内激活配置文件
action: vallox.set_profile
domain: vallox
description: 在 Vallox 设备上激活通风配置文件，可选择设置持续时长。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - vallox.set_profile_fan_speed_home
  - vallox.set_profile_fan_speed_away
  - vallox.set_profile_fan_speed_boost
search: false
---

# 在指定时长内激活配置文件

使用此动作在您的 Vallox 设备上激活通风配置文件，并可选择设置其保持激活状态的时长。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置配置文件：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Vallox: Activate profile for duration**。
6. 设置 **Profile**，并可选择设置 **Duration**。
7. 选择 **Save**。

### 界面中的选项

- **`Profile`**（必需）：要激活的配置文件：`home`、`away`、`boost`、`fireplace`、`extra` 或 `auto`。
- **`Duration`**（可选）：配置文件保持激活状态的时长（以分钟为单位），取值范围为 1 到 65535。仅适用于 `boost`、`fireplace` 和 `extra` 配置文件。值为 65535 时将激活配置文件且不设超时。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `vallox.set_profile`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: vallox.set_profile
  data:
    profile: boost
    duration: 30
```

</details>

这会将 Boost 配置文件激活 30 分钟。

### YAML 中的选项

- **`profile`**（`string`，必需）：要激活的配置文件：`home`、`away`、`boost`、`fireplace`、`extra` 或 `auto`。
- **`duration`**（`integer`，可选）：配置文件保持激活状态的时长（以分钟为单位），取值范围为 1 到 65535。仅适用于 `boost`、`fireplace` 和 `extra` 配置文件。值为 65535 时将激活配置文件且不设超时。

此动作不支持目标（target）。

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



- [设置居家模式风扇转速](/home-assistant/actions/vallox.set_profile_fan_speed_home/)：设置 Vallox 新风设备上居家（Home）模式的风扇转速。




- [设置离家模式风扇转速](/home-assistant/actions/vallox.set_profile_fan_speed_away/)：设置 Vallox 新风设备的离家（Away）模式风扇转速。




- [设置 Boost 档位风扇转速](/home-assistant/actions/vallox.set_profile_fan_speed_boost/)：设置 Vallox 新风设备上 Boost 档位的风扇转速。
