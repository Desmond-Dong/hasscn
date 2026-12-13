---
title: 搜索药品
action: mijn_farmad_apotheek.search_medication
domain: mijn_farmad_apotheek
response: required
description: 通过产品名称或 CNK 搜索 Farmad 药房的目录，并返回最多 25 个匹配的产品。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
since: 2026.11
related_actions:
  - mijn_farmad_apotheek.order_medication
search: false
---

# 搜索药品

**搜索药品**动作通过产品名称或 CNK 代码搜索 Farmad 药店的产品目录。它最多返回 25 个产品，包含价格和库存信息，作为[响应数据](/home-assistant/docs/automation/action/#use-templates-to-handle-response-data)供你在自动化或脚本的其余部分使用。例如，你可以在使用[订购药品](/home-assistant/actions/mijn_farmad_apotheek.order_medication/)动作下单之前，先查询产品的 CNK 代码。

此动作不支持目标。你需要通过**药房**字段选择药房，而不是选择区域、设备、实体或标签。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中搜索产品目录：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Mijn Farmad Apotheek: Search medication**。
6. 在**搜索词**下，输入要搜索的产品名称或 CNK 代码。
7. 在**药房**下，输入要搜索的药房的 APB 编号，例如 `343602`。
8. 在**响应变量**字段中，输入一个用于存储结果的名称，例如 `search_result`。此动作必须填写该字段。
9. 选择**保存**。

### UI 中的选项

- **`Search term`**（必需）：The product name or CNK code to search for.
- **`Pharmacy`**（必需）：The APB number of the pharmacy to search in, for example `343602`.

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `mijn_farmad_apotheek.search_medication`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mijn_farmad_apotheek.search_medication
  data:
    query: "paracetamol 500 mg"
    apb: "343602"
  response_variable: search_result
```

</details>

这会在 APB 编号为 343602 的药房搜索对乙酰氨基酚，并将匹配的产品存储在 `search_result` 中。

### YAML 中的选项

YAML 有时会为更复杂的使用场景提供 UI 中不可用的额外选项。

- **`query`**（`string`，必需）：The product name or CNK code to search for.
- **`apb`**（`string`，必需）：The APB number of the pharmacy to search in.

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回一个 `products` 列表，最多包含 25 个产品。每个产品具有以下字段：

- `cnk`：产品的 CNK 代码。
- `description`：产品名称，为荷兰语。
- `brand`：产品的品牌。
- `package_quantity`：包装内的数量，例如一盒药片中的片数，未知时为 `null`。
- `price`：药房的售价，未知时为 `null`。
- `stock`：库存数量，未知时为 `null`。
- `is_on_prescription`：该产品是否需要处方。

响应示例：

```yaml
products:
  - cnk: "3093242"
    description: "Paracetamol EG 500 mg 120 tabl."
    brand: "EG"
    package_quantity: 120
    price: 3.15
    stock: 25
    is_on_prescription: false
```

## 注意事项

- 搜索会匹配产品名称。完整的 CNK 代码会匹配其对应的产品。
- 结果中的产品名称为荷兰语。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：检查产品的价格和库存

每周，此自动化会在你的药房查询一个产品，并将第一个匹配结果的价格和库存发送到手机。当搜索没有返回产品，或价格或库存未知时，消息会说明相应情况。它使用一个日程辅助元素 辅助元素：请先创建一个带有每周规则的辅助元素。

- **触发器**：日程块已启动
  - **目标**：每周价格检查(`schedule.weekly_price_check`)
- **动作**：Mijn Farmad Apotheek: Search medication
  - **搜索词**：paracetamol 500 mg
  - **药房**：343602
  - **响应变量**：`search_result`
- **动作**：发送通知消息
  - **目标**：我的设备(`notify.my_device`)

<details>
<summary>每周价格和库存通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Check the price and stock of a product"
  description: "Sends the price and the stock of the first match to a phone."
  triggers:
    - trigger: schedule.block_started
      target:
        entity_id: schedule.weekly_price_check
  actions:
    - action: mijn_farmad_apotheek.search_medication
      data:
        query: "paracetamol 500 mg"
        apb: "343602"
      response_variable: search_result
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >-
          {% if search_result.products %}
          {% set product = search_result.products[0] %}
          {{ product.description }} costs
          {{ product.price if product.price is not none else 'an unknown price' }}.
          Stock:
          {{ product.stock if product.stock is not none else 'unknown' }}.
          {% else %}
          No product found.
          {% endif %}
```

</details>

</details>

### 自动化：当产品有货时获取每日消息

每天，此自动化会通过 CNK 代码在你的药房查询一个产品。当产品有货时，它会向手机发送一条消息。只要产品持续有货，该消息就会每天重复发送。

- **触发器**：时间：09:00
- **动作**：Mijn Farmad Apotheek: Search medication
  - **搜索词**：3093242
  - **药房**：343602
  - **响应变量**：`search_result`
- **动作**：如果-则
  - **如果**：产品库存数量大于零
  - **则**：发送通知消息
    - **目标**：我的设备(`notify.my_device`)

<details>
<summary>每日有货消息的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Get a message when a product is in stock"
  description: "Sends a message when a product is in stock."
  triggers:
    - trigger: time
      at: "09:00:00"
  actions:
    - action: mijn_farmad_apotheek.search_medication
      data:
        query: "3093242"
        apb: "343602"
      response_variable: search_result
    - if:
        - >-
          {{ search_result.products | length > 0
          and search_result.products[0].stock | default(0, true) > 0 }}
      then:
        - action: notify.send_message
          target:
            entity_id: notify.my_device
          data:
            message: >-
              {{ search_result.products[0].description }} is in stock
              at your pharmacy.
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



- [订购药品](/home-assistant/actions/mijn_farmad_apotheek.order_medication/)：在一家 Farmad 药店订购一件产品。药品在取货时付款。
