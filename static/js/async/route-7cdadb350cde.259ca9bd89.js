"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["9t4"],{JZH(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"time--date",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#time--date",children:"#"}),"Time & Date"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Time & Date"})," 集成 集成提供以不同格式显示当前日期或时间的传感器。所有数值均基于在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open Settings > System > General in your Home Assistant instance."})})," 中配置的时区。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Time & Date service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=time_date",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=time_date",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Time & Date"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,n.jsx)(s.p,{children:"在设置过程中，选择传感器类型。该集成会以所选格式创建一个传感器。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Sensor type"})}),"：以给定格式提供数据的日期、时间或日期时间传感器。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"可用选项包括："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Time"}),"：当前本地时间，例如 ",(0,n.jsx)(s.code,{children:"14:30"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Date"}),"：当前日期，例如 ",(0,n.jsx)(s.code,{children:"2026-04-12"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Date & Time"}),"：当前日期和时间，例如 ",(0,n.jsx)(s.code,{children:"2026-04-12, 14:30"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Date & Time (UTC)"}),"：UTC 格式的当前日期和时间，例如 ",(0,n.jsx)(s.code,{children:"2026-04-12, 12:30"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Date & Time (ISO)"}),"：ISO 8601 格式的当前日期和时间，例如 ",(0,n.jsx)(s.code,{children:"2026-04-12T14:30:00"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Time & Date"}),"：当前时间和日期（顺序相反），例如 ",(0,n.jsx)(s.code,{children:"14:30, 2026-04-12"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Time (UTC)"}),"：UTC 格式的当前时间，例如 ",(0,n.jsx)(s.code,{children:"12:30"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Time & Date"})," 集成提供以下实体。"]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"根据配置期间选择的传感器类型，可以使用以下传感器之一。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Time"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当前本地时间，格式为 ",(0,n.jsx)(s.code,{children:"HH:MM"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Date"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当前日期，格式为 ",(0,n.jsx)(s.code,{children:"YYYY-MM-DD"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Date & Time"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当前日期和时间，格式为 ",(0,n.jsx)(s.code,{children:"YYYY-MM-DD, HH:MM"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Date & Time (UTC)"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：UTC 格式的当前日期和时间，格式为 ",(0,n.jsx)(s.code,{children:"YYYY-MM-DD, HH:MM"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Date & Time (ISO)"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：ISO 8601 格式 ",(0,n.jsx)(s.code,{children:"YYYY-MM-DDTHH:MM:SS"})," 的当前日期和时间。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Time & Date"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当前时间和日期（顺序相反），格式为 ",(0,n.jsx)(s.code,{children:"HH:MM, YYYY-MM-DD"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Time (UTC)"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：UTC 格式的当前时间，格式为 ",(0,n.jsx)(s.code,{children:"HH:MM"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["您可以按照",(0,n.jsx)(s.a,{href:"/home-assistant/dashboards/cards/index.html#to-add-a-card-from-a-view",children:"从视图添加卡片的说明"}),"，在仪表盘视图中显示传感器实体的数据。"]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"包含时间的传感器每分钟更新一次。仅日期的传感器每天午夜更新一次。"}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
  `,(0,n.jsx)(s.img,{src:"/home-assistant/images/screenshots/time_date.png"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"创建自定义时间和日期传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建自定义时间和日期传感器",children:"#"}),"创建自定义时间和日期传感器"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您想要一个具有自定义日期或时间格式的传感器，可以在 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件中创建一个",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/template/index.html",children:"模板传感器"}),"。下面的示例使用通过 ",(0,n.jsx)(s.strong,{children:"Date & Time (ISO)"})," 传感器类型创建的传感器作为数据源，并使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/timestamp_custom/index.html",children:(0,n.jsx)(s.code,{children:"timestamp_custom()"})})," 以标准 ",(0,n.jsx)(s.a,{href:"https://docs.python.org/3/library/datetime.html#strftime-and-strptime-behavior",rel:"noopener noreferrer",target:"_blank",children:"Python datetime 格式化"}),"对其进行重新格式化。"]}),`
`,(0,n.jsxs)(s.p,{children:["将以下内容添加到您的 ",(0,n.jsx)(s.code,{children:"configuration.yaml"}),` 中：
更改 `,(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件后，",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Date and time"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            as_timestamp(states('sensor.date_time_iso'))"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            | timestamp_custom('%A %B %-d, %I:%M %p')"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        icon"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "mdi:calendar-clock"'})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["这需要在此集成中设置 ",(0,n.jsx)(s.strong,{children:"Date & Time (ISO)"})," 传感器类型。"]}),`
`,(0,n.jsxs)(s.h2,{id:"更多与时间相关的资源",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多与时间相关的资源",children:"#"}),"更多与时间相关的资源"]}),`
`,(0,n.jsxs)(s.p,{children:["有关在模板中使用与时间相关的变量和传感器的更多信息，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/today_at/index.html",children:(0,n.jsx)(s.code,{children:"today_at"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/now/index.html",children:(0,n.jsx)(s.code,{children:"now"})})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/as_timestamp/index.html",children:(0,n.jsx)(s.code,{children:"as_timestamp"})})," 的模板函数参考。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftime_date.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"创建自定义时间和日期传感器",text:"创建自定义时间和日期传感器",depth:2},{id:"更多与时间相关的资源",text:"更多与时间相关的资源",depth:2}],title:"Time & Date",headingTitle:"Time & Date",frontmatter:{title:"Time & Date",ha_release:"pre 0.7",ha_domain:"time_date",ha_integration_type:"service",ha_category:["Calculate a value"],ha_iot_class:"Local Push",ha_quality_scale:"internal",ha_config_flow:!0,ha_codeowners:["@fabaff"],ha_platforms:["sensor"],description:"在 Home Assistant 中创建时间和日期传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中创建时间和日期传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);