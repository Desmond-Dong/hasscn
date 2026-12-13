---
title: 订购药品
action: mijn_farmad_apotheek.order_medication
domain: mijn_farmad_apotheek
response: optional
description: 在一家 Farmad 药店订购一件产品。药品在取货时付款。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
since: 2026.11
related_actions:
  - mijn_farmad_apotheek.search_medication
search: false
---

# 订购药品

**订购药品**（Order medication）动作会在一家 Farmad 药店订购一件产品。订单在取货时付款。只有拥有管理员权限的用户才能运行此动作。

以 CNK 代码的形式提供产品，CNK 是标识产品的七位数字代码。使用[搜索药品](/home-assistant/actions/mijn_farmad_apotheek.search_medication/)动作来查找产品的 CNK 代码。已经出现在您的订单历史中的 CNK 代码无需搜索即可订购。

此动作不支持目标。您需要通过**药房**（Pharmacy）字段选择药房，而不是选择区域、设备、实体或标签。

:::caution
订购会在您的药店下达真实订单。如果动作报告订单无法确认，请先查看 Mijn Farmad Apotheek 应用，然后再重新调用。订单可能已经成功下达，再次调用可能会导致同一产品被订购两次。
:::

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中订购产品：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**（When）部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**（Then do）部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Mijn Farmad Apotheek: Order medication**。
6. 在**产品**（Product）下，输入要订购产品的 CNK 代码。
7. 设置**数量**（Quantity），即要订购的包装数量。
8. 在**药房**（Pharmacy）下，输入要订购药房的 APB 号码，例如 `343602`。
9. 可选：为药剂师输入**备注**（Comment）。
10. 可选：在**响应变量**（Response variable）字段中，输入一个名称来存储订单详情，例如 `order_result`。
11. 选择**保存**。

### UI 中的选项

- **`Product`**（必需）：要订购产品的 CNK 代码。使用搜索药品动作来查找产品的 CNK 代码。
- **`Quantity`**（可选）：要订购的包装数量。最小值为 1。默认值为 1。
- **`Pharmacy`**（必需）：要订购药房的 APB 号码，例如 `343602`。
- **`Comment`**（可选）：给药剂师的备注。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `mijn_farmad_apotheek.order_medication`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mijn_farmad_apotheek.order_medication
  data:
    product: "3093242"
    apb: "343602"
    comment: "I will pick the order up on Saturday."
```

</details>

这将在 APB 号码为 343602 的药房订购一件 CNK 代码为 3093242 的产品（默认一件包装），并附带给药剂师的备注。

### YAML 中的选项

YAML 有时会为更复杂的使用场景提供 UI 中不可用的额外选项。

- **`product`**（`string`，必需）：要订购产品的 CNK 代码。
- **`quantity`**（`integer`，可选，默认 `1`）：要订购的包装数量。最小值为 1。
- **`apb`**（`string`，必需）：要订购药房的 APB 号码。
- **`comment`**（`string`，可选）：给药剂师的备注。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

该动作返回：

- `basket_id`：在药店的订单 ID。
- `description`：产品名称，为荷兰语。

## 须知

- 当您在药店的草稿购物篮中仍有产品或备注时，该动作会拒绝订购。如果之前的订单无法确认，请先查看订单历史，如果其状态仍不明确，请联系药房。一旦确认订单未下达，您可以在 Mijn Farmad Apotheek 应用中提交该草稿，或者清除草稿后重新运行动作。
- 每个订单只包含一件产品。要订购多件产品，请为每件产品调用一次该动作。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：每月订购一件产品

此自动化按每月计划订购一件已知产品，并附带给药剂师的备注。请先创建一个日历，例如使用[本地日历](/home-assistant/integrations/local_calendar/)集成，并添加一个在每月第一天 09:00 重复的事件。

- **触发器**：日历事件开始
  - **日历**：Medication orders（`calendar.medication_orders`）
- **动作**：Mijn Farmad Apotheek: Order medication
  - **产品**：3093242
  - **数量**：2
  - **药房**：343602
  - **备注**：For monthly pickup

<details>
<summary>每月订购一件产品的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Order a product every month"
  description: "Orders two packages of a known product every month."
  triggers:
    - trigger: calendar.event_started
      target:
        entity_id: calendar.medication_orders
  actions:
    - action: mijn_farmad_apotheek.order_medication
      data:
        product: "3093242"
        quantity: 2
        apb: "343602"
        comment: "For monthly pickup"
```

</details>

</details>

### 自动化：当库存不足时订购产品

此自动化在您在 Home Assistant 中跟踪的库存不足时订购一件已知产品。请先创建一个数字辅助元素，例如 `input_number.paracetamol_boxes`，并将其设置为您剩余的包装数量。每次取用一包时减少该数字。当数字达到零时，自动化会订购新的一包。一个条件可防止自动化在重启后、库存仍显示为零时再次订购。

- **触发器**：数值状态：Paracetamol boxes 低于 1
- **条件**：库存从某个数字变化而来，而不是从不可用状态变化而来
- **动作**：Mijn Farmad Apotheek: Order medication
  - **产品**：3093242
  - **药房**：343602

<details>
<summary>库存不足时订购的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Order a product when the supply runs low"
  description: "Orders a new package when the supply reaches zero."
  triggers:
    - trigger: numeric_state
      entity_id: input_number.paracetamol_boxes
      below: 1
  conditions:
    - >-
      {{ trigger.from_state is not none
      and is_number(trigger.from_state.state) }}
  actions:
    - action: mijn_farmad_apotheek.order_medication
      data:
        product: "3093242"
        apb: "343602"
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



- [搜索药品](/home-assistant/actions/mijn_farmad_apotheek.search_medication/)：通过产品名称或 CNK 搜索 Farmad 药房的目录，并返回最多 25 个匹配的产品。
