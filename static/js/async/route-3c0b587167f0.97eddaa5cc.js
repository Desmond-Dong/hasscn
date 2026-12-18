"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["nkx"],{N5(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),t=n.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"自定义清扫",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自定义清扫",children:"#"}),"自定义清扫"]}),`
`,(0,r.jsx)(s.p,{children:"使用此动作（action）可以在自动化或脚本中启动 Neato Botvac 的自定义清扫。您可以设置与 Neato 应用中相同的选项，例如清扫模式、导航模式、地图使用以及要清扫的特定区域。"}),`
`,(0,r.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,r.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,r.jsx)(s.p,{children:"要从自动化或脚本启动自定义清扫："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,r.jsx)(s.strong,{children:"Create automation"})," > ",(0,r.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,r.jsx)(s.strong,{children:"When"})," 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,r.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择您要控制的对象。在 ",(0,r.jsx)(s.strong,{children:"By target"})," 下（参见",(0,r.jsx)(s.a,{href:"#targets",children:"目标（Targets）"}),"），选择您要启动的 Neato Botvac。"]}),`
`,(0,r.jsxs)(s.li,{children:["在该目标显示的动作中，在 ",(0,r.jsx)(s.strong,{children:"Neato Botvac"})," 下，选择 ",(0,r.jsx)(s.strong,{children:"Custom cleaning"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["可选：设置 ",(0,r.jsx)(s.strong,{children:"Mode"}),"、",(0,r.jsx)(s.strong,{children:"Navigation"}),"、",(0,r.jsx)(s.strong,{children:"Category"})," 和 ",(0,r.jsx)(s.strong,{children:"Zone"})," 选项。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Mode"})}),"（可选）：清扫模式：",(0,r.jsx)(s.code,{children:"1"})," 为节能（eco），",(0,r.jsx)(s.code,{children:"2"})," 为强力（turbo）。默认为强力。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Navigation"})}),"（可选）：导航模式：",(0,r.jsx)(s.code,{children:"1"})," 为正常（normal），",(0,r.jsx)(s.code,{children:"2"})," 为额外呵护（extra care），",(0,r.jsx)(s.code,{children:"3"})," 为深度（deep）。默认为正常。深度清扫仅在 Botvac D7 上受支持。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Category"})}),"（可选）：是否使用持久化地图进行清扫（即禁行线）：",(0,r.jsx)(s.code,{children:"2"})," 为不使用地图，",(0,r.jsx)(s.code,{children:"4"})," 为使用地图。默认使用地图，如果未找到地图则回退为不使用地图。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Zone"})}),"（可选）：要清扫的区域的名称，与 Neato 应用中设置的名称一致。默认清扫整个房屋。仅在 Botvac D7 上受支持。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,r.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["在 YAML 中，此动作引用为 ",(0,r.jsx)(s.code,{children:"neato.custom_cleaning"}),"。一个基本示例如下："]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: neato.custom_cleaning"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: vacuum.neato"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    mode: 2"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    navigation: 1"})})]})})}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"这将以正常导航启动一次强力清扫。"}),`
`,(0,r.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"mode"})}),"（",(0,r.jsx)(s.code,{children:"integer"}),"，可选，默认 ",(0,r.jsx)(s.code,{children:"2"}),"）：清扫模式：",(0,r.jsx)(s.code,{children:"1"})," 为节能（eco），",(0,r.jsx)(s.code,{children:"2"})," 为强力（turbo）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"navigation"})}),"（",(0,r.jsx)(s.code,{children:"integer"}),"，可选，默认 ",(0,r.jsx)(s.code,{children:"1"}),"）：导航模式：",(0,r.jsx)(s.code,{children:"1"})," 为正常（normal），",(0,r.jsx)(s.code,{children:"2"})," 为额外呵护（extra care），",(0,r.jsx)(s.code,{children:"3"})," 为深度（deep）。深度清扫仅在 Botvac D7 上受支持。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"category"})}),"（",(0,r.jsx)(s.code,{children:"integer"}),"，可选，默认 ",(0,r.jsx)(s.code,{children:"4"}),"）：是否使用持久化地图进行清扫（即禁行线）：",(0,r.jsx)(s.code,{children:"2"})," 为不使用地图，",(0,r.jsx)(s.code,{children:"4"})," 为使用地图。如果未找到地图则回退为不使用地图。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"zone"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，可选）：要清扫的区域的名称，与 Neato 应用中设置的名称一致。默认清扫整个房屋。仅在 Botvac D7 上受支持。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{id:"targets"}),`
`,(0,r.jsx)(s.a,{id:"targets-of-the-action"})]}),`
`,(0,r.jsxs)(s.h2,{id:"动作的目标",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作的目标",children:"#"}),"动作的目标"]}),`
`,(0,r.jsx)(s.p,{children:"此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 vacuum 实体 运行动作。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：一个特定的 vacuum 实体，例如 ",(0,r.jsx)(s.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"设备"}),"：属于某设备的所有 vacuum 实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"区域"}),"：某个房间或区域中的所有 vacuum 实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"楼层"}),"：某个楼层上的所有 vacuum 实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"标签"}),"：共享某个标签的所有 vacuum 实体。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。"}),`
`,(0,r.jsxs)(s.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["要排除其中某些实体，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，你可以排除某个区域中的一个 vacuum 实体。"]}),`
`,(0,r.jsxs)(s.h2,{id:"须知",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["并非所有 Botvac 型号都支持所有选项。只有 Neato Botvac D7 支持 ",(0,r.jsx)(s.code,{children:"zone"})," 选项和深度导航。"]}),`
`,(0,r.jsx)(s.li,{children:"在 Neato 应用中为您的区域使用唯一的名称，以避免启动错误的区域。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"亲自试一试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,r.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,r.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,r.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,r.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,r.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,r.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,r.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fneato.custom_cleaning.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"动作的目标",text:"动作的目标",depth:2},{id:"须知",text:"须知",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2}],title:"自定义清扫",headingTitle:"自定义清扫",frontmatter:{title:"自定义清扫",action:"neato.custom_cleaning",domain:"neato",description:"在 Neato Botvac 上启动一次自定义清扫。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Neato Botvac 上启动一次自定义清扫。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:d})}}]);