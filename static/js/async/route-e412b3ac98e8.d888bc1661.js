"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["q"],{NFp(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function t(s){let e={a:"a",abbr:"abbr",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"llm",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#llm",children:"#"}),"LLM"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.abbr,{title:"Large Language Model",children:"LLM"})})," 集成 集成提供 Home Assistant 中的 AI 工具。AI 工具是一种函数，conversation agents 和 AI apps 可以用它来读取信息、控制 实体 或管理 Home Assistant。例如，借助 AI 工具，对话代理可以告诉您客厅的温度、打开您的灯，或重新加载一个设置失败的集成。"]}),`
`,(0,n.jsxs)(e.p,{children:["AI 工具被分组为",(0,n.jsx)(e.a,{href:"#sets-of-ai-tools",children:"集合"}),"。您可以在对话代理的 ",(0,n.jsx)(e.strong,{children:"AI tools"})," 选项中选择它可以使用哪些集合。Home Assistant 之外的 AI 应用可以通过 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/mcp_server/index.html",children:"Model Context Protocol"})," 集成使用相同的集合。关于您可以要求 AI 用这些工具做什么，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/configuring-with-ai/index.html",children:"使用 AI 配置 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"LLM"})," 集成是一个内部系统集成。它作为",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/default_config/index.html",children:"默认配置"}),"的一部分加载。每个添加对话代理的 AI 集成也会加载它。您无法添加或移除它，它也没有任何选项。"]}),`
`,(0,n.jsxs)(e.h2,{id:"ai-工具集合",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ai-工具集合",children:"#"}),"AI 工具集合"]}),`
`,(0,n.jsx)(e.p,{children:"每个集合包含相关的 AI 工具。Home Assistant 有两个内置集合："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Device control"}),"：读取和控制您向语音助手公开的 实体。例如，它可以查看卧室温度或关闭厨房的灯。任何用户都可以使用它。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Home Assistant"}),"：查看和管理 Home Assistant 本身。例如，它可以读取日志、查询过去的传感器数值，或重新加载一个设置失败的 集成。它可以访问整个 Home Assistant，而不仅仅是公开的实体。只有管理员可以使用它。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["在本页中，",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 集合中的工具被称为 Home Assistant AI 工具。"]}),`
`,(0,n.jsxs)(e.p,{children:["集成可以添加更多集合。例如，",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/knx/index.html",children:"KNX"})," 添加了一个 ",(0,n.jsx)(e.strong,{children:"KNX"})," 集合，而 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/mcp/index.html",children:"Model Context Protocol Client"})," 会为您连接的每个服务器添加一个集合。"]}),`
`,(0,n.jsxs)(e.p,{children:["您可以在每个 对话代理 的 ",(0,n.jsx)(e.strong,{children:"AI tools"})," 选项中选择集合。例如，",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/anthropic/index.html",children:"Anthropic"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/google_generative_ai_conversation/index.html",children:"Google Gemini"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/ollama/index.html",children:"Ollama"})," 和 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/openai_conversation/index.html",children:"OpenAI"})," 都有此选项。新的对话代理默认只启用 ",(0,n.jsx)(e.strong,{children:"Device control"}),"。在 Ollama 中，它默认不启用任何集合。"]}),`
`,(0,n.jsxs)(e.p,{children:[`:::important
`,(0,n.jsx)(e.strong,{children:"设备意外操作的风险"})]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Home Assistant"})," AI 工具集合可以控制每个实体并更改 Home Assistant 本身。它在执行操作前不会询问您。它也不局限于您向语音助手公开的实体。如果对话代理误解了请求，它可能会关闭 设备 或更改您无意更改的设置。"]}),`
`,(0,n.jsx)(e.p,{children:"为避免这种情况："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["仅为用于管理 Home Assistant 的对话代理选择 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 集合。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于日常语音控制，请使用一个单独的 assistant，其对话代理只使用 ",(0,n.jsx)(e.strong,{children:"Device control"}),"。具体步骤请参阅",(0,n.jsx)(e.a,{href:"#setting-up-a-separate-assistant-for-the-home-assistant-ai-tools",children:"为 Home Assistant AI 工具设置单独的助手"}),`。
:::`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"home-assistant-ai-工具能做什么",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-ai-工具能做什么",children:"#"}),"Home Assistant AI 工具能做什么"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant AI 工具 可以读取每个实体的状态、您的 集成 的状态、您的日志以及传感器的历史记录。它们还可以读取您的自动化、脚本、场景和蓝图的配置，以及自动化和脚本的追踪记录。完整列表请参阅 ",(0,n.jsx)(e.a,{href:"#list-of-home-assistant-ai-tools",children:"Home Assistant AI 工具列表"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"许多 Home Assistant AI 工具只执行读取操作。会更改内容的 AI 工具可以执行以下操作："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在 Home Assistant 中对任何实体、设备或区域执行任何 动作。这包括您未公开的实体。例如，它们可以关闭灯、运行脚本或重启 Home Assistant。"}),`
`,(0,n.jsx)(e.li,{children:"添加和重新加载集成与辅助元素。它们还可以更改已设置集成的选项和连接设置。此外，它们可以为集成添加服务。例如，它们可以为 OpenAI 添加对话代理。"}),`
`,(0,n.jsx)(e.li,{children:"更改您家的信息。例如，它们可以更改名称、位置、时区、单位系统和 Home Assistant URL。"}),`
`,(0,n.jsx)(e.li,{children:"修复修复问题（当 Home Assistant 提供修复方案时）。"}),`
`,(0,n.jsx)(e.li,{children:"创建、更改和删除 区域、楼层和标签。"}),`
`,(0,n.jsx)(e.li,{children:"更改 设备 和 实体 的设置。例如，它们可以重命名、禁用设备或实体，或将设备或实体移动到另一个区域。它们还可以更改实体 ID。"}),`
`,(0,n.jsx)(e.li,{children:"移除其集成不再提供的实体。"}),`
`,(0,n.jsxs)(e.li,{children:["更改 ",(0,n.jsx)(e.strong,{children:"Energy"})," 仪表盘的设置。例如，它们可以添加太阳能电池板或移除燃气表。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"#list-of-home-assistant-ai-tools",children:"Home Assistant AI 工具列表"}),"中的每个条目都会说明该 AI 工具是只读取还是会更改内容。"]}),`
`,(0,n.jsxs)(e.p,{children:[`:::important
`,(0,n.jsx)(e.strong,{children:"自动化停止工作的风险"})]}),`
`,(0,n.jsx)(e.p,{children:"当 AI 工具删除区域、楼层或标签，或更改实体 ID 时，您的自动化和脚本不会随之更新。使用它们作为目标的自动化、脚本和语音命令将停止工作。"}),`
`,(0,n.jsx)(e.p,{children:"为避免这种情况："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在要求对话代理重新整理您的家之前，请先",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#creating-a-manual-backup",children:"创建备份"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:`之后，更新使用了被删除的区域、楼层、标签或旧实体 ID 的自动化和脚本。
:::`}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"谁可以使用-home-assistant-ai-工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#谁可以使用-home-assistant-ai-工具",children:"#"}),"谁可以使用 Home Assistant AI 工具"]}),`
`,(0,n.jsx)(e.p,{children:"只有管理员可以使用 Home Assistant AI 工具。Home Assistant 会检查每个请求来自哪个用户账户。当您在 Home Assistant 的 Assist 中或 Home Assistant Companion app 中与 对话代理 对话时，请求来自当前登录的用户账户。"}),`
`,(0,n.jsxs)(e.p,{children:["voice satellite 不会登录到用户账户。例如，",(0,n.jsx)(e.a,{href:"https://www.home-assistant.io/voice-pe/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Voice Preview Edition"})," 就是一个语音卫星。它的请求不属于任何用户。如果其对话代理选择了 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 集合，则来自语音卫星的每个请求都会失败。这也会使该对话代理上的 ",(0,n.jsx)(e.strong,{children:"Device control"})," 停止工作。这意味着语音卫星也无法打开灯。来自非管理员用户的请求也会以同样的方式失败。"]}),`
`,(0,n.jsxs)(e.h2,{id:"将-home-assistant-ai-工具添加到您的对话代理",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-home-assistant-ai-工具添加到您的对话代理",children:"#"}),"将 Home Assistant AI 工具添加到您的对话代理"]}),`
`,(0,n.jsxs)(e.p,{children:["如果只有管理员使用您的 对话代理，请使用此流程。之后，您可以询问它为什么某个 集成 无法工作，或日志中有哪些错误。此后，该对话代理将不再适用于 voice satellites 或非管理员用户。详情请参阅",(0,n.jsx)(e.a,{href:"#who-can-use-the-home-assistant-ai-tools",children:"谁可以使用 Home Assistant AI 工具"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"前提条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 中的管理员账户。"}),`
`,(0,n.jsxs)(e.li,{children:["来自 AI 集成的对话代理。例如，",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/openai_conversation/index.html",children:"OpenAI"})," 会添加对话代理。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"要将 Home Assistant AI 工具 添加到您的对话代理："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),`，并选择您的 AI 集成。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如，选择 ",(0,n.jsx)(e.strong,{children:"OpenAI"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在对话代理所在的行中，选择 ",(0,n.jsx)(e.strong,{children:"Reconfigure conversation agent"}),` [mdi:cog-outline]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["右侧行在名称下方显示 ",(0,n.jsx)(e.strong,{children:"Conversation agent"}),"。例如，OpenAI 将其称为 ",(0,n.jsx)(e.strong,{children:"OpenAI Conversation"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"不要使用它下方的行。那些显示的是它的设备。"}),`
`,(0,n.jsxs)(e.li,{children:["某些集成将此按钮称为 ",(0,n.jsx)(e.strong,{children:"Configure"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"AI tools"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"Home Assistant"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要继续控制您的设备，请保持 ",(0,n.jsx)(e.strong,{children:"Device control"})," 处于选中状态。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Submit"}),"。如果对话框显示更多选项，请再次选择 ",(0,n.jsx)(e.strong,{children:"Submit"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：下次与对话代理对话时，它就可以使用 Home Assistant AI 工具了。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"为-home-assistant-ai-工具设置单独的助手",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为-home-assistant-ai-工具设置单独的助手",children:"#"}),"为 Home Assistant AI 工具设置单独的助手"]}),`
`,(0,n.jsxs)(e.p,{children:["如果 voice satellites 或非管理员用户使用您的 assistant，请使用此流程。您当前的助手对他们保持不变。您将获得第二个助手，可以询问它为什么某个 集成 无法工作。详情请参阅",(0,n.jsx)(e.a,{href:"#who-can-use-the-home-assistant-ai-tools",children:"谁可以使用 Home Assistant AI 工具"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"前提条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 中的管理员账户。"}),`
`,(0,n.jsxs)(e.li,{children:["一个会添加对话代理的 AI 集成。例如，",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/openai_conversation/index.html",children:"OpenAI"})," 会添加它们。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"要为 Home Assistant AI 工具设置单独的助手："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),`，并选择您的 AI 集成。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如，选择 ",(0,n.jsx)(e.strong,{children:"OpenAI"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Add conversation agent"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Name"}),` 下，为新对话代理输入一个名称。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如，输入 ",(0,n.jsx)(e.code,{children:"Home Assistant helper"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"AI tools"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"Home Assistant"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果也想用它控制您的设备，请保持 ",(0,n.jsx)(e.strong,{children:"Device control"})," 处于选中状态。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Submit"}),"。如果对话框显示更多选项，请再次选择 ",(0,n.jsx)(e.strong,{children:"Submit"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})}),"，并选择 ",(0,n.jsx)(e.strong,{children:"Add assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["为助手输入一个名称。在 ",(0,n.jsx)(e.strong,{children:"Conversation agent"})," 下，选择您刚刚添加的对话代理。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Create"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[`要使用新助手，请打开 Assist 对话框。在顶部，选择当前助手的名称，然后选择新助手。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：新助手可以在 Home Assistant 和 Home Assistant Companion app 的 Assist 对话框中使用 Home Assistant AI 工具。这需要您使用管理员账户登录才能生效。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(e.h3,{id:"home-assistant-ai-工具列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-ai-工具列表",children:"#"}),"Home Assistant AI 工具列表"]}),`
`,(0,n.jsxs)(e.p,{children:["您不会自己调用这些工具。当您向 对话代理 提问时，它会决定调用哪些工具。您无法选择单个工具。您将整个集合交给对话代理，如",(0,n.jsx)(e.a,{href:"#adding-the-home-assistant-ai-tools-to-your-conversation-agent",children:"将 Home Assistant AI 工具添加到您的对话代理"}),"中所述。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Home Assistant"})," AI 工具 集合包含以下章节中的 AI 工具。每个条目以工具的标题开头，后跟其 ID。Assist 对话框会在 ",(0,n.jsx)(e.strong,{children:"Show details"})," 下显示该 ID。许多工具执行的操作您也可以自己在 UI 中完成，无需对话代理。在可能的情况下，条目会说明如何操作。例如，您可以核对对话代理告诉您的内容。"]}),`
`,(0,n.jsxs)(e.h4,{id:"通用-ai-工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通用-ai-工具",children:"#"}),"通用 AI 工具"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Search Home Assistant"})," (",(0,n.jsx)(e.code,{children:"search__search"}),`)：按名称查找实体、设备、区域、楼层、标签、自动化、脚本和场景。它还可以查找已禁用的实体和设备。只读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：使用",(0,n.jsx)(e.a,{href:"/home-assistant/docs/tools/quick-search/index.html",children:"快速搜索"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Render template"})," (",(0,n.jsx)(e.code,{children:"homeassistant__render_template"}),")：渲染",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/index.html",children:"模板"}),`并返回结果。模板可以读取所有 实体 的状态和属性。只读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：使用 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/developer_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/developer_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})})," 下的 ",(0,n.jsx)(e.strong,{children:"Template"})," 标签页。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Get date and time"})," (",(0,n.jsx)(e.code,{children:"llm__GetDateTime"}),")：返回当前日期和时间。",(0,n.jsx)(e.strong,{children:"Device control"})," 和 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 这两个内置 AI 工具集合都有此工具。只读取。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Search actions"})," (",(0,n.jsx)(e.code,{children:"homeassistant__search_actions"}),`)：查找 Home Assistant 可以执行的 动作，包括其目标和字段。只读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：使用 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/developer_services/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/developer_services.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})})," 下的 ",(0,n.jsx)(e.strong,{children:"Actions"})," 标签页。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Call action"})," (",(0,n.jsx)(e.code,{children:"homeassistant__call_action"}),`)：执行一个动作，如果有响应则返回响应。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：使用 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/developer_services/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/developer_services.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})})," 下的 ",(0,n.jsx)(e.strong,{children:"Actions"})," 标签页。"]}),`
`,(0,n.jsxs)(e.li,{children:["查看对话代理执行了哪些动作：前往 ",(0,n.jsx)(e.strong,{children:"Settings"})," > ",(0,n.jsx)(e.strong,{children:"Tools"})," > ",(0,n.jsx)(e.strong,{children:"Action history"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"集成-ai-工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成-ai-工具",children:"#"}),"集成 AI 工具"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Search available integrations"})," (",(0,n.jsx)(e.code,{children:"config__search_integrations"}),`)：搜索可以从 UI 设置的集成和辅助元素，包括您尚未添加的。它可以按类别筛选。例如，它可以只列出辅助元素。只读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下选择 ",(0,n.jsx)(e.strong,{children:"Add integration"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Get config entries"})," (",(0,n.jsx)(e.code,{children:"config__get_config_entries"}),")：列出已设置的 集成 和辅助元素，包括它们的状态（如已加载或设置失败）以及错误原因。它可以按集成和状态筛选。某些集成会添加多个服务。每个服务在集成页面上都有自己的按钮。例如，",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/openai_conversation/index.html",children:"OpenAI"})," 有 ",(0,n.jsx)(e.strong,{children:"Add conversation agent"}),`。对于这些集成，它还会列出您添加的服务。只读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Reload config entry"})," (",(0,n.jsx)(e.code,{children:"config__reload_config_entry"}),`)：重新加载一个已设置的集成。例如，在出现临时连接错误后它会有帮助。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下的集成页面上，在集成条目上选择 ",(0,n.jsx)(e.strong,{children:"Menu"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"Reload"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Get config flows in progress"})," (",(0,n.jsx)(e.code,{children:"config__get_flows_in_progress"}),`)：列出 Home Assistant 自行启动并正在等待您的流程。例如，它列出 Home Assistant 发现的设备，以及要求您重新登录的集成。只读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。发现的设备和需要您关注的集成会显示在顶部。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Start configuration flow"})," (",(0,n.jsx)(e.code,{children:"config__start_flow"}),`)：开始添加集成或辅助元素。它还可以开始更改已设置集成的选项或其连接设置。例如，连接设置可以是主机名或密码。它还可以为集成添加服务。例如，它可以为 OpenAI 添加对话代理。它还可以更改您添加的服务的设置。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下，选择 ",(0,n.jsx)(e.strong,{children:"Add integration"}),"。要更改已设置的集成，请打开集成页面。要更改选项，请在集成条目上选择 ",(0,n.jsx)(e.strong,{children:"Configure"}),"。要更改连接设置，请选择 ",(0,n.jsx)(e.strong,{children:"Menu"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"Reconfigure"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Configure flow step"})," (",(0,n.jsx)(e.code,{children:"config__configure_flow"}),")：完成 ",(0,n.jsx)(e.strong,{children:"Start configuration flow"})," 启动的流程或 ",(0,n.jsx)(e.strong,{children:"Get config flows in progress"}),` 发现的流程的各个步骤。它会填写每个步骤的字段并在菜单中选择选项。它还可以取消流程。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"自己操作的方法：填写添加或更改集成时打开的对话框。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"区域楼层和标签-ai-工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#区域楼层和标签-ai-工具",children:"#"}),"区域、楼层和标签 AI 工具"]}),`
`,(0,n.jsxs)(e.p,{children:["要查找区域、楼层或标签，对话代理会先使用 ",(0,n.jsx)(e.strong,{children:"Search Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Get area settings"})," (",(0,n.jsx)(e.code,{children:"config__get_area_settings"}),`)：返回 区域 的设置。这些设置包括名称、别名、楼层、图标、标签，以及显示该区域温度和湿度的传感器。只读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/areas/index.html#editing-an-area",children:"编辑区域"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Create area"})," (",(0,n.jsx)(e.code,{children:"config__create_area"}),")：创建一个区域，其设置与 ",(0,n.jsx)(e.strong,{children:"Get area settings"}),` 返回的设置相同。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/areas/index.html#creating-an-area",children:"创建区域"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Update area settings"})," (",(0,n.jsx)(e.code,{children:"config__update_area_settings"}),`)：更改区域的设置。它只更改被要求更改的设置。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/areas/index.html#editing-an-area",children:"编辑区域"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Delete area"})," (",(0,n.jsx)(e.code,{children:"config__delete_area"}),`)：删除一个区域。其设备和实体会保留，但不再属于任何区域。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/areas/index.html#deleting-an-area",children:"删除区域"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Get floor settings"})," (",(0,n.jsx)(e.code,{children:"config__get_floor_settings"}),")：返回",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/floors/index.html",children:"楼层"}),"的设置。这些设置包括名称、别名、图标和层级。层级是楼层的编号。例如，",(0,n.jsx)(e.code,{children:"0"})," 是地面楼层，",(0,n.jsx)(e.code,{children:"-1"}),` 是其下一层。如果楼层没有图标，层级将决定其默认图标。只读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/areas/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/areas.svg",alt:"Open Settings > Areas, labels & zones in your Home Assistant instance."})}),"。在楼层旁边，选择 ",(0,n.jsx)(e.strong,{children:"Menu"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"Edit floor"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Create floor"})," (",(0,n.jsx)(e.code,{children:"config__create_floor"}),")：创建一个楼层，其设置与 ",(0,n.jsx)(e.strong,{children:"Get floor settings"}),` 返回的设置相同。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/floors/index.html#creating-a-floor",children:"创建楼层"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Update floor settings"})," (",(0,n.jsx)(e.code,{children:"config__update_floor_settings"}),`)：更改楼层的设置。它只更改被要求更改的设置。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/areas/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/areas.svg",alt:"Open Settings > Areas, labels & zones in your Home Assistant instance."})}),"。在楼层旁边，选择 ",(0,n.jsx)(e.strong,{children:"Menu"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"Edit floor"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Delete floor"})," (",(0,n.jsx)(e.code,{children:"config__delete_floor"}),`)：删除一个楼层。其区域会保留，但不再属于任何楼层。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/floors/index.html#deleting-a-floor",children:"删除楼层"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Get label settings"})," (",(0,n.jsx)(e.code,{children:"config__get_label_settings"}),")：返回",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/labels/index.html",children:"标签"}),`的设置。这些设置包括名称、颜色、图标和描述。只读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/labels/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/labels.svg",alt:"Open Settings > Areas, labels & zones > Labels in your Home Assistant instance."})}),"。列表会显示您的标签。对于每个标签，它会显示其颜色、图标和描述。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Create label"})," (",(0,n.jsx)(e.code,{children:"config__create_label"}),")：创建一个标签，其设置与 ",(0,n.jsx)(e.strong,{children:"Get label settings"}),` 返回的设置相同。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/labels/index.html#creating-a-label",children:"创建标签"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Update label settings"})," (",(0,n.jsx)(e.code,{children:"config__update_label_settings"}),`)：更改标签的设置。它只更改被要求更改的设置。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/labels/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/labels.svg",alt:"Open Settings > Areas, labels & zones > Labels in your Home Assistant instance."})}),"，并选择该标签。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Delete label"})," (",(0,n.jsx)(e.code,{children:"config__delete_label"}),`)：删除一个标签。该标签会从所有带有它的对象中移除。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/labels/index.html#deleting-a-label",children:"删除标签"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"设备和实体-ai-工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备和实体-ai-工具",children:"#"}),"设备和实体 AI 工具"]}),`
`,(0,n.jsxs)(e.p,{children:["要查找设备或实体，对话代理会先使用 ",(0,n.jsx)(e.strong,{children:"Search Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Get device settings"})," (",(0,n.jsx)(e.code,{children:"config__get_device_settings"}),")：返回 设备 的设置。这些设置包括来自集成的名称、您为它起的名称、区域、标签，以及设备是否被禁用。它还会返回制造商和型号。",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#parent-and-child-devices",children:"子设备"}),`没有制造商和型号。对于子设备，它还会返回其父设备的 ID。只读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/devices/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/devices.svg",alt:"Open Settings > Devices & services > Devices in your Home Assistant instance."})}),"，并选择该设备。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Update device settings"})," (",(0,n.jsx)(e.code,{children:"config__update_device_settings"}),`)：更改设备的名称、区域和标签。它还可以禁用或启用设备。禁用设备也会禁用其实体。它只更改被要求更改的设置。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#renaming-a-device",children:"重命名设备"}),"和",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/areas/index.html#assigning-a-device-or-entity-to-an-area",children:"将设备或实体分配到区域"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Get entity settings"})," (",(0,n.jsx)(e.code,{children:"config__get_entity_settings"}),`)：返回 实体 的设置。这些设置包括名称、图标、区域、设备类别、别名和标签。它们还会显示实体是否被隐藏或禁用。对于传感器，它还会返回单位和保留的小数位数。只读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})}),"，选择该实体，然后选择 ",(0,n.jsx)(e.strong,{children:"Settings"})," [mdi:cog-outline]。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Update entity settings"})," (",(0,n.jsx)(e.code,{children:"config__update_entity_settings"}),`)：更改实体的名称、图标、区域、设备类别、别名和标签。它还可以隐藏或显示实体，以及禁用或启用实体。它还可以更改实体 ID。对于传感器，它可以更改单位和保留的小数位数。它只更改被要求更改的设置。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果它更改了实体 ID，使用旧实体 ID 的自动化和脚本不会随之更新。"}),`
`,(0,n.jsx)(e.li,{children:"如果它启用了一个实体，Home Assistant 会重新加载集成以添加该实体。某些集成则需要重启 Home Assistant。"}),`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#changing-the-attributes-of-an-entity",children:"更改实体的属性"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Remove entity"})," (",(0,n.jsx)(e.code,{children:"config__remove_entity"}),`)：移除其集成不再提供的实体。例如，您已移除的设备的实体。它无法移除集成仍在提供的实体。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作的方法：在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})})," 下，选择该实体，然后选择 ",(0,n.jsx)(e.strong,{children:"Settings"})," [mdi:cog-outline] > ",(0,n.jsx)(e.strong,{children:"Delete"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"自动化脚本场景蓝图和跟踪的-ai-工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化脚本场景蓝图和跟踪的-ai-工具",children:"#"}),"自动化、脚本、场景、蓝图和跟踪的 AI 工具"]}),`
`,(0,n.jsx)(e.p,{children:"这些 AI 工具只读取数据。它们无法更改、运行或开关你的自动化、脚本和场景。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"列出自动化"}),"（",(0,n.jsx)(e.code,{children:"automation__list_automations"}),`）：按名称列出你的自动化。对于每个自动化，它会返回其是开启还是关闭、上次触发的时间，以及其描述、区域、分类和标签。配置中有错误的自动化不可用。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。列表会显示你的自动化。对于每个自动化，它会显示上次触发的时间以及是开启还是关闭。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取自动化配置"}),"（",(0,n.jsx)(e.code,{children:"automation__get_config"}),"）：返回一个自动化的触发器、条件和动作。如果该自动化使用",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/using_blueprints/index.html",children:"蓝图"}),"，它会返回所使用的蓝图以及你输入的输入项，而不是蓝图本身的内容。要读取蓝图本身，对话代理会使用",(0,n.jsx)(e.strong,{children:"获取蓝图"}),`。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/editor/index.html#editing-an-automation-in-yaml",children:"在 YAML 中编辑自动化"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"列出脚本"}),"（",(0,n.jsx)(e.code,{children:"script__list_scripts"}),`）：按名称列出你的脚本。对于每个脚本，它会返回其是否正在运行、上次运行的时间，以及其描述、区域、分类和标签。配置中有错误的脚本不可用。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scripts/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scripts.svg",alt:"Open 设置 > 自动化与场景 > 脚本 in your Home Assistant instance."})}),"。列表会显示你的脚本。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取脚本配置"}),"（",(0,n.jsx)(e.code,{children:"script__get_config"}),`）：返回一个脚本的字段和动作。如果该脚本使用蓝图，它会返回所使用的蓝图以及你输入的输入项。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scripts/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scripts.svg",alt:"Open 设置 > 自动化与场景 > 脚本 in your Home Assistant instance."})}),"，打开该脚本。然后选择",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"在 YAML 中编辑"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"列出场景"}),"（",(0,n.jsx)(e.code,{children:"scene__list_scenes"}),`）：按名称列出你的场景。对于每个场景，它会返回上次激活的时间，以及其区域、分类和标签。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scenes/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scenes.svg",alt:"Open 设置 > 自动化与场景 > 场景 in your Home Assistant instance."})}),"。列表会显示你的场景。对于每个场景，它会显示上次激活的时间。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取场景配置"}),"（",(0,n.jsx)(e.code,{children:"scene__get_config"}),`）：返回一个场景为每个实体设置的状态和属性。它只适用于你在 Home Assistant 中创建的场景，不适用于来自集成的场景。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/scene/index.html#editing-a-scene-in-the-yaml-editor",children:"在 YAML 编辑器中编辑场景"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"列出蓝图"}),"（",(0,n.jsx)(e.code,{children:"blueprint__list_blueprints"}),"）：按类型和名称列出你的蓝图。对于每个蓝图，它会返回其类型（例如自动化或脚本）及其文件路径。对话代理会将这两者与",(0,n.jsx)(e.strong,{children:"获取蓝图"}),`一起使用。如果蓝图包含这些信息，它还会返回其描述、作者以及你导入它的来源地址。对于加载失败的蓝图，它会返回错误。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/blueprints/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/blueprints.svg",alt:"Open 设置 > 自动化与场景 > 蓝图 in your Home Assistant instance."})}),"。列表会显示你的蓝图。对于每个蓝图，它会显示其类型和文件名。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取蓝图"}),"（",(0,n.jsx)(e.code,{children:"blueprint__get_blueprint"}),"）：返回一个蓝图的 YAML。这包括其输入项，以及使用这些输入项的触发器、条件和动作。仅读取。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"列出跟踪"}),"（",(0,n.jsx)(e.code,{children:"trace__list_traces"}),`）：列出一个自动化或脚本存储的跟踪记录，最新的在前。对于每条跟踪，它会返回运行开始和结束的时间、结束方式、触发原因以及任何错误。默认情况下，Home Assistant 保留最近 5 条跟踪。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["某些触发器在检测到变化但未启动自动化时也会存储跟踪。在 UI 中，这些跟踪被标记为",(0,n.jsx)(e.strong,{children:"未触发"}),"。AI 工具也会列出它们。"]}),`
`,(0,n.jsxs)(e.li,{children:["你在 YAML 中创建的自动化需要一个 ",(0,n.jsx)(e.code,{children:"id"})," 才能存储其跟踪。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#traces-of-automations-created-in-yaml",children:"在 YAML 中创建的自动化的跟踪"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["自己操作：请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"查看自动化的跟踪"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取跟踪"}),"（",(0,n.jsx)(e.code,{children:"trace__get_trace"}),`）：按运行顺序返回一个自动化或脚本某次运行的每个步骤。对于每个步骤，它会返回结果、任何错误以及发生变化的变量。这有助于找出自动化为什么没有按预期执行。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"查看自动化的跟踪"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"系统-ai-工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#系统-ai-工具",children:"#"}),"系统 AI 工具"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取系统信息"}),"（",(0,n.jsx)(e.code,{children:"system_health__get_system_info"}),`）：返回安装类型、CPU 架构、时区，以及 Home Assistant Core、前端、Python、操作系统和 Supervisor 的版本。例如，你可以用它来填写错误报告。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open 设置 > 系统 > 修复 in your Home Assistant instance."})})," 下，选择",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"系统信息"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取已安装的应用"}),"（",(0,n.jsx)(e.code,{children:"hassio__get_apps"}),`）：列出你已安装的应用，包括其版本、是否有可用更新以及是否正在运行。它仅在 Home Assistant Operating System 和 Home Assistant Supervised 安装上可用。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor.svg",alt:"Open 设置 > 应用 in your Home Assistant instance."})}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取核心配置"}),"（",(0,n.jsx)(e.code,{children:"config__get_core_config"}),`）：返回关于你家的信息。这包括名称、位置和海拔、家庭地理位置区域的半径、时区、国家、货币、语言和单位系统。它还返回 Home Assistant 的 URL。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open 设置 > 系统 > 家庭信息 in your Home Assistant instance."})}),"。关于 URL，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"更新核心配置"}),"（",(0,n.jsx)(e.code,{children:"config__update_core_config"}),`）：更改关于你家的信息和 Home Assistant 的 URL。它只更改被要求更改的设置。如果它更改了单位系统，你的传感器的单位也会随之更改。你自己设置的单位保持不变。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open 设置 > 系统 > 家庭信息 in your Home Assistant instance."})}),"。关于 URL，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取修复问题"}),"（",(0,n.jsx)(e.code,{children:"repairs__get_issues"}),`）：列出 Home Assistant 发现的问题及其严重程度。例如，问题可以是一个损坏的自动化或一个有问题的设备。它还包括你忽略的问题，并显示哪些问题 Home Assistant 可以修复。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open 设置 > 系统 > 修复 in your Home Assistant instance."})}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"启动修复流程"}),"（",(0,n.jsx)(e.code,{children:"repairs__start_fix_flow"}),"）：开始修复一个修复问题。它只适用于 Home Assistant 可以修复的问题。",(0,n.jsx)(e.strong,{children:"获取修复问题"}),`会显示哪些是这些问题。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["某些修复有一个需要你的浏览器的步骤。例如，你需要登录一个账户。当修复进行到这样的步骤时，AI 工具会取消修复。请自己在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open 设置 > 系统 > 修复 in your Home Assistant instance."})})," 下修复这些问题。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"配置修复流程步骤"}),"（",(0,n.jsx)(e.code,{children:"repairs__configure_fix_flow"}),"）：完成由",(0,n.jsx)(e.strong,{children:"启动修复流程"}),`启动的修复的各个步骤。它会填写每个步骤的字段并在菜单中选择选项。它也可以取消修复。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"自己操作：填写选择该问题时打开的对话框。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"历史和日志-ai-工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#历史和日志-ai-工具",children:"#"}),"历史和日志 AI 工具"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"搜索统计"}),"（",(0,n.jsx)(e.code,{children:"history__search_statistics"}),"）：按名称、实体的别名或 ID 查找统计信息。这包括没有实体的统计信息。它可以按单位类型过滤，例如能量或功率。它还可以按统计类型过滤。例如，它可以只查找递增计数的仪表（如电能表），或只查找测量值（如温度）。对于每个统计，它会返回其 ID、名称和单位。对话代理会将该 ID 与",(0,n.jsx)(e.strong,{children:"获取历史"}),"或",(0,n.jsx)(e.strong,{children:"更新能源偏好"}),`一起使用。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_statistics.svg",alt:"Open 设置 > 工具 > 统计 in your Home Assistant instance."})}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取历史"}),"（",(0,n.jsx)(e.code,{children:"history__get_history"}),"）：返回统计信息，而不是单个状态变化。例如，它可以返回每 5 分钟或每小时的平均、最低和最高温度。它适用于有统计信息的实体，例如具有状态类别的传感器。它也适用于集成在没有实体的情况下添加的统计信息。例如，",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/opower/index.html",children:"Opower"}),` 集成就是这样添加你公用事业的能源使用情况的。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：使用 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/history/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/history.svg",alt:"Open 历史 in your Home Assistant instance."})})," 面板。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取系统日志条目"}),"（",(0,n.jsx)(e.code,{children:"system_log__get_entries"}),`）：返回系统日志中最近的错误和警告。它不包括信息或调试消息。它可以按级别和集成过滤。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open 设置 > 系统 > 日志 in your Home Assistant instance."})}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取日志"}),"（",(0,n.jsx)(e.code,{children:"system_log__get_logs"})," 或 ",(0,n.jsx)(e.code,{children:"hassio__get_logs"}),`）：读取一个时间窗口内的完整日志。这包括信息和调试消息（如果 Home Assistant 记录了它们）。看起来像凭据的值会被遮蔽。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 Home Assistant Operating System 和 Home Assistant Supervised 安装上，ID 是 ",(0,n.jsx)(e.code,{children:"hassio__get_logs"}),"。它还读取 Supervisor、操作系统、DNS、音频和多播插件的日志，以及你的应用的日志。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 Home Assistant Container 安装以及其他没有 Supervisor 的安装上，ID 是 ",(0,n.jsx)(e.code,{children:"system_log__get_logs"}),"。它只读取 Home Assistant 日志，并且需要日志文件。"]}),`
`,(0,n.jsxs)(e.li,{children:["自己操作：在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open 设置 > 系统 > 日志 in your Home Assistant instance."})})," 下，选择",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"显示原始日志"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"能源-ai-工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源-ai-工具",children:"#"}),"能源 AI 工具"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取能源偏好"}),"（",(0,n.jsx)(e.code,{children:"energy__get_preferences"}),"）：返回",(0,n.jsx)(e.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘"}),"的设置。这些是你的电网连接、太阳能电池板、家用电池以及燃气和水表。它们还包括你的",(0,n.jsx)(e.a,{href:"/home-assistant/docs/energy/home-consumption/index.html",children:"家庭用电"}),`的仪表（如果你添加了一个）。它还返回你跟踪其电力、燃气或水使用情况的设备。仅读取。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open 设置 > 仪表盘 > 能源 in your Home Assistant instance."})}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"更新能源偏好"}),"（",(0,n.jsx)(e.code,{children:"energy__update_preferences"}),"）：更改",(0,n.jsx)(e.strong,{children:"能源"}),`仪表盘的设置。它会用它更改的每个列表（例如太阳能电池板列表）替换为新列表。如果对话代理遗漏了该列表中的某一项，该项将被移除。它未更改的列表保持不变。之后，它会返回新的设置，以及 Home Assistant 在其中发现的任何问题。会更改内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自己操作：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open 设置 > 仪表盘 > 能源 in your Home Assistant instance."})}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"设备控制-ai-工具列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备控制-ai-工具列表",children:"#"}),"设备控制 AI 工具列表"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"设备控制"}),"中的 AI 工具取决于你向语音助手公开了什么。大多数 AI 工具只有在你至少公开了一个它们可以控制的实体时才会出现。例如，",(0,n.jsx)(e.strong,{children:"设置灯光"}),"只有在你公开了一个灯时才会出现。除非条目另有说明，否则 AI 工具只能访问你公开的实体。关于如何公开实体，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"向语音助手公开实体"}),"。"]}),`
`,(0,n.jsxs)(e.h4,{id:"通用-ai-工具-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通用-ai-工具-1",children:"#"}),"通用 AI 工具"]}),`
`,(0,n.jsxs)(e.p,{children:["无论你公开哪些实体，",(0,n.jsx)(e.strong,{children:"设备控制"}),"都有以下 AI 工具。AI apps 可以获得除",(0,n.jsx)(e.strong,{children:"计划命令"}),"之外的所有工具。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取实时上下文"}),"（",(0,n.jsx)(e.code,{children:"homeassistant__GetLiveContext"}),"）：返回你公开的实体的当前状态。例如，它可以检查灯是否开启，或客厅的温度是多少。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取日期和时间"}),"（",(0,n.jsx)(e.code,{children:"llm__GetDateTime"}),"）：返回当前日期和时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"打开"}),"（",(0,n.jsx)(e.code,{children:"intent__HassTurnOn"}),"）：打开、开启或按下一个实体。对于锁，它会将其上锁。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"关闭"}),"（",(0,n.jsx)(e.code,{children:"intent__HassTurnOff"}),"）：关闭或合上一个实体。对于锁，它会将其解锁。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"取消所有计时器"}),"（",(0,n.jsx)(e.code,{children:"intent__HassCancelAllTimers"}),"）：取消所有",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/builtin_sentences/index.html#timers",children:"语音计时器"}),"。它也可以只取消一个区域内的语音计时器。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"广播消息"}),"（",(0,n.jsx)(e.code,{children:"assist_satellite__broadcast"}),"）：在你的其他可以播放公告的 voice satellites 上播放一条消息。它也能到达你没有公开的语音卫星。它可以只在某个区域或某个楼层播放消息。例如，你可以说",(0,n.jsx)(e.em,{children:"告诉厨房晚饭准备好了"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要了解哪些语音卫星会收到消息，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/builtin_sentences/index.html#broadcasting",children:"广播"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"计划命令"}),"（",(0,n.jsx)(e.code,{children:"intent__schedule_command"}),"）：在延迟后运行一个命令。例如，你可以说",(0,n.jsx)(e.em,{children:"5 分钟后关闭客厅的灯"}),`。它也适用于不支持语音计时器的地方。例如，它适用于 Home Assistant 中的 Assist 对话框。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"当延迟结束时，对话代理 会在新的对话中运行该命令。它不会记住之前的对话。"}),`
`,(0,n.jsx)(e.li,{children:"只有对话代理可以使用此工具。AI apps 不能。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"语音计时器-ai-工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#语音计时器-ai-工具",children:"#"}),"语音计时器 AI 工具"]}),`
`,(0,n.jsxs)(e.p,{children:["当你与支持语音计时器的 voice satellite 对话时，",(0,n.jsx)(e.strong,{children:"设备控制"}),"还具有以下 AI 工具。例如，",(0,n.jsx)(e.a,{href:"https://www.home-assistant.io/voice-pe/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Voice Preview Edition"})," 支持语音计时器。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"启动计时器"}),"（",(0,n.jsx)(e.code,{children:"intent__HassStartTimer"}),"）：启动一个语音计时器。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"取消计时器"}),"（",(0,n.jsx)(e.code,{children:"intent__HassCancelTimer"}),"）：取消一个语音计时器。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"增加计时器时间"}),"（",(0,n.jsx)(e.code,{children:"intent__HassIncreaseTimer"}),"）：为一个语音计时器增加时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"减少计时器时间"}),"（",(0,n.jsx)(e.code,{children:"intent__HassDecreaseTimer"}),"）：从一个语音计时器中减少时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"暂停计时器"}),"（",(0,n.jsx)(e.code,{children:"intent__HassPauseTimer"}),"）：暂停一个语音计时器。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"恢复计时器"}),"（",(0,n.jsx)(e.code,{children:"intent__HassUnpauseTimer"}),"）：恢复一个已暂停的语音计时器。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取计时器状态"}),"（",(0,n.jsx)(e.code,{children:"intent__HassTimerStatus"}),"）：返回你的语音计时器还剩多少时间。"]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"按实体类型划分的-ai-工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按实体类型划分的-ai-工具",children:"#"}),"按实体类型划分的 AI 工具"]}),`
`,(0,n.jsxs)(e.p,{children:["当你至少公开了一个以下类型的实体时，",(0,n.jsx)(e.strong,{children:"设备控制"}),"还具有该类型的 AI 工具："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`窗帘和阀门：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设置位置"}),"（",(0,n.jsx)(e.code,{children:"intent__HassSetPosition"}),"）：设置窗帘或阀门的位置。例如，它可以将百叶窗打开一半。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"停止移动"}),"（",(0,n.jsx)(e.code,{children:"intent__HassStopMoving"}),"）：停止正在移动的窗帘或阀门。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`灯光：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设置灯光"}),"（",(0,n.jsx)(e.code,{children:"light__HassLightSet"}),"）：设置灯的亮度、颜色或色温。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`气候设备：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设置温度"}),"（",(0,n.jsx)(e.code,{children:"climate__HassClimateSetTemperature"}),"）：设置目标温度。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`风扇：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设置风扇速度"}),"（",(0,n.jsx)(e.code,{children:"fan__HassFanSetSpeed"}),"）：以百分比设置风扇的速度。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`加湿器：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设置湿度"}),"（",(0,n.jsx)(e.code,{children:"humidifier__HassHumidifierSetpoint"}),"）：设置目标湿度。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设置加湿器模式"}),"（",(0,n.jsx)(e.code,{children:"humidifier__HassHumidifierMode"}),"）：设置加湿器的模式。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`媒体播放器：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"暂停媒体"}),"（",(0,n.jsx)(e.code,{children:"media_player__HassMediaPause"}),"）和",(0,n.jsx)(e.strong,{children:"恢复媒体"}),"（",(0,n.jsx)(e.code,{children:"media_player__HassMediaUnpause"}),"）：暂停和恢复播放。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"下一曲"}),"（",(0,n.jsx)(e.code,{children:"media_player__HassMediaNext"}),"）和",(0,n.jsx)(e.strong,{children:"上一曲"}),"（",(0,n.jsx)(e.code,{children:"media_player__HassMediaPrevious"}),"）：跳到下一个项目，或重新播放上一个项目。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设置音量"}),"（",(0,n.jsx)(e.code,{children:"media_player__HassSetVolume"}),"）：以百分比设置音量。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"调整音量"}),"（",(0,n.jsx)(e.code,{children:"media_player__HassSetVolumeRelative"}),"）：调高或调低音量。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"静音播放器"}),"（",(0,n.jsx)(e.code,{children:"media_player__HassMediaPlayerMute"}),"）和",(0,n.jsx)(e.strong,{children:"取消静音播放器"}),"（",(0,n.jsx)(e.code,{children:"media_player__HassMediaPlayerUnmute"}),"）：静音和取消静音媒体播放器。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"搜索媒体"}),"（",(0,n.jsx)(e.code,{children:"media_player__search_media"}),"）和",(0,n.jsx)(e.strong,{children:"播放媒体"}),"（",(0,n.jsx)(e.code,{children:"media_player__play_media"}),"）：在媒体播放器中搜索音乐或其他媒体，并播放结果。这些 AI 工具只有在你公开的其中一个媒体播放器支持搜索和播放媒体时才会出现。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`吸尘器：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"启动吸尘器"}),"（",(0,n.jsx)(e.code,{children:"vacuum__HassVacuumStart"}),"）：启动吸尘器。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"吸尘器返回基站"}),"（",(0,n.jsx)(e.code,{children:"vacuum__HassVacuumReturnToBase"}),"）：让吸尘器返回其基站。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"清扫区域"}),"（",(0,n.jsx)(e.code,{children:"vacuum__HassVacuumCleanArea"}),"）：让吸尘器清扫一个区域。这只有在你将吸尘器的分区映射到区域后才有效。步骤请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/vacuum/index.html#mapping-your-vacuum-areas-to-home-assistant-areas",children:"将吸尘器区域映射到 Home Assistant 区域"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`割草机：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"开始割草"}),"（",(0,n.jsx)(e.code,{children:"lawn_mower__HassLawnMowerStartMowing"}),"）：启动割草机。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"割草机返回充电座"}),"（",(0,n.jsx)(e.code,{children:"lawn_mower__HassLawnMowerDock"}),"）：让割草机返回其充电座。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`待办事项列表：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取待办事项列表项"}),"（",(0,n.jsx)(e.code,{children:"todo__get_items"}),"）：返回待办事项列表中的项目。默认情况下，它只返回未完成的项目。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"添加待办事项列表项"}),"（",(0,n.jsx)(e.code,{children:"todo__HassListAddItem"}),"）：向待办事项列表添加一个项目。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"完成待办事项列表项"}),"（",(0,n.jsx)(e.code,{children:"todo__HassListCompleteItem"}),"）：将待办事项列表中的一个项目标记为已完成。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"移除待办事项列表项"}),"（",(0,n.jsx)(e.code,{children:"todo__HassListRemoveItem"}),"）：从待办事项列表中移除项目。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`日历：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取日历事件"}),"（",(0,n.jsx)(e.code,{children:"calendar__get_events"}),"）：返回日历中今天或未来 7 天的事件。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"来自你的脚本的-ai-工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#来自你的脚本的-ai-工具",children:"#"}),"来自你的脚本的 AI 工具"]}),`
`,(0,n.jsx)(e.p,{children:"你自己的脚本也可以成为 AI 工具："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["你公开的每个脚本都会成为它自己的 AI 工具。其 ID 以 ",(0,n.jsx)(e.code,{children:"script__"})," 开头，后跟脚本的 ID。该脚本也可以控制你没有公开的实体。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/exposing_scripts_to_llms/index.html",children:"向使用 AI 的对话代理公开脚本"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["每个",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/intent_script/index.html",children:"意图脚本"}),"都会成为它自己的 AI 工具。其 ID 以 ",(0,n.jsx)(e.code,{children:"intent_script__"})," 开头，后跟意图名称。在 ID 中，字母和数字以外的字符会变成下划线。如果意图脚本只适用于某些类型的实体，则只有在你公开了该类型的实体时它才会出现。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.h3,{id:"访问-ai-工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#访问-ai-工具",children:"#"}),"访问 AI 工具"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["只有管理员才能使用 Home Assistant 的 AI 工具。没有管理员账户的请求会失败。例如，来自 voice satellite 的请求会失败，来自非管理员用户的请求也会失败。这也会使该 对话代理 上的",(0,n.jsx)(e.strong,{children:"设备控制"}),"失效，因为该代理无法准备它的任何一组 AI 工具。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/integrations/cloud/index.html",children:"Home Assistant Link"})," 的 ",(0,n.jsx)(e.strong,{children:"Home Assistant Link"})," 对话代理无法使用 Home Assistant AI 工具。它始终使用",(0,n.jsx)(e.strong,{children:"设备控制"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"实体历史",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体历史",children:"#"}),"实体历史"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取历史"}),"返回的是统计数据，而不是单个状态变化。没有统计数据的 实体 对此工具而言没有历史记录。例如，开关没有统计数据，没有",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/sensor/index.html#state-class",children:"状态类别"}),"的传感器也没有。有关统计数据的运作方式，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/long-term-statistics/index.html",children:"长期统计数据"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"日志和凭据",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日志和凭据",children:"#"}),"日志和凭据"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 Home Assistant Container 安装以及其他没有 Supervisor 的安装中，",(0,n.jsx)(e.strong,{children:"获取日志"}),"需要 Home Assistant 日志文件。如果 Home Assistant 没有写入日志文件，则此工具不可用。例如，",(0,n.jsx)(e.code,{children:"HA_DISABLE_LOG_FILE"})," 环境变量会关闭日志文件。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"获取日志"}),"会遮蔽看起来像凭据的值，例如令牌、密码和 API 密钥。它无法识别所有凭据，因此日志中的其他机密信息仍可能到达 AI 提供商。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"计划命令",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计划命令",children:"#"}),"计划命令"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"你无法取消、暂停或更改已计划的命令。"}),`
`,(0,n.jsx)(e.li,{children:"如果 Home Assistant 在延迟结束前重启，该命令将不会运行。"}),`
`,(0,n.jsxs)(e.li,{children:["你听不到结果。如果命令失败，Home Assistant 会在",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/logs/index.html",children:"日志"}),"中写入一条警告。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"对话代理回答“Error preparing LLM API”"}),`
`,(0,n.jsxs)(e.h3,{id:"症状error-preparing-llm-api",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状error-preparing-llm-api",children:"#"}),'症状："Error preparing LLM API"']}),`
`,(0,n.jsx)(e.p,{children:'当你与 对话代理 对话时，它没有按你的要求执行，而是回答 "Error preparing LLM API"。'}),`
`,(0,n.jsxs)(e.h4,{id:"描述",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"对话代理无法准备它的 AI 工具 组。这种情况发生在以下情形中："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["对话代理拥有 Home Assistant AI 工具，而请求并非来自管理员。例如，请求来自 voice satellite，或来自非管理员用户。在这种情况下，此对话代理上的",(0,n.jsx)(e.strong,{children:"设备控制"}),"也无法工作。"]}),`
`,(0,n.jsx)(e.li,{children:"对话代理使用的某组 AI 工具已不存在。例如，你移除了添加它的 集成。"}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant AI 工具仅对管理员有效。你无法将它们提供给其他用户或语音卫星。如果语音卫星或非管理员用户使用此对话代理，请从中移除 Home Assistant AI 工具："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择你的 AI 集成。"]}),`
`,(0,n.jsxs)(e.li,{children:["在对话代理所在行，选择",(0,n.jsx)(e.strong,{children:"重新配置对话代理"}),` [mdi:cog-outline]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在某些集成中，此按钮名为 ",(0,n.jsx)(e.strong,{children:"Configure"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"AI tools"})," 下，清除 ",(0,n.jsx)(e.strong,{children:"Home Assistant"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["若要继续通过此对话代理控制你的设备，请确保已选中",(0,n.jsx)(e.strong,{children:"设备控制"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"提交"}),"。如果对话框显示更多选项，请再次选择",(0,n.jsx)(e.strong,{children:"提交"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：对话代理再次控制你的设备，对所有使用它的用户均如此。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["若要自己继续使用 Home Assistant AI 工具，请为它们设置一个单独的助手。具体步骤请参阅",(0,n.jsx)(e.a,{href:"#setting-up-a-separate-assistant-for-the-home-assistant-ai-tools",children:"为 Home Assistant AI 工具设置单独的助手"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果你移除了添加某组 AI 工具的集成，请按上文步骤 1 和 2 所述打开对话代理的设置。然后选择",(0,n.jsx)(e.strong,{children:"提交"}),"。如果对话框显示更多选项，请再次选择",(0,n.jsx)(e.strong,{children:"提交"}),"。设置中只显示仍然存在的 AI 工具组，因此保存设置会移除缺失的那组。"]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"获取历史：“No statistics are recorded for this ID”"}),`
`,(0,n.jsxs)(e.h3,{id:"症状对话代理无法告诉你实体的历史值",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状对话代理无法告诉你实体的历史值",children:"#"}),"症状：对话代理无法告诉你实体的历史值"]}),`
`,(0,n.jsxs)(e.p,{children:["你向 对话代理 询问某个 实体 的历史值，但它无法回答。在 Assist 对话框的",(0,n.jsx)(e.strong,{children:"显示详情"}),"下，",(0,n.jsx)(e.code,{children:"history__get_history"}),' 的结果显示 "No statistics are recorded for this ID."。']}),`
`,(0,n.jsxs)(e.h4,{id:"描述-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"获取历史"}),"只读取统计数据，而不是单个状态变化。只有当实体随时间测量某些内容时（例如温度传感器或电表），它才有统计数据。其他实体没有统计数据。例如，开关就没有。有关统计数据的运作方式，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/long-term-statistics/index.html",children:"长期统计数据"}),"。"]}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["若要自己查看实体的历史状态，请使用 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/history/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/history.svg",alt:"Open History in your Home Assistant instance."})})," 面板。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果该实体是应该有统计数据的传感器，请在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/developer_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/developer_statistics.svg",alt:"Open Settings > Tools > Statistics in your Home Assistant instance."})})," 下检查是否存在问题。有关如何修复，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#fixing-a-statistics-issue",children:"修复统计数据问题"}),"。"]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fllm.md"]={toc:[{id:"ai-工具集合",text:"AI 工具集合",depth:2},{id:"home-assistant-ai-工具能做什么",text:"Home Assistant AI 工具能做什么",depth:2},{id:"谁可以使用-home-assistant-ai-工具",text:"谁可以使用 Home Assistant AI 工具",depth:2},{id:"将-home-assistant-ai-工具添加到您的对话代理",text:"将 Home Assistant AI 工具添加到您的对话代理",depth:2},{id:"为-home-assistant-ai-工具设置单独的助手",text:"为 Home Assistant AI 工具设置单独的助手",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"home-assistant-ai-工具列表",text:"Home Assistant AI 工具列表",depth:3},{id:"通用-ai-工具",text:"通用 AI 工具",depth:4},{id:"集成-ai-工具",text:"集成 AI 工具",depth:4},{id:"区域楼层和标签-ai-工具",text:"区域、楼层和标签 AI 工具",depth:4},{id:"设备和实体-ai-工具",text:"设备和实体 AI 工具",depth:4},{id:"自动化脚本场景蓝图和跟踪的-ai-工具",text:"自动化、脚本、场景、蓝图和跟踪的 AI 工具",depth:4},{id:"系统-ai-工具",text:"系统 AI 工具",depth:4},{id:"历史和日志-ai-工具",text:"历史和日志 AI 工具",depth:4},{id:"能源-ai-工具",text:"能源 AI 工具",depth:4},{id:"设备控制-ai-工具列表",text:"设备控制 AI 工具列表",depth:3},{id:"通用-ai-工具-1",text:"通用 AI 工具",depth:4},{id:"语音计时器-ai-工具",text:"语音计时器 AI 工具",depth:4},{id:"按实体类型划分的-ai-工具",text:"按实体类型划分的 AI 工具",depth:4},{id:"来自你的脚本的-ai-工具",text:"来自你的脚本的 AI 工具",depth:4},{id:"已知限制",text:"已知限制",depth:2},{id:"访问-ai-工具",text:"访问 AI 工具",depth:3},{id:"实体历史",text:"实体历史",depth:3},{id:"日志和凭据",text:"日志和凭据",depth:3},{id:"计划命令",text:"计划命令",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"症状error-preparing-llm-api",text:'症状："Error preparing LLM API"',depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状对话代理无法告诉你实体的历史值",text:"症状：对话代理无法告诉你实体的历史值",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4}],title:"LLM",headingTitle:"LLM",frontmatter:{title:"LLM",ha_categories:["ai_voice.ai_models"],ha_release:2026.7,ha_domain:"llm",ha_integration_type:"system",ha_iot_class:"calculated",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"提供对话代理和 AI 应用用来读取信息、控制实体以及管理 Home Assistant 的 AI 工具。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"提供对话代理和 AI 应用用来读取信息、控制实体以及管理 Home Assistant 的 AI 工具。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:l})}}]);