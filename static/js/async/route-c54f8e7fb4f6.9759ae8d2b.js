"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["v7l"],{J9(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"meteoalarm",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#meteoalarm",children:"#"}),"MeteoAlarm"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"MeteoAlarm"})," 集成 显示欧洲各国气象服务发布在 ",(0,n.jsx)(s.a,{href:"https://meteoalarm.org",rel:"noopener noreferrer",target:"_blank",children:"MeteoAlarm"}),"（EUMETNET）上的天气预警。它会为您选择的区域创建一个二进制传感器。当该区域有当前生效的预警时，传感器处于开启状态，其属性描述最严重的那个预警，例如其级别、类型、标题和说明。您可以用它来接收风暴、暴雨、高温或降雪的通知，或在仪表盘上显示预警。"]}),`
`,(0,n.jsx)(s.p,{children:"该集成每 5 分钟获取一次各国的公开 MeteoAlarm 数据源。无需账户或 API 密钥。"}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.p,{children:[`您需要所在区域的 EMMA_ID 代码，或 MeteoAlarm 所使用的区域名称。
EMMA_ID 标识的是一个 MeteoAlarm 预警区域，而不是一个地址。
它由五个字符组成：两位字母的国家代码加三位数字，例如 `,(0,n.jsx)(s.code,{children:"DK008"})," 或 ",(0,n.jsx)(s.code,{children:"ES098"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"要查找 EMMA_ID 代码："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["打开 ",(0,n.jsx)(s.a,{href:"https://saratoga-weather.org/meteoalarm-map/",rel:"noopener noreferrer",target:"_blank",children:"MeteoAlarm EMMA_ID 区域浏览器"}),"。搜索您的地址，或放大到您所在的位置。"]}),`
`,(0,n.jsxs)(s.li,{children:[`将鼠标悬停在您的区域上。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["提示框会显示代码，例如 ",(0,n.jsx)(s.strong,{children:"EMMA_ID: DK008"}),"，以及 ",(0,n.jsx)(s.strong,{children:"Name"})," 旁边的区域名称。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Center"})," 旁边的坐标是该区域的中心。地图下方的 ",(0,n.jsx)(s.strong,{children:"LAT"})," 和 ",(0,n.jsx)(s.strong,{children:"LON"})," 显示的是光标的位置。两者都不是代码。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`记下代码或区域名称。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["添加集成时，您将在 ",(0,n.jsx)(s.strong,{children:"Region"})," 字段中输入它。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:'代码是最安全的选择：有些名称会出现在多个区域中，而且名称是按正则表达式匹配的。例如在西班牙，内陆和沿海区域的名称往往相似，例如 "Ceuta" 和 "Costa - Ceuta"，因此名称 "Ceuta" 也会匹配到沿海区域。'}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 MeteoAlarm service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=meteoalarm",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=meteoalarm",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"MeteoAlarm"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Country"})}),"：要使用其 MeteoAlarm 数据源的国家。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Region"})}),"：MeteoAlarm 显示的区域名称，或其 EMMA_ID 代码。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Language"})}),"：预警文本的语言。默认为您 Home Assistant 的语言。并非每个国家都以每种语言发布预警。如果预警没有您所用语言的版本，文本将以数据源中的第一种语言显示。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 在添加区域之前会检查能否加载该国家的数据源。它无法检查区域本身，因为 MeteoAlarm 的数据源只列出当前有预警的区域。如果 MeteoAlarm 显示您的区域有预警而传感器从未开启，请检查区域名称或代码。"}),`
`,(0,n.jsx)(s.p,{children:"您可以添加多个区域。每个区域和语言的组合只能添加一次。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.h3,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsx)(s.p,{children:"对于每个区域，该集成会创建一个二进制传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"开启"}),"：该区域至少有一个当前生效的预警。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"关闭"}),"：没有当前生效的预警。已过期的预警不会使传感器开启，即使数据源中仍列出该预警。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["当传感器开启时，其属性描述当前最严重的预警。预警按其知晓级别（awareness level）排序，然后按严重程度排序。这些属性来自预警的 ",(0,n.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Common_Alerting_Protocol",rel:"noopener noreferrer",target:"_blank",children:"CAP"})," 消息，并因国家而异，但通常包括："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"awareness_level"}),"：级别和颜色，例如 ",(0,n.jsx)(s.code,{children:"3; orange; Severe"}),"。预警分为黄色（2）、橙色（3）或红色（4）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"awareness_type"}),"：天气类型，例如 ",(0,n.jsx)(s.code,{children:"1; Wind"})," 或 ",(0,n.jsx)(s.code,{children:"8; forest-fire"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"event"}),"、",(0,n.jsx)(s.code,{children:"headline"}),"、",(0,n.jsx)(s.code,{children:"description"})," 和 ",(0,n.jsx)(s.code,{children:"instruction"}),"：预警的文本内容。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"onset"}),"、",(0,n.jsx)(s.code,{children:"effective"})," 和 ",(0,n.jsx)(s.code,{children:"expires"}),"：天气预计开始的时间、预警生效的时间以及结束的时间。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"severity"}),"、",(0,n.jsx)(s.code,{children:"certainty"})," 和 ",(0,n.jsx)(s.code,{children:"urgency"}),"：CAP 分类。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"identifier"}),"、",(0,n.jsx)(s.code,{children:"message_type"}),"、",(0,n.jsx)(s.code,{children:"references"})," 和 ",(0,n.jsx)(s.code,{children:"sent"}),"：CAP 消息字段。它们标识每条预警，并将更新或取消与被替换的预警关联起来。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"传感器开启时属性的一个示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"awareness_level"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 3; orange; Severe"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"awareness_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 8; forest-fire"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"event"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Severe forest-fire warning"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"headline"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Orange forest-fire for Hedmark, Oppland"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  High grass and heather fire hazard in areas without snow until significant"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  amount of precipitation."})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"instruction"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Be very careful with open fire. Follow the instructions from the local"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  authorities."})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"onset"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2019-05-02T22:00:00+00:00"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"expires"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2019-05-03T21:59:00+00:00"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"severity"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Severe"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"certainty"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Likely"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"urgency"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Immediate"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"identifier"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 2.49.0.0.578.0.NO.190502140112.2805_190502"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"message_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Alert"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"attribution"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Information provided by MeteoAlarm"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"该集成每 5 分钟轮询一次该国家的 MeteoAlarm 数据源。如果无法访问 MeteoAlarm，错误会被记录一次，传感器将变为不可用，直到下一次成功更新。如果 Home Assistant 启动时无法访问 MeteoAlarm，集成会稍后重试设置。"}),`
`,(0,n.jsxs)(s.h2,{id:"meteoalarm-自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#meteoalarm-自动化示例",children:"#"}),"MeteoAlarm 自动化示例"]}),`
`,(0,n.jsx)(s.p,{children:"当您的区域收到预警时，二进制传感器会开启，因此您可以用它来获知新的天气预警。以下是一个入门示例。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化收到新预警时获得通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化收到新预警时获得通知",children:"#"}),"自动化：收到新预警时获得通知"]}),`
`,(0,n.jsx)(s.p,{children:"当您的区域收到天气预警时，在手机上收到通知，包含其标题、描述和时间。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：状态改变
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：您的 MeteoAlarm 二进制传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"从"}),"：关闭"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"到"}),"：开启"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：您的手机"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"标题"}),"和",(0,n.jsx)(s.strong,{children:"消息"}),"：读取传感器的 ",(0,n.jsx)(s.code,{children:"headline"}),"、",(0,n.jsx)(s.code,{children:"description"}),"、",(0,n.jsx)(s.code,{children:"onset"})," 和 ",(0,n.jsx)(s.code,{children:"expires"})," 属性的模板，如下面的 YAML 示例所示。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["使用",(0,n.jsx)(s.strong,{children:"从"}),"：关闭意味着当您的区域从没有预警变为至少有一个预警时，您会收到通知。当传感器已经开启时出现更多预警，或在预警仍然有效期间传感器从不可用恢复时，您不会再次收到通知。"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"新预警通知的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify me about weather warnings"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.meteoalarm"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      from: "off"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_phone"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        title: \"{{ state_attr('binary_sensor.meteoalarm', 'headline') }}\""})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ state_attr('binary_sensor.meteoalarm', 'description') }}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          From {{ state_attr('binary_sensor.meteoalarm', 'onset') }}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          until {{ state_attr('binary_sensor.meteoalarm', 'expires') }}."})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["将 ",(0,n.jsx)(s.code,{children:"binary_sensor.meteoalarm"})," 替换为您传感器的实体 ID，将 ",(0,n.jsx)(s.code,{children:"notify.my_phone"})," 替换为您手机的 notify 实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"传感器只显示一条预警，即最严重的那条。当同时有多条预警生效时，其余的不会显示。"}),`
`,(0,n.jsxs)(s.li,{children:["传感器从预警发布时开启，直到其过期，这可能早于天气预计发生的时间。一些气象服务（例如西班牙的 AEMET）会提前一两天发布预警。使用 ",(0,n.jsx)(s.code,{children:"onset"})," 属性可以查看天气预计开始的时间。"]}),`
`,(0,n.jsx)(s.li,{children:"区域按名称或 EMMA_ID 代码匹配。尚不支持按位置匹配。"}),`
`,(0,n.jsx)(s.li,{children:"并非每个国家在其数据源中使用相同的区域名称或代码，而且一些数据源会在预警过期后仍保留一段时间。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"MeteoAlarm YAML 配置导入失败"}),`
`,(0,n.jsxs)(s.h3,{id:"症状修复问题提示-meteoalarm-yaml-配置导入失败",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状修复问题提示-meteoalarm-yaml-配置导入失败",children:"#"}),"症状：修复问题提示 MeteoAlarm YAML 配置导入失败"]}),`
`,(0,n.jsx)(s.p,{children:'升级后，Home Assistant 显示修复问题 "The MeteoAlarm YAML configuration import failed"，并且该区域没有 MeteoAlarm 传感器。'}),`
`,(0,n.jsxs)(s.h4,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成的早期版本通过 YAML 设置。Home Assistant 启动时会导入您的 YAML 配置，并保留传感器的实体 ID，默认为 ",(0,n.jsx)(s.code,{children:"binary_sensor.meteoalarm"}),"。修复问题会说明导入失败的原因："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"MeteoAlarm could not be reached"}),"：Home Assistant 无法加载该国家的数据源。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"MeteoAlarm has no feed for that country"}),"：YAML 配置中的国家与任何 MeteoAlarm 数据源都不匹配。"]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方案",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案",children:"#"}),"解决方案"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"如果是 MeteoAlarm could not be reached，请检查您的互联网连接并重启 Home Assistant 再试。"}),`
`,(0,n.jsxs)(s.li,{children:["如果是 MeteoAlarm has no feed for that country，请更正 YAML 配置中的国家并重启 Home Assistant。国家必须按照 MeteoAlarm 数据源地址的写法书写，即 ",(0,n.jsx)(s.code,{children:"https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-<country>"}),"，例如 ",(0,n.jsx)(s.code,{children:"united-kingdom"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"或者，移除 YAML 配置，改在 UI 中添加集成。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["导入成功后，从您的 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件中移除 ",(0,n.jsx)(s.code,{children:"meteoalarm"})," 二进制传感器并重启 Home Assistant。"]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"传感器从不开启"}),`
`,(0,n.jsxs)(s.h3,{id:"症状meteoalarm-显示您的区域有预警但传感器保持关闭",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状meteoalarm-显示您的区域有预警但传感器保持关闭",children:"#"}),"症状：MeteoAlarm 显示您的区域有预警，但传感器保持关闭"]}),`
`,(0,n.jsx)(s.p,{children:"MeteoAlarm 网站显示您的区域有当前生效的预警，但二进制传感器保持关闭。"}),`
`,(0,n.jsxs)(s.h4,{id:"描述-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"MeteoAlarm 的数据源只列出当前有预警的区域，因此 Home Assistant 在添加时无法检查您输入的区域。如果名称与数据源中的区域不匹配，传感器将永远不会开启。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方案-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-1",children:"#"}),"解决方案"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["按照",(0,n.jsx)(s.a,{href:"#prerequisites",children:"前提条件"}),"下的步骤查找您区域的 EMMA_ID 代码。"]}),`
`,(0,n.jsxs)(s.li,{children:["移除该区域，然后在 ",(0,n.jsx)(s.strong,{children:"Region"})," 字段中使用其 EMMA_ID 代码重新添加。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
此集成与 MeteoAlarm 或 EUMETNET 无关联。`})})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmeteoalarm.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"meteoalarm-自动化示例",text:"MeteoAlarm 自动化示例",depth:2},{id:"自动化收到新预警时获得通知",text:"自动化：收到新预警时获得通知",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状修复问题提示-meteoalarm-yaml-配置导入失败",text:"症状：修复问题提示 MeteoAlarm YAML 配置导入失败",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方案",text:"解决方案",depth:4},{id:"症状meteoalarm-显示您的区域有预警但传感器保持关闭",text:"症状：MeteoAlarm 显示您的区域有预警，但传感器保持关闭",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方案-1",text:"解决方案",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"MeteoAlarm",headingTitle:"MeteoAlarm",frontmatter:{title:"MeteoAlarm",ha_release:.93,ha_domain:"meteoalarm",ha_integration_type:"service",ha_category:["Public warnings"],ha_iot_class:"Cloud Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@rolfberkenbosch","@mastermc0","@jjprz"],ha_platforms:["binary_sensor"],description:"关于如何在 Home Assistant 中从 MeteoAlarm 获取欧洲地区天气预警的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中从 MeteoAlarm 获取欧洲地区天气预警的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);