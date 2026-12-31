"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8kq"],{ZXo(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function l(s){let e={a:"a",abbr:"abbr",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"model-context-protocol",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#model-context-protocol",children:"#"}),"Model Context Protocol"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Model Context Protocol"}),"（",(0,n.jsx)(e.abbr,{title:"Model Context Protocol",children:"MCP"}),"）集成让您可以将 AI app（例如 ChatGPT 或 Claude）连接到 Home Assistant。之后，AI 应用就可以控制您的设备并查看您家中的当前状态。"]}),`
`,(0,n.jsxs)(e.p,{children:["使用此集成时，Home Assistant 是 MCP ",(0,n.jsx)(e.em,{children:"服务器"}),"。它向 AI 应用提供其 AI 工具。AI 工具按组划分。除非您更改设置，否则 AI 应用可以使用所有组的 AI 工具。Home Assistant 内置了两组 AI 工具："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设备控制"}),"：读取并控制您在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open 已公开实体页面 in your Home Assistant instance."})})," 上公开给语音助手的 实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Home Assistant"}),"：查看并管理 Home Assistant 本身。它可以读取所有实体、日志和历史记录，以及您的自动化、脚本和场景。它可以执行任何动作。它还可以添加和更改集成、整理您的区域、楼层、标签、设备和实体、更改您的能源设置，以及修复修复问题。完整列表请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/llm/index.html#list-of-home-assistant-ai-tools",children:"Home Assistant AI 工具列表"}),"。只有管理员可以使用它。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["集成可以添加更多组的 AI 工具。例如，",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/knx/index.html",children:"KNX"})," 会添加一个 ",(0,n.jsx)(e.strong,{children:"KNX"})," 组。"]}),`
`,(0,n.jsxs)(e.p,{children:["要选择 AI 应用可以使用哪些组的 AI 工具，请参阅",(0,n.jsx)(e.a,{href:"#configuration-options",children:"配置选项"}),"。"]}),`
`,(0,n.jsxs)(t.P,{type:"tip",title:"Tip",children:[(0,n.jsx)(e.p,{children:`
Home Assistant 有两个 MCP 集成，它们的工作方向相反：`}),(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Model Context Protocol"}),"（本页）：AI 应用（例如 Claude 或 ChatGPT）控制 Home Assistant。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/integrations/mcp/index.html",children:(0,n.jsx)(e.strong,{children:"Model Context Protocol 客户端"})}),"：您的 Home Assistant 对话代理使用来自其他服务的 AI 工具。"]}),`
`]}),(0,n.jsxs)(e.p,{children:["如果您希望 Home Assistant 的 对话代理 使用来自其他服务（例如网页搜索）的 AI 工具，您需要 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/mcp/index.html",children:"Model Context Protocol 客户端"}),"集成。"]})]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`您的 MCP 服务器 URL。获取方法：
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_ai/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_ai.svg",alt:"Open 设置 > 系统 > AI in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 ",(0,n.jsx)(e.strong,{children:"Model Context Protocol"})," 卡片显示 ",(0,n.jsx)(e.strong,{children:"启用"})," 按钮，请选择它。"]}),`
`,(0,n.jsxs)(e.li,{children:["在您想使用的 URL 旁边，选择 ",(0,n.jsx)(e.strong,{children:"复制 URL"}),` [mdi:content-copy]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"主 URL"})," 公开您在",(0,n.jsx)(e.a,{href:"#configuration-options",children:"配置选项"}),"中选择的 AI 工具 组。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"单独 URL"})," 下，每组 AI 工具都有自己的 URL。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"一个支持 MCP 服务器的 AI app。"}),`
`,(0,n.jsxs)(e.li,{children:["如果 AI 应用在云端运行，例如您通过网站使用它，那么您的 Home Assistant 实例必须可以从互联网访问。请使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/cloud/index.html",children:"Home Assistant Link"})," 或其他",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/remote/index.html",children:"远程访问"}),"方法。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["有关详细的配置说明，请参阅",(0,n.jsx)(e.a,{href:"#client-configuration",children:"客户端配置"}),"部分。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Model Context Protocol service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mcp_server",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mcp_server",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Model Context Protocol"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["设置集成时，主 URL 会公开所有 AI 工具 组，并且需要管理员账户。要更改此设置，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_ai/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_ai.svg",alt:"Open 设置 > 系统 > AI in your Home Assistant instance."})}),"，在 ",(0,n.jsx)(e.strong,{children:"主 URL"})," 旁边选择 ",(0,n.jsx)(e.strong,{children:"配置"})," [mdi:cog]。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,n.jsxs)(e.p,{children:["该集成提供以下配置选项。它们仅适用于主 URL（",(0,n.jsx)(e.code,{children:"/api/mcp"}),"），即在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_ai/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_ai.svg",alt:"Open 设置 > 系统 > AI in your Home Assistant instance."})})," 中显示为 ",(0,n.jsx)(e.strong,{children:"主 URL"})," 的那个。"]}),`
`,(0,n.jsxs)(e.p,{children:["每组 AI 工具 也有自己的 URL，列在 ",(0,n.jsx)(e.strong,{children:"单独 URL"})," 下。例如，",(0,n.jsx)(e.code,{children:"/api/mcp/assist"})," 只公开 ",(0,n.jsx)(e.strong,{children:"设备控制"}),"。这些 URL 会忽略以下选项。它们永远不会是只读的，并且除 ",(0,n.jsx)(e.strong,{children:"设备控制"})," URL 外，所有 URL 都需要管理员账户。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"公开所有 AI 工具"})}),"：如果主 URL 公开每一组 AI 工具，包括集成稍后添加的 AI 工具组。此选项默认开启。如果您在此选项出现之前就设置了集成，它将保持关闭，以便您的客户端保留您选择的 AI 工具组。关闭它可以选择单独的 AI 工具组。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"AI 工具"})}),"：当 ",(0,n.jsx)(e.strong,{children:"公开所有 AI 工具"})," 关闭时，主 URL 公开的 AI 工具组。",(0,n.jsx)(e.strong,{children:"设备控制"})," 只访问您",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"公开"}),"给语音助手的实体。",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 访问所有内容，并且需要管理员账户。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"需要管理员账户"})}),"：是否只有管理员账户可以使用主 URL。此选项默认开启。如果您在此选项出现之前就设置了集成，它将保持关闭，以便您的客户端继续正常工作。当主 URL 公开 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 时（例如在 ",(0,n.jsx)(e.strong,{children:"公开所有 AI 工具"})," 的情况下），始终需要管理员账户。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"只读"})}),"：主 URL 是否只公开被标记为不进行任何更改的 AI 工具，例如获取您家中的当前状态。例如，它会排除 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 组中的 ",(0,n.jsx)(e.strong,{children:"调用动作"})," 和 ",(0,n.jsx)(e.strong,{children:"重新加载配置项"}),"，以及 ",(0,n.jsx)(e.strong,{children:"设备控制"})," 中控制您设备的 AI 工具。此选项默认关闭。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"客户端配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#客户端配置",children:"#"}),"客户端配置"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 实现了标准的 Model Context Protocol，包括带 ",(0,n.jsx)(e.abbr,{title:"Proof Key for Code Exchange",children:"PKCE"})," 的 OAuth 2.0。它支持 ",(0,n.jsx)(e.a,{href:"https://datatracker.ietf.org/doc/draft-ietf-oauth-client-id-metadata-document/",rel:"noopener noreferrer",target:"_blank",children:"OAuth Client ID Metadata Documents"}),"，因此 AI apps 会自动设置客户端 ID 和回调 URL。"]}),`
`,(0,n.jsxs)(e.h3,{id:"示例claude",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例claude",children:"#"}),"示例：Claude"]}),`
`,(0,n.jsxs)(e.p,{children:["开始之前，请按照",(0,n.jsx)(e.a,{href:"#prerequisites",children:"前提条件"}),"中的说明复制您的 MCP 服务器 URL。"]}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
Claude 从云端连接到您的 MCP 服务器，即使您使用 Claude Desktop 也是如此。您的 Home Assistant 实例必须可以从互联网访问。`})}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"打开添加连接器的表单："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 claude.ai 上，前往 ",(0,n.jsx)(e.a,{href:"https://claude.ai/new#customize/connectors/yours",rel:"noopener noreferrer",target:"_blank",children:"Claude 连接器页面"}),"。在右上角，选择 ",(0,n.jsx)(e.strong,{children:"添加"})," > ",(0,n.jsx)(e.strong,{children:"添加自定义连接器"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 Claude Desktop 中，前往 ",(0,n.jsx)(e.strong,{children:"设置"})," > ",(0,n.jsx)(e.strong,{children:"连接器"}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"添加"})," > ",(0,n.jsx)(e.strong,{children:"添加自定义连接器"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"输入以下详细信息："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"名称"}),"：",(0,n.jsx)(e.code,{children:"Home Assistant"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"MCP 服务器 URL"}),"：粘贴您的 MCP 服务器 URL。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择 ",(0,n.jsx)(e.strong,{children:"添加"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"Claude 会验证 MCP 服务器并显示一个对话框。输入以下详细信息："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"身份验证"}),"：选择 ",(0,n.jsx)(e.strong,{children:"立即登录"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"OAuth 客户端"}),"：选择 ",(0,n.jsx)(e.strong,{children:"使用 Claude 的公开身份"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择 ",(0,n.jsx)(e.strong,{children:"添加"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在您的新连接器页面上，选择 ",(0,n.jsx)(e.strong,{children:"连接"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"登录到您的 Home Assistant 实例。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：现在您可以在与 Claude 聊天时启用来自 Home Assistant 的 AI 工具。这让您可以像使用 Assist 一样控制 Home Assistant。Claude 在使用 AI 工具之前会征求您的许可，除非您选择始终允许。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/mcp_server/claude-todo-list-control.png",alt:"Claude Desktop 向 Home Assistant 待办事项列表添加项目的截图"})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"示例chatgpt",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例chatgpt",children:"#"}),"示例：ChatGPT"]}),`
`,(0,n.jsxs)(e.p,{children:["开始之前，请按照",(0,n.jsx)(e.a,{href:"#prerequisites",children:"前提条件"}),"中的说明复制您的 MCP 服务器 URL。"]}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
如果您在 chatgpt.com 上使用 ChatGPT，您的 Home Assistant 实例必须可以从互联网访问。`})}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`打开添加 MCP 服务器的表单：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 chatgpt.com 上，前往 ",(0,n.jsx)(e.a,{href:"https://chatgpt.com/plugins",rel:"noopener noreferrer",target:"_blank",children:"ChatGPT 插件页面"}),"。在右上角，选择 ",(0,n.jsx)(e.strong,{children:"添加"})," > ",(0,n.jsx)(e.strong,{children:"添加自定义 MCP 服务器"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ChatGPT Desktop 中，前往 ",(0,n.jsx)(e.strong,{children:"设置"})," > ",(0,n.jsx)(e.strong,{children:"插件"}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"添加"})," > ",(0,n.jsx)(e.strong,{children:"添加 MCP 服务器"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`输入以下详细信息：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"名称"}),"：",(0,n.jsx)(e.code,{children:"Home Assistant"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"连接"}),"：粘贴您的 MCP 服务器 URL。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"身份验证"}),"：选择 ",(0,n.jsx)(e.strong,{children:"OAuth"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"我理解并想继续"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"创建为插件"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["ChatGPT 会提示 ",(0,n.jsx)(e.strong,{children:"连接 Home Assistant"}),"。选择 ",(0,n.jsx)(e.strong,{children:"继续前往 Home Assistant"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"登录到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"示例claude-code",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例claude-code",children:"#"}),"示例：Claude Code"]}),`
`,(0,n.jsxs)(e.p,{children:["Claude Code 仅通过 HTTPS 连接到 MCP 服务器。请使用您的可远程访问的 Home Assistant 实例的 MCP 服务器 URL，如",(0,n.jsx)(e.a,{href:"#prerequisites",children:"前提条件"}),"中所述。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["安装 ",(0,n.jsx)(e.a,{href:"https://claude.com/product/claude-code",rel:"noopener noreferrer",target:"_blank",children:"Claude Code"})," 并登录。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在您的终端中，运行以下命令。将 ",(0,n.jsx)(e.code,{children:"<your_mcp_server_url>"})," 替换为您的 MCP 服务器 URL。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"claude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mcp"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --transport"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" http"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" home-assistant"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"your_mcp_server_ur"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"l"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]})})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"运行以下命令："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"claude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mcp"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" login"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" home-assistant"})]})})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"在您的网页浏览器中，登录到您的 Home Assistant 实例。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：在 Claude Code 中，运行 ",(0,n.jsx)(e.code,{children:"/mcp"})," 并选择 ",(0,n.jsx)(e.code,{children:"home-assistant"})," 以查看已连接的服务器及其可用的 AI 工具。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"示例codex",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例codex",children:"#"}),"示例：Codex"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["安装 ",(0,n.jsx)(e.a,{href:"https://developers.openai.com/codex/cli/",rel:"noopener noreferrer",target:"_blank",children:"Codex"})," 并登录。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在您的终端中，运行以下命令。将 ",(0,n.jsx)(e.code,{children:"<your_mcp_server_url>"})," 替换为您的 MCP 服务器 URL，例如 ",(0,n.jsx)(e.code,{children:"http://homeassistant.local:8123/api/mcp"}),"。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"codex"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mcp"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" homeassistant"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --url"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"your_mcp_server_ur"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"l"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]})})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"Codex 会在您的网页浏览器中打开您的 Home Assistant 实例。登录到您的 Home Assistant 实例。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"示例opencode",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例opencode",children:"#"}),"示例：OpenCode"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["安装 ",(0,n.jsx)(e.a,{href:"https://opencode.ai",rel:"noopener noreferrer",target:"_blank",children:"OpenCode"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在您的终端中，运行以下命令。将 ",(0,n.jsx)(e.code,{children:"<your_mcp_server_url>"})," 替换为您的 MCP 服务器 URL。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"opencode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mcp"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" home-assistant"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --url"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"your_mcp_server_ur"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"l"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]})})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"运行以下命令："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"opencode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mcp"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" auth"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" home-assistant"})]})})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"在您的网页浏览器中，登录到您的 Home Assistant 实例。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(e.h3,{id:"工具",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#工具",children:"#"}),"工具"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 将其 AI 工具 作为 ",(0,n.jsx)(e.a,{href:"https://modelcontextprotocol.io/docs/concepts/tools",rel:"noopener noreferrer",target:"_blank",children:"MCP 工具"}),"提供。AI app 可以使用这些 AI 工具来读取信息并控制 Home Assistant。每个 URL 只公开其 AI 工具组中的 AI 工具。",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 组中的 AI 工具请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/llm/index.html#list-of-home-assistant-ai-tools",children:"Home Assistant AI 工具列表"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"提示",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提示",children:"#"}),"提示"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 提供一个默认的 ",(0,n.jsx)(e.a,{href:"https://modelcontextprotocol.io/docs/concepts/prompts",rel:"noopener noreferrer",target:"_blank",children:"MCP 提示"}),"。它告诉 AI app 如何使用 AI 工具。它包含该 URL 公开的 AI 工具组的说明。"]}),`
`,(0,n.jsxs)(e.h3,{id:"资源",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#资源",children:"#"}),"资源"]}),`
`,(0,n.jsxs)(e.p,{children:["当 URL 公开 ",(0,n.jsx)(e.strong,{children:"设备控制"})," 时，Home Assistant 还提供一个名为 ",(0,n.jsx)(e.code,{children:"homeassistant://assist/context-snapshot"})," 的只读 ",(0,n.jsx)(e.a,{href:"https://modelcontextprotocol.io/docs/concepts/resources",rel:"noopener noreferrer",target:"_blank",children:"MCP 资源"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["此资源返回您公开的 实体 当前状态的纯文本快照。它与 ",(0,n.jsx)(e.strong,{children:"获取实时上下文"})," AI tool（",(0,n.jsx)(e.code,{children:"homeassistant__GetLiveContext"}),"）的输出一致。当静态快照就足够时，它很有用。例如，您可以用它来检查 AI app 看到了什么。没有 ",(0,n.jsx)(e.strong,{children:"设备控制"})," 时，此资源不可用。"]}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant Model Context Protocol 集成目前仅支持 MCP 功能的一个子集："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"提示"}),"：支持"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"工具"}),"：支持"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"资源"}),"：支持（仅限 ",(0,n.jsx)(e.strong,{children:"设备控制"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"采样"}),"：不支持"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"通知"}),"：不支持"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.h3,{id:"反复出现-oauth-失败",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#反复出现-oauth-失败",children:"#"}),"反复出现 OAuth 失败"]}),`
`,(0,n.jsxs)(e.h4,{id:"症状多次登录尝试失败后无法访问-home-assistant",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状多次登录尝试失败后无法访问-home-assistant",children:"#"}),"症状：多次登录尝试失败后无法访问 Home Assistant"]}),`
`,(0,n.jsx)(e.p,{children:"如果在 OAuth 设置流程中身份验证一直失败，最可能的原因是一个或多个 OAuth 详细信息不正确，例如客户端 ID 或 Home Assistant URL。"}),`
`,(0,n.jsxs)(e.h5,{id:"解决方法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`检查客户端中的 OAuth 配置并验证详细信息：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["确保 ",(0,n.jsx)(e.strong,{children:"客户端 ID"})," 是 AI app 的基础 URL（例如 Claude 使用 ",(0,n.jsx)(e.code,{children:"https://claude.ai"}),"，ChatGPT 使用 ",(0,n.jsx)(e.code,{children:"https://chatgpt.com"}),"），而绝不是您的 Home Assistant 实例 URL。IndieAuth 会验证重定向 URI 与客户端 ID 共享相同的协议和域名；将客户端 ID 设置为您的 Home Assistant 实例会导致授权流程失败。"]}),`
`,(0,n.jsx)(e.li,{children:"Home Assistant 不使用客户端密钥。如果客户端应用程序要求填写该字段，请输入任意文本；如果它是可选的，请留空。"}),`
`,(0,n.jsxs)(e.li,{children:["确保用于访问 Home Assistant 的 URL 与 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})})," 中配置的 ",(0,n.jsx)(e.strong,{children:"内部 URL"})," 或 ",(0,n.jsx)(e.strong,{children:"外部 URL"})," 相匹配。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果您在 Home Assistant 中明确启用了 IP 封禁，并且反复失败的登录尝试导致了封禁，请检查 Home Assistant 配置目录中的 ",(0,n.jsx)(e.code,{children:"ip_bans.yaml"})," 文件。如果您的计算机 IP 地址或客户端的 IP 地址列在其中，请将其删除，重启 Home Assistant，然后再次尝试进行身份验证。"]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"症状oauth-发现失败或授权服务器元数据被拒绝",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状oauth-发现失败或授权服务器元数据被拒绝",children:"#"}),"症状：OAuth 发现失败或授权服务器元数据被拒绝"]}),`
`,(0,n.jsxs)(e.p,{children:["当通过隧道、反向代理或自定义域名连接外部客户端（例如 ChatGPT 或 Claude）时，客户端无法完成 OAuth 发现，或者拒绝元数据并报出与 ",(0,n.jsx)(e.code,{children:"issuer"})," 或注册端点相关的错误。"]}),`
`,(0,n.jsxs)(e.h5,{id:"描述",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"这可能由两个原因导致："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"主机名或代理不匹配"}),"：Home Assistant 会根据其配置的内部和外部 URL 检查传入的请求。如果 AI app 使用的主机名与配置的 URL 不匹配，或者反向代理头（",(0,n.jsx)(e.code,{children:"X-Forwarded-Host"}),"、",(0,n.jsx)(e.code,{children:"X-Forwarded-Proto"}),"）缺失或不匹配，Home Assistant 将无法解析 ",(0,n.jsx)(e.code,{children:"/.well-known/oauth-authorization-server"})," 中的 ",(0,n.jsx)(e.code,{children:"issuer"})," 并返回相对路径。符合规范的 OAuth 客户端会拒绝此元数据，因为 RFC 8414 要求 ",(0,n.jsx)(e.code,{children:"issuer"})," 与用于发现它的 URL 相匹配。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不支持动态客户端注册（RFC 7591）"}),"：Home Assistant 使用 ",(0,n.jsx)(e.code,{children:"draft-ietf-oauth-client-id-metadata-document"})," 标准（",(0,n.jsx)(e.code,{children:"client_id_metadata_document_supported: true"}),"），而不是 RFC 7591 动态客户端注册。严格要求 RFC 7591 动态客户端注册的 AI 应用无法自动注册。"]}),`
`]}),`
`,(0,n.jsxs)(e.h5,{id:"解决方法-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})}),"，确保 ",(0,n.jsx)(e.strong,{children:"外部 URL"}),"（或 ",(0,n.jsx)(e.strong,{children:"内部 URL"}),"）与 AI 应用访问 Home Assistant 时使用的确切主机名和协议相匹配。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果使用反向代理或隧道（例如 Cloudflare Tunnel），请确保 Home Assistant 已配置为信任来自代理的转发头。有关配置 ",(0,n.jsx)(e.strong,{children:"信任 X-Forwarded-For"})," 和 ",(0,n.jsx)(e.strong,{children:"受信任的代理"})," 的详细信息，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/http/index.html#reverse-proxies",children:"HTTP 集成文档中的反向代理"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"如果 AI 应用支持手动 OAuth 配置（例如 ChatGPT 的用户自定义 OAuth 客户端），请手动输入授权和令牌端点，而不是依赖自动发现。"}),`
`,(0,n.jsxs)(e.li,{children:["使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/cloud/index.html",children:"Home Assistant Link"}),"（",(0,n.jsx)(e.code,{children:"https://<your-id>.ui.nabu.casa"}),"）可以避免反向代理和隧道配置的陷阱，因为它会自动处理规范主机名和 SSL 终止。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成可以通过以下步骤移除："}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmcp_server.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"客户端配置",text:"客户端配置",depth:2},{id:"示例claude",text:"示例：Claude",depth:3},{id:"示例chatgpt",text:"示例：ChatGPT",depth:3},{id:"示例claude-code",text:"示例：Claude Code",depth:3},{id:"示例codex",text:"示例：Codex",depth:3},{id:"示例opencode",text:"示例：OpenCode",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"工具",text:"工具",depth:3},{id:"提示",text:"提示",depth:3},{id:"资源",text:"资源",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"反复出现-oauth-失败",text:"反复出现 OAuth 失败",depth:3},{id:"症状多次登录尝试失败后无法访问-home-assistant",text:"症状：多次登录尝试失败后无法访问 Home Assistant",depth:4},{id:"症状oauth-发现失败或授权服务器元数据被拒绝",text:"症状：OAuth 发现失败或授权服务器元数据被拒绝",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Model Context Protocol",headingTitle:"Model Context Protocol",frontmatter:{title:"Model Context Protocol",featured:!0,ha_release:2025.2,ha_domain:"mcp_server",related:[{docs:"/integrations/conversation/"},{title:"对话"},{docs:"/integrations/mcp/"},{title:"Model Context Protocol 客户端"},{docs:"/integrations/llm/"},{title:"LLM"}],ha_integration_type:"service",ha_category:["AI models","Other ecosystems"],ha_iot_class:"Local Push",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@allenporter"],ha_platforms:["diagnostics"],description:"关于如何将 Model Context Protocol 服务器添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 Model Context Protocol 服务器添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:o})}}]);