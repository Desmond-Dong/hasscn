---
title: 存入罐子
action: monzo.deposit_into_pot
domain: monzo
description: 将资金从 Monzo 账户转入罐子。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - monzo.withdraw_from_pot
search: false
---

# 存入罐子

使用此动作将资金从 Monzo 账户转入其某个罐子。转账成功后，Home Assistant 会刷新账户和罐子的余额。

只有拥有管理员权限的用户才能运行此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中向罐子存入资金：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Monzo: Deposit into pot**。
6. 在 **From account** 中选择账户，并在 **To pot** 中选择其罐子。
7. 输入要转账的 **Amount**。
8. 选择 **Save**。

### 界面中的选项

- **`From account`**（必需）：要转出资金的 Monzo 账户。
- **`To pot`**（必需）：要转入资金的 Monzo 罐子。
- **`Amount`**（必需）：要转移的金额，使用所选账户的货币。金额必须为正数，且小数位数不超过两位。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `monzo.deposit_into_pot`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: monzo.deposit_into_pot
  data:
    account: 0123456789abcdef0123456789abcdef
    pot: fedcba9876543210fedcba9876543210
    amount: 25.50
```

</details>

### YAML 中的选项

- **`account`**（`string`，必需）：要转出资金的 Monzo 账户的设备 ID。
- **`pot`**（`string`，必需）：要转入资金的 Monzo 罐子的设备 ID。
- **`amount`**（`float`，必需）：要转移的金额，使用所选账户的货币。金额必须为正数，且小数位数不超过两位。

## 了解更多

- 所选罐子必须属于所选账户和 Monzo 连接。
- 贷款（Loan）、Flex 和 Rewards 账户不支持罐子转账。
- 转账成功后，Home Assistant 会刷新账户和罐子的余额。
- 如果 Home Assistant 无法确认转账是否完成，请在重试之前检查您的 Monzo 余额。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：将账户保持在目标余额

使用目标余额蓝图将多余资金存入罐子，并在账户低于目标余额时取出资金。它会在账户余额变化时做出反应，并作为兜底每 15 分钟检查一次余额。

### 自动化：每周存入固定金额

此自动化每周五向储蓄罐存入 25。金额使用所选账户的货币。

- **触发器**：Time: 18:00
- **条件**：Time
  - **Days of the week**: Friday
- **动作**：Monzo: Deposit into pot
  - **From account**: `0123456789abcdef0123456789abcdef`
  - **To pot**: `fedcba9876543210fedcba9876543210`
  - **Amount**: `25`

<details>
<summary>每周向储蓄罐存入的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Deposit into savings every Friday"
  triggers:
    - trigger: time
      at: "18:00:00"
  conditions:
    - condition: time
      weekday:
        - fri
  actions:
    - action: monzo.deposit_into_pot
      data:
        account: 0123456789abcdef0123456789abcdef
        pot: fedcba9876543210fedcba9876543210
        amount: 25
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



- [从存钱罐中取款](/home-assistant/actions/monzo.withdraw_from_pot/)：将资金从 Monzo 存钱罐转入账户。
