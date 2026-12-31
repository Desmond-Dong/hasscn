"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["p5z"],{bvW(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l"),t=n.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"llamacpp",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#llamacpp",children:"#"}),"llama.cpp"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"llama.cpp"})," 集成 集成允许您使用实现了 OpenAI 兼容聊天补全 API 的本地或远程服务器，作为 Home Assistant 中的对话代理。"]}),`
`,(0,i.jsx)(s.p,{children:"此集成可让您连接运行在 llama.cpp、llama-cpp-python、vLLM、DeepSeek 或其他兼容 API 后端等服务器上的自托管模型。"}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
如果您使用的是 Ollama，建议优先使用官方的 `,(0,i.jsx)(s.a,{href:"/home-assistant/integrations/ollama/index.html",children:"Ollama"})," 集成。"]})}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
如果您使用的是 OpenRouter，建议优先使用官方的 `,(0,i.jsx)(s.a,{href:"/home-assistant/integrations/open_router/index.html",children:"OpenRouter"})," 集成。"]})}),`
`,(0,i.jsxs)(s.p,{children:["控制 Home Assistant 是通过向 AI 提供",(0,i.jsx)(s.strong,{children:"设备控制"}),"工具集来实现的。您可以在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open exposed entities page in your Home Assistant instance."})})," 中控制它可以访问哪些设备和实体。AI 可以为您提供设备信息并控制它们。"]}),`
`,(0,i.jsxs)(s.p,{children:["当您通过 assistant 助手与 llama.cpp 对话代理交谈时，Home Assistant 会首先检查您的",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/conversation/index.html",children:"句子触发器"}),"。如果其中之一匹配，则由句子触发器进行回答，对话代理不会收到该句子。当您直接调用对话代理时（例如使用 ",(0,i.jsx)(s.code,{children:"conversation.process"})," 动作），句子触发器不会运行。当您回答对话代理的后续问题时，它们也不会运行。"]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"此集成需要一个运行 OpenAI 兼容 API 的外部服务器。兼容服务器及其典型 URL 的标准示例包括："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"llama.cpp"}),"：运行在 ",(0,i.jsx)(s.code,{children:"http://localhost:8080/v1"})," 或您选择的其他端口上。详情请参阅 ",(0,i.jsx)(s.a,{href:"https://github.com/ggml-org/llama.cpp/tree/master#quick-start",rel:"noopener noreferrer",target:"_blank",children:"llama.cpp 快速入门指南"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"llama-cpp-python"}),"：运行在 ",(0,i.jsx)(s.code,{children:"http://localhost:8000/v1"})," 或您选择的其他端口上。详情请参阅 ",(0,i.jsx)(s.a,{href:"https://llama-cpp-python.readthedocs.io/en/latest/#installation",rel:"noopener noreferrer",target:"_blank",children:"llama-cpp-python 安装指南"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"vLLM"}),"：运行在 ",(0,i.jsx)(s.code,{children:"http://localhost:8000/v1"})," 或您选择的其他端口上。详情请参阅 ",(0,i.jsx)(s.a,{href:"https://docs.vllm.ai/en/latest/getting_started/installation/",rel:"noopener noreferrer",target:"_blank",children:"vLLM 安装指南"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"LM Studio"}),"：在 LM Studio 中启动服务器后，运行在 ",(0,i.jsx)(s.code,{children:"http://localhost:1234/v1"}),"。如果 Home Assistant 运行在另一台设备上，请在 LM Studio 中开启 ",(0,i.jsx)(s.strong,{children:"Serve on Local Network"}),"，并使用该计算机的 IP 地址代替 ",(0,i.jsx)(s.code,{children:"localhost"}),"。详情请参阅 ",(0,i.jsx)(s.a,{href:"https://lmstudio.ai/docs/developer/openai-compat",rel:"noopener noreferrer",target:"_blank",children:"LM Studio OpenAI 兼容性指南"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"DeepSeek"}),"：使用云端 API URL ",(0,i.jsx)(s.code,{children:"https://api.deepseek.com"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 llama.cpp service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=llama_cpp",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=llama_cpp",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"llama.cpp"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"URL"})}),"：您运行的 OpenAI 兼容服务器的基础 URL。例如，",(0,i.jsx)(s.code,{children:"http://localhost:8080/v1"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"API key"})}),"：连接到服务器时使用的 API 密钥。如果您的服务器不需要身份验证，则此项可选。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"连接建立后，系统将提示您选择要使用的聊天模型。"}),`
`,(0,i.jsxs)(s.h2,{id:"选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,i.jsx)(s.p,{children:"要为 llama.cpp 定义选项，请按照以下步骤操作："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"如果配置了多个 llama.cpp 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此服务的选项。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/screenshots/service-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,i.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"对话代理具有以下配置选项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Instructions"})}),"：关于 AI 应如何响应您的请求的指令。使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/index.html",children:"Home Assistant Templating"})," 编写。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"AI tools"})}),"：",(0,i.jsx)(s.strong,{children:"设备控制"}),"仅访问您",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"公开"}),"给语音助手的实体。",(0,i.jsx)(s.strong,{children:"Home Assistant"})," 可访问所有内容，且仅对管理员有效，不适用于语音卫星设备。详情请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:"AI 工具集"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Recommended model settings"})}),"：选择是否使用推荐的模型设置。如果启用，最大 token 数、温度和 top P 将使用默认值。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"如果您选择不使用推荐设置，则可以配置以下选项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Model"})}),"：用于文本生成的语言模型。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Maximum tokens to return in response"})}),"：AI 模型在完成提示时应生成的最大 token 数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Temperature"})}),"：决定模型在生成文本时应采用的创造性和冒险程度的值。温度越高，模型越有可能生成意想不到的结果；温度越低，结果则越具确定性。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Top P"})}),"：温度的替代方案，top P 决定模型在生成文本时应考虑的最可能的词语选择的比例。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"llama.cpp"})," 集成提供以下实体："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"对话代理"}),"：一个可以处理基于文本的查询、响应请求，并在配置后控制 Home Assistant 设备的对话代理"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsx)(s.p,{children:"此集成需要一个实现了 OpenAI 兼容聊天补全 API 的外部服务器。依赖于特定专有 API 属性的功能（例如计费或用量跟踪）不受支持。"}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"无法连接到服务器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法连接到服务器",children:"#"}),"无法连接到服务器"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状设置期间连接失败或超时",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置期间连接失败或超时",children:"#"}),"症状：设置期间连接失败或超时"]}),`
`,(0,i.jsx)(s.p,{children:"在配置集成时，您收到连接错误。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确认服务器正在运行，并且可以从 Home Assistant 主机访问。"}),`
`,(0,i.jsxs)(s.li,{children:["验证 URL 包含正确的协议（HTTP 或 HTTPS）、主机名、端口和路径（例如 ",(0,i.jsx)(s.code,{children:"/v1"}),"）。"]}),`
`,(0,i.jsx)(s.li,{children:"确保任何防火墙或网络设置不会阻止 Home Assistant 与服务器之间的连接。"}),`
`,(0,i.jsx)(s.li,{children:"如果需要身份验证，请验证 API 密钥是否正确。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fllama_cpp.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法连接到服务器",text:"无法连接到服务器",depth:3},{id:"症状设置期间连接失败或超时",text:"症状：设置期间连接失败或超时",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"llama.cpp",headingTitle:"llama.cpp",frontmatter:{title:"llama.cpp",ha_release:2026.8,ha_domain:"llama_cpp",related:[{docs:"/voice_control/voice_remote_expose_devices/"},{title:"向语音助手公开实体"},{docs:"/voice_control/assist_create_open_ai_personality/"},{title:"创建 AI 个性"}],ha_integration_type:"service",ha_category:["AI models"],ha_iot_class:"Local Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@allenporter"],ha_platforms:["conversation"],description:"关于如何将 llama.cpp（及其他 OpenAI 兼容服务器）集成为对话代理的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 llama.cpp（及其他 OpenAI 兼容服务器）集成为对话代理的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);