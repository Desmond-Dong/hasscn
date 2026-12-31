"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["nio"],{adw(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",kbd:"kbd",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"lawn-mower",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lawn-mower",children:"#"}),"Lawn mower"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"割草机"}),`（Lawn mower）集成 让您可以将兼容的机器人割草机接入 Home Assistant。
使用它可以监控您的割草机是正在割草、已暂停、空闲、正在返回充电座、已停靠还是报告错误，并围绕这些状态构建自动化。`]}),`
`,(0,i.jsxs)(l.P,{type:"note",title:"Note",children:[(0,i.jsxs)(e.p,{children:[`
`,(0,i.jsx)(e.strong,{children:"构建块集成"})]}),(0,i.jsx)(e.p,{children:"此 lawn mower 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,i.jsx)(e.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 lawn mower 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,i.jsx)(e.p,{children:"如果您的某个集成具有此构建块，本页面将记录 lawn mower 构建块所提供的功能。"})]}),`
`,(0,i.jsxs)(e.h2,{id:"割草机状态",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#割草机状态",children:"#"}),"割草机状态"]}),`
`,(0,i.jsx)(e.p,{children:"割草机实体（entity）可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"正在割草"}),"（",(0,i.jsx)(e.code,{children:"mowing"}),"）：割草机当前正在割草。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"已停靠"}),"（",(0,i.jsx)(e.code,{children:"docked"}),"）：割草机位于其充电座中。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"已暂停"}),"（",(0,i.jsx)(e.code,{children:"paused"}),"）：割草机之前处于活动状态，现在已暂停。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"空闲"}),"（",(0,i.jsx)(e.code,{children:"idle"}),"）：割草机已停止，但既未停靠也未暂停。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"正在返回"}),"（",(0,i.jsx)(e.code,{children:"returning"}),"）：割草机正在返回充电座。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"错误"}),"（",(0,i.jsx)(e.code,{children:"error"}),"）：割草机处于错误状态，需要协助。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"不可用"}),"（",(0,i.jsx)(e.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"未知"}),"（",(0,i.jsx)(e.code,{children:"unknown"}),"）：状态尚不清楚。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"触发器列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,i.jsxs)(e.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,i.jsxs)(e.h2,{id:"条件列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件列表",children:"#"}),"条件列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/index.html",children:"条件参考"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"动作列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"割草机自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#割草机自动化示例",children:"#"}),"割草机自动化示例"]}),`
`,(0,i.jsx)(e.p,{children:`您可以使用割草机触发器（trigger）和条件（condition）在割草开始、暂停或结束时做出反应。
您还可以将它们与天气、时间和通知相结合，让您的庭院日常维护更加简单。`}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化割草完成后发送通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化割草完成后发送通知",children:"#"}),"自动化：割草完成后发送通知"]}),`
`,(0,i.jsx)(e.p,{children:"当割草机返回充电座时，发送一条消息，这样您无需查看应用即可知道工作已完成。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：割草机已返回充电座
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：后院割草机"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：我的设备（",(0,i.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"割草完成时通知的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the mower is done"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: lawn_mower.returned_to_dock"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: lawn_mower.backyard"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The backyard mower is back at the dock."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化开始下雨时让割草机返回充电座",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化开始下雨时让割草机返回充电座",children:"#"}),"自动化：开始下雨时让割草机返回充电座"]}),`
`,(0,i.jsx)(e.p,{children:"如果割草机工作时开始下雨，您可以提前结束运行并让它返回充电座。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),"：状态已改变：雨量传感器已开启"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),`：割草机正在割草
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：后院割草机"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),"：让割草机返回充电座"]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"下雨时让割草机回充的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Dock the mower when it starts raining"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.rain_detected"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: lawn_mower.is_mowing"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: lawn_mower.backyard"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: lawn_mower.dock"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: lawn_mower.backyard"})})]})})}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flawn_mower.md"]={toc:[{id:"割草机状态",text:"割草机状态",depth:2},{id:"触发器列表",text:"触发器列表",depth:2},{id:"条件列表",text:"条件列表",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"割草机自动化示例",text:"割草机自动化示例",depth:2},{id:"自动化割草完成后发送通知",text:"自动化：割草完成后发送通知",depth:3},{id:"自动化开始下雨时让割草机返回充电座",text:"自动化：开始下雨时让割草机返回充电座",depth:3}],title:"Lawn mower",headingTitle:"Lawn mower",frontmatter:{title:"Lawn mower",ha_release:2023.9,ha_domain:"lawn_mower",ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"在 Home Assistant 中设置和使用割草机的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置和使用割草机的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:d})}}]);