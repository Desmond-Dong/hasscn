"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qy4"],{cXs(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",kbd:"kbd",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"计时器列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计时器列表",children:"#"}),"计时器列表"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"计时器列表"}),"（Timer list）集成 允许其他集成在一个 实体 中提供多个倒计时计时器。每个计时器都有自己的 ID、可选名称、时长和状态。您可以通过动作管理单个计时器，并通过自动化触发器对变化做出响应。"]}),`
`,(0,n.jsxs)(l.P,{type:"note",title:"Note",children:[(0,n.jsxs)(e.p,{children:[`
`,(0,n.jsx)(e.strong,{children:"构建块集成"})]}),(0,n.jsx)(e.p,{children:"此 计时器列表 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,n.jsx)(e.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 计时器列表 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,n.jsx)(e.p,{children:"如果您的某个集成具有此构建块，本页面将记录 计时器列表 构建块所提供的功能。"})]}),`
`,(0,n.jsxs)(e.p,{children:["计时器列表本身不会创建列表。提供该功能的集成负责提供列表并管理计时器何时结束。现有的",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/timer/index.html",children:"计时器辅助元素"}),"保持独立。受支持的语音卫星设备，例如 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"})," 语音卫星（包括 ",(0,n.jsx)(e.a,{href:"https://www.home-assistant.io/voice-pe/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Voice Preview Edition"}),"），会通过计时器列表实体公开其语音计时器。"]}),`
`,(0,n.jsxs)(e.h2,{id:"计时器列表状态",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计时器列表状态",children:"#"}),"计时器列表状态"]}),`
`,(0,n.jsxs)(e.p,{children:["计时器列表实体的 状态 是列表中活动计时器的数量。已暂停、已完成和已取消的计时器不计入该数量。仅包含已暂停或已归档计时器的列表状态为 ",(0,n.jsx)(e.code,{children:"0"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"列表还可以具有以下状态："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不可用"}),"（",(0,n.jsx)(e.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"未知"}),"（",(0,n.jsx)(e.code,{children:"unknown"}),"）：状态尚未可知。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"计时器状态",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计时器状态",children:"#"}),"计时器状态"]}),`
`,(0,n.jsx)(e.p,{children:"每个计时器具有以下状态之一："}),`
`,`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"活动"}),"（",(0,n.jsx)(e.code,{children:"active"}),"）：计时器正在倒计时。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"已暂停"}),"（",(0,n.jsx)(e.code,{children:"paused"}),"）：计时器已停止倒计时，并保留其剩余时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"已完成"}),"（",(0,n.jsx)(e.code,{children:"finished"}),"）：计时器已结束，原因可能是时间已到，也可能是被提前结束。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"已取消"}),"（",(0,n.jsx)(e.code,{children:"cancelled"}),"）：计时器在没有完成事件的情况下结束。"]}),`
`]}),`
`,`
`,(0,n.jsx)(e.p,{children:"新计时器会立即开始。已完成和已取消的计时器会作为已归档项目保留在列表中。提供该功能的集成可以移除较旧的已归档项目。您也可以显式移除某个计时器，无论其状态如何。"}),`
`,(0,n.jsxs)(e.h2,{id:"计时器详情",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计时器详情",children:"#"}),"计时器详情"]}),`
`,(0,n.jsxs)(e.p,{children:["使用",(0,n.jsx)(e.a,{href:"/home-assistant/actions/timer_list.get_timers/index.html",children:"获取计时器"}),"动作来读取列表中的项目。自动化触发器会为发生变化的计时器提供相同的详细信息。计时器是列表中的项目，而不是独立的实体或实体属性。"]}),`
`,(0,n.jsx)(e.p,{children:"返回的字段包括："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"timer_id"}),"：用于在动作中选择计时器的唯一 ID。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"name"}),"：可选名称，未设置名称时为 ",(0,n.jsx)(e.code,{children:"null"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"status"}),"：",(0,n.jsx)(e.code,{children:"active"}),"、",(0,n.jsx)(e.code,{children:"paused"}),"、",(0,n.jsx)(e.code,{children:"finished"})," 或 ",(0,n.jsx)(e.code,{children:"cancelled"})," 之一。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"created_duration"}),"：原始时长（秒）。添加或减少时间时该值不会改变。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"total_duration"}),"：该计时器曾拥有的最大剩余时长（秒）。它从不减少，也从不小于 ",(0,n.jsx)(e.code,{children:"created_duration"}),"。可用作进度显示的总时长。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"created_at"}),"：计时器创建的时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"finishes_at"}),"：活动计时器将结束的时间，其他状态为 ",(0,n.jsx)(e.code,{children:"null"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"paused_remaining"}),"：暂停时的剩余时间（秒），其他状态为 ",(0,n.jsx)(e.code,{children:"null"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"ended_at"}),"：计时器完成或被取消的时间，结束之前为 ",(0,n.jsx)(e.code,{children:"null"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"remaining"}),"：生成响应或触发器时的剩余时间（秒）。该值不会持续更新。已完成和已取消的计时器该值为 ",(0,n.jsx)(e.code,{children:"0"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"时间戳使用 UTC 的 ISO 8601 格式。"}),`
`,(0,n.jsxs)(e.h2,{id:"在仪表盘上显示计时器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在仪表盘上显示计时器",children:"#"}),"在仪表盘上显示计时器"]}),`
`,(0,n.jsxs)(e.p,{children:["要在仪表盘上查看和控制列表中的计时器，请添加",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/timer-list/index.html",children:"计时器列表卡片"}),"。该卡片会为每个计时器显示实时倒计时，并允许您启动、暂停、延长和取消计时器。当您选择一个计时器列表实体时，其对话框会显示相同的列表。"]}),`
`,(0,n.jsxs)(e.h2,{id:"触发器列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,n.jsxs)(e.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"计时器列表自动化示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计时器列表自动化示例",children:"#"}),"计时器列表自动化示例"]}),`
`,(0,n.jsx)(e.p,{children:"这些自动化协同工作：一个启动命名计时器，另一个在该计时器完成时发送通知。它们需要一个由集成提供的计时器列表、一个水壶开关和一个通知实体。请将实体 ID 替换为您自己的。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化水壶停止时启动泡茶计时器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化水壶停止时启动泡茶计时器",children:"#"}),"自动化：水壶停止时启动泡茶计时器"]}),`
`,(0,n.jsx)(e.p,{children:"当水壶关闭时，启动一个名为 Tea 的三分钟计时器。这需要一个提供开关的水壶集成。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),"：状态从 ",(0,n.jsx)(e.code,{children:"on"})," 变为 ",(0,n.jsx)(e.code,{children:"off"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：水壶（",(0,n.jsx)(e.code,{children:"switch.kettle"}),"）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：创建计时器
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：厨房计时器（",(0,n.jsx)(e.code,{children:"timer_list.kitchen"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"时长"}),"：三分钟"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"名称"}),"：Tea"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"此自动化的 YAML"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Start a tea timer when the kettle stops"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: switch.kettle"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      from: "on"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "off"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: timer_list.create_timer"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: timer_list.kitchen"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        duration: "00:03:00"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        name: "Tea"'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化泡茶计时器完成时发送通知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化泡茶计时器完成时发送通知",children:"#"}),"自动化：泡茶计时器完成时发送通知"]}),`
`,(0,n.jsx)(e.p,{children:"对前一个自动化创建的 Tea 计时器做出响应。厨房列表上的其他计时器不会匹配该名称条件。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：计时器完成
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：厨房计时器（",(0,n.jsx)(e.code,{children:"timer_list.kitchen"}),"）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"条件"}),"：模板，计时器名称等于 ",(0,n.jsx)(e.code,{children:"Tea"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：我的设备（",(0,n.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"此自动化的 YAML"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when tea is ready"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: timer_list.timer_finished"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: timer_list.kitchen"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - \"{{ trigger.timer.name == 'Tea' }}\""})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Your tea timer has finished."'})})]})})}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(d,{...s})}):d(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftimer_list.md"]={toc:[{id:"计时器列表状态",text:"计时器列表状态",depth:2},{id:"计时器状态",text:"计时器状态",depth:2},{id:"计时器详情",text:"计时器详情",depth:2},{id:"在仪表盘上显示计时器",text:"在仪表盘上显示计时器",depth:2},{id:"触发器列表",text:"触发器列表",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"计时器列表自动化示例",text:"计时器列表自动化示例",depth:2},{id:"自动化水壶停止时启动泡茶计时器",text:"自动化：水壶停止时启动泡茶计时器",depth:3},{id:"自动化泡茶计时器完成时发送通知",text:"自动化：泡茶计时器完成时发送通知",depth:3}],title:"计时器列表",headingTitle:"计时器列表",frontmatter:{title:"计时器列表",ha_release:2026.12,ha_domain:"timer_list",ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core","@synesthesiam"],related:[{docs:"/integrations/timer/"},{title:"计时器辅助元素"},{docs:"/dashboards/timer-list/"},{title:"计时器列表卡片"}],description:"在一个计时器列表实体中管理多个倒计时计时器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在一个计时器列表实体中管理多个倒计时计时器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);