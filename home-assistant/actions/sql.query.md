> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 查询

**SQL: Query** 动作会对数据库运行只读的 `SELECT` 查询，并返回找到的行。

当您希望自动化或脚本按需获取数据时，这非常有用，例如查询最近的历史记录或汇总数值，而无需为每个查询添加单独的传感器。仅允许使用 `SELECT` 语句。

:::important
只有在通过添加至少一个 SQL 传感器设置好 [SQL 集成](/home-assistant/integrations/sql/index.md) 后，**SQL: Query** 动作才可用。
:::

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。相反，您需要输入要运行的查询，以及可选的要查询的数据库。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中运行查询：

1. 前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **SQL: Query**。
6. 输入 **Query**，以及可选的 **Database URL**。
7. 在 **Response variable** 字段中，输入一个用于存储结果的名称，例如 `query_result`。
8. 选择 **Save**。

### 用户界面中的选项

- **`Query`**（必需）：要运行的 `SELECT` 查询。仅允许使用 `SELECT` 语句。
- **`Database URL`**（可选）：要连接的数据库的 URL。如果未提供，则使用默认的 Home Assistant recorder 数据库。
- **`Response variable`**（可选）：用于存储结果的变量名称。如果未提供，则不会存储结果。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，此动作称为 `sql.query`。由于此动作会返回数据，请使用 `response_variable` 来捕获结果。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: sql.query
  data:
    query: |-
      SELECT
        states.state,
        last_updated_ts
      FROM
        states
        INNER JOIN states_meta ON
          states.metadata_id = states_meta.metadata_id
      WHERE
        states_meta.entity_id = 'sun.sun'
      ORDER BY
        last_updated_ts DESC
      LIMIT
        3;
  response_variable: sun_history
```

</details>

这会运行查询并将结果存储在 `sun_history` 变量中。

### YAML 中的选项

- **`query`**（`string`，必需）：要运行的 `SELECT` 查询。仅允许使用 `SELECT` 语句。
- **`db_url`**（`string`，可选）：要连接的数据库的 URL。如果未提供，则使用默认的 Home Assistant recorder 数据库。
- **`response_variable`**（`string`，可选）：用于存储结果的变量名称。 如果未提供，则不会存储结果。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/index.md#action-response-data)。

此动作返回一个 `result`，它是一个行列表。每一行都是列名到其值的映射。

数据库返回的数据会被转换为与动作响应兼容的格式。将应用以下转换：

- `Decimal` 类型被转换为浮点数。
- `date` 和 `datetime` 对象被转换为 ISO 8601 格式的字符串。
- `bytes` 和 `bytearray` 被转换为以 `0x` 为前缀的十六进制字符串。
- 所有其他基本类型（字符串、整数、浮点数和布尔值）按原样返回。

对于上面的示例，响应类似于以下内容：

<details>
<summary>示例 YAML 配置</summary>

```yaml
output: |
  result:
    - state: below_horizon
      last_updated_ts: 1760634101.8498254
    - state: below_horizon
      last_updated_ts: 1760633981.849044
    - state: below_horizon
      last_updated_ts: 1760633861.848531
```

</details>

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
