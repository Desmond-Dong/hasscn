---
title: 设置选项
action: netgear_lte.set_option
domain: netgear_lte
description: 在 NETGEAR LTE 调制解调器上设置连接选项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - netgear_lte.connect_lte
  - netgear_lte.disconnect_lte
  - netgear_lte.delete_sms
search: false
---

# 设置选项

**NETGEAR LTE: 设置选项**动作会更改 NETGEAR LTE 调制解调器上的连接设置，与调制解调器网页界面中提供的选项相同。您可以设置故障转移（failover）模式、自动连接模式，或两者同时设置。

当您希望通过自动化来调整调制解调器管理连接的方式时，这个功能非常实用，例如仅在您离家时才允许使用移动数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置调制解调器选项：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当…时**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **NETGEAR LTE: 设置选项**。
6. 设置**故障转移**模式、**自动连接**模式，或两者同时设置。如果您有多个调制解调器，还需输入**主机**。
7. 选择**保存**。

此动作不支持目标。在用户界面中，您需要通过**主机**字段选择调制解调器，而不是选择区域、设备、实体或标签。当您只配置了一个调制解调器时，可以将其留空。

### 用户界面中的选项

- **`Host`**（可选）：要设置选项的调制解调器。仅配置了一个调制解调器时为可选。
- **`Failover`**（可选）：故障转移模式：`wire`（仅有线连接）、`mobile`（仅移动网络连接）或 `auto`（有线连接，故障时转移到移动网络）。
- **`Auto-connect`**（可选）：自动连接模式：`never`、`home`（仅在不漫游时连接）或 `always`。

您至少需要设置**故障转移**或**自动连接**中的一项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `netgear_lte.set_option`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: netgear_lte.set_option
  data:
    host: 192.168.5.1
    failover: auto
    autoconnect: home
```

</details>

这会在调制解调器上设置故障转移和自动连接模式。

### YAML 中的选项

- **`host`**（`string`，可选）：要设置选项的调制解调器。仅配置了一个调制解调器时为可选。
- **`failover`**（`string`，可选）：故障转移模式。可选 `wire`（仅有线连接）、`mobile`（仅移动 网络连接）或 `auto`（有线连接，故障时转移到移动网络）。
- **`autoconnect`**（`string`，可选）：自动连接模式。可选 `never`、`home`（仅在不 漫游时连接）或 `always`。

您至少需要设置 `failover` 或 `autoconnect` 中的一项。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：离家时设置自动连接模式

当您离家时，将调制解调器设置为始终连接。
- **触发器**：状态改变
  - **实体**：我（person）
  - **到**：Away
- **动作**：NETGEAR LTE: 设置选项

<details>
<summary>根据在家状态更改自动连接的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Mobile data only while away"
  triggers:
    - trigger: state
      entity_id: person.me
      to: not_home
  actions:
    - action: netgear_lte.set_option
      data:
        host: 192.168.5.1
        autoconnect: always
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



- [连接 LTE](/home-assistant/actions/netgear_lte.connect_lte/)：请求 NETGEAR LTE 调制解调器建立其 LTE 连接。




- [断开 LTE 连接](/home-assistant/actions/netgear_lte.disconnect_lte/)：请求 NETGEEAR LTE 调制解调器关闭其 LTE 连接。




- [删除短信](/home-assistant/actions/netgear_lte.delete_sms/)：从 NETGEEAR LTE 调制解调器收件箱中删除消息。
