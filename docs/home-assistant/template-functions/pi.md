---
title: 'Pi: pi'
function_name: pi
description: 数学常数 pi，约等于 3.14159。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
category: math
return_type: float
limited: true
since: 0.117
related_functions:
  - tau
  - e
  - sin
  - cos
  - tan
search: false
---

# Pi: pi

`pi` 模板常量提供数学常数 pi，约等于 3.14159。它是圆的周长与直径之比，是三角函数和几何计算的基础。

它常用于在三角函数计算中进行角度与弧度之间的转换。例如，在将基于角度的 传感器 值传递给 [`sin`](/home-assistant/template-functions/sin/)、[`cos`](/home-assistant/template-functions/cos/) 或 [`tan`](/home-assistant/template-functions/tan/) 之前，你可能需要将其乘以 `pi / 180`。在 模板 中进行与圆相关的几何计算时，它也非常有用。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ pi }}
```

输出（`float`）：`3.141592653589793`

## 良好实践

- 这是一个约等于 3.14159 的数学常数。
- 直接使用，无需加括号。`pi` 是一个值，而不是一个可供调用的函数。
- 像 [`sin`](/home-assistant/template-functions/sin/)、[`cos`](/home-assistant/template-functions/cos/) 和 [`tan`](/home-assistant/template-functions/tan/) 这样的三角函数需要弧度值，因此请先将角度值乘以 `pi / 180`。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 将角度转换为弧度

将以角度为单位的传感器值转换为弧度，以便与三角函数一起使用。

```jinja
{% set degrees = states("sensor.wind_direction") | float %}
{{ degrees * (pi / 180) }}
```

输出（`float`）：`3.141592653589793`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [Tau: tau](/home-assistant/template-functions/tau/) - 数学常数 tau（2 * pi），约为 6.28318。




- [欧拉数：e](/home-assistant/template-functions/e/) - 数学常数 e（欧拉数），约等于 2.71828。




- [正弦：sin](/home-assistant/template-functions/sin/) - 返回以弧度表示的值的正弦。




- [余弦：cos](/home-assistant/template-functions/cos/) - 返回以弧度表示的值的余弦。




- [正切：tan](/home-assistant/template-functions/tan/) - 返回以弧度给出的值的正切。
