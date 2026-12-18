> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 构建模块列表

构建块控制自动化或脚本中的步骤如何运行。例如，它们可以等待、重复步骤，或在步骤之间进行选择。在自动化编辑器中添加动作时，可以在**块**下找到它们。

有关介绍，请参阅[自动化和脚本中的构建块](/home-assistant/docs/automation/building-blocks/index.md)。

## 完整清单

### 做出决策（`decisions`）

这些构建块决定接下来运行哪些步骤，或者自动化或脚本是否继续运行。

- [如果-则](/home-assistant/building-blocks/if/index.md)：仅在满足条件时运行动作，不满足时运行其他动作。
- [条件](/home-assistant/building-blocks/condition/index.md)：仅在满足条件时才继续执行自动化或脚本。
- [停止](/home-assistant/building-blocks/stop/index.md)：停止自动化或脚本，可选地返回响应或作为错误停止。
- [选择](/home-assistant/building-blocks/choose/index.md)：运行条件得到满足的第一组动作。

### 重复步骤（`repeating`）

这些构建块将相同的步骤运行多次：按设定的次数、针对列表中的每个项目各运行一次，或直到满足某个条件为止。

- [当条件重复（Repeat while）](/home-assistant/building-blocks/repeat_while/index.md)：只要满足条件，就持续运行一组动作。
- [针对每一项重复](/home-assistant/building-blocks/repeat_for_each/index.md)：对列表中的每一项运行一组动作。
- [重复多次](/home-assistant/building-blocks/repeat_count/index.md)：按设定的次数运行一组动作。
- [重复直到](/home-assistant/building-blocks/repeat_until/index.md)：运行一组动作，直到满足条件为止。

### 等待（`waiting`）

这些构建块会暂停自动化或脚本：暂停一段设定的时间、直到模板为真，或直到触发器响应。

- [等待触发器](/home-assistant/building-blocks/wait_for_trigger/index.md)：暂停自动化或脚本，直到某个触发器作出反应，可选设置超时。
- [等待模板](/home-assistant/building-blocks/wait_template/index.md)：暂停自动化或脚本，直到模板为真，可设置超时时间。
- [等待时间过去（延迟）](/home-assistant/building-blocks/delay/index.md)：将自动化或脚本暂停一段设定的时间。

### 一起运行步骤（`running_together`）

这些构建块将步骤分组，使它们依次运行或同时运行。

- [按顺序运行](/home-assistant/building-blocks/sequence/index.md)：将依次运行的动作组合在一起。
- [并行运行](/home-assistant/building-blocks/parallel/index.md)：同时启动多个动作。

### 变量（`variables`）

这些构建块存储后续步骤可以使用的值。

- [定义变量](/home-assistant/building-blocks/variables/index.md)：设置自动化或脚本后续步骤可以使用的变量。
