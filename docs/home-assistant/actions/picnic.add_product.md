---
title: 将商品加入购物车
action: picnic.add_product
domain: picnic
description: 通过商品 ID、商品名称或 GTIN 条形码将商品添加到您的 Picnic 购物车。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 将商品加入购物车

使用此动作将商品添加到您的 Picnic 购物车。您可以通过商品 ID、商品名称或 <abbr title="Global Trade Item Number">GTIN</abbr> 条形码添加商品。当您按名称添加商品时，Picnic 会进行搜索并将第一个结果添加到您的购物车。

这对于自动化非常方便，例如按计划为购物车补充牛奶或咖啡等常备品，以便下次下单时准备就绪。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中将商品添加到购物车：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Picnic: Add a product to the cart**。
6. 选择要将商品添加到的 **Picnic service**，然后提供 **Product ID**、**Product name** 或 **GTIN (EAN)**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Picnic service`**（必需）：要将商品添加到的 Picnic 服务。
- **`Product ID`**（可选）：Picnic 商品的商品 ID。
- **`Product name`**（可选）：要搜索的商品名称。第一个搜索结果将被添加到购物车。
- **`GTIN (EAN)`**（可选）：商品条形码。Picnic 必须能够识别该编码。
- **`Amount`**（可选）：要添加的所选商品数量。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `picnic.add_product`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: picnic.add_product
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    product_name: "Picnic cola zero"
```

</details>

这将搜索 "Picnic cola zero" 并将第一个结果添加到您的购物车。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要将商品添加到的 Picnic 服务的配置条目 ID。
- **`product_id`**（`string`，可选）：Picnic 商品的商品 ID。
- **`product_name`**（`string`，可选）：要搜索的商品名称。第一个搜索结果将被添加到 购物车。
- **`gtin`**（`string`，可选）：商品条形码。Picnic 必须能够识别该编码。
- **`amount`**（`integer`，可选，默认 `1`）：要添加的所选商品数量。

## 了解更多

- 请仅提供 `product_id`、`product_name` 或 `gtin` 中的一个。这些字段互斥。
- GTIN 必须包含 8、12、13 或 14 位数字，并且具有有效的校验位。
- 在 YAML 中，请将 GTIN 用引号括起来以保留前导零，例如 `gtin: "01234565"`。
- 有效的 GTIN 只有在 Picnic 能够将其匹配到商品时才起作用。
- 当您按名称添加商品时，第一个搜索结果将被添加到您的购物车。
- 当找不到匹配的商品，或未提供商品 ID、商品名称或 GTIN 时，此动作将失败。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：每周一将咖啡加入购物车

在每周开始时将一袋咖啡添加到您的 Picnic 购物车，以便为下一次下单做好准备。

- **触发器**：时间
  - **时间**：`09:00`
- **条件**：时间
  - **星期几**：星期一
- **动作**：Picnic: Add a product to the cart

<details>
<summary>每周一加咖啡的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Add coffee to the Picnic cart"
  triggers:
    - trigger: time
      at: "09:00:00"
  conditions:
    - condition: time
      weekday:
        - mon
  actions:
    - action: picnic.add_product
      data:
        config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
        product_name: "Coffee beans"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
