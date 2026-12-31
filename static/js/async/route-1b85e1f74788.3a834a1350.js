"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xw9"],{C5O(s,i,e){e.N(i);var r=e.r("X1"),n=e.r("l"),t=e.r("A");function a(s){let i={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(i.h1,{id:"开关设置-wi-fi-led-关闭",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关设置-wi-fi-led-关闭",children:"#"}),"开关设置 Wi-Fi LED 关闭"]}),`
`,(0,r.jsxs)(i.p,{children:[(0,r.jsx)(i.strong,{children:"Xiaomi Home：开关设置 Wi-Fi LED 关闭"}),"动作会关闭小米智能插座或插线板的 Wi-Fi 状态 LED。"]}),`
`,(0,r.jsxs)(i.h2,{id:"从用户界面使用此动作",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,r.jsx)(i.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,r.jsx)(i.p,{children:"要从自动化或脚本中关闭 Wi-Fi LED："}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:["前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["打开现有的自动化或脚本，或者选择",(0,r.jsx)(i.strong,{children:"创建自动化"})," > ",(0,r.jsx)(i.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["如果您正在设置新的自动化，请在",(0,r.jsx)(i.strong,{children:"当"}),"部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,r.jsxs)(i.li,{children:["在",(0,r.jsx)(i.strong,{children:"然后执行"}),"部分，选择",(0,r.jsx)(i.strong,{children:"添加动作"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["在搜索框中搜索并选择 ",(0,r.jsx)(i.strong,{children:"Xiaomi Home：开关设置 Wi-Fi LED 关闭"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["选择",(0,r.jsx)(i.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(i.p,{children:["此动作不支持目标。在 UI 中，使用",(0,r.jsx)(i.strong,{children:"实体 ID"})," 字段来选择要对哪个小米开关执行操作。如果留空，该动作将应用于所有开关。"]}),`
`,(0,r.jsxs)(i.h3,{id:"ui-中的选项",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Entity ID"})}),"：要操作的小米开关。如果留空，则会影响所有开关。"]}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"在-yaml-中使用此动作",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,r.jsxs)(i.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,r.jsx)(i.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,r.jsx)(i.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,r.jsxs)(i.p,{children:["在 YAML 中，此动作引用为 ",(0,r.jsx)(i.code,{children:"xiaomi_miio.switch_set_wifi_led_off"}),"。一个基本示例如下："]}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(i.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(i.code,{children:[(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(i.span,{className:"line",children:(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string)"},children:"  action: xiaomi_miio.switch_set_wifi_led_off"})}),`
`,(0,r.jsx)(i.span,{className:"line",children:(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(i.span,{className:"line",children:(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: switch.power_strip"})})]})})}),`
`]}),`
`,(0,r.jsxs)(i.p,{children:["这将关闭 ",(0,r.jsx)(i.code,{children:"switch.power_strip"})," 的 Wi-Fi LED。"]}),`
`,(0,r.jsxs)(i.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"entity_id"})}),"（",(0,r.jsx)(i.code,{children:"[string, list]"}),"，可选）：要操作的小米开关。如果省略此项，则会影响所有开关。"]}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"亲自试一试",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,r.jsxs)(i.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,r.jsx)(i.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,r.jsxs)(i.h2,{id:"仍然卡住了",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,r.jsxs)(i.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,r.jsx)(i.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,r.jsx)(i.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(i.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(i.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,r.jsx)(i.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(i.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,r.jsx)(i.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsx)(i.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,r.jsxs)(i.h2,{id:"相关动作",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,r.jsx)(i.p,{children:"探索相关动作："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"/home-assistant/actions/xiaomi_miio.switch_set_wifi_led_on/index.html",children:"开关打开 Wi-Fi LED"}),"：打开小米智能插座或插线板的 Wi-Fi LED。"]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...n.R(),...s.components};return i?(0,r.jsx)(i,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fxiaomi_miio.switch_set_wifi_led_off.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"开关设置 Wi-Fi LED 关闭",headingTitle:"开关设置 Wi-Fi LED 关闭",frontmatter:{title:"开关设置 Wi-Fi LED 关闭",action:"xiaomi_miio.switch_set_wifi_led_off",domain:"xiaomi_miio",description:"关闭小米智能插座或插线板的 Wi-Fi LED。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["xiaomi_miio.switch_set_wifi_led_on"],search:!1},description:"关闭小米智能插座或插线板的 Wi-Fi LED。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},e.d(i,{},{default:h})}}]);