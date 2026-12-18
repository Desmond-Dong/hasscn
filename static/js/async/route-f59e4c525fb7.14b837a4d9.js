"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["dah"],{Q0l(e,s,a){a.N(s);var n=a.r("X1"),r=a.r("l");function i(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"local-calendar",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#local-calendar",children:"#"}),"Local calendar"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"本地日历（Local calendar）"}),"集成 允许您在 Home Assistant 中创建事件日历，用于驱动自动化。"]}),`
`,(0,n.jsx)(s.p,{children:"日历 实体（entity）具有表示下一个即将发生事件（仅一个）的状态和属性。日历触发器（trigger）是一种更灵活的驱动自动化的方式，比使用实体状态的限制更少。"}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Local calendar integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=local_calendar",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=local_calendar",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Local calendar"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"已取消的事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已取消的事件",children:"#"}),"已取消的事件"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您在设置日历时选择了",(0,n.jsx)(s.strong,{children:"上传 iCalendar 文件（.ics）"}),"，该文件可能包含已取消的事件。Home Assistant 会将它们排除在外：它们不会出现在日历中，不会改变日历实体的状态，也不会触发",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/calendar/index.html#automation",children:"日历自动化"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"日历事件自动化",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历事件自动化",children:"#"}),"日历事件自动化"]}),`
`,(0,n.jsxs)(s.p,{children:["单个日历",(0,n.jsx)(s.em,{children:"事件"}),"可以驱动如下自动化："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["在名为 ",(0,n.jsx)(s.em,{children:"Front Yard Light"})," 的事件",(0,n.jsx)(s.em,{children:"开始"}),"时打开灯"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.em,{children:"任何事件开始前 5 分钟"}),"发送通知"]}),`
`,(0,n.jsxs)(s.li,{children:["在名为 ",(0,n.jsx)(s.em,{children:"Exercise"})," 的事件",(0,n.jsx)(s.em,{children:"结束后 30 分钟"}),"停止媒体播放器。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/calendar.html#automation",children:"日历自动化"}),"了解概览，并阅读更多关于",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#calendar-triggers",children:"日历触发器变量"}),"的内容，了解您可以在条件（condition）或动作（action）中使用的可用信息，例如事件的 ",(0,n.jsx)(s.code,{children:"summary"}),"、",(0,n.jsx)(s.code,{children:"description"}),"、",(0,n.jsx)(s.code,{children:"location"})," 等。"]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flocal_calendar.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"已取消的事件",text:"已取消的事件",depth:2},{id:"日历事件自动化",text:"日历事件自动化",depth:2}],title:"Local calendar",headingTitle:"Local calendar",frontmatter:{title:"Local calendar",ha_release:2022.12,ha_domain:"local_calendar",ha_category:["Calendars & to-dos"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@allenporter"],ha_platforms:["calendar","diagnostics"],description:"关于如何在 Home Assistant 中使用本地日历的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中使用本地日历的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},a.d(s,{},{default:t})}}]);