"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["9vt"],{hYX(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"workday",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#workday",children:"#"}),"Workday"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Workday"})," 集成 用于指示某一天是否为工作日。默认情况下，它检查今天。通过",(0,n.jsx)(e.strong,{children:"偏移量（Offset）"}),"选项，它可以改为检查更晚或更早的一天，例如明天。"]}),`
`,(0,n.jsxs)(e.p,{children:["它允许指定一周中的哪些天算作工作日，并使用 Python 模块 ",(0,n.jsx)(e.a,{href:"https://pypi.org/project/holidays/",rel:"noopener noreferrer",target:"_blank",children:"holidays 库"}),"来纳入特定地区的公共假期信息。"]}),`
`,(0,n.jsx)(e.p,{children:"这可用于创建在工作日和非工作日执行不同操作的每日自动化。例如，如果是工作日，您可以让卧室灯在早上 7 点（柔和地）亮起，而如果是非工作日则等到 11 点。"}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"workday"})," 集成 还提供了一个 日历 实体，可用于查看即将到来的工作日。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsxs)(e.p,{children:["请查看",(0,n.jsx)(e.a,{href:"https://github.com/vacanza/holidays#available-countries",rel:"noopener noreferrer",target:"_blank",children:"国家列表"}),"，了解每个国家可用的次级区划（subdivision，例如省、州和地区）。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置-1",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Workday service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=workday",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=workday",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Workday"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"自定义假期"}),"和",(0,n.jsx)(e.strong,{children:"国家设置"}),"部分是折叠的。选择一个部分将其展开。仅当所选国家有设置时，才会显示",(0,n.jsx)(e.strong,{children:"国家设置"}),"部分。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Country"})}),"：您想使用其公共假期的国家。留空则以空的假期集合开始。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Days to include"})}),"：算作工作日的星期几。默认为周一至周五。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Days to exclude"})}),"：不算作工作日的日子。默认为周六、周日和",(0,n.jsx)(e.strong,{children:"假期（Holidays）"}),"。请参阅下方关于",(0,n.jsx)(e.strong,{children:"假期（Holidays）"}),"关键字的重要信息。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Offset"})}),"：偏移被检查日期的天数。默认值 ",(0,n.jsx)(e.code,{children:"0"})," 检查今天。输入 ",(0,n.jsx)(e.code,{children:"1"})," 可检查明天是否为工作日，例如用于为第二天做准备的晚间自动化。您可以输入 -10 到 10 之间的值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Add holidays"})}),"：输入格式为 ",(0,n.jsx)(e.code,{children:"YYYY-MM-DD"})," 的日期或格式为 ",(0,n.jsx)(e.code,{children:"YYYY-MM-DD,YYYY-MM-DD"})," 的日期范围，将其添加为假期。位于",(0,n.jsx)(e.strong,{children:"自定义假期"}),"下。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Remove holidays"})}),"：输入格式为 ",(0,n.jsx)(e.code,{children:"YYYY-MM-DD"})," 的日期、格式为 ",(0,n.jsx)(e.code,{children:"YYYY-MM-DD,YYYY-MM-DD"})," 的日期范围，或假期名称的一部分（例如，",(0,n.jsx)(e.code,{children:"christmas"})," 可匹配 ",(0,n.jsx)(e.code,{children:"Christmas Day"}),"），将其从假期列表中移除。位于",(0,n.jsx)(e.strong,{children:"自定义假期"}),"下。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Language for named holidays"})}),"：假期名称的语言。用于匹配您在",(0,n.jsx)(e.strong,{children:"移除假期"}),"（位于",(0,n.jsx)(e.strong,{children:"自定义假期"}),"下）中输入的名称。位于",(0,n.jsx)(e.strong,{children:"国家设置"}),"下。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Subdivision of country"})}),"（可选）：所选国家的次级区划（如有或需要）。位于",(0,n.jsx)(e.strong,{children:"国家设置"}),"下。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Additional category as holiday"})}),"：要包含的其他假期类别。请在 ",(0,n.jsx)(e.a,{href:"https://pypi.org/project/holidays/",rel:"noopener noreferrer",target:"_blank",children:"holidays 库网页"}),"上查看每个国家支持的类别。位于",(0,n.jsx)(e.strong,{children:"国家设置"}),"下。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Include Sundays as holidays"})}),"：将所有周日添加到该国家的假期中。仅对支持该功能的国家显示，例如瑞典和挪威。默认关闭。位于",(0,n.jsx)(e.strong,{children:"国家设置"}),"下。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Mark estimated Islamic holidays"})}),"：在日期为估算值的伊斯兰假期名称中添加“estimated”（估算）。仅对支持该功能的国家显示。默认值取决于国家。位于",(0,n.jsx)(e.strong,{children:"国家设置"}),"下。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Mark estimated Hindu holidays"})}),"：在日期为估算值的印度教假期名称中添加“estimated”（估算）。仅对支持该功能的国家显示，例如不丹。默认开启。位于",(0,n.jsx)(e.strong,{children:"国家设置"}),"下。"]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsxs)(e.p,{children:[`
`,(0,n.jsx)(e.strong,{children:"假期（Holidays）"}),"关键字代表从 holidays 库导入的假期列表，以及在",(0,n.jsx)(e.strong,{children:"添加假期"}),"配置选项中添加的假期。当您在配置选项",(0,n.jsx)(e.strong,{children:"要排除的日子"}),"中选择",(0,n.jsx)(e.strong,{children:"假期（Holidays）"}),"时，假期列表中的日子将从工作日列表中排除。这意味着如果某个假期落在定义为工作日的星期几上，那一天就不算作工作日（工作日传感器的状态将为",(0,n.jsx)(e.strong,{children:"关闭（Off）"}),"）。"]})}),`
`,(0,n.jsxs)(e.h2,{id:"选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsx)(e.p,{children:"要为 Workday 定义选项，请按照以下步骤操作："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 Home Assistant 中，前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"如果配置了多个 Workday 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此服务的选项。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/screenshots/service-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["编辑选项，然后选择 ",(0,n.jsx)(e.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["这些选项与您在配置期间设置的选项相同，只是",(0,n.jsx)(e.strong,{children:"国家"}),"无法更改。要使用其他国家，请添加另一个 Workday 条目。更改选项后，集成会重新加载。"]}),`
`,(0,n.jsxs)(e.h2,{id:"实体",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,n.jsx)(e.p,{children:"Workday 集成提供以下实体。"}),`
`,(0,n.jsxs)(e.h3,{id:"二进制传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(e.p,{children:["当被检查的日子是工作日时，二进制传感器为",(0,n.jsx)(e.strong,{children:"开启（On）"}),"，否则为",(0,n.jsx)(e.strong,{children:"关闭（Off）"}),"。被检查的日子是今天加上您在",(0,n.jsx)(e.strong,{children:"偏移量"}),"中设置的天数。该传感器在午夜更新。"]}),`
`,(0,n.jsx)(e.p,{children:"二进制传感器具有以下属性："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"workdays"}),"：您在",(0,n.jsx)(e.strong,{children:"要包含的日子"}),"中设置的星期几。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"excludes"}),"：您在",(0,n.jsx)(e.strong,{children:"要排除的日子"}),"中设置的日子。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"days_offset"}),"：您在",(0,n.jsx)(e.strong,{children:"偏移量"}),"中设置的天数。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"日历",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历",children:"#"}),"日历"]}),`
`,(0,n.jsxs)(e.p,{children:["日历将今年和明年的每个工作日显示为全天事件。与二进制传感器一样，它会考虑",(0,n.jsx)(e.strong,{children:"偏移量"}),"：当",(0,n.jsx)(e.strong,{children:"偏移量"}),"为 ",(0,n.jsx)(e.code,{children:"1"})," 时，某一天的事件表示下一天是工作日。"]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"workday-自动化示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#workday-自动化示例",children:"#"}),"Workday 自动化示例"]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化在工作日打开加热器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在工作日打开加热器",children:"#"}),"自动化：在工作日打开加热器"]}),`
`,(0,n.jsx)(e.p,{children:"此自动化在 08:00 打开加热器，但仅在工作日。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),"：时间：08:00"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"条件"}),`：状态
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：Workday 传感器"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"状态"}),"：On"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：打开开关
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：加热器"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"工作日开启加热器的 YAML 示例"}),`
`,(0,n.jsxs)(e.p,{children:["在此示例中，二进制传感器为 ",(0,n.jsx)(e.code,{children:"binary_sensor.workday_sensor_us"}),"。您的传感器的实体 ID 取决于您的 Workday 条目的名称。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn on heater on workdays"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "08:00:00"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.workday_sensor_us"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "on"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switch.turn_on"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.heater"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"数据获取与限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据获取与限制",children:"#"}),"数据获取与限制"]}),`
`,(0,n.jsxs)(e.p,{children:["数据完全从 ",(0,n.jsx)(e.a,{href:"https://pypi.org/project/holidays/",rel:"noopener noreferrer",target:"_blank",children:"holidays 库"}),"离线加载，没有任何数据获取操作。"]}),`
`,(0,n.jsxs)(e.p,{children:["新创建的假期或其他配置选项完全基于 ",(0,n.jsx)(e.a,{href:"https://pypi.org/project/holidays/",rel:"noopener noreferrer",target:"_blank",children:"holidays 库"}),"的发布版本。"]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.p,{children:["该集成完全依赖于 ",(0,n.jsx)(e.a,{href:"https://pypi.org/project/holidays/",rel:"noopener noreferrer",target:"_blank",children:"holidays 库"}),"提供的信息。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您缺少某个假期，请查看 ",(0,n.jsx)(e.a,{href:"https://github.com/vacanza/python-holidays",rel:"noopener noreferrer",target:"_blank",children:"holidays 仓库"}),`。
您所在国家的某些假期可能并非实际的官方假期，因此被归入需要单独选择的特殊类别。
缺失的假期或不正确的日期需要直接在 `,(0,n.jsx)(e.a,{href:"https://github.com/vacanza/python-holidays",rel:"noopener noreferrer",target:"_blank",children:"holidays 仓库"}),"中提出。"]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(d,{...s})}):d(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fworkday.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"配置-1",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"实体",text:"实体",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"日历",text:"日历",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"workday-自动化示例",text:"Workday 自动化示例",depth:2},{id:"自动化在工作日打开加热器",text:"自动化：在工作日打开加热器",depth:3},{id:"数据获取与限制",text:"数据获取与限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Workday",headingTitle:"Workday",frontmatter:{title:"Workday",ha_release:.41,ha_domain:"workday",ha_integration_type:"service",ha_category:["Calendars & to-dos","Calculate a value"],ha_iot_class:"Local Polling",ha_quality_scale:"internal",ha_config_flow:!0,ha_codeowners:["@fabaff","@gjohansson-ST"],ha_platforms:["binary_sensor","calendar","diagnostics"],description:"根据您的工作日和所在国家的公共假期，检查今天或您选择的某一天是否为工作日。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"根据您的工作日和所在国家的公共假期，检查今天或您选择的某一天是否为工作日。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);