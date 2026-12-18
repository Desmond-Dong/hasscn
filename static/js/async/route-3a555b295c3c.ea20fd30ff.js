"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zdw"],{XN1(s,e,n){n.N(e);var i=n.r("X1"),t=n.r("l");function r(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"ovhcloud-ai-endpoints",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ovhcloud-ai-endpoints",children:"#"}),"OVHcloud AI Endpoints"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"OVHcloud AI Endpoints"})," 集成 为 Home Assistant 添加了一个由 ",(0,i.jsx)(e.a,{href:"https://endpoints.ai.cloud.ovh.net/",rel:"noopener noreferrer",target:"_blank",children:"OVHcloud AI Endpoints"})," 提供支持的对话代理。OVHcloud AI Endpoints 是一个无服务器推理平台，为您提供托管在欧洲的精选开放权重大型语言模型目录。"]}),`
`,(0,i.jsxs)(e.p,{children:["控制 Home Assistant 是通过为 AI 提供",(0,i.jsx)(e.strong,{children:"设备控制"}),"工具集来实现的。您可以在 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open 公开实体页面 in your Home Assistant instance."})})," 中控制它可以访问哪些设备和实体。AI 可以为您提供有关设备的信息并控制它们。"]}),`
`,(0,i.jsxs)(e.p,{children:["当您通过 assistant 与 OVHcloud AI Endpoints 对话代理交谈时，Home Assistant 会首先检查您的",(0,i.jsx)(e.a,{href:"/home-assistant/triggers/conversation/index.html",children:"句子触发器"}),"。如果其中之一匹配，则由句子触发器进行回答，对话代理不会收到该句子。当您直接调用对话代理时（例如使用 ",(0,i.jsx)(e.code,{children:"conversation.process"})," 动作），句子触发器不会运行。当您回答对话代理的后续问题时，句子触发器也不会运行。"]}),`
`,(0,i.jsx)(e.p,{children:"如果您希望将对话数据保留在欧洲云服务提供商内，或者想使用 OVHcloud AI Endpoints 目录中的特定开放权重模型，此集成会非常有用。"}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["您需要一个可以访问 AI Endpoints 产品的 ",(0,i.jsx)(e.a,{href:"https://www.ovhcloud.com/",rel:"noopener noreferrer",target:"_blank",children:"OVHcloud 账户"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["这是一项付费服务。请在 ",(0,i.jsx)(e.a,{href:"https://manager.eu.ovhcloud.com/",rel:"noopener noreferrer",target:"_blank",children:"OVHcloud 控制面板"}),"中监控您的使用量和费用，以避免产生意外费用。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"生成-api-密钥",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#生成-api-密钥",children:"#"}),"生成 API 密钥"]}),`
`,(0,i.jsxs)(e.p,{children:["API 密钥用于对发送到 OVHcloud AI Endpoints 的请求进行身份验证。要生成 API 密钥，请遵循",(0,i.jsx)(e.a,{href:"https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-getting-started",rel:"noopener noreferrer",target:"_blank",children:"官方指南"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"该指南包含以下步骤："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["登录 ",(0,i.jsx)(e.a,{href:"https://manager.eu.ovhcloud.com/#/hub/",rel:"noopener noreferrer",target:"_blank",children:"OVHcloud 控制面板"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["进入 ",(0,i.jsx)(e.strong,{children:"Public Cloud"})," 部分，选择您的项目或创建一个新项目。"]}),`
`,(0,i.jsxs)(e.li,{children:["在左侧菜单的 ",(0,i.jsx)(e.strong,{children:"AI & Machine Learning"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"AI Endpoints"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["打开 ",(0,i.jsx)(e.strong,{children:"API keys"})," 标签页并创建一个新的 API 密钥。"]}),`
`,(0,i.jsx)(e.li,{children:"复制生成的密钥。您将使用它来配置集成。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 OVHcloud AI Endpoints service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ovhcloud_ai_endpoints",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ovhcloud_ai_endpoints",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"OVHcloud AI Endpoints"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"API key"})}),"：来自 OVHcloud AI Endpoints 的 API 密钥，用于对请求进行身份验证。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,i.jsx)(e.p,{children:"要为 OVHcloud AI Endpoints 定义选项，请按照以下步骤操作："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"如果配置了多个 OVHcloud AI Endpoints 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此服务的选项。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/screenshots/service-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["编辑选项，然后选择 ",(0,i.jsx)(e.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["该集成支持添加一个或多个对话代理作为子条目。每个对话代理都绑定到 OVHcloud AI Endpoints 目录中的一个模型。要添加对话代理，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，打开 ",(0,i.jsx)(e.strong,{children:"OVHcloud AI Endpoints"})," 集成，然后选择 ",(0,i.jsx)(e.strong,{children:"Add conversation agent"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"对话代理具有以下配置选项："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Model"})}),"：对话代理使用的模型。可用模型列表直接从 OVHcloud AI Endpoints 目录获取。有关每个模型的详细信息，请参阅 ",(0,i.jsx)(e.a,{href:"https://endpoints.ai.cloud.ovh.net/",rel:"noopener noreferrer",target:"_blank",children:"OVHcloud AI Endpoints 文档"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Instructions"})}),"：给 AI 的关于如何响应您请求的指令。使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/templating/index.html",children:"Home Assistant Templating"})," 编写。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"AI tools"})}),"：",(0,i.jsx)(e.strong,{children:"Device control"})," 仅访问您",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"公开"}),"给语音助手的实体。",(0,i.jsx)(e.strong,{children:"Home Assistant"})," 可以访问所有内容，但仅适用于管理员，不适用于语音卫星设备。详情请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:"AI 工具集"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(e.p,{children:["该集成为每个已配置的对话代理提供一个",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/conversation/index.html",children:"对话"}),"实体。您可以使用此实体："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"通过 Home Assistant 界面与模型聊天。"}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/assist_pipeline/index.html",children:"Assist pipeline"})," 中将模型用作对话代理。"]}),`
`,(0,i.jsxs)(e.li,{children:["通过 ",(0,i.jsx)(e.code,{children:"conversation.process"})," 动作在自动化和脚本中触发模型。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"assist-pipeline",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#assist-pipeline",children:"#"}),"Assist pipeline"]}),`
`,(0,i.jsxs)(e.p,{children:["您可以按照",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/assist_create_open_ai_personality/index.html",children:"语音指南"}),"中的说明，在 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/assist_pipeline/index.html",children:"Assist pipeline"})," 中设置您的 OVHcloud AI Endpoints 对话代理。然后，您可以通过 Home Assistant 网页界面聊天，也可以在 ",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/android/index.html",children:"Android"})," 或 ",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/apple/index.html",children:"Apple"})," 设备上使用 ",(0,i.jsx)(e.a,{href:"https://companion.home-assistant.io/docs/getting_started/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Companion App"})," 聊天，或者通过 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/assist_satellite/index.html",children:"Assist 卫星设备"}),"进行语音对话。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"公开实体"}),"并为希望模型控制的实体配置别名。"]}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"只能使用支持 OVHcloud AI Endpoints 的 OpenAI 兼容聊天补全 API 的模型。"}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"AI tools"})," 设置需要支持工具调用（tool calling）才能工作。如果所选模型不支持工具调用，代理仍会回答问题，但无法控制您的设备。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。无需执行额外步骤。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...t.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(r,{...s})}):r(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fovhcloud_ai_endpoints.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"生成-api-密钥",text:"生成 API 密钥",depth:3},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"assist-pipeline",text:"Assist pipeline",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"OVHcloud AI Endpoints",headingTitle:"OVHcloud AI Endpoints",frontmatter:{title:"OVHcloud AI Endpoints",ha_release:2026.6,ha_domain:"ovhcloud_ai_endpoints",related:[{docs:"/voice_control/voice_remote_expose_devices/"},{title:"向语音助手公开实体"},{docs:"/voice_control/assist_create_open_ai_personality/"},{title:"创建 AI 个性"}],ha_integration_type:"service",ha_category:["AI models"],ha_iot_class:"Cloud Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@Crocmagnon"],ha_platforms:["conversation","diagnostics"],description:"有关如何在 Home Assistant 中将 OVHcloud AI Endpoints 集成为对话代理的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中将 OVHcloud AI Endpoints 集成为对话代理的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:o})}}]);