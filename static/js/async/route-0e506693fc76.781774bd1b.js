"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["14o"],{lxd(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"openrouter",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#openrouter",children:"#"}),"OpenRouter"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://openrouter.ai/",rel:"noopener noreferrer",target:"_blank",children:"OpenRouter"})," 集成 允许您在 Home Assistant 中将 OpenRouter API 用作对话代理（conversation agent）。"]}),`
`,(0,n.jsx)(s.p,{children:`此集成提供了一种与 OpenRouter 上提供的各种 AI 模型交互的方式，同时计费由 OpenRouter 处理。
您甚至可以使用自己的第三方（如 OpenAI）API 密钥。`}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 OpenRouter service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=open_router",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=open_router",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"OpenRouter"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"生成-api-密钥",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#生成-api-密钥",children:"#"}),"生成 API 密钥"]}),`
`,(0,n.jsx)(s.p,{children:"API 密钥用于对 OpenRouter 的请求进行身份验证。要生成 API 密钥，请执行以下步骤："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["登录 ",(0,n.jsx)(s.a,{href:"https://openrouter.ai/",rel:"noopener noreferrer",target:"_blank",children:"OpenRouter"})," 或注册一个账户。"]}),`
`,(0,n.jsxs)(s.li,{children:["前往账户设置中的 ",(0,n.jsx)(s.strong,{children:"API Keys"})," 部分。"]}),`
`,(0,n.jsxs)(s.li,{children:["要生成新密钥，请选择 ",(0,n.jsx)(s.strong,{children:"Create API Key"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"为密钥命名，并务必设置计费限额。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"对话代理选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#对话代理选项",children:"#"}),"对话代理选项"]}),`
`,(0,n.jsx)(s.p,{children:"当您添加或重新配置对话代理时，可以设置以下选项："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Model"})}),"：代理使用的 OpenRouter 模型。详情请参阅 ",(0,n.jsx)(s.a,{href:"https://openrouter.ai/models",rel:"noopener noreferrer",target:"_blank",children:"OpenRouter 模型"}),"页面。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Instructions"})}),"：给 AI 的指令，说明它应如何响应您的请求。使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/index.html",children:"Home Assistant 模板"}),"编写。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"AI tools"})}),"：",(0,n.jsx)(s.strong,{children:"设备控制"}),"仅访问您",(0,n.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"暴露"}),"给语音助手的实体。",(0,n.jsx)(s.strong,{children:"Home Assistant"})," 可访问所有内容，但仅适用于管理员，不适用于语音卫星设备。详情请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:"AI 工具集"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Reasoning"})}),"：模型在回答之前是否进行推理，以及推理的程度。",(0,n.jsx)(s.strong,{children:"Auto"}),"（默认）使用模型自身的默认设置。",(0,n.jsx)(s.strong,{children:"Off"})," 关闭推理，通常会使回答更快。",(0,n.jsx)(s.strong,{children:"On"})," 以模型的默认级别开启推理。",(0,n.jsx)(s.strong,{children:"Minimal"}),"、",(0,n.jsx)(s.strong,{children:"Low"}),"、",(0,n.jsx)(s.strong,{children:"Medium"}),"、",(0,n.jsx)(s.strong,{children:"High"}),"、",(0,n.jsx)(s.strong,{children:"X-High"})," 和 ",(0,n.jsx)(s.strong,{children:"Max"})," 设置推理力度：更高的级别可以改善对复杂请求的回答，但耗时更长且成本更高。并非每个模型都支持所有设置。不支持推理的模型只接受 ",(0,n.jsx)(s.strong,{children:"Auto"}),"，始终进行推理的模型无法设置为 ",(0,n.jsx)(s.strong,{children:"Off"}),"，并且只接受模型提供的力度级别。诸如 ",(0,n.jsx)(s.strong,{children:"Auto Router"})," 之类的路由器接受除 ",(0,n.jsx)(s.strong,{children:"Off"})," 之外的所有设置。如果模型不支持您的选择，保存时会显示错误。详情请参阅",(0,n.jsx)(s.a,{href:"https://openrouter.ai/docs/guides/best-practices/reasoning-tokens",rel:"noopener noreferrer",target:"_blank",children:"推理令牌"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.h3,{id:"使用-ai-生成数据",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-ai-生成数据",children:"#"}),"使用 AI 生成数据"]}),`
`,(0,n.jsx)(s.p,{children:"OpenRouter 集成允许您使用 OpenRouter 上可用的 AI 模型生成数据。您可以在自动化、脚本中，或直接在 Home Assistant 用户界面中使用此功能。"}),`
`,(0,n.jsxs)(s.h3,{id:"使用-ai-生成图像",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-ai-生成图像",children:"#"}),"使用 AI 生成图像"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您在添加 AI 任务时选择了能够创建图像的模型，还可以使用它来生成图像。在您的自动化和脚本中使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/ai_task.generate_image/index.html",children:(0,n.jsx)(s.code,{children:"ai_task.generate_image"})})," 动作。无法创建图像的模型仅支持生成数据。"]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fopen_router.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"生成-api-密钥",text:"生成 API 密钥",depth:2},{id:"对话代理选项",text:"对话代理选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"使用-ai-生成数据",text:"使用 AI 生成数据",depth:3},{id:"使用-ai-生成图像",text:"使用 AI 生成图像",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"OpenRouter",headingTitle:"OpenRouter",frontmatter:{title:"OpenRouter",ha_release:2025.8,ha_domain:"open_router",ha_integration_type:"service",ha_category:["AI models"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@joostlek","@ab3lson"],ha_platforms:["ai_task","conversation","diagnostics"],description:"有关如何将 OpenRouter 集成为对话代理的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 OpenRouter 集成为对话代理的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);