"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["3qa"],{EOf(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),t=n.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"暴露到-knx-总线",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#暴露到-knx-总线",children:"#"}),"暴露到 KNX 总线"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"KNX: 暴露到 KNX 总线"}),"动作会添加或删除一个暴露（exposure），用于将 Home Assistant 实体的状态或属性发送到 KNX 组地址。注册后，状态和属性的更新会被写入总线，并且针对该地址的 GroupValueRead 请求会得到应答。"]}),`
`,(0,r.jsx)(s.p,{children:"当您希望其他 KNX 设备对 Home Assistant 的值做出反应或读取这些值，并且希望动态管理这些暴露而不是预先全部定义时，此动作非常有用。"}),`
`,(0,r.jsxs)(s.p,{children:["通过 configuration.yaml 定义的暴露无法使用此动作删除。每个地址只能注册一个暴露。更多详情以及其他暴露选项（如 ",(0,r.jsx)(s.code,{children:"value_template"}),"、",(0,r.jsx)(s.code,{children:"cooldown"}),"、",(0,r.jsx)(s.code,{children:"periodic_send"})," 和 ",(0,r.jsx)(s.code,{children:"respond_to_read"}),"），请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/knx/index.html#exposing-entity-states-entity-attributes-or-time-to-knx-bus",children:"将实体状态、实体属性或时间暴露到 KNX 总线"}),"部分。"]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
此动作主要面向蓝图创建者，用于动态注册暴露。对于需要持续运行的暴露，请改为通过 UI 或 YAML 的暴露配置进行设置。`})}),`
`,(0,r.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,r.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,r.jsx)(s.p,{children:"要在自动化或脚本中注册一个暴露："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择",(0,r.jsx)(s.strong,{children:"创建自动化"})," > ",(0,r.jsx)(s.strong,{children:"创建新的自动化"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在",(0,r.jsx)(s.strong,{children:"当"}),"部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"然后执行"}),"部分，选择",(0,r.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,r.jsx)(s.strong,{children:"KNX: 暴露到 KNX 总线"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["输入",(0,r.jsx)(s.strong,{children:"组地址"}),"、",(0,r.jsx)(s.strong,{children:"值类型"}),"和要暴露的",(0,r.jsx)(s.strong,{children:"实体"}),"。可选地，设置",(0,r.jsx)(s.strong,{children:"实体属性"}),"和",(0,r.jsx)(s.strong,{children:"默认值"}),"，或开启",(0,r.jsx)(s.strong,{children:"移除暴露"}),"以删除该暴露。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此动作。"}),`
`,(0,r.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Group address"})}),"（必需）：状态或属性更新发送到的组地址，同时也是应答 GroupValueRead 请求的地址。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Value type"})}),"（必需）：报文编码所使用的 DPT。",(0,r.jsx)(s.code,{children:"binary"})," 和所有 KNX 传感器类型都是有效值。类型列表请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/knx/index.html#sensor",children:"KNX 传感器"}),"部分。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Entity"})}),"（必需）：要暴露其状态或属性的实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Entity attribute"})}),"（可选）：要发送到 KNX 总线的实体属性。如果未设置，则发送状态。例如，对于灯，状态是开或关，而 ",(0,r.jsx)(s.code,{children:"brightness"})," 属性则暴露其亮度。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Default value"})}),"（可选）：当状态或属性值不可用时发送到总线的值。例如，状态为关的灯没有亮度属性，因此可以使用默认值 ",(0,r.jsx)(s.code,{children:"0"}),"。如果未设置，则不发送任何值，GroupValueRead 请求将返回最后已知的值。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Remove exposure"})}),"（可选）：如果开启，则移除该暴露。移除时只需要组地址。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,r.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,r.jsx)(s.code,{children:"knx.exposure_register"}),"。一个基本示例如下："]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: knx.exposure_register"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    address: "1/1/0"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    type: percentU8"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: light.living_room"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    attribute: brightness"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    default: 0"})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["这会将 ",(0,r.jsx)(s.code,{children:"light.living_room"})," 的亮度暴露到组地址 ",(0,r.jsx)(s.code,{children:"1/1/0"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"address"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，必需）：状态或属性更新发送到的组地址，同时也是应答 GroupValueRead 请求的地址。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"type"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，必需）：报文编码所使用的 DPT。",(0,r.jsx)(s.code,{children:"binary"})," 和所有 KNX 传感器类型都是有效值。 类型列表请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/knx/index.html#sensor",children:"KNX 传感器"}),"部分。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"entity_id"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，必需）：要暴露其状态或属性的实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"attribute"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，可选）：要发送到 KNX 总线的实体属性。如果未设置，则发送状态。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"default"})}),"（",(0,r.jsx)(s.code,{children:"[string, integer, float]"}),"，可选）：当状态或属性值不可用时发送到总线的值。如果未设置，则不发送任何值， GroupValueRead 请求将返回最后已知的值。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"remove"})}),"（",(0,r.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,r.jsx)(s.code,{children:"false"}),"）：如果设置为 ",(0,r.jsx)(s.code,{children:"true"}),"，则移除该暴露。移除时只需要 ",(0,r.jsx)(s.code,{children:"address"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"亲自试一试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,r.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,r.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,r.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,r.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,r.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,r.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,r.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,r.jsxs)(s.h2,{id:"相关动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,r.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/actions/knx.send/index.html",children:"发送到 KNX 总线"}),"：将任意数据直接发送到 KNX 总线。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/actions/knx.read/index.html",children:"从 KNX 总线读取"}),"：向 KNX 总线发送 GroupValueRead 请求。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/actions/knx.event_register/index.html",children:"注册 knx_event"}),"：在 knx_event 过滤器中添加或移除组地址。"]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fknx.exposure_register.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"暴露到 KNX 总线",headingTitle:"暴露到 KNX 总线",frontmatter:{title:"暴露到 KNX 总线",action:"knx.exposure_register",domain:"knx",description:"添加或删除到 KNX 总线的暴露。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["knx.send","knx.read","knx.event_register"],search:!1},description:"添加或删除到 KNX 总线的暴露。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:l})}}]);