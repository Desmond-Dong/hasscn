> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Home Assistant 中的 AI

AI 可以通过多种方式帮助您使用 Home Assistant。您可以用自己的话与您的家对话，让您的自动化使用 AI 完成单项任务，并让 AI 帮助您设置、整理和修复 Home Assistant。

AI 是可选的。由您决定是否使用、在哪里使用，以及使用哪个 AI 提供商。

## 在 Home Assistant 中使用 AI 的方式

AI 在 Home Assistant 中有两个作用方向。借助 AI 工具，对话代理 或 AI app 可以使用 Home Assistant 读取和控制您的家。借助 AI 任务，Home Assistant 使用 AI 模型完成单项任务，例如描述摄像头图像。

### 语音和文本控制

Assist 是内置于 Home Assistant 的语音助手。您可以在 Home Assistant 或 Home Assistant Companion app 的 Assist 对话框中与它对话或输入文字，也可以通过 voice satellite 与它对话。

Assist 无需 AI 即可工作。其内置的对话代理在您自己的硬件上运行，能够理解内置语句和您自己的自定义语句。使用 AI 的对话代理还能理解您自由表述的请求，并回答关于您家的问题。例如，您可以问：

- "我今天有什么日程？"
- "哪些窗户是打开的？"
- "5 分钟后关掉客厅的灯。"

借助 **Device control** 这组 AI 工具，AI 对话代理可以控制您[向 Assist 公开](/home-assistant/voice_control/voice_remote_expose_devices/index.md)的实体。**Home Assistant** 这组 AI 工具则能访问所有实体。详情请参阅[AI 工具组](/home-assistant/integrations/llm/index.md#sets-of-ai-tools)。要开始使用，请添加一个提供对话代理的 AI 集成，并在您的助手中选择它。有关步骤，请参阅 [Assist](/home-assistant/voice_control/index.md)。

### 自动化和脚本中的 AI

借助 [AI Task](/home-assistant/integrations/ai_task/index.md) 集成，自动化 或 脚本 可以将单项任务发送给 AI 模型并使用结果。这里没有对话，AI 任务也无法控制您的设备。以下是文档中的一些示例：

- 通过摄像头图像[统计鸡舍里的鸡](/home-assistant/integrations/ai_task/index.md#template-sensor-count-chickens-in-the-coop)。
- [检查摄像头图像中是否有快递员](/home-assistant/integrations/ai_task/index.md#automation-thank-a-delivery-driver-at-the-front-door)，并感谢他们。
- 当车库门一直开着时，[写一条有趣的提醒](/home-assistant/integrations/ai_task/index.md#automation-notify-when-the-garage-door-is-left-open)。

Home Assistant 界面中的 **Suggest** 按钮也使用 AI 任务。例如，当您保存自动化时，它会建议一个名称、描述、类别和标签。要选择它使用哪个 AI 任务，请参阅[选择首选的 AI 任务实体](/home-assistant/integrations/ai_task/index.md#choosing-the-preferred-ai-task-entities)。

您的自动化也可以向对话代理发送文本。有关示例，请参阅[Assist 每日摘要](/home-assistant/voice_control/assist_daily_summary/index.md)教程。

### 帮助配置和修复 Home Assistant

借助 **Home Assistant** [AI 工具组](/home-assistant/integrations/llm/index.md#sets-of-ai-tools)，对话代理或 AI 应用可以查看 Home Assistant 本身。它可以读取您的日志、集成的状态以及您的自动化。它也可以更改设置。例如，它可以整理您的区域和设备，或设置 **Energy** 仪表盘。只有管理员才能使用这组工具。

关于您可以询问什么以及相关步骤，请参阅[使用 AI 配置 Home Assistant](/home-assistant/common-tasks/general/configuring-with-ai/index.md)。要使用 AI 查找问题，请参阅[使用 AI 进行故障排查](/home-assistant/docs/configuration/troubleshooting/index.md#troubleshooting-with-ai)。

### AI 应用中的 Home Assistant

您可能已经在手机或电脑上使用 AI app，例如 Claude 或 ChatGPT。借助 [Model Context Protocol](/home-assistant/integrations/mcp_server/index.md) 集成，该 AI 应用可以使用 Home Assistant。AI 应用连接到 Home Assistant，并可以使用您允许的 AI 工具。除非您更改设置，否则它可以使用所有 AI 工具组。

这在以下情况下很有用：

- 您想用已经在使用的 AI 应用与您的家对话。例如，在应用中问 "车库门关了吗？"
- 您希望在更长的对话中获得配置 Home Assistant 的帮助。详情请参阅[使用 AI 配置 Home Assistant](/home-assistant/common-tasks/general/configuring-with-ai/index.md)。

您需要一个支持 <abbr title="Model Context Protocol">MCP</abbr> 服务器的 AI 应用。请参阅 Model Context Protocol 集成的[前提条件](/home-assistant/integrations/mcp_server/index.md#prerequisites)。要设置您的 AI 应用，请参阅[客户端配置](/home-assistant/integrations/mcp_server/index.md#client-configuration)。

### 来自其他应用的 AI 工具

Assist 中的 AI 对话代理也可以与您使用的其他应用配合工作。例如，它可以在笔记应用中搜索您的笔记，或向您的项目跟踪器添加任务。其他应用不需要 AI。它通过 MCP 服务器提供 MCP 工具，例如 "搜索笔记"。[Model Context Protocol Client](/home-assistant/integrations/mcp/index.md) 集成将 Home Assistant 连接到它们的 MCP 服务器，并将该 MCP 服务器的 MCP 工具添加为一组新的 AI 工具。当您提出问题时，对话代理的 AI 模型决定使用哪些 AI 工具。

这在以下情况下很有用：

- 您想向 Assist 询问 Home Assistant 之外的信息。例如，当清单在您的笔记中时，问 "我的打包清单上有什么？"
- 您希望 Assist 在对话之间记住事情。一些 MCP 服务器会存储您告诉它们的内容。
- 您希望 Assist 以 Home Assistant 自身无法做到的方式搜索网络。

您需要一个能够使用 AI 工具的 AI 对话代理，以及一个带有 MCP 服务器的应用。您不需要 AI 应用。使用云提供商时，AI 工具的结果会使每次请求变得更大，因此会增加成本。有关示例 MCP 服务器列表以及其他所需条件，请参阅 Model Context Protocol Client 集成的[前提条件](/home-assistant/integrations/mcp/index.md#prerequisites)。有关步骤，请参阅[在对话代理中使用 MCP 工具](/home-assistant/integrations/mcp/index.md#using-the-mcp-tools-in-a-conversation-agent)。

## 云服务和本地模型

使用 AI 的对话代理和 AI 任务需要 AI 模型。

云服务在提供商的服务器上运行模型。您不需要强大的硬件，但您的请求会发送到提供商，而且大多数提供商按使用量收费。

- [Anthropic](/home-assistant/integrations/anthropic/index.md)：Claude 模型。
- [Google Gemini](/home-assistant/integrations/google_generative_ai_conversation/index.md)：Gemini 模型。
- [OpenAI](/home-assistant/integrations/openai_conversation/index.md)：OpenAI 模型。
- [OpenRouter](/home-assistant/integrations/open_router/index.md)：来自不同提供商的众多模型，由 OpenRouter 计费。
- [OVHcloud AI Endpoints](/home-assistant/integrations/ovhcloud_ai_endpoints/index.md)：托管在欧洲的开放权重模型。
- [LiteLLM](/home-assistant/integrations/litellm/index.md)：通过 LiteLLM 代理访问众多模型。您的请求发往何处取决于代理背后的模型。

本地模型在您自己网络中的计算机上运行，因此您的请求不会离开您的家。它需要一台性能强大的计算机。在性能较弱的计算机上，回答会很慢，而且模型会犯更多错误。

- [Ollama](/home-assistant/integrations/ollama/index.md)：在您家中的 Ollama 服务器上运行的模型
- [llama.cpp](/home-assistant/integrations/llama_cpp/index.md)：在具有 OpenAI 兼容 API 的服务器上自托管的模型，例如 llama.cpp 或 vLLM

## 隐私、成本和准确性

使用 AI 之前需要考虑几点：

- 隐私：使用云服务时，您的 AI 提供商会收到您说的话以及 AI 读取的关于您家的信息。借助 **Device control** 这组 AI 工具，AI 对话代理只能访问您[向语音助手公开](/home-assistant/voice_control/voice_remote_expose_devices/index.md)的实体。**Home Assistant** 这组 AI 工具是例外：它能访问一切。
- 成本：大多数云提供商按其处理的文本量收费。您公开的实体越多，每次请求就越大。每次运行时都使用 AI 的自动化也会增加成本。请查看您的提供商的定价，并在其提供用量限制时进行设置。
- 准确性：AI 可能误解请求或给出错误答案。为了让常见命令在您自己的硬件上处理，请在您的助手中开启 **Prefer handling commands locally**。这样，只有内置对话代理无法理解的命令才会发送给 AI。

## 按主题分类的 AI 文档

关于在 Home Assistant 中使用 AI 的信息分布在文档的多个部分，例如集成、语音助手、自动化和故障排查。本节按主题列出这些页面。

### AI 集成和工具

- [AI 集成](https://www.home-assistant.io/integrations/category/ai_voice/ai_models/)：添加 AI 模型的集成列表。
- [LLM 集成](/home-assistant/integrations/llm/index.md)：让对话代理或 AI 应用读取和控制 Home Assistant 的 AI 工具列表，以及如何设置它们。
- [AI Task](/home-assistant/integrations/ai_task/index.md)：用于自动化、脚本和 **Suggest** 按钮中单项任务的 AI。
- [Model Context Protocol](/home-assistant/integrations/mcp_server/index.md)：将 AI 应用连接到 Home Assistant。
- [Model Context Protocol Client](/home-assistant/integrations/mcp/index.md)：将其他应用连接到您的 AI 对话代理。

### 语音和 Assist

- [Assist](/home-assistant/voice_control/index.md)：助手和对话代理如何工作。
- [与 Assist 对话 - 语句入门包](/home-assistant/voice_control/builtin_sentences/index.md)：内置对话代理在没有 AI 的情况下能理解什么。
- [向语音助手公开实体](/home-assistant/voice_control/voice_remote_expose_devices/index.md)：您的助手可以看到和控制什么。
- [使用 Assist 的最佳实践](/home-assistant/voice_control/best_practices/index.md)：少公开一些实体、检查名称，以及让 AI 运行您的脚本。
- [别名](/home-assistant/voice_control/aliases/index.md)：便于说出的实体、区域和楼层名称。
- [使用 AI 创建个性](/home-assistant/voice_control/assist_create_open_ai_personality/index.md)
- [向使用 AI 的对话代理公开脚本](/home-assistant/voice_control/exposing_scripts_to_llms/index.md)
- [添加自定义语句以触发自动化](/home-assistant/voice_control/custom_sentences/index.md)
- [Assist 故障排查](/home-assistant/voice_control/troubleshooting/index.md)

### 自动化、脚本和模板

- [AI Task 示例](/home-assistant/integrations/ai_task/index.md#examples)：摄像头、天气和通知示例。
- AI Task 动作：[生成数据](/home-assistant/actions/ai_task.generate_data/index.md)、[生成图像](/home-assistant/actions/ai_task.generate_image/index.md)、[评估](/home-assistant/actions/ai_task.evaluate/index.md)和[清除图像](/home-assistant/actions/ai_task.clear_images/index.md)。
- [处理对话](/home-assistant/actions/conversation.process/index.md)：向对话代理发送文本。
- [在卫星设备上开始对话](/home-assistant/actions/assist_satellite.start_conversation/index.md)：让语音卫星先说话。
- [语句触发器](/home-assistant/triggers/conversation/index.md)：在 AI 对话代理之前检查。
- [Assist 每日摘要](/home-assistant/voice_control/assist_daily_summary/index.md)
- [调试模板](/home-assistant/docs/templating/debugging/index.md)、[模板错误故障排查](/home-assistant/docs/templating/errors/index.md)和[常见模板模式](/home-assistant/docs/templating/patterns/index.md)。
- [测试自动化](/home-assistant/docs/automation/testing/index.md)：AI 工具可以读取的跟踪记录。
- [自动化故障排查](/home-assistant/docs/automation/troubleshooting/index.md)

### 设置、整理和故障排查

- [使用 AI 配置 Home Assistant](/home-assistant/common-tasks/general/configuring-with-ai/index.md)
- [使用 AI 进行故障排查](/home-assistant/docs/configuration/troubleshooting/index.md#troubleshooting-with-ai)
- [配置故障排查](/home-assistant/docs/configuration/troubleshooting/index.md)
- 整理您的家：[区域](/home-assistant/docs/organizing/areas/index.md)、[楼层](/home-assistant/docs/organizing/floors/index.md)和[标签](/home-assistant/docs/organizing/labels/index.md)。
- [家庭能源管理](/home-assistant/docs/energy/index.md)：设置 **Energy** 仪表盘。
- [修复](/home-assistant/integrations/repairs/index.md)
- [查看和下载日志](/home-assistant/common-tasks/general/logs/index.md)
- [备份](/home-assistant/common-tasks/general/backups/index.md)
- [动作历史](/home-assistant/docs/tools/dev-tools/index.md#action-history-tab)：执行了哪些动作，以及由谁执行。
