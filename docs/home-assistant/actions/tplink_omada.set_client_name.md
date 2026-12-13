---
title: 设置客户端名称
action: tplink_omada.set_client_name
domain: tplink_omada
description: 在 Omada 控制器上设置网络客户端的名称。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 设置客户端名称

**TP-Link Omada: 设置客户端名称** 动作会在你的 Omada 控制器上设置网络客户端的名称。该名称会显示在 Omada 客户端列表中。Home Assistant 在为该设备创建设备追踪器实体（entity）时会使用客户端名称，这对于仅通过 MAC 地址或通用主机名标识自己的客户端非常有用。

此动作不针对实体。相反，你需要选择客户端的 Omada 设备并输入新名称。客户端的 MAC 地址取自该设备注册的网络连接。

:::important
只有具有管理员权限的用户才能运行此动作。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置网络客户端的名称：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **TP-Link Omada: Set client name**。
6. 选择要重命名的客户端的 **Device**，以及要使用的 **Omada controller**。
7. 输入客户端的新 **Name**。
8. 选择 **Save**。

### 用户界面中的选项

- **`Omada controller`**（必需）：客户端所连接的 Omada 集成（integration）。
- **`Device`**（必需）：要重命名的网络客户端的设备。客户端的 MAC 地址取自该设备。
- **`Name`**（必需）：客户端的新名称。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `tplink_omada.set_client_name`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tplink_omada.set_client_name
  data:
    config_entry_id: "01HXYZ..."
    device_id: "d5f2a4f9f0e54f8e9b1e2a3b4c5d6e7f"
    name: "Ting sensor"
```

</details>

这会在 Omada 控制器上将具有给定设备 ID 的客户端重命名为 "Ting sensor"。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：客户端所连接的 Omada 集成。
- **`device_id`**（`string`，必需）：要重命名的网络客户端的设备 ID。
- **`name`**（`string`，必需）：客户端的新名称。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：为新发现的客户端命名

此自动化会在客户端首次连接到你的网络时，将其重命名为一个友好的名称。

- **触发器**：状态改变
  - **实体**：My device
  - **到**：Home
- **动作**：TP-Link Omada: Set client name，并指定设备和新的名称

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Name newly connected Omada client"
  triggers:
    - trigger: state
      entity_id: device_tracker.my_device
      to: "home"
  actions:
    - action: tplink_omada.set_client_name
      data:
        config_entry_id: "01HXYZ..."
        device_id: "{{ device_id('device_tracker.my_device') }}"
        name: "Ting sensor"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
