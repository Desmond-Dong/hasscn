> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 模板错误故障排除

本页面列出了你可能遇到的模板错误信息、每条信息的通俗含义，以及如何修复。如果你看到的消息与这里不完全一致，请查找最接近的一条。类型和变量的名称会变化，但每种错误的形式是相同的。

你可以在模板编辑器和日志中找到大部分此类消息。如果自动化或脚本的条件或动作中的模板失败，该次运行的追踪（trace）也会在发生错误的步骤上显示该错误。有关打开追踪的步骤，请参阅[查看自动化的追踪](/home-assistant/docs/automation/testing/index.md#viewing-the-traces-of-an-automation)。

有关通用的调试流程，请参阅[调试模板](/home-assistant/docs/templating/debugging/index.md)。

## 未定义值错误

<a id="undefinederror-foo-is-undefined"></a>

<details>
<summary>UndefinedError: 'foo' 未定义</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `UndefinedError: 'foo' is undefined`。或者，结果为空，模板编辑器将 `'foo' is undefined` 显示为警告。在日志中，警告内容为 `Template variable warning: 'foo' is undefined when rendering '...'`。

#### 说明

模板试图使用一个名为 `foo` 的变量，但该变量不存在。要么是名称拼写错误，要么是该变量从未被设置。

如果你只是显示或检查该变量，例如 `{{ foo }}` 或 `{% if foo %}`，你会得到警告。只有当模板进一步使用该变量时，例如在 `{{ foo + 1 }}` 或 `{{ foo.bar }}` 中，才会出现错误。

#### 解决方法

- 检查模板中每个名称的拼写。[`states`](/home-assistant/template-functions/states/index.md) 和 `state` 是不同的；`trigger.to_state` 和 `trigger.tostate` 也是不同的。
- 如果你使用 `{% set name = value %}` 定义变量，请确保 `set` 在变量被使用之前执行。
- 如果你期望变量来自自动化触发器（`trigger.*`）或模板实体（`this.*`），请记住它们只存在于那些上下文中。在 [![Open Settings > Tools > Template in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/) 下的模板编辑器中它们不可用。如果仍想在编辑器中测试模板，请自行定义这些变量。有关步骤，请参阅[测试模板](/home-assistant/docs/tools/dev-tools/index.md#testing-a-template)。

</details>

<a id="undefinederror-dict-object-has-no-attribute-foo"></a>

<details>
<summary>UndefinedError: 'dict object' 没有属性 'foo'</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `UndefinedError: 'dict object' has no attribute 'foo'`。或者，结果为空，模板编辑器将同样的消息显示为警告。

#### 说明

你试图从字典中读取一个名为 `foo` 的键，但该键不存在。

如果你只是显示该值，例如 `{{ data.foo }}`，你会得到警告。只有当模板进一步使用该值时，例如在 `{{ data.foo + 1 }}` 中，才会出现错误。

#### 解决方法

- 使用 `.get('foo', default_value)` 在键缺失时返回默认值：`data.get('foo', 0)`。
- 或者先用 `if 'foo' in data` 检查键是否存在。
- 如果字典来自 JSON 响应，可以用 `{{ data | tojson }}` 显示它，以确切查看其中有哪些键。

</details>

<a id="undefinederror-none-has-no-attribute-state"></a>

<details>
<summary>UndefinedError: 'None' 没有属性 'state'</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `UndefinedError: 'None' has no attribute 'state'`。或者，结果为空，模板编辑器将同样的消息显示为警告。

#### 说明

你使用了类似 `states.sensor.temperature.state` 的点号表示法，而实体 `sensor.temperature` 不存在，或者尚未设置。此时 `states.sensor.temperature` 返回 `None`，而 `None` 没有 `state`。通常，这是实体 ID 拼写错误导致的。

如果你只是显示该值，例如 `{{ states.sensor.temperature.state }}`，你会得到警告。只有当模板进一步使用该值时，例如在 `{{ states.sensor.temperature.state | float }}` 中，才会出现错误。

#### 解决方法

- 改用 `states('sensor.temperature')`。函数版本对缺失的实体会返回文本 `'unknown'` 而不是抛出错误，这样更安全。
- 在 [![Open Settings > Tools > States in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_states.svg)](https://my.home-assistant.io/redirect/tools_states/) 中核实实体 ID。

</details>

<a id="no-first-item-sequence-was-empty"></a>

<details>
<summary>没有第一项，序列为空</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `UndefinedError: No first item, sequence was empty`。或者，结果为空，模板编辑器将 `No first item, sequence was empty` 显示为警告。对于 [`last`](/home-assistant/template-functions/last/index.md)，消息为 `No last item, sequence was empty`。

#### 说明

你在一个结果为空的列表上使用了 [`first`](/home-assistant/template-functions/first/index.md) 或 [`last`](/home-assistant/template-functions/last/index.md)。没有可返回的内容。

如果你只是显示结果，你会得到警告。只有当模板进一步使用该结果时，例如在 `{{ (items | first).name }}` 中，才会出现错误。

#### 解决方法

先检查列表长度，或使用 [`default`](/home-assistant/template-functions/default/index.md)：

<details>
<summary>示例 YAML 配置</summary>

```yaml
template: |
  {% set items = [] %}
  {{ items | first | default('nothing') }}
output: "nothing"
```

</details>

</details>

## 类型错误

<a id="typeerror-can-only-concatenate-str-not-int-to-str"></a>
<a id="typeerror-unsupported-operand-types-for--str-and-int"></a>

<details>
<summary>TypeError: 只能将 str（而非 &quot;int&quot;）拼接到 str</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `TypeError: can only concatenate str (not "int") to str`。其他数学运算会给出类似的消息。例如，`"22.5" - 5` 会给出 `TypeError: unsupported operand type(s) for -: 'str' and 'int'`。

#### 说明

你试图在一段文本和一个数字之间进行数学运算。这种情况最常发生在实体状态上，因为每个状态都以文本形式存储。`"22.5" + 5` 是行不通的。

#### 解决方法

先用 `| float(0)` 或 `| int(0)` 将文本转换为数字：

<details>
<summary>示例 YAML 配置</summary>

```yaml
template: |
  {{ states('sensor.temperature') | float(0) + 5 }}
output: "27.5"
```

</details>

`0` 是转换失败时使用的回退值（例如，当传感器为 `unavailable` 时）。详情请参阅[类型与转换](/home-assistant/docs/templating/types/index.md)。

</details>

<a id="typeerror-not-supported-between-instances-of-str-and-int"></a>

<details>
<summary>TypeError: 'str' 和 'int' 实例之间不支持 '>'</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `TypeError: '>' not supported between instances of 'str' and 'int'`。消息中会显示你使用的运算符，例如 `<` 或 `>=`。

#### 说明

你将一段文本与一个数字进行了比较，例如 `states('sensor.temperature') > 20`。实体状态以文本形式存储，因此这种比较行不通。

#### 解决方法

先用 `| float(0)` 或 `| int(0)` 将文本转换为数字：

<details>
<summary>示例 YAML 配置</summary>

```yaml
template: |
  {{ states('sensor.temperature') | float(0) > 20 }}
output: "True"
```

</details>

</details>

<a id="valueerror-template-error-float-got-invalid-input-unavailable-when-rendering-template--but-no-default-was-specified"></a>

<details>
<summary>ValueError: 模板错误：渲染模板 '...' 时 float 收到无效输入 'unavailable'，但未指定默认值</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `ValueError: Template error: float got invalid input 'unavailable' when rendering template '...' but no default was specified`。其他函数也会给出同样的消息，只是把 `float` 换成它们的名称。这些函数包括 [`int`](/home-assistant/template-functions/int/index.md)、[`as_timestamp`](/home-assistant/template-functions/as_timestamp/index.md)、[`strptime`](/home-assistant/template-functions/strptime/index.md)、[`round`](/home-assistant/template-functions/round/index.md) 以及 `timestamp_*` 函数。

#### 说明

一个转换函数收到了它无法转换的值，而你没有提供默认值来替代使用。引号中的值显示了它收到的内容。常见的值有来自尚未就绪实体的 `unavailable` 或 `unknown`，以及来自不存在属性的 `None`。

#### 解决方法

给函数提供一个默认值来替代使用，例如，为 [`float`](/home-assistant/template-functions/float/index.md) 使用 `| float(0)`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
template: |
  {{ state_attr('light.kitchen', 'brightness') | float(0) }}
output: "0"
```

</details>

如果该值是实体的状态，你还可以先用 [`has_value`](/home-assistant/template-functions/has_value/index.md) 检查实体是否具有有效状态。`has_value` 只检查实体状态，不检查属性。

[`as_datetime`](/home-assistant/template-functions/as_datetime/index.md) 只对不是文本的值（例如 `None`）给出此错误。如果它收到无法解析为日期的文本（例如 `unavailable`），它会返回 `None` 而不是报错。

</details>

<a id="typeerror-object-of-type-generator-has-no-len"></a>

<details>
<summary>TypeError: 'generator' 类型的对象没有 len()</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `TypeError: object of type 'generator' has no len()`。

#### 说明

你试图直接对可迭代对象进行计数或测量。像 [`map`](/home-assistant/template-functions/map/index.md)、[`select`](/home-assistant/template-functions/select/index.md)、[`reject`](/home-assistant/template-functions/reject/index.md)、[`selectattr`](/home-assistant/template-functions/selectattr/index.md) 和 [`rejectattr`](/home-assistant/template-functions/rejectattr/index.md) 这样的过滤器返回的是可迭代对象，而不是列表。只有先将其转换为列表后才能计数。

#### 解决方法

添加 `| list` 先将可迭代对象转换为列表：

<details>
<summary>示例 YAML 配置</summary>

```yaml
template: |
  {{ states.light | selectattr('state', 'eq', 'on') | list | count }}
output: "3"
```

</details>

详情请参阅[可迭代对象看起来像列表，但不是列表](/home-assistant/docs/templating/types/index.md#iterables-look-like-lists-but-are-not)。

</details>

## 语法错误

<a id="templatesyntaxerror-expected-token-end-of-statement-block-got-x"></a>

<details>
<summary>TemplateSyntaxError: 应为 'end of statement block' 标记，却得到 'X'</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `TemplateSyntaxError: expected token 'end of statement block', got 'X'`。在 `{{ ... }}` 内部，消息会改为 `'end of print statement'`。

#### 说明

在 `{% ... %}` 或 `{{ ... }}` 块内部存在拼写错误或意外字符。写入了模板引擎无法识别的内容。消息会显示它找到的内容，代替 `X`。

#### 解决方法

- 检查是否缺少逗号、括号或引号。
- 核实运算符拼写是否正确（`==`、`!=`、`and`、`or`、`not`、`in`）。
- 确保你使用的是 `is not`，而不是 `not is`。

</details>

<a id="templatesyntaxerror-unexpected-end-of-template"></a>

<details>
<summary>TemplateSyntaxError: 模板意外结束</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `TemplateSyntaxError: Unexpected end of template`。消息的其余部分会指出未关闭的块，例如 `The innermost block that needs to be closed is 'if'`。

#### 说明

一个 `{% if %}`、`{% for %}`、`{% set %}` 或 `{% macro %}` 块被打开但没有关闭。每个块标签都需要一个匹配的 `{% endif %}`、`{% endfor %}`、`{% endset %}` 或 `{% endmacro %}`。

#### 解决方法

- 数一数开始和结束标签的数量。如果你有两个 `{% if %}`，就需要两个 `{% endif %}`。
- 在编辑器中缩进模板，以便看清结构。

</details>

<a id="templatesyntaxerror-tag-name-expected"></a>

<details>
<summary>TemplateSyntaxError: 应为标签名</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `TemplateSyntaxError: tag name expected`。

#### 说明

你有一个 `{% %}` 块，里面什么都没有，或者包含引擎无法解析为语句的内容。

#### 解决方法

删除空的 `{% %}` 标记。如果你本意是写注释，请改用 `{# ... #}`。

</details>

<a id="templateassertionerror-no-test-named-foo"></a>

<details>
<summary>TemplateAssertionError: 没有名为 'foo' 的测试</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `TemplateAssertionError: No test named 'foo'.` 如果该测试位于 `{% if %}` 块或内联 `if` 中，消息会改为 `TemplateRuntimeError: No test named 'foo' found.`。

#### 说明

在 `is` 之后，你使用了引擎不认识的测试名称。测试名称都是小写的。例如，`is none` 可以工作，但 `is None` 会给出错误 `No test named 'None'`。

在 `{% if %}` 块或内联 `if` 中，模板引擎只在该部分模板运行时才检查测试名称。如果它没有运行，在条件改变之前不会出现错误。

#### 解决方法

对照[模板函数参考](/home-assistant/template-functions/index.md#comparison)检查测试名称。常见的测试有 [`defined`](/home-assistant/template-functions/defined/index.md)、[`none`](/home-assistant/template-functions/none/index.md)、`number`、[`string`](/home-assistant/template-functions/string/index.md)、`boolean`、[`iterable`](/home-assistant/template-functions/iterable/index.md)、[`mapping`](/home-assistant/template-functions/mapping/index.md)、[`even`](/home-assistant/template-functions/even/index.md)、[`odd`](/home-assistant/template-functions/odd/index.md)、[`eq`](/home-assistant/template-functions/eq/index.md)、[`gt`](/home-assistant/template-functions/gt/index.md)、[`lt`](/home-assistant/template-functions/lt/index.md) 和 `in`。像 `equalto`、`greaterthan` 和 `lessthan` 这样的别名也可以使用。

</details>

<a id="templateassertionerror-no-filter-named-foo"></a>

<details>
<summary>TemplateAssertionError: 没有名为 'foo' 的过滤器</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `TemplateAssertionError: No filter named 'foo'.` 如果该过滤器位于 `{% if %}` 块或内联 `if` 中，消息会改为 `TemplateRuntimeError: No filter named 'foo' found.`。

#### 说明

在 `|` 之后，你使用了引擎不认识的过滤器名称。通常，这是名称拼写错误导致的。

在 `{% if %}` 块或内联 `if` 中，模板引擎只在该部分模板运行时才检查过滤器名称。如果它没有运行，在条件改变之前不会出现错误。

#### 解决方法

对照[模板函数参考](/home-assistant/template-functions/index.md)检查过滤器名称。

</details>

## 其他模板错误

<a id="templateerror-invalid-entity-id-sensortemperature"></a>

<details>
<summary>TemplateError: 实体 ID 'sensor.Temperature' 无效</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `TemplateError: Invalid entity ID 'sensor.Temperature'`。

#### 说明

模板中的实体 ID 不是有效的实体 ID，并且没有实体与之匹配。例如，它包含大写字母或空格。实体 ID 只能使用小写字母、数字和下划线，域和名称之间有一个句点。两部分都不能以下划线开头或结尾，并且实体 ID 不能包含连续两个下划线。

只有在使用点号或方括号表示法（例如 `states.sensor.Temperature` 或 `states['sensor.Temperature']`），以及使用 [`state_translated`](/home-assistant/template-functions/state_translated/index.md) 和 [`state_attr_translated`](/home-assistant/template-functions/state_attr_translated/index.md) 时，才会出现此错误。像 [`states`](/home-assistant/template-functions/states/index.md)、[`is_state`](/home-assistant/template-functions/is_state/index.md) 和 [`state_attr`](/home-assistant/template-functions/state_attr/index.md) 这样的函数不会检查实体 ID。如果它们找不到实体，会返回 `unknown`、`false` 或 `none`。

#### 解决方法

从 [![Open Settings > Tools > States in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_states.svg)](https://my.home-assistant.io/redirect/tools_states/) 中复制实体 ID。

</details>

<a id="templateerror-use-of-states-is-not-supported-in-limited-templates"></a>

<details>
<summary>TemplateError: 受限模板不支持使用 'states'</summary>

<h3 class="no_toc">症状</h3>

日志显示错误 `TemplateError: Use of 'states' is not supported in limited templates`。引号中的名称显示你使用了哪个函数。

#### 说明

该模板运行在只支持[受限模板](/home-assistant/docs/templating/limited-templates/index.md)的地方，例如 `trigger_variables`、某些触发器选项，或触发器或条件的 `enabled` 选项。有关那里不可用的函数，请参阅[受限模板不能使用什么](/home-assistant/docs/templating/limited-templates/index.md#what-limited-templates-cant-use)。有关根据字段的不同还会发生什么，请参阅[如何察觉受限模板错误](/home-assistant/docs/templating/limited-templates/index.md#how-you-notice-a-limited-template-error)。

人们最常在 `trigger_variables` 中使用 `now()` 时遇到此问题。

#### 解决方法

将使用这些函数的部分移到支持完整模板的地方。例如，如果你只需要在自动化的条件或动作中使用该值，请使用 `variables` 而不是 `trigger_variables`。`variables` 支持完整模板，但只在自动化启动之后才会求值。这就是触发器选项本身不能使用它的原因。

</details>

<a id="securityerror-access-to-attribute-append-of-list-object-is-unsafe"></a>

<details>
<summary>SecurityError: 访问 'list' 对象的 'append' 属性不安全</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `SecurityError: access to attribute 'append' of 'list' object is unsafe.` 或者，结果为空，模板编辑器将同类消息显示为警告。

#### 说明

模板运行在一个受保护的环境中，不允许修改列表或字典，也不允许访问内部属性。调用 `append`、`update` 或 `pop` 会立即导致此错误。如果你只是读取一个以下划线 `_` 开头的属性，你会得到警告。只有当该值被调用或进一步使用时，才会出现错误。

#### 解决方法

构建一个新列表，而不是修改现有列表。例如，使用 `{% set items = items + ['new'] %}` 而不是 `{{ items.append('new') }}`。要在循环中收集值，请使用 `namespace`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
template: |
  {% set ns = namespace(items=[]) %}
  {% for name in ['kitchen', 'hall'] %}
    {% set ns.items = ns.items + [name] %}
  {% endfor %}
  {{ ns.items }}
output: "['kitchen', 'hall']"
```

</details>

有关构建新列表的其他方法，例如排序或移除元素，请参阅[修改列表的方法](/home-assistant/docs/templating/python-methods/index.md#methods-that-change-a-list)。

</details>

<a id="templateerror-template-output-exceeded-maximum-size-of-262144-characters"></a>

<details>
<summary>TemplateError: 模板输出超过 262144 个字符的最大长度</summary>

<h3 class="no_toc">症状</h3>

模板编辑器或日志显示错误 `TemplateError: Template output exceeded maximum size of 262144 characters`。

#### 说明

模板产生了超过 262,144 个字符的文本。Home Assistant 限制了模板结果的大小。

#### 解决方法

返回更少的数据。例如，将列表过滤为仅包含你需要的实体，或者返回计数而不是完整列表。

</details>

## YAML 错误

<a id="invalid-key-in-yaml"></a>
<a id="yaml-error-could-not-find-expected-"></a>

<details>
<summary>无效键：&quot;{&quot;states('sensor.temperature')&quot;: None}&quot;</summary>

<h3 class="no_toc">症状</h3>

当 Home Assistant 加载你的 YAML 配置时，它显示错误 `invalid key: "{"states('sensor.temperature')": None}"`，并附带文件和行号。如果模板以 `{%` 开头，消息会改为 `found character '%' that cannot start any token`。

#### 说明

你的 YAML 文件中包含一个带有未加引号的花括号的模板。如果值以 `{{` 开头，YAML 会将花括号解析为映射，模板最终会成为一个无效的键。

#### 解决方法

将单行模板用引号包裹，或使用多行块标量：

```yaml
# Correct: quoted
value_template: "{{ states('sensor.temperature') }}"

# Correct: multi-line
value_template: >
  {{ states('sensor.temperature') }}
```

有关完整的引号使用规则，请参阅[YAML 中的模板](/home-assistant/docs/templating/yaml/index.md)。

</details>

## 后续步骤

- 有关缩小任何模板问题范围的系统化方法，请参阅[调试模板](/home-assistant/docs/templating/debugging/index.md)。
- 如果错误源于引号或缩进问题，请参阅[YAML 中的模板](/home-assistant/docs/templating/yaml/index.md)。
- 如果错误涉及状态值为文本，请参阅[处理状态](/home-assistant/docs/templating/states/index.md)。

## 仍然卡住了？

Home Assistant 社区很乐意提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和确切的错误信息，或在[我们的 subreddit](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗语言描述需求时解释或修复模板。把你的模板和错误信息粘贴进去即可。
:::
