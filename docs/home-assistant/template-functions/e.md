---
title: 欧拉数：e
function_name: e
description: 数学常数 e（欧拉数），约等于 2.71828。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
category: math
return_type: float
limited: true
since: 0.117
related_functions:
  - pi
  - tau
  - log
search: false
---

# 欧拉数：e

`e` 模板常量提供数学常数 e（欧拉数），约等于 2.71828。它是自然对数的底数，在数学和科学中随处可见。

它可用作 模板 中自然对数和指数运算的底数。例如，你可以将它与 [`log`](/home-assistant/template-functions/log/) 函数一起用于自然对数计算，或用于应用于 传感器 数据的指数增长和衰减公式中。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ e }}
```

输出（`float`）：`2.718281828459045`

## 须知

- 这是一个约等于 2.71828 的数学常数。
- 使用时无需加括号。`e` 是一个值，而不是需要调用的函数。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 验证自然对数

验证 `e` 的自然对数为 1。

```jinja
{{ log(e) }}
```

输出（`float`）：`1.0`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [Pi: pi](/home-assistant/template-functions/pi/) - 数学常数 pi，约等于 3.14159。




- [Tau: tau](/home-assistant/template-functions/tau/) - 数学常数 tau（2 * pi），约为 6.28318。




- [对数：log](/home-assistant/template-functions/log/) - 返回一个值的对数，可指定底数（默认为自然对数）。
