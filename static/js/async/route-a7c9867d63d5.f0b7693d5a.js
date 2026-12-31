"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["3n"],{G47(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function a(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"home-assistant-labs",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-labs",children:"#"}),"Home Assistant Labs"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Labs"})," 集成 提供了一个专属面板，让你可以在 Home Assistant 新功能仍在打磨阶段时就进行体验。Labs 是 Home Assistant 与社区共同开放构建的方式：无需等到功能完成并完善之后，你就可以提前试用、在自己的环境中使用，并帮助决定其发展方向。"]}),`
`,(0,r.jsx)(e.p,{children:"Labs 中的预览功能在上线之前都经过完整的功能实现和稳定性测试。它们并非半成品的实验。如果某个功能让你感兴趣，我们鼓励你启用并试用它。你的真实使用体验正是决定该功能未来走向的关键。"}),`
`,(0,r.jsx)(e.p,{children:"Labs 与 Beta 测试有所不同："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Beta 测试"})," 侧重于即将发布的 Home Assistant 版本的稳定性。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Labs"})," 邀请你在新想法仍在孕育阶段就进行尝试、测试并施加影响。预览功能已经过测试且可以使用，但其方向和行为仍可能根据你和其他用户的使用体验进行调整。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"关于-labs",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-labs",children:"#"}),"关于 Labs"]}),`
`,(0,r.jsx)(e.p,{children:"Labs 允许你："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"在新功能成为标准功能之前进行预览。"}),`
`,(0,r.jsx)(e.li,{children:"在自己的环境中、使用自己的设备体验即将推出的功能。"}),`
`,(0,r.jsx)(e.li,{children:"提供真实使用反馈，直接影响功能的最终方向。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"Labs 中的所有预览功能都具有以下共同特性："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"可选：默认处于禁用状态。由你决定启用哪些功能。"}),`
`,(0,r.jsx)(e.li,{children:"可用：已经可以在真实环境中使用。你不会接触到无法运行的软件。"}),`
`,(0,r.jsx)(e.li,{children:"可能变化：其功能集、行为和方向可能会根据社区反馈而演变。"}),`
`,(0,r.jsx)(e.li,{children:"可逆：你可以随时禁用它们。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"关于预览功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于预览功能",children:"#"}),"关于预览功能"]}),`
`,(0,r.jsx)(e.p,{children:"Labs 中每个预览功能部分包括："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"名称"})," 和 ",(0,r.jsx)(e.strong,{children:"描述"}),"：该功能的作用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"启用/禁用"})," 按钮：开启或关闭该功能。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"此外还可能包括："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"反馈"})," 链接：与社区分享你的使用体验。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"文档"})," 链接：了解更多关于该功能的信息。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"报告问题"})," 链接：报告错误或问题。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"启用预览功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用预览功能",children:"#"}),"启用预览功能"]}),`
`,(0,r.jsxs)(e.h3,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"你需要管理员权限才能访问此面板。"}),`
`,(0,r.jsxs)(e.li,{children:[`某些预览功能需要安装并配置特定的集成（integration）。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果某个功能不可用，并显示需要某个集成的提示信息，请先设置该集成，然后重试。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"启用预览功能-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用预览功能-1",children:"#"}),"启用预览功能"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/labs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/labs.svg",alt:"Open Settings > System > Labs in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"找到你想要试用的功能。"}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Enable"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["出现提示时，你可以创建",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/backup/index.html",children:"备份"}),`，作为启用功能前的快速安全保障。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"这让你可以通过一键操作轻松恢复到之前的状态，从而可以放心地试验和体验新功能，因为你知道随时可以回滚。"}),`
`,(0,r.jsx)(e.li,{children:"创建备份是可选的，但它能让试用预览功能更加轻松。你可以尽情探索新事物，而无需考虑之后要手动撤销任何操作。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"你还可以使用 My Home Assistant 链接直接前往 Labs 中的特定功能。例如："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsx)(e.code,{children:(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"https://my.home-assistant.io/redirect/labs/?domain=kitchen_sink&preview_feature=special_repair"})})})})}),`
`,(0,r.jsx)(e.p,{children:"这些链接在发布说明、文档中，或者与他人分享特定功能时非常有用。"}),`
`,(0,r.jsxs)(e.h2,{id:"禁用预览功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#禁用预览功能",children:"#"}),"禁用预览功能"]}),`
`,(0,r.jsxs)(e.h3,{id:"前提条件-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"你需要管理员权限才能访问此面板。"}),`
`,(0,r.jsx)(e.li,{children:"你已启用某个预览功能。"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"禁用预览功能-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#禁用预览功能-1",children:"#"}),"禁用预览功能"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/labs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/labs.svg",alt:"Open Settings > System > Labs in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"找到已启用的功能。"}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Disable"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"提供反馈",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提供反馈",children:"#"}),"提供反馈"]}),`
`,(0,r.jsx)(e.p,{children:"反馈是 Labs 得以运作的关键。预览功能会根据真实用户遇到的问题不断演进，因此花几分钟描述你的使用体验，就能直接影响该功能的最终设计。"}),`
`,(0,r.jsx)(e.p,{children:"当你启用预览功能后："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["使用 ",(0,r.jsx)(e.strong,{children:"Give feedback"})," 链接在社区论坛上分享你的体验。"]}),`
`,(0,r.jsxs)(e.li,{children:["使用 ",(0,r.jsx)(e.strong,{children:"Report issue"})," 链接在 GitHub 上报告错误。"]}),`
`,(0,r.jsx)(e.li,{children:"具体说明哪些方面运行良好，哪些方面可以改进。"}),`
`,(0,r.jsx)(e.li,{children:"提供相关细节，例如你的 Home Assistant 版本和你的环境配置。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"坦诚的反馈是最有价值的反馈。即使只是一句简短的“这对我有效”或“这不适合我的环境，因为 X”，也能帮助开发者决定功能应如何演进。"}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"预览功能可能会根据用户反馈在版本之间发生变化。"}),`
`,(0,r.jsx)(e.li,{children:"功能设计和行为可能会在不另行通知的情况下进行调整。"}),`
`,(0,r.jsx)(e.li,{children:"某些功能可能需要安装特定的集成。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成是 Home Assistant 的核心组成部分，无法移除。"})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flabs.md"]={toc:[{id:"关于-labs",text:"关于 Labs",depth:2},{id:"关于预览功能",text:"关于预览功能",depth:2},{id:"启用预览功能",text:"启用预览功能",depth:2},{id:"前提条件",text:"前提条件",depth:3},{id:"启用预览功能-1",text:"启用预览功能",depth:3},{id:"禁用预览功能",text:"禁用预览功能",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"禁用预览功能-1",text:"禁用预览功能",depth:3},{id:"提供反馈",text:"提供反馈",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2}],title:"Home Assistant Labs",headingTitle:"Home Assistant Labs",frontmatter:{title:"Home Assistant Labs",ha_release:2025.12,ha_domain:"labs",related:[{docs:"/docs/configuration/basic/"},{title:"配置基础"}],ha_integration_type:"system",ha_iot_class:"calculated",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"在新功能成为 Home Assistant 标准功能之前抢先体验。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在新功能成为 Home Assistant 标准功能之前抢先体验。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:l})}}]);