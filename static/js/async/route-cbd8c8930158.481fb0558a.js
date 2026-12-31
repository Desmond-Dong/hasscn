"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vpu"],{r3(e,s,t){t.N(s);var r=t.r("X1"),n=t.r("l"),i=t.r("A");function o(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"model-context-protocol-client",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#model-context-protocol-client",children:"#"}),"Model Context Protocol Client"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Model Context Protocol Client"})," 集成 集成可将您选择的 MCP 服务器中的 AI 工具 添加到 Home Assistant。使用 AI 的 对话代理 随后即可使用这些 AI 工具。例如，您可以连接您已经在使用的服务的 MCP 服务器，例如项目跟踪器或笔记应用，然后向 Assist 询问相关信息。您还可以连接到能让 Assist 在对话之间记住信息，或以 Home Assistant 自身无法实现的方式搜索网络的 MCP 服务器。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://modelcontextprotocol.io",rel:"noopener noreferrer",target:"_blank",children:"Model Context Protocol"}),"（",(0,r.jsx)(s.abbr,{title:"Model Context Protocol",children:"MCP"}),"）是一项开放标准，允许 AI 软件使用来自其他服务的工具和信息。通过此集成，Home Assistant 充当 MCP ",(0,r.jsx)(s.em,{children:"客户端"}),"。它连接到 MCP 服务器，并将该服务器的工具作为 AI 工具传递给您的对话代理。"]}),`
`,(0,r.jsxs)(i.P,{type:"tip",title:"Tip",children:[(0,r.jsx)(s.p,{children:`
Home Assistant 有两个 MCP 集成，它们的工作方向相反：`}),(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Model Context Protocol Client"}),"（本页）：您的 Home Assistant 对话代理使用来自其他服务的 AI 工具。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/integrations/mcp_server/index.html",children:(0,r.jsx)(s.strong,{children:"Model Context Protocol"})}),"：由 AI app（例如 Claude 或 ChatGPT）控制 Home Assistant。"]}),`
`]}),(0,r.jsxs)(s.p,{children:["如果您想与 Claude 或 ChatGPT 对话并让它打开您的灯，您需要 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/mcp_server/index.html",children:"Model Context Protocol"})," 集成。"]})]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Home Assistant 中使用 AI 且能够使用 AI 工具的对话代理。例如 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/anthropic/index.html",children:"Anthropic"}),"、",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/google_generative_ai_conversation/index.html",children:"Google Gemini"}),"、",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/ollama/index.html",children:"Ollama"})," 或 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/openai_conversation/index.html",children:"OpenAI"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["Home Assistant 可以通过网络访问的 ",(0,r.jsx)(s.a,{href:"https://modelcontextprotocol.io/examples",rel:"noopener noreferrer",target:"_blank",children:"MCP 服务器"})," 的 URL。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果您的 MCP 服务器仅使用 ",(0,r.jsx)(s.abbr,{title:"Standard input/output",children:(0,r.jsx)(s.em,{children:"stdio"})})," 在本地运行，您还需要一个 MCP 代理（例如 ",(0,r.jsx)(s.a,{href:"https://github.com/sparfenyuk/mcp-proxy",rel:"noopener noreferrer",target:"_blank",children:"mcp-proxy"}),"）来使其可通过网络访问。"]}),`
`,(0,r.jsx)(s.li,{children:"如果您的 MCP 服务器要求登录，则需要来自提供该 MCP 服务器的服务的 OAuth 客户端 ID 和客户端密钥。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Model Context Protocol Client integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mcp",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mcp",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Model Context Protocol Client"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["如果您在 Home Assistant 中安装的应用提供了 MCP 服务器，Home Assistant 可以自动发现它。该 MCP 服务器随后会显示在 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 的 ",(0,r.jsx)(s.strong,{children:"Discovered"})," 下方，您只需确认即可。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,r.jsx)(s.p,{children:"该集成提供以下配置选项："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"URL"})}),"：MCP 服务器的 URL。Streamable HTTP 和 Server-Sent Events (SSE) 端点均可使用，例如 ",(0,r.jsx)(s.code,{children:"http://example.local:8000/mcp"})," 或 ",(0,r.jsx)(s.code,{children:"http://example.local:8000/sse"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"登录-mcp-服务器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#登录-mcp-服务器",children:"#"}),"登录 MCP 服务器"]}),`
`,(0,r.jsxs)(s.p,{children:["如果 MCP 服务器要求您登录，Home Assistant 会在您输入 URL 后检测到这一点。首次使用时，它会要求您提供 MCP 服务器的 OAuth ",(0,r.jsx)(s.strong,{children:"Client ID"})," 和 ",(0,r.jsx)(s.strong,{children:"Client Secret"}),"，并将其存储为",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据（Application Credentials）"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"如果您之前为某个 MCP 服务器输入过 OAuth 凭据，Home Assistant 会改为询问您希望如何登录："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Set up new credentials"}),"：为 MCP 服务器输入新的 OAuth ",(0,r.jsx)(s.strong,{children:"Client ID"})," 和 ",(0,r.jsx)(s.strong,{children:"Client Secret"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Use existing credentials"}),"：重复使用您之前输入的 OAuth 凭据。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"之后，您登录提供该 MCP 服务器的服务，并授予 Home Assistant 访问权限。"}),`
`,(0,r.jsxs)(s.h2,{id:"在对话代理中使用-mcp-工具",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在对话代理中使用-mcp-工具",children:"#"}),"在对话代理中使用 MCP 工具"]}),`
`,(0,r.jsx)(s.p,{children:"添加集成后，在您允许之前，您的对话代理不会使用新的 AI 工具。"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择您的对话代理的集成，例如 ",(0,r.jsx)(s.strong,{children:"OpenAI"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"在对话代理旁边，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"AI tools"})," 下方，选择 MCP 服务器的 AI 工具集。它会列在 MCP 服务器的名称下。您也可以保持 ",(0,r.jsx)(s.strong,{children:"Device control"})," 处于选中状态，以便对话代理仍能控制您的家。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Submit"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"下次您与此对话代理对话时，它就可以使用来自 MCP 服务器的 AI 工具了。"}),`
`,(0,r.jsxs)(s.h2,{id:"工作原理",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#工作原理",children:"#"}),"工作原理"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 充当您指定的 MCP 服务器的客户端。它连接到 MCP 服务器并请求其提供的工具列表。这些工具随后会作为 AI 工具提供给 Home Assistant 对话代理，其方式与 ",(0,r.jsx)(s.strong,{children:"Device control"})," 工具集中的 AI 工具相同。有关该协议的更多详细信息，请参阅 ",(0,r.jsx)(s.a,{href:"https://modelcontextprotocol.io/introduction#general-architecture",rel:"noopener noreferrer",target:"_blank",children:"Model Context Protocol 介绍"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 通过网络连接到 MCP 服务器。它首先尝试 ",(0,r.jsx)(s.a,{href:"https://modelcontextprotocol.io/docs/concepts/transports#streamable-http",rel:"noopener noreferrer",target:"_blank",children:"Streamable HTTP 传输"}),"。如果 MCP 服务器不支持，Home Assistant 会改用 ",(0,r.jsx)(s.a,{href:"https://modelcontextprotocol.io/docs/concepts/transports#server-sent-events-sse",rel:"noopener noreferrer",target:"_blank",children:"Server-Sent Events (SSE) 传输"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["许多 MCP 服务器被设计为本地命令行工具，由您计算机上的 AI 软件使用 ",(0,r.jsx)(s.a,{href:"https://modelcontextprotocol.io/docs/concepts/transports#standard-input-output-stdio",rel:"noopener noreferrer",target:"_blank",children:"stdio"})," 传输直接启动。Home Assistant 无法自行启动这些服务器。请使用 MCP 代理（例如 ",(0,r.jsx)(s.a,{href:"https://github.com/sparfenyuk/mcp-proxy",rel:"noopener noreferrer",target:"_blank",children:"mcp-proxy"}),"）来运行服务器，并使其可通过网络供 Home Assistant 访问。"]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(s.h3,{id:"工具",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#工具",children:"#"}),"工具"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://modelcontextprotocol.io/docs/concepts/tools",rel:"noopener noreferrer",target:"_blank",children:"MCP Tools"})," 允许对话代理执行操作或查询信息。MCP 服务器的工具会成为您允许使用它们的对话代理的 AI 工具。"]}),`
`,(0,r.jsxs)(s.h3,{id:"授权",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#授权",children:"#"}),"授权"]}),`
`,(0,r.jsxs)(s.p,{children:["Model Context Protocol 支持 OAuth，因此您可以授予 Home Assistant 访问需要登录的 MCP 服务器的权限。Home Assistant 会将 MCP 服务器的 OAuth 客户端 ID 和客户端密钥存储为",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据（Application Credentials）"}),"。有关设置步骤，请参阅",(0,r.jsx)(s.a,{href:"#signing-in-to-the-mcp-server",children:"登录 MCP 服务器"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 每 30 分钟检查一次 MCP 服务器的可用工具列表。"}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsx)(s.p,{children:"Model Context Protocol Client 集成仅支持 MCP 工具。它不支持以下 MCP 功能："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Prompts（提示）"}),`
`,(0,r.jsx)(s.li,{children:"Resources（资源）"}),`
`,(0,r.jsx)(s.li,{children:"Sampling（采样）"}),`
`,(0,r.jsx)(s.li,{children:"Notifications（通知）"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"mcp-服务器不支持所需的能力",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mcp-服务器不支持所需的能力",children:"#"}),"MCP 服务器不支持所需的能力"]}),`
`,(0,r.jsxs)(s.h4,{id:"症状the-mcp-server-does-not-support-a-required-capability-tools",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状the-mcp-server-does-not-support-a-required-capability-tools",children:"#"}),'症状："The MCP server does not support a required capability (Tools)"']}),`
`,(0,r.jsx)(s.p,{children:"添加集成时，设置因该消息而停止。"}),`
`,(0,r.jsxs)(s.h5,{id:"解决方法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 仅适用于提供工具的 MCP 服务器。请查看 MCP 服务器的文档，确保它提供工具，并且 URL 指向该服务器的 MCP 端点。"}),`
`,(0,r.jsxs)(s.h3,{id:"mcp-常规故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mcp-常规故障排除",children:"#"}),"MCP 常规故障排除"]}),`
`,(0,r.jsxs)(s.p,{children:["有关调试 MCP 的一般提示，请参阅 ",(0,r.jsx)(s.a,{href:"https://modelcontextprotocol.io/docs/tools/debugging",rel:"noopener noreferrer",target:"_blank",children:"Model Context Protocol: Debugging"}),"。如果您正在开发自己的 MCP 服务器但它无法与 Home Assistant 配合使用，请使用 ",(0,r.jsx)(s.a,{href:"https://github.com/modelcontextprotocol/inspector",rel:"noopener noreferrer",target:"_blank",children:"MCP Inspector"})," 验证您的 MCP 服务器是否正常工作。"]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成可以按照以下步骤移除："}),`
`,(0,r.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"设备"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集线器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"服务"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["要确认，请选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(s.strong,{children:"移除"}),"或",(0,r.jsx)(s.strong,{children:"保留"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(o,{...e})}):o(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmcp.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"登录-mcp-服务器",text:"登录 MCP 服务器",depth:3},{id:"在对话代理中使用-mcp-工具",text:"在对话代理中使用 MCP 工具",depth:2},{id:"工作原理",text:"工作原理",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"工具",text:"工具",depth:3},{id:"授权",text:"授权",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"mcp-服务器不支持所需的能力",text:"MCP 服务器不支持所需的能力",depth:3},{id:"症状the-mcp-server-does-not-support-a-required-capability-tools",text:'症状："The MCP server does not support a required capability (Tools)"',depth:4},{id:"mcp-常规故障排除",text:"MCP 常规故障排除",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Model Context Protocol Client",headingTitle:"Model Context Protocol Client",frontmatter:{title:"Model Context Protocol Client",ha_release:2025.2,ha_domain:"mcp",related:[{docs:"/integrations/conversation/"},{title:"Conversation"},{docs:"/integrations/mcp_server/"},{title:"Model Context Protocol"}],ha_category:["AI models"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@allenporter"],ha_platforms:["diagnostics"],description:"关于如何将 Model Context Protocol (MCP) 服务器中的 AI 工具添加到使用 AI 的 Home Assistant 对话代理的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 Model Context Protocol (MCP) 服务器中的 AI 工具添加到使用 AI 的 Home Assistant 对话代理的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:a})}}]);