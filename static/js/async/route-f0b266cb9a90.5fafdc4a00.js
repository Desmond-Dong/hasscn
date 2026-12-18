"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["gx"],{Fi4(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function o(s){let e={a:"a",code:"code",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Activity"}),"（活动）集成 通过按时间倒序显示家中发生的所有变化，为您提供了了解房屋历史的另一种视角。它依赖于 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html",children:"Recorder"})," 集成来存储数据。这意味着如果 Recorder 集成被配置为使用 MySQL 或 PostgreSQL 等数据库，Activity 集成将使用该数据库而不是默认的 SQLite 数据库。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Activity"})," 集成还在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_action_history/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_action_history.svg",alt:"Open 设置 > 工具 > 动作历史 in your Home Assistant instance."})})," 下提供了 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#action-history-tab",children:(0,n.jsx)(e.strong,{children:"动作历史"})})," 标签页，其中列出了已执行的动作以及执行这些动作的对象。"]}),`
`,(0,n.jsxs)(e.h2,{id:"在-activity-面板中查看活动",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-activity-面板中查看活动",children:"#"}),"在 Activity 面板中查看活动"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Activity"})," 面板显示您家中记录的变化和事件，最新的事件排在最前面。您可以将其缩小到您感兴趣的特定区域、设备或实体。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在侧边栏中，选择 ",(0,n.jsx)(e.strong,{children:"Activity"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在宽屏幕上，",(0,n.jsx)(e.strong,{children:"来源"})," 面板会在左侧打开。"]}),`
`,(0,n.jsxs)(e.li,{children:["在窄屏幕（如手机）上，选择工具栏中的 ",(0,n.jsx)(e.strong,{children:"来源"})," [mdi:tune-variant] 以打开它。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["可选：要仅查看部分活动，请在 ",(0,n.jsx)(e.strong,{children:"来源"})," 面板中选择 ",(0,n.jsx)(e.strong,{children:"添加目标"}),"，然后选择您想要查看的楼层、区域、设备、实体或标签。"]}),`
`,(0,n.jsxs)(e.li,{children:[`可选：要进一步缩小活动范围，请使用目标下方的筛选器。即使没有目标，筛选器也能正常工作。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"类型"}),"：仅显示所选类型实体的活动。例如，在 ",(0,n.jsx)(e.strong,{children:"二进制传感器"})," 下选择 ",(0,n.jsx)(e.strong,{children:"运动"})," 类型，以仅查看运动活动。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"集成"}),"：仅显示由所选集成提供的实体的活动。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发来源"}),"：仅显示具有所选原因的活动，例如某个人、",(0,n.jsx)(e.strong,{children:"自动化"}),"、",(0,n.jsx)(e.strong,{children:"脚本"})," 或 ",(0,n.jsx)(e.strong,{children:"集成"}),"（如 HomeKit 或 Google Home）。如果某个更改是通过未与人员关联的用户账户进行的，它将被列在 ",(0,n.jsx)(e.strong,{children:"集成"})," 下。没有已知原因的活动会被列在 ",(0,n.jsx)(e.strong,{children:"其他"})," 下。"]}),`
`,(0,n.jsxs)(e.li,{children:["Home Assistant 会记住您的目标和筛选器，以便下次打开面板时使用。要移除所有这些内容，请选择面板顶部的 ",(0,n.jsx)(e.strong,{children:"清除筛选"})," [mdi:filter-variant-remove]。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`要更改时间段，请选择工具栏中的日期范围。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"要移动到上一个或下一个时间段，请选择日期范围旁边的箭头。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["可选：在右上角，选择 ",(0,n.jsx)(e.strong,{children:"菜单"}),` [mdi:dots-vertical] 以获取更多选项：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"下载数据"}),"：以 CSV 格式导出当前显示的活动。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"重置"}),"：移除您的目标和筛选器，并返回默认时间段。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成默认处于启用状态，除非您已从 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件中禁用或移除了 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/default_config/index.html",children:(0,n.jsx)(e.code,{children:"default_config:"})})," 行。如果是这种情况，以下示例展示了如何通过将其添加到您的 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件中来手动启用此集成："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"logbook"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"exclude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "要从 **Activity** 面板中隐藏的实体和域。([配置筛选器](#configure-filter))"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entities"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要从 **Activity** 面板中隐藏的实体 ID 列表。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_globs"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 匹配所列模式以从 **Activity** 面板中隐藏的实体（例如，`sensor.weather_*`）。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    domains"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要从 **Activity** 面板中隐藏的域列表。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"include"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "要在 **Activity** 面板中显示的实体和域。([配置筛选器](#configure-filter))"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entities"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要在 **Activity** 面板中显示的实体 ID 列表。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_globs"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 匹配所列模式以在 **Activity** 面板中显示的实体（例如，`sensor.weather_*`）。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    domains"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要在 **Activity** 面板中显示的域列表。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"配置筛选器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置筛选器",children:"#"}),"配置筛选器"]}),`
`,(0,n.jsxs)(e.p,{children:["要缩小 ",(0,n.jsx)(e.strong,{children:"Activity"})," 面板中显示的内容范围，请使用 ",(0,n.jsx)(e.strong,{children:"来源"})," 面板，如 ",(0,n.jsx)(e.a,{href:"#viewing-activity-in-the-activity-panel",children:"在 Activity 面板中查看活动"})," 中所述。如果您想对所有用户、在所有时间都隐藏某些实体的活动，您可以在 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件中设置筛选器。"]}),`
`,(0,n.jsxs)(e.p,{children:["默认情况下，",(0,n.jsx)(e.strong,{children:"Activity"})," 面板使用与 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html",children:"Recorder"})," 集成相同的筛选器。要限制 ",(0,n.jsx)(e.strong,{children:"Activity"})," 面板中显示哪些实体，请使用 ",(0,n.jsx)(e.code,{children:"include"})," 和 ",(0,n.jsx)(e.code,{children:"exclude"})," 参数。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example filter to include specified domains and exclude specified entities"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"logbook"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  include"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    domains"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"alarm_control_panel"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_globs"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"binary_sensor.*_occupancy"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  exclude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entities"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light.kitchen_light"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"过滤器按以下方式应用："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`无过滤器
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"包含所有实体"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`仅包含
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,n.jsx)(e.li,{children:"否则，实体匹配 domain include：包含"}),`
`,(0,n.jsx)(e.li,{children:"否则，实体匹配 glob include：包含"}),`
`,(0,n.jsx)(e.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`仅排除
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"实体列在 exclude 中：排除"}),`
`,(0,n.jsx)(e.li,{children:"否则，实体匹配 domain exclude：排除"}),`
`,(0,n.jsx)(e.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,n.jsx)(e.li,{children:"否则：包含"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`domain 和/或 glob 包含（可能也有排除）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,n.jsx)(e.li,{children:"否则，实体列在 entities exclude 中：排除"}),`
`,(0,n.jsx)(e.li,{children:"否则，实体匹配 glob include：包含"}),`
`,(0,n.jsx)(e.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,n.jsx)(e.li,{children:"否则，实体匹配 domain include：包含"}),`
`,(0,n.jsx)(e.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`domain 和/或 glob 排除（无 domain 和/或 glob 包含）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,n.jsx)(e.li,{children:"否则，实体列在 exclude 中：排除"}),`
`,(0,n.jsx)(e.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,n.jsx)(e.li,{children:"否则，实体匹配 domain exclude：排除"}),`
`,(0,n.jsx)(e.li,{children:"否则：包含"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`无 domain 和/或 glob 包含或排除
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,n.jsx)(e.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"实体 glob 中可以使用以下字符："}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"*"}),` - 星号代表零个、一个或多个字符
`,(0,n.jsx)(e.code,{children:"?"})," - 问号代表零个或一个字符"]}),`
`,(0,n.jsxs)(e.h3,{id:"常见筛选示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见筛选示例",children:"#"}),"常见筛选示例"]}),`
`,(0,n.jsxs)(e.p,{children:["要隐藏某些实体或域的活动，请添加 ",(0,n.jsx)(e.code,{children:"exclude"})," 参数："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example of excluding domains and entities from activity tracking (formerly called logbook)"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"logbook"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  exclude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entities"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.last_boot"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.date"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_globs"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.weather_*"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    domains"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sun"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["要仅查看特定实体或域的活动，请使用 ",(0,n.jsx)(e.code,{children:"include"})," 参数："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example to show how to only track the activity of the listed domains and entities"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"logbook"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  include"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    domains"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"media_player"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["您还可以使用 ",(0,n.jsx)(e.code,{children:"include"})," 列表，并通过 ",(0,n.jsx)(e.code,{children:"exclude"})," 列表过滤掉某些实体或域。通常，如果您在 include 一侧定义了域，并希望过滤掉其中一些特定实体，这种方式才有意义。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example of combining include and exclude configurations for activity tracking"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"logbook"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  include"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    domains"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"media_player"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  exclude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entities"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.last_boot"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.date"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_globs"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.weather_*"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"隐藏实体和域",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#隐藏实体和域",children:"#"}),"隐藏实体和域"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您使用 ",(0,n.jsx)(e.code,{children:"sensor.date"})," 在 UI 中显示当前日期，但不希望每天在 ",(0,n.jsx)(e.strong,{children:"Activity"})," 面板中看到它的变化，您可以将其隐藏。要隐藏实体，请将它们添加到 ",(0,n.jsx)(e.code,{children:"exclude"})," > ",(0,n.jsx)(e.code,{children:"entities"})," 列表中。"]}),`
`,(0,n.jsxs)(e.p,{children:["要隐藏整个域的所有活动，请将其添加到 ",(0,n.jsx)(e.code,{children:"exclude"})," > ",(0,n.jsx)(e.code,{children:"domains"})," 列表中。例如，如果您仅在自动化中使用 ",(0,n.jsx)(e.code,{children:"sun"})," 域，您可能不希望在 ",(0,n.jsx)(e.strong,{children:"Activity"})," 面板中看到每次日出和日落。"]}),`
`,(0,n.jsxs)(e.p,{children:["被隐藏的实体仍会占用数据库空间。为了节省空间，请在 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html",children:"Recorder"})," 集成中将它们排除。"]}),`
`,(0,n.jsxs)(e.h3,{id:"自定义条目",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自定义条目",children:"#"}),"自定义条目"]}),`
`,(0,n.jsxs)(e.p,{children:["要在 ",(0,n.jsx)(e.strong,{children:"Activity"})," 面板中添加您自己的条目，请在自动化或脚本中使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/logbook.log/",children:(0,n.jsx)(e.strong,{children:"记录活动"})})," 动作。"]}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsxs)(e.p,{children:[`
在不带 `,(0,n.jsx)(e.code,{children:"domain"})," 或 ",(0,n.jsx)(e.code,{children:"entity_id"})," 的情况下调用 ",(0,n.jsx)(e.code,{children:"logbook.log"})," 动作时，条目将以 ",(0,n.jsx)(e.code,{children:"logbook"})," 域添加。如果您希望这些条目显示在您的 ",(0,n.jsx)(e.strong,{children:"Activity"})," 面板中，请确保 ",(0,n.jsx)(e.code,{children:"logbook"})," 域未被筛选掉。"]})}),`
`,(0,n.jsxs)(e.p,{children:[`:::note
有些实体的变化非常频繁，以至于会填满 `,(0,n.jsx)(e.strong,{children:"Activity"})," 面板。Home Assistant 不会显示这些实体的活动："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"具有测量单位、状态类（state class）或数值型设备类（device class）的传感器，例如温度或功率。"}),`
`,(0,n.jsx)(e.li,{children:`计数器（counter）、图像（image）和接近（proximity）实体。
:::`}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(o,{...s})}):o(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flogbook.md"]={toc:[{id:"在-activity-面板中查看活动",text:"在 Activity 面板中查看活动",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置筛选器",text:"配置筛选器",depth:2},{id:"常见筛选示例",text:"常见筛选示例",depth:3},{id:"隐藏实体和域",text:"隐藏实体和域",depth:3},{id:"自定义条目",text:"自定义条目",depth:3},{id:"动作列表",text:"动作列表",depth:2}],title:"Activity",headingTitle:"",frontmatter:{title:"Activity",ha_release:.7,ha_domain:"logbook",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"system",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"有关如何为 Home Assistant 启用 Activity 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何为 Home Assistant 启用 Activity 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:c})}}]);