"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["r1m"],{JV(e,s,r){r.N(s);var l=r.r("X1"),n=r.r("l"),i=r.r("A");function h(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)(s.h1,{id:"设置-shelly-kvs-值",children:[(0,l.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置-shelly-kvs-值",children:"#"}),"设置 Shelly KVS 值"]}),`
`,(0,l.jsx)(s.p,{children:"使用此操作将一个值存储到 Shelly 设备的键值存储（KVS）中。KVS 是设备上的一个小型存储空间，Shelly 脚本会在其中保存值。一个常见的用途是将值从 Home Assistant 传递给设备脚本，例如脚本在下一次运行时读取的设定值。该值可以是文本、数字、布尔值、空值、映射或列表。"}),`
`,(0,l.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,l.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,l.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,l.jsx)(s.p,{children:"要从自动化或脚本中设置 KVS 值："}),`
`,(0,l.jsxs)(s.ol,{children:[`
`,(0,l.jsxs)(s.li,{children:["前往 ",(0,l.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,l.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,l.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,l.jsx)(s.strong,{children:"创建自动化"})," > ",(0,l.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,l.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,l.jsx)(s.strong,{children:"当…时"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,l.jsxs)(s.li,{children:["在 ",(0,l.jsx)(s.strong,{children:"然后执行"})," 部分，选择 ",(0,l.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,l.jsxs)(s.li,{children:["搜索并选择 ",(0,l.jsx)(s.strong,{children:"Shelly: Set Shelly KVS value"}),"。"]}),`
`,(0,l.jsxs)(s.li,{children:["将 ",(0,l.jsx)(s.strong,{children:"设备"})," 设置为 Shelly 设备，将 ",(0,l.jsx)(s.strong,{children:"键"})," 设置为存储该值所用的名称，并将 ",(0,l.jsx)(s.strong,{children:"值"})," 设置为要存储的值。"]}),`
`,(0,l.jsxs)(s.li,{children:["选择 ",(0,l.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,l.jsxs)(s.h3,{id:"用户界面中的选项",children:[(0,l.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,l.jsxs)(s.ul,{children:[`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:(0,l.jsx)(s.code,{children:"Device"})}),"：要存储该值的 Shelly 设备。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:(0,l.jsx)(s.code,{children:"Key"})}),"：存储该值所用的键的名称。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:(0,l.jsx)(s.code,{children:"Value"})}),"：要存储的值。可以是文本、数字、布尔值、空值、映射或列表。"]}),`
`]}),`
`,(0,l.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,l.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,l.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,l.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,l.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,l.jsxs)(s.p,{children:["在 YAML 中，此操作写作 ",(0,l.jsx)(s.code,{children:"shelly.set_kvs_value"}),"。一个基本示例如下："]}),`
`,(0,l.jsxs)(s.details,{children:[`
`,(0,l.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,l.jsx)(l.Fragment,{children:(0,l.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,l.jsxs)(s.code,{children:[(0,l.jsxs)(s.span,{className:"line",children:[(0,l.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,l.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,l.jsx)(s.span,{className:"line",children:(0,l.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: shelly.set_kvs_value"})}),`
`,(0,l.jsx)(s.span,{className:"line",children:(0,l.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,l.jsx)(s.span,{className:"line",children:(0,l.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    device_id: e4c0e031f68a8fbe08c50eda5e189a70"})}),`
`,(0,l.jsx)(s.span,{className:"line",children:(0,l.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    key: "target_temperature"'})}),`
`,(0,l.jsx)(s.span,{className:"line",children:(0,l.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    value: 21"})})]})})}),`
`]}),`
`,(0,l.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,l.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,l.jsxs)(s.ul,{children:[`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:(0,l.jsx)(s.code,{children:"device_id"})}),"（",(0,l.jsx)(s.code,{children:"string"}),"，必需）：要存储该值的 Shelly 设备。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:(0,l.jsx)(s.code,{children:"key"})}),"（",(0,l.jsx)(s.code,{children:"string"}),"，必需）：存储该值所用的键的名称。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:(0,l.jsx)(s.code,{children:"value"})}),"（",(0,l.jsx)(s.code,{children:"string"}),"，必需）：要存储的值。可以是文本、数字、布尔值、空值、映射或列表。"]}),`
`]}),`
`,(0,l.jsxs)(s.h2,{id:"了解更多",children:[(0,l.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,l.jsxs)(s.ul,{children:[`
`,(0,l.jsx)(s.li,{children:"KVS 操作仅适用于非休眠的 Shelly 第二代及更新版本的设备。"}),`
`,(0,l.jsx)(s.li,{children:"设置一个已存在的键会覆盖其当前值。"}),`
`]}),`
`,(0,l.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,l.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,l.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,l.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,l.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,l.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,l.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,l.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,l.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,l.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,l.jsx)(i.P,{type:"tip",title:"Tip",children:(0,l.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,l.jsxs)(s.h2,{id:"相关动作",children:[(0,l.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,l.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,l.jsxs)(s.ul,{children:[`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.a,{href:"/home-assistant/actions/shelly.get_kvs_value/index.html",children:"获取 Shelly KVS 值"}),"：从 Shelly 设备的键值存储（Key-Value Storage）中读取一个值。"]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,l.jsx)(s,{...e,children:(0,l.jsx)(h,{...e})}):h(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fshelly.set_kvs_value.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"设置 Shelly KVS 值",headingTitle:"设置 Shelly KVS 值",frontmatter:{title:"设置 Shelly KVS 值",action:"shelly.set_kvs_value",domain:"shelly",description:"将一个值存储到 Shelly 设备的键值存储（Key-Value Storage）中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["shelly.get_kvs_value"],search:!1},description:"将一个值存储到 Shelly 设备的键值存储（Key-Value Storage）中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);