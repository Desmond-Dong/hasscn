---
title: 加载 All-Link 数据库
action: insteon.load_all_link_database
domain: insteon
description: 将设备的 All-Link 数据库加载到内存中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - insteon.print_all_link_database
  - insteon.print_im_all_link_database
search: false
---

# 加载 All-Link 数据库

**Insteon: Load All-Link database** 动作会将设备的 All-Link 数据库（ALDB）加载到内存中，以便 Home Assistant 可以读取存储在该设备上的链接。

当您想要检查或处理设备上的链接时，此操作非常有用，例如在打印数据库之前，或排查设备之间的链接方式时。

:::caution
加载设备的 All-Link 数据库非常耗时，且结果可能不一致。可能需要很长时间，并且可能需要重复操作才能获取所有记录。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中加载 All-Link 数据库：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Insteon: Load All-Link database**。
6. 输入要加载的 **Entity**。可选地，打开 **Reload** 以清除并重新加载所有记录。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Entity`**（必需）：要加载的设备。使用 `all` 可加载所有设备的数据库。
- **`Reload`**（可选）：如果开启，所有当前记录将从内存中清除（这不会影响设备本身）并重新加载。否则，将保留现有记录，仅添加缺失的记录。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `insteon.load_all_link_database`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: insteon.load_all_link_database
  data:
    entity_id: light.1a2b3c
```

</details>

这会将指定设备的 All-Link 数据库加载到内存中。

### YAML 中的选项

- **`entity_id`**（`string`，必需）：要加载的设备。使用 `all` 可加载所有设备的数据库。
- **`reload`**（`boolean`，可选，默认 `false`）：如果设置为 `true`，所有当前记录将从内存中清除（这不会 影响设备本身）并重新加载。否则，将保留现有记录， 仅添加缺失的记录。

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



- [打印 All-Link 数据库](/home-assistant/actions/insteon.print_all_link_database/)：打印设备的 All-Link 数据库。




- [打印 IM All-Link 数据库](/home-assistant/actions/insteon.print_im_all_link_database/)：打印 Insteon 调制解调器的 All-Link 数据库。
