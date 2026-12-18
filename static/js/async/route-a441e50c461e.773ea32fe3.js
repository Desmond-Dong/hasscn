"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["3u"],{HxB(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),t=i.r("A");function a(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"radio-frequency",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#radio-frequency",children:"#"}),"Radio frequency"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"射频（Radio Frequency）"}),"集成允许您使用 Home Assistant 向射频控制的设备发送命令，或接收来自射频遥控器的信号。该集成在以下组件之间充当抽象层："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"射频遥控适配器（代理）硬件"}),`
`,(0,n.jsxs)(s.li,{children:["通过集成射频遥控适配器来提供射频实体的集成（例如 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"})," 或 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/broadlink/index.html",children:"Broadlink"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["设备专用集成（例如 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/honeywell_string_lights/index.html",children:"Honeywell String Lights"})," 或 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/novy_cooker_hood/index.html",children:"Novy Cooker Hood"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["本页面介绍",(0,n.jsx)(s.strong,{children:"射频"}),"集成。要了解有关射频控制的更多信息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/connectivity/radio-frequency/index.html",children:"射频"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"您可以从 Home Assistant 控制射频控制的设备，而无需触碰手持遥控器。Home Assistant 也可以接收来自手持射频遥控器的信号。下图展示了如何通过集成实现这一点。"}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[(0,n.jsx)(s.img,{className:"invertDark",src:"/home-assistant/images/integrations/radio_frequency/radio-frequency-overview.png",alt:"Diagram showing how the Radio Frequency integration connects device integrations to a radio frequency remote adapter through a remote adapter integration."}),`
射频集成如何通过遥控适配器集成将设备集成连接到射频遥控适配器。
`]}),`
`,(0,n.jsxs)(s.p,{children:["射频实体表示",(0,n.jsx)(s.a,{href:"/home-assistant/connectivity/radio-frequency/index.html#radio-frequency-transmitter",children:"射频发射器"}),"或",(0,n.jsx)(s.a,{href:"/home-assistant/connectivity/radio-frequency/index.html#radio-frequency-receiver",children:"射频接收器"}),"。"]}),`
`,(0,n.jsxs)(t.P,{type:"note",title:"Note",children:[(0,n.jsxs)(s.p,{children:[`
`,(0,n.jsx)(s.strong,{children:"构建块集成"})]}),(0,n.jsx)(s.p,{children:"此 radio frequency 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,n.jsx)(s.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 radio frequency 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,n.jsx)(s.p,{children:"如果您的某个集成具有此构建块，本页面将记录 radio frequency 构建块所提供的功能。"})]}),`
`,(0,n.jsxs)(s.h2,{id:"射频状态",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#射频状态",children:"#"}),"射频状态"]}),`
`,(0,n.jsxs)(s.p,{children:["射频实体没有 ",(0,n.jsx)(s.code,{children:"on"})," 或 ",(0,n.jsx)(s.code,{children:"off"})," 状态。它的状态是一个时间戳，显示该实体最后一次活动的时间："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"对于发射器，状态是最后一次发送射频命令的日期和时间。"}),`
`,(0,n.jsx)(s.li,{children:"对于接收器，状态是最后一次接收到射频信号的日期和时间。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 以 UTC 格式存储时间戳，例如 ",(0,n.jsx)(s.code,{children:"2026-01-01T12:00:00.123+00:00"}),"。Home Assistant 界面会以您本地的日期和时间格式显示它。"]}),`
`,(0,n.jsx)(s.p,{children:"此外，实体还可以具有以下状态。每一项都显示界面标签，后跟存储的状态："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"不可用"}),"（",(0,n.jsx)(s.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"未知"}),"（",(0,n.jsx)(s.code,{children:"unknown"}),"）：状态尚不清楚。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["由于射频实体的状态是一个时间戳，因此每次使用该实体时它都会变化。这意味着您可以用它来跟踪发射器最后一次发送命令的时间，或接收器最后一次接收到信号的时间。对于发射器，",(0,n.jsx)(s.strong,{children:"活动"}),"还可以显示是哪个集成或动作触发了传输。"]}),`
`,(0,n.jsxs)(s.h2,{id:"设备类别",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备类别",children:"#"}),"设备类别"]}),`
`,(0,n.jsx)(s.p,{children:"设备类别告诉 Home Assistant 射频实体是发射器还是接收器。Home Assistant 使用设备类别来选择图标和默认名称。"}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 会根据实体是发送还是接收射频信号自动设置设备类别。您无法更改设备类别。"}),`
`,(0,n.jsxs)(s.h3,{id:"自动化和模板中的设备类别",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化和模板中的设备类别",children:"#"}),"自动化和模板中的设备类别"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"自动化：设备类别不会改变射频实体在自动化中的工作方式。"}),`
`,(0,n.jsxs)(s.li,{children:["模板：设备类别是实体的 ",(0,n.jsx)(s.code,{children:"device_class"})," 属性。请使用存储的值，例如 ",(0,n.jsx)(s.code,{children:"transmitter"}),"。例如，您可以",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/patterns/index.html#finding-entities-by-device-class",children:"按设备类别查找实体"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"可用设备类别列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用设备类别列表",children:"#"}),"可用设备类别列表"]}),`
`,(0,n.jsx)(s.p,{children:"每一项都显示您在 Home Assistant 界面中看到的名称，后跟 Home Assistant 存储的设备类别。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"射频发射器"}),"（",(0,n.jsx)(s.code,{children:"transmitter"}),"）：向射频控制的设备发送射频信号。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"射频接收器"}),"（",(0,n.jsx)(s.code,{children:"receiver"}),"）：接收射频信号，例如来自手持遥控器的信号。"]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fradio_frequency.md"]={toc:[{id:"射频状态",text:"射频状态",depth:2},{id:"设备类别",text:"设备类别",depth:2},{id:"自动化和模板中的设备类别",text:"自动化和模板中的设备类别",depth:3},{id:"可用设备类别列表",text:"可用设备类别列表",depth:3}],title:"Radio frequency",headingTitle:"Radio frequency",frontmatter:{title:"Radio frequency",ha_release:2026.5,ha_domain:"radio_frequency",related:[{docs:"/connectivity/radio-frequency/"},{title:"关于射频控制"},{docs:"/connectivity/radio-frequency/#radio-frequency-remote-adapters"},{title:"射频遥控适配器"},{docs:"/integrations/#radio-frequency-controlled"},{title:"用于射频控制设备的集成"},{url:"https://esphome.io/projects/?type=irrf"},{title:"ESPHome 射频代理项目"},{url:"https://esphome.io/components/ir_rf_proxy/"},{title:"ESPHome 射频代理组件"}],ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"关于如何在 Home Assistant 中使用射频（radio frequency）实体的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中使用射频（radio frequency）实体的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);