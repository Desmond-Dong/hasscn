"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bf"],{ec(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),t=n.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"notifications",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#notifications",children:"#"}),"Notifications"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Notify"}),"（通知）集成 可以向各种平台发送通知。要使用它，你必须至少设置一个通知目标（notifier）。请查看",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/index.html#notifications",children:"集成列表"}),"，找到适合你用例的集成。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你想向 Home Assistant 网页界面发送通知，可以使用",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/persistent_notification/index.html",children:"持久通知集成（Persistent Notification）"}),"。它作为一个自动配置的通知器提供。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/persistent_notification/index.html",children:"其文档"}),"。"]}),`
`,(0,i.jsxs)(t.P,{type:"note",title:"Note",children:[(0,i.jsxs)(e.p,{children:[`
`,(0,i.jsx)(e.strong,{children:"构建块集成"})]}),(0,i.jsx)(e.p,{children:"此 notifications 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,i.jsx)(e.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 notifications 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,i.jsx)(e.p,{children:"如果您的某个集成具有此构建块，本页面将记录 notifications 构建块所提供的功能。"})]}),`
`,(0,i.jsxs)(e.h2,{id:"notify-实体状态",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#notify-实体状态",children:"#"}),"Notify 实体状态"]}),`
`,(0,i.jsxs)(e.p,{children:["notify 实体的状态是一个时间戳，显示上次发送消息的日期和时间。Home Assistant 以 UTC 格式存储该时间戳，例如 ",(0,i.jsx)(e.code,{children:"2026-01-01T12:00:00.123456+00:00"}),"。Home Assistant 界面会以你本地的日期和时间格式显示它。"]}),`
`,(0,i.jsx)(e.p,{children:"此外，该实体还可能具有以下状态。每一项都显示界面标签，后跟存储的状态："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"不可用"}),"（",(0,i.jsx)(e.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"未知"}),"（",(0,i.jsx)(e.code,{children:"unknown"}),"）：状态尚不清楚。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"动作列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"这些通知动作各有不同用途："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"发送通知消息"}),"（",(0,i.jsx)(e.code,{children:"notify.send_message"}),"）：向选定的一个或多个 notify 实体目标发送消息。当通知目的地可作为 notify 实体使用时，请使用此动作。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"发送持久通知"}),"（",(0,i.jsx)(e.code,{children:"notify.persistent_notification"}),"）：在 Home Assistant 通知面板中创建一条通知。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"发送通知"}),"（",(0,i.jsx)(e.code,{children:"notify.notify"}),"）：Home Assistant 能找到的第一个 notify 动作的简写形式。因此目的地并未被明确选择，消息可能不会发送到你期望的位置。当目的地很重要时，请选择特定的动作或 notify 实体。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"伴侣应用通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#伴侣应用通知",children:"#"}),"伴侣应用通知"]}),`
`,(0,i.jsxs)(e.p,{children:["一种常见的通知集成方式是通过适用于 Android 或 iOS 的 Home Assistant Companion（伴侣）应用。如果你的手机可作为 notify 实体使用，请使用",(0,i.jsx)(e.strong,{children:"发送通知消息"}),"动作并选择该手机作为目标。一些较旧的设置可能仍提供特定于手机的动作，例如 ",(0,i.jsx)(e.code,{children:"notify.mobile_app_your_phone_name"}),"。有关许多自定义选项，请参阅 ",(0,i.jsx)(e.a,{href:"https://companion.home-assistant.io/docs/notifications/notifications-basic",rel:"noopener noreferrer",target:"_blank",children:"Companion 应用文档"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["使用这些集成中的任何一个时，可视化自动化编辑器中的",(0,i.jsx)(e.strong,{children:"消息"}),"字段是将要发送的主要文本。其他字段是可选的，一些集成还支持额外的",(0,i.jsx)(e.strong,{children:"数据"}),"或",(0,i.jsx)(e.strong,{children:"目标"}),"信息来自定义动作。更多详情请参阅其集成文档。"]}),`
`,(0,i.jsxs)(e.p,{children:["通知也可以通过 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/group/index.html#notify-action-groups",children:"notify 动作组"}),"发送。这些组允许你通过单次调用向多个设备发送通知，或者只需在一个地方进行更改即可更新接收通知的设备。"]}),`
`,(0,i.jsxs)(e.h2,{id:"通知自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知自动化示例",children:"#"}),"通知自动化示例"]}),`
`,(0,i.jsx)(e.p,{children:"当 Home Assistant 在恰当的时刻发送通知时，通知最为有用，例如当有事情需要你关注时，或者当你希望消息在界面中保持可见时。下面的示例展示了在自动化中使用通知动作的两种常见方式。"}),`
`,(0,i.jsx)(t.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化车库门保持打开时发送通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化车库门保持打开时发送通知",children:"#"}),"自动化：车库门保持打开时发送通知"]}),`
`,(0,i.jsx)(e.p,{children:"当车库门已打开 10 分钟时，此自动化会向你的手机发送一条消息。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：车库门（",(0,i.jsx)(e.code,{children:"binary_sensor.garage_door"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：On"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"持续至少"}),"：00:10:00"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,i.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"消息"}),"：车库门已打开 10 分钟。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"车库门通知的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the garage door stays open"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.garage_door"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      for: "00:10:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          The garage door has been open for 10 minutes."})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化检测到漏水时显示持久通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化检测到漏水时显示持久通知",children:"#"}),"自动化：检测到漏水时显示持久通知"]}),`
`,(0,i.jsx)(e.p,{children:"当漏水传感器检测到水分时，此自动化会在 Home Assistant 界面中显示一条通知。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：厨房漏水传感器（",(0,i.jsx)(e.code,{children:"binary_sensor.kitchen_leak"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：On"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：发送持久通知
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"标题"}),"：检测到漏水"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"消息"}),"：厨房漏水传感器检测到水分。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"漏水通知的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Show a kitchen leak notification"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.kitchen_leak"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.persistent_notification"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Water leak detected"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The kitchen leak sensor detected moisture."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"测试通知动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试通知动作",children:"#"}),"测试通知动作"]}),`
`,(0,i.jsxs)(e.p,{children:["设置好",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/index.html#notifications",children:"通知器"}),"后，在",(0,i.jsx)(e.strong,{children:"工具"}),"中测试其动作。"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"动作"}),"下拉菜单中，选择你要测试的动作，例如",(0,i.jsx)(e.strong,{children:"发送通知消息"}),"或",(0,i.jsx)(e.strong,{children:"发送持久通知"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果你正在测试 ",(0,i.jsx)(e.code,{children:"notify.send_message"}),"，请使用",(0,i.jsx)(e.strong,{children:"实体"}),"、",(0,i.jsx)(e.strong,{children:"设备"}),"、",(0,i.jsx)(e.strong,{children:"区域"}),"、",(0,i.jsx)(e.strong,{children:"楼层"}),"或",(0,i.jsx)(e.strong,{children:"标签"}),"选择一个或多个目标。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"消息"}),"中输入通知文本。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"执行动作"}),"。"]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnotify.md"]={toc:[{id:"notify-实体状态",text:"Notify 实体状态",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"伴侣应用通知",text:"伴侣应用通知",depth:2},{id:"通知自动化示例",text:"通知自动化示例",depth:2},{id:"自动化车库门保持打开时发送通知",text:"自动化：车库门保持打开时发送通知",depth:3},{id:"自动化检测到漏水时显示持久通知",text:"自动化：检测到漏水时显示持久通知",depth:3},{id:"测试通知动作",text:"测试通知动作",depth:2}],title:"Notifications",headingTitle:"Notifications",frontmatter:{title:"Notifications",ha_release:.7,ha_domain:"notify",ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"关于如何向 Home Assistant 添加用户通知的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何向 Home Assistant 添加用户通知的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);