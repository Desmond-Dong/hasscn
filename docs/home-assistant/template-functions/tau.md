---
title: 'Tau: tau'
function_name: tau
description: 数学常数 tau（2 * pi），约为 6.28318。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
category: math
return_type: float
limited: true
since: 0.117
related_functions:
  - pi
  - e
  - sin
  - cos
  - tan
search: false
---

# Tau: tau

`tau` 模板常量提供数学常数 tau，其值等于 2 * [`pi`](/home-assistant/template-functions/pi/)，约为 6.28318。Tau 表示一整圈对应的弧度，使一些圆周和角度计算更加直观。

在处理完整旋转或周期性数值时，这非常有用。例如，可以用 `tau` 代替 `2 * pi` 来表示一个完整的圆。这可以让涉及角度 传感器 数据或周期性计算的 模板 更简洁、更易读。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ tau }}
```

输出（`float`）：`6.283185307179586`

## 背景知识

- 这是一个数学常数，约等于 6.28318，与 `2 * pi` 相同。
- 使用时无需加括号。`tau` 是一个值，而不是可以调用的函数。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 完整旋转的一部分

计算完整旋转的四分之一（90 度对应的弧度）。

```jinja
{{ tau / 4 }}
```

输出（`float`）：`1.5707963267948966`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [Pi: pi](/home-assistant/template-functions/pi/) - 数学常数 pi，约等于 3.14159。




- [欧拉数：e](/home-assistant/template-functions/e/) - 数学常数 e（欧拉数），约等于 2.71828。




- [正弦：sin](/home-assistant/template-functions/sin/) - 返回以弧度表示的值的正弦。




- [余弦：cos](/home-assistant/template-functions/cos/) - 返回以弧度表示的值的余弦。




- [正切：tan](/home-assistant/template-functions/tan/) - 返回以弧度给出的值的正切。
