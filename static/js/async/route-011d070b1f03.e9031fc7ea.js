"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["x1"],{yvN(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),t=i.r("A");function d(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"infrared",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#infrared",children:"#"}),"Infrared"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"红外"})," 集成 允许你使用 Home Assistant 向红外受控设备发送命令，或从红外遥控器接收信号。该集成充当以下组件之间的抽象层："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"红外遥控适配器（代理）硬件"}),`
`,(0,r.jsxs)(s.li,{children:["通过集成红外遥控适配器来提供红外实体的集成（例如 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"})," 或 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/smlight/index.html",children:"SMLIGHT SLZB"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:["设备专用集成（例如 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/lg_infrared/index.html",children:"LG Infrared"})," 或 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/samsung_infrared/index.html",children:"Samsung Infrared"}),"）"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["本页介绍 ",(0,r.jsx)(s.strong,{children:"红外"})," 集成。要详细了解红外控制，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html",children:"红外"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"你无需触碰手持遥控器，即可从 Home Assistant 控制红外受控设备。你也可以将手持遥控器发出的信号发送到 Home Assistant。下图展示了这如何通过各项集成实现。"}),`
`,(0,r.jsxs)(s.p,{className:"img",children:[(0,r.jsx)(s.img,{className:"invertDark",src:"/home-assistant/images/integrations/infrared/infrared-overview.png",alt:"示意图：红外集成如何通过遥控适配器集成，将设备集成连接到红外遥控适配器。"}),`
红外集成如何通过遥控适配器集成，将设备集成连接到红外遥控适配器。
`]}),`
`,(0,r.jsxs)(s.p,{children:["红外 实体 表示一个",(0,r.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#infrared-emitter",children:"红外发射器"}),"或一个",(0,r.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#infrared-receiver",children:"红外接收器"}),"。"]}),`
`,(0,r.jsxs)(t.P,{type:"note",title:"Note",children:[(0,r.jsxs)(s.p,{children:[`
`,(0,r.jsx)(s.strong,{children:"构建块集成"})]}),(0,r.jsx)(s.p,{children:"此 infrared 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,r.jsx)(s.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 infrared 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,r.jsx)(s.p,{children:"如果您的某个集成具有此构建块，本页面将记录 infrared 构建块所提供的功能。"})]}),`
`,(0,r.jsxs)(s.h2,{id:"红外状态",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#红外状态",children:"#"}),"红外状态"]}),`
`,(0,r.jsxs)(s.p,{children:["红外实体没有 ",(0,r.jsx)(s.code,{children:"on"})," 或 ",(0,r.jsx)(s.code,{children:"off"})," 状态。它的 状态 是一个时间戳，显示该 实体 上次处于活动状态的时间："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"对于发射器，状态是上次发送红外命令的日期和时间。"}),`
`,(0,r.jsx)(s.li,{children:"对于接收器，状态是上次接收到红外信号的日期和时间。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 以 UTC 存储该时间戳，例如 ",(0,r.jsx)(s.code,{children:"2026-01-01T12:00:00.123+00:00"}),"。Home Assistant 界面会以你本地的日期和时间格式显示它。"]}),`
`,(0,r.jsx)(s.p,{children:"此外，该实体还可以具有以下状态。每一项先显示界面中的标签，随后是存储的状态："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"不可用"}),"（",(0,r.jsx)(s.code,{children:"unavailable"}),"）：该实体当前不可用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"未知"}),"（",(0,r.jsx)(s.code,{children:"unknown"}),"）：状态尚不清楚。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"由于红外实体的 状态 是一个时间戳，因此每次使用该实体时它都会变化。这意味着你可以用它来跟踪发射器上次发送命令的时间，或接收器上次接收到信号的时间。日志簿还可以显示有关哪个 集成 或哪个 动作 触发了该红外事件的上下文信息。"}),`
`,(0,r.jsxs)(s.h2,{id:"设备类别",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备类别",children:"#"}),"设备类别"]}),`
`,(0,r.jsxs)(s.p,{children:["设备类别告诉 Home Assistant 某个红外实体是发射器还是接收器。Home Assistant 使用设备类别来选择图标和默认名称，并在",(0,r.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#viewing-your-infrared-remote-adapters",children:"红外遥控适配器列表"}),"中显示每个适配器的类型。"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 会根据实体是发送还是接收红外信号自动设置设备类别。你无法更改设备类别。"}),`
`,(0,r.jsxs)(s.h3,{id:"自动化与模板中的设备类别",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化与模板中的设备类别",children:"#"}),"自动化与模板中的设备类别"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"自动化：设备类别不会改变红外实体在自动化中的工作方式。"}),`
`,(0,r.jsxs)(s.li,{children:["模板：设备类别是实体的 ",(0,r.jsx)(s.code,{children:"device_class"})," 属性。请使用存储的值，例如 ",(0,r.jsx)(s.code,{children:"emitter"}),"。例如，你可以",(0,r.jsx)(s.a,{href:"/home-assistant/docs/templating/patterns/index.html#finding-entities-by-device-class",children:"按设备类别查找实体"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"可用设备类别列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用设备类别列表",children:"#"}),"可用设备类别列表"]}),`
`,(0,r.jsx)(s.p,{children:"每一项先显示你在 Home Assistant 界面中看到的名称，随后是 Home Assistant 存储的设备类别。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"红外发射器"}),"（",(0,r.jsx)(s.code,{children:"emitter"}),"）：向红外受控设备发送红外信号。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"红外接收器"}),"（",(0,r.jsx)(s.code,{children:"receiver"}),"）：接收红外信号，例如来自手持遥控器的信号。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排查",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排查",children:"#"}),"故障排查"]}),`
`,(0,r.jsxs)(s.p,{children:["有关红外控制的问题，例如设备不响应命令，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#troubleshooting",children:"红外控制故障排查"}),"。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Finfrared.md"]={toc:[{id:"红外状态",text:"红外状态",depth:2},{id:"设备类别",text:"设备类别",depth:2},{id:"自动化与模板中的设备类别",text:"自动化与模板中的设备类别",depth:3},{id:"可用设备类别列表",text:"可用设备类别列表",depth:3},{id:"故障排查",text:"故障排查",depth:2}],title:"Infrared",headingTitle:"Infrared",frontmatter:{title:"Infrared",ha_release:2026.4,ha_domain:"infrared",related:[{docs:"/connectivity/infrared/"},{title:"关于红外控制"},{docs:"/connectivity/infrared/#infrared-remote-adapters"},{title:"红外遥控适配器"},{docs:"/integrations/#infrared-controlled"},{title:"用于红外受控设备的集成"},{url:"https://esphome.io/projects/?type=irrf"},{title:"ESPHome 红外与射频代理项目"},{url:"https://esphome.io/components/ir_rf_proxy/"},{title:"ESPHome 红外与射频代理组件"}],ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"如何在 Home Assistant 中使用红外实体的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中使用红外实体的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);