"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8ul"],{vl(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),a=n.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",kbd:"kbd",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"gate",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gate",children:"#"}),"Gate"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Gate"})," 集成（大门集成）为 Home Assistant 中的大门提供专用的触发器和条件。它适用于使用 ",(0,i.jsx)(e.code,{children:"gate"})," 设备类别的 ",(0,i.jsx)(e.code,{children:"cover"})," 实体（entity），因此您可以在大门打开或关闭时做出反应，或在运行自动化之前检查大门是否处于打开状态。"]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的实体",children:"#"}),"支持的实体"]}),`
`,(0,i.jsxs)(e.p,{children:["当使用 ",(0,i.jsx)(e.code,{children:"gate"})," 设备类别时，Gate 集成适用于以下实体类型："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"cover"}),"，例如能够报告打开或关闭状态的车道大门或庭院大门"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"Gate 集成不需要任何配置。当其他集成提供受支持的大门实体时，它会自动可用。"}),`
`,(0,i.jsxs)(e.h2,{id:"触发器列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,i.jsxs)(e.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,i.jsxs)(e.h2,{id:"条件列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件列表",children:"#"}),"条件列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/index.html",children:"条件参考"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"大门自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#大门自动化示例",children:"#"}),"大门自动化示例"]}),`
`,(0,i.jsx)(e.p,{children:"您可以使用这些触发器和条件来照亮您的道路、确认您的房产安全无虞，并在大门未关时收到提醒。"}),`
`,(0,i.jsx)(a.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化天黑后大门打开时打开车道灯",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化天黑后大门打开时打开车道灯",children:"#"}),"自动化：天黑后大门打开时打开车道灯"]}),`
`,(0,i.jsx)(e.p,{children:"如果您在日落后回家，此自动化会在大门打开时立即打开车道灯。这样既能在需要的地方提供照明，又不会让灯整晚亮着。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：大门已打开
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：车道大门"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),"：打开灯"]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"天黑后大门打开时打开车道灯的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn on driveway lights when the gate opens after dark"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: gate.opened"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: cover.driveway_gate"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: sun.is_set"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.driveway"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化就寝时如果大门仍然打开则提醒您",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化就寝时如果大门仍然打开则提醒您",children:"#"}),"自动化：就寝时如果大门仍然打开则提醒您"]}),`
`,(0,i.jsx)(e.p,{children:"在一天结束时，此自动化会在您准备就寝之前检查大门是否仍然打开。如果是，Home Assistant 会发送提醒，以便您将其关闭。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),"：时间"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),`：大门处于打开状态
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：车道大门"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件满足方式"}),"：任意"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：移动应用"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"就寝大门提醒的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Remind me if the gate is still open at bedtime"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "22:30:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: gate.is_open"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: cover.driveway_gate"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        behavior: any"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_mobile_app"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Gate still open"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The driveway gate is still open. Close it before bed."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.p,{children:["只有使用 ",(0,i.jsx)(e.code,{children:"gate"})," 设备类别的 ",(0,i.jsx)(e.code,{children:"cover"})," 实体才会出现在这些触发器和条件中。如果您的设备使用其他实体类型或设备类别，则此处无法使用。"]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgate.md"]={toc:[{id:"支持的实体",text:"支持的实体",depth:2},{id:"配置",text:"配置",depth:2},{id:"触发器列表",text:"触发器列表",depth:2},{id:"条件列表",text:"条件列表",depth:2},{id:"大门自动化示例",text:"大门自动化示例",depth:2},{id:"自动化天黑后大门打开时打开车道灯",text:"自动化：天黑后大门打开时打开车道灯",depth:3},{id:"自动化就寝时如果大门仍然打开则提醒您",text:"自动化：就寝时如果大门仍然打开则提醒您",depth:3},{id:"已知限制",text:"已知限制",depth:2}],title:"Gate",headingTitle:"Gate",frontmatter:{title:"Gate",ha_release:2026.4,ha_domain:"gate",ha_integration_type:"system",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"在 Home Assistant 自动化中使用大门触发器和条件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 自动化中使用大门触发器和条件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:t})}}]);