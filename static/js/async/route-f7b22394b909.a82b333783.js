"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["gyf"],{qz(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"geosphere-austria-warnings",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#geosphere-austria-warnings",children:"#"}),"GeoSphere Austria Warnings"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"GeoSphere Austria Warnings"})," 集成 提供由奥地利国家气象服务机构 ",(0,r.jsx)(e.a,{href:"https://www.geosphere.at",rel:"noopener noreferrer",target:"_blank",children:"GeoSphere Austria"}),"（前身为 ZAMG）发布的官方天气预警。"]}),`
`,(0,r.jsx)(e.p,{children:"预警按奥地利市镇发布，涵盖风暴、降雨、降雪、道路结冰、雷暴、高温和严寒事件，严重程度分为黄色、橙色和红色。"}),`
`,(0,r.jsxs)(e.p,{children:["预警数据由 GeoSphere Austria 根据 ",(0,r.jsx)(e.a,{href:"https://creativecommons.org/licenses/by/4.0/",rel:"noopener noreferrer",target:"_blank",children:"Creative Commons Attribution 4.0"})," 许可证提供。"]}),`
`,(0,r.jsxs)(e.h2,{id:"使用场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"当您的家或奥地利其他地点发布官方天气预警时收到通知。"}),`
`,(0,r.jsx)(e.li,{children:"当预警级别上升时触发自动化，例如关闭遮阳罩或禁用灌溉。"}),`
`,(0,r.jsx)(e.li,{children:"在您的仪表盘上显示当前预警级别。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"预警仅针对奥地利市镇提供。该集成会根据您选择的位置确定所属市镇，因此该位置必须位于奥地利境内。"}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 GeoSphere Austria Warnings service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=geosphere_austria_warnings",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=geosphere_austria_warnings",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"GeoSphere Austria Warnings"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Location"})}),"：要监控的位置。将针对该位置所在的奥地利市镇提供预警。默认为您的 Home Assistant 位置。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"要监控多个市镇，请为每个位置添加单独的条目。每个条目仅覆盖一个市镇。如果您选择的位置位于已监控的市镇内，则不会再次添加该条目。"}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(e.p,{children:["每个条目会添加一个以所监控市镇命名的服务型 设备，提供以下 实体。该设备链接到 ",(0,r.jsx)(e.a,{href:"https://warnungen.zamg.at/",rel:"noopener noreferrer",target:"_blank",children:"warnungen.zamg.at"}),"，您可以在那里查询每条预警的详细信息。"]}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(e.p,{children:["GeoSphere Austria 发布的每条预警都包含开始时间和结束时间。已经开始的预警计为",(0,r.jsx)(e.em,{children:"生效中"}),"。GeoSphere Austria 已发布但稍后才开始生效的预警计为",(0,r.jsx)(e.em,{children:"提前"}),"预警，以便您在其生效前做好准备。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"生效中预警级别"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：当前所有生效中预警的最高严重程度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"可能的状态"}),"：无预警、黄色、橙色、红色。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"生效中预警"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：当前生效中预警的数量。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"单位"}),"：条"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"提前预警级别"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：所有稍后开始生效的预警中的最高严重程度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"可能的状态"}),"：无预警、黄色、橙色、红色。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"提前预警"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：稍后开始生效的预警数量。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"单位"}),"：条"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果您在 Home Assistant 2026.11 之前添加了位置，其",(0,r.jsx)(e.strong,{children:"生效中预警级别"}),"传感器将保留之前的实体 ID，例如 ",(0,r.jsx)(e.code,{children:"sensor.innsbruck_warning_level"}),"。"]}),`
`,(0,r.jsxs)(e.h4,{id:"预警详情",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#预警详情",children:"#"}),"预警详情"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"生效中预警级别"}),"和",(0,r.jsx)(e.strong,{children:"提前预警级别"}),"会添加属性，用于描述其状态背后所包含预警中的一条选定预警。"]}),`
`,(0,r.jsx)(e.p,{children:"选择时优先考虑您可以立即采取行动的预警：高温和严寒预警的优先级比风暴、降雨、降雪、道路结冰和雷暴预警低一个严重程度层级，因为它们描述的是一种环境状况而非突发事件。在优先级相同的预警中，会优先选择最先结束的那一条。传感器状态本身始终报告真实的最高严重程度，不会因该排序而降低。"}),`
`,(0,r.jsx)(e.p,{children:"两个传感器都提供以下属性："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"type"}),"：天气事件的类型。为 ",(0,r.jsx)(e.code,{children:"storm"}),"、",(0,r.jsx)(e.code,{children:"rain"}),"、",(0,r.jsx)(e.code,{children:"snow"}),"、",(0,r.jsx)(e.code,{children:"black_ice"}),"、",(0,r.jsx)(e.code,{children:"thunderstorm"}),"、",(0,r.jsx)(e.code,{children:"heat"})," 或 ",(0,r.jsx)(e.code,{children:"cold"})," 之一。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"start"}),"：预警开始的时间，采用 ISO 8601 格式。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"end"}),"：预警结束的时间，采用 ISO 8601 格式。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"warning_id"}),"：GeoSphere Austria 分配给该预警的标识符。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"level"}),"：所选预警的严重程度。为 ",(0,r.jsx)(e.code,{children:"yellow"}),"、",(0,r.jsx)(e.code,{children:"orange"})," 或 ",(0,r.jsx)(e.code,{children:"red"})," 之一。当存在优先级较低但严重程度较高的预警时，此值可能低于传感器状态。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["当没有预警时，传感器状态为",(0,r.jsx)(e.strong,{children:"无预警"}),"，且这些属性不会被设置。"]}),`
`,(0,r.jsxs)(e.p,{children:["要获取每条预警的完整文本、影响和建议，请使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/actions/geosphere_austria_warnings.get_warnings/index.html",children:"Get warnings"})," 动作。"]}),`
`,(0,r.jsxs)(e.h2,{id:"动作列表",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"自动化示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,r.jsx)(e.p,{children:"该集成的真正强大之处在于可以基于官方天气预警创建自动化。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化发送天气预警通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化发送天气预警通知",children:"#"}),"自动化：发送天气预警通知"]}),`
`,(0,r.jsx)(e.p,{children:"当天气预警生效时收到通知。"}),`
`,(0,r.jsxs)(e.p,{children:["实体以所监控的市镇命名，例如 ",(0,r.jsx)(e.code,{children:"sensor.innsbruck_active_warning_level"}),"。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"实体"}),"：Innsbruck active warning level（",(0,r.jsx)(e.code,{children:"sensor.innsbruck_active_warning_level"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"到"}),"：黄色"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"到"}),"：橙色"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"到"}),"：红色"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,r.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"消息"}),"：",(0,r.jsx)(e.code,{children:"Warning level {{ states('sensor.innsbruck_active_warning_level') }} with {{ states('sensor.innsbruck_active_warnings') }} active warning(s) for Innsbruck."})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标题"}),"：",(0,r.jsx)(e.code,{children:"Weather warning"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"天气预警通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify on weather warning"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.innsbruck_active_warning_level"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      to:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - yellow"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - orange"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - red"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Weather warning"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >-"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Warning level {{ states('sensor.innsbruck_active_warning_level') }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          with {{ states('sensor.innsbruck_active_warnings') }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          active warning(s) for Innsbruck."})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化在严重预警开始前做好准备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在严重预警开始前做好准备",children:"#"}),"自动化：在严重预警开始前做好准备"]}),`
`,(0,r.jsx)(e.p,{children:"当 GeoSphere Austria 发布一条稍后开始生效的橙色或红色预警时收到通知，并附带天气事件类型及其开始时间。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"实体"}),"：Innsbruck advance warning level（",(0,r.jsx)(e.code,{children:"sensor.innsbruck_advance_warning_level"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"到"}),"：橙色、红色"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,r.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"消息"}),"：",(0,r.jsx)(e.code,{children:"{{ state_attr('sensor.innsbruck_advance_warning_level', 'type') }} warning for Innsbruck starts at {{ state_attr('sensor.innsbruck_advance_warning_level', 'start') | as_datetime | as_local }}."})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标题"}),"：",(0,r.jsx)(e.code,{children:"Weather warning ahead"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"预警开始前通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify before a severe warning starts"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.innsbruck_advance_warning_level"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      to:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - orange"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - red"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Weather warning ahead"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >-"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ state_attr('sensor.innsbruck_advance_warning_level', 'type') }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          warning for Innsbruck starts at"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ state_attr('sensor.innsbruck_advance_warning_level', 'start')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"             | as_datetime | as_local }}."})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(e.p,{children:"该集成每 5 分钟轮询一次 GeoSphere Austria 预警服务。每次轮询会先检查 GeoSphere Austria 是否发布了新的预警数据，只有在数据发生变化时才下载完整数据。无需身份验证或 API 密钥。"}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"预警仅适用于奥地利境内的位置。"}),`
`,(0,r.jsx)(e.li,{children:"预警按市镇解析。同一市镇内的位置会收到相同的预警，即使当地条件有所不同。"}),`
`,(0,r.jsx)(e.li,{children:"该集成按原样报告 GeoSphere Austria 发布的预警；它本身不进行天气预报或对天气数据进行解读。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"未找到奥地利市镇",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未找到奥地利市镇",children:"#"}),"未找到奥地利市镇"]}),`
`,(0,r.jsx)(e.p,{children:"所选位置位于奥地利境外，或距离任何市镇边界太远。请检查纬度和经度，并选择奥地利境内的位置。"}),`
`,(0,r.jsx)(e.p,{children:"如果此消息出现在之前正常工作的条目上，则说明所配置的位置已无法解析到某个市镇。请删除该条目，并使用奥地利境内的位置重新添加。"}),`
`,(0,r.jsxs)(e.h3,{id:"实体不可用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体不可用",children:"#"}),"实体不可用"]}),`
`,(0,r.jsxs)(e.p,{children:["无法访问 GeoSphere Austria 预警服务。请检查您的互联网连接，以及 ",(0,r.jsx)(e.a,{href:"https://warnungen.zamg.at/",rel:"noopener noreferrer",target:"_blank",children:"warnungen.zamg.at"})," 是否可以访问。一旦服务恢复可用，该集成会自动恢复。"]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgeosphere_austria_warnings.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"预警详情",text:"预警详情",depth:4},{id:"动作列表",text:"动作列表",depth:2},{id:"自动化示例",text:"自动化示例",depth:2},{id:"自动化发送天气预警通知",text:"自动化：发送天气预警通知",depth:3},{id:"自动化在严重预警开始前做好准备",text:"自动化：在严重预警开始前做好准备",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"未找到奥地利市镇",text:"未找到奥地利市镇",depth:3},{id:"实体不可用",text:"实体不可用",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"GeoSphere Austria Warnings",headingTitle:"GeoSphere Austria Warnings",frontmatter:{title:"GeoSphere Austria Warnings",ha_release:2026.8,ha_domain:"geosphere_austria_warnings",ha_integration_type:"service",ha_category:["Public warnings"],ha_iot_class:"Cloud Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@tklecka"],ha_platforms:["sensor"],description:"如何在 Home Assistant 中集成 GeoSphere Austria 官方天气预警的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 GeoSphere Austria 官方天气预警的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:t})}}]);