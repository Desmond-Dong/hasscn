"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["a8k"],{a0(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"发送遥测数据",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送遥测数据",children:"#"}),"发送遥测数据"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"A Better Routeplanner: 发送遥测数据"}),"动作会向 A Better Routeplanner（ABRP）发送车辆的一个遥测数据点，例如电池电量、位置或电池温度。ABRP 使用这些数值进行路线规划，并在其应用中显示。"]}),`
`,(0,n.jsx)(s.p,{children:"使用此动作可以向 ABRP 提供它自己无法获取的数据，例如在车辆自身集成（integration）的电量发生变化时转发该数值，使路线规划始终从正确的电量值开始。"}),`
`,(0,n.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,n.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,n.jsx)(s.p,{children:"要从自动化或脚本中发送遥测数据："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择",(0,n.jsx)(s.strong,{children:"创建自动化"})," > ",(0,n.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在",(0,n.jsx)(s.strong,{children:"当"}),"部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"然后执行"}),"部分，选择",(0,n.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,n.jsx)(s.strong,{children:"A Better Routeplanner: 发送遥测数据"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择要为其发送遥测数据的",(0,n.jsx)(s.strong,{children:"车辆"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["设置一个或多个数值，例如",(0,n.jsx)(s.strong,{children:"电池电量"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.em,{children:"可选"}),"：设置数值的测量",(0,n.jsx)(s.strong,{children:"时间"}),"。默认为当前时间。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Vehicle"})}),"：要为其发送遥测数据的 A Better Routeplanner 车辆。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Time"})}),"（可选）：数值的测量时间。默认为当前时间。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Location"})}),"（可选）：车辆的位置。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"State of charge"})}),"（可选）：电池电量，单位为 %。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Power"})}),"（可选）：电池功率，单位为 kW。充电时为负值，行驶时为正值。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Odometer"})}),"（可选）：里程表读数，单位为 km。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Estimated range"})}),"（可选）：车辆估算的剩余续航里程，单位为 km。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Battery temperature"})}),"（可选）：电池温度，单位为 °C。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Charging state"})}),"（可选）：车辆是否已插枪或正在充电。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 YAML 中，此动作引用为 ",(0,n.jsx)(s.code,{children:"abrp.send_telemetry"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: abrp.send_telemetry"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    vehicle: 0d462c0c4c0b064b1a91cdbd1ffcbd31"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    soc: 72"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    charging_state: charging_ac"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    location:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      latitude: 59.3293"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      longitude: 18.0686"})})]})})}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"这会告诉 ABRP 该车辆电量为 72%，正在交流充电，并位于给定位置。"}),`
`,(0,n.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"vehicle"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，必需）：要为其发送遥测数据的设备 ID。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"time"})}),"（",(0,n.jsx)(s.code,{children:"datetime"}),"，可选）：数值的测量时间。默认为当前时间。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"location"})}),"（",(0,n.jsx)(s.code,{children:"map"}),"，可选）：车辆的位置，以包含 ",(0,n.jsx)(s.code,{children:"latitude"})," 和 ",(0,n.jsx)(s.code,{children:"longitude"}),"（单位为度）的映射表示。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"soc"})}),"（",(0,n.jsx)(s.code,{children:"float"}),"，可选）：电池电量，单位为 %。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"power"})}),"（",(0,n.jsx)(s.code,{children:"float"}),"，可选）：电池功率，单位为 kW。充电时为负值，行驶时为正值。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"odometer"})}),"（",(0,n.jsx)(s.code,{children:"float"}),"，可选）：里程表读数，单位为 km。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"estimated_range"})}),"（",(0,n.jsx)(s.code,{children:"float"}),"，可选）：车辆估算的剩余续航里程，单位为 km。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"battery_temperature"})}),"（",(0,n.jsx)(s.code,{children:"float"}),"，可选）：电池温度，单位为 °C。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"charging_state"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，可选）：车辆是否已插枪或正在充电。取值为 ",(0,n.jsx)(s.code,{children:"charging_ac"}),"、",(0,n.jsx)(s.code,{children:"charging_dc"}),"、",(0,n.jsx)(s.code,{children:"charging_unknown"}),"、",(0,n.jsx)(s.code,{children:"not_charging"})," 或 ",(0,n.jsx)(s.code,{children:"plugged_in"})," 之一。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["此动作不支持目标。请通过",(0,n.jsx)(s.strong,{children:"车辆"}),"字段选择车辆。"]}),`
`,(0,n.jsxs)(s.h2,{id:"了解更多",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"除车辆外，至少设置一个数值或位置。仅设置时间是不够的。"}),`
`,(0,n.jsxs)(s.li,{children:["数值使用上面列出的单位，无论 Home Assistant 使用何种单位系统。要转换其他单位，请使用模板。例如，要从以 W 为单位的传感器发送功率，请使用 ",(0,n.jsx)(s.code,{children:"{{ states('sensor.my_ev_power') | float / 1000 }}"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"您 ABRP 车库中的任何车辆都可以使用，包括与您共享的车辆。已不在您车库中的车辆会被拒绝。"}),`
`,(0,n.jsx)(s.li,{children:"只有您发送的数值会更新，ABRP 会保留其他数值。"}),`
`,(0,n.jsxs)(s.li,{children:["如果您车辆自身的集成会报告数值的测量时间，请将",(0,n.jsx)(s.strong,{children:"时间"}),"设置为该时间。否则，数值将以动作运行的时间作为时间戳，这可能晚于实际测量时间。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"亲自试一试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,n.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,n.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,n.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(d,{...e})}):d(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fabrp.send_telemetry.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2}],title:"发送遥测数据",headingTitle:"发送遥测数据",frontmatter:{title:"发送遥测数据",action:"abrp.send_telemetry",domain:"abrp",description:"向 A Better Routeplanner 发送车辆的遥测数据点。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"向 A Better Routeplanner 发送车辆的遥测数据点。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);