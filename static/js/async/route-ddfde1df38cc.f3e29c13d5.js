"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["q63"],{cX(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),a=r.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"holiday",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#holiday",children:"#"}),"Holiday"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Holiday"})," 集成 集成会向 Home Assistant 添加一个包含某个国家（以及可选的该国某个地区）公共节假日的 日历。您可以用它在日历仪表盘上查看即将到来的节假日，并驱动自动化，例如在公共节假日保持百叶窗关闭，或在特定节假日打开节日彩灯。"]}),`
`,(0,i.jsxs)(e.p,{children:["节假日数据来自 ",(0,i.jsx)(e.a,{href:"https://pypi.org/project/holidays/",rel:"noopener noreferrer",target:"_blank",children:"holidays"})," 库，该库涵盖大量国家及其地区。无需账户或互联网连接。"]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的国家",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的国家",children:"#"}),"支持的国家"]}),`
`,(0,i.jsxs)(e.p,{children:["该集成支持 ",(0,i.jsx)(e.a,{href:"https://pypi.org/project/holidays/",rel:"noopener noreferrer",target:"_blank",children:"holidays"})," 库所支持的所有国家和地区。添加集成时，",(0,i.jsx)(e.strong,{children:"国家/地区"}),"列表仅显示受支持的国家。有关国家、地区和节假日类别的完整列表，请参阅 ",(0,i.jsx)(e.a,{href:"https://holidays.readthedocs.io/en/latest/#available-countries",rel:"noopener noreferrer",target:"_blank",children:"holidays 库的受支持实体列表"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Holiday integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=holiday",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=holiday",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Holiday"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Country"})}),"：要显示节假日所在的国家。默认为您在 Home Assistant ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/basic/index.html",children:"常规设置"}),"中设置的国家。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Province"})}),"：国家的省、州或其他地区。某些地区有额外或不同的节假日。仅当所选国家有地区时才显示。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Categories"})}),"：要包含的其他节假日类别，例如银行或学校节假日。公共节假日始终包含在内。仅当所选国家有其他类别时才显示。有关每个国家支持的类别，请参阅 ",(0,i.jsx)(e.a,{href:"https://pypi.org/project/holidays/",rel:"noopener noreferrer",target:"_blank",children:"holidays"})," 库。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Include Sundays as holidays"})}),"：将所有星期日添加为该国的节假日。仅对支持此功能的国家显示，例如瑞典和挪威。默认关闭。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Mark estimated Islamic holidays"})}),"：在日期为估算值的伊斯兰节假日名称中添加“estimated（估算）”。仅对支持此功能的国家显示。默认值取决于国家。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Mark estimated Hindu holidays"})}),"：在日期为估算值的印度教节假日名称中添加“estimated（估算）”。仅对支持此功能的国家显示，例如不丹。默认开启。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"您可以多次添加该集成，例如显示多个国家或地区的节假日。每个国家、地区、类别和选项的组合只能添加一次。"}),`
`,(0,i.jsxs)(e.h2,{id:"选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,i.jsx)(e.p,{children:"要为 Holiday 定义选项，请按照以下步骤操作："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"如果配置了多个 Holiday 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此设备的选项。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/screenshots/device-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["编辑选项，然后选择 ",(0,i.jsx)(e.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Categories"})}),"：要包含的其他节假日类别。公共节假日始终包含在内。仅当所选国家有其他类别时才显示。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Include Sundays as holidays"})}),"：将所有星期日添加为该国的节假日。仅对支持此功能的国家显示，例如瑞典和挪威。默认关闭。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Mark estimated Islamic holidays"})}),"：在日期为估算值的伊斯兰节假日名称中添加“estimated（估算）”。仅对支持此功能的国家显示。默认值取决于国家。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Mark estimated Hindu holidays"})}),"：在日期为估算值的印度教节假日名称中添加“estimated（估算）”。仅对支持此功能的国家显示，例如不丹。默认开启。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"如果该国家没有其他类别且没有这些选项，则这些选项不可用。"}),`
`,(0,i.jsxs)(e.p,{children:["要更改现有条目的省份或地区，或类别，请使用该条目上三点 [mdi:dots-vertical] 菜单中的",(0,i.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Holiday"})," 集成的每个条目都会创建一个包含一个 实体 的服务 设备。"]}),`
`,(0,i.jsxs)(e.h3,{id:"日历",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历",children:"#"}),"日历"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"节假日日历"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：一个只读日历，每个节假日都有一个全天事件。日历以国家命名，如果选择了地区，还会加上地区名，例如 ",(0,i.jsx)(e.code,{children:"calendar.germany"}),"。事件标题是节假日的名称，事件位置是日历的名称。如果多个节假日落在同一天，它们共享一个事件，标题按字母顺序列出所有节假日名称，用分号分隔。例如 ",(0,i.jsx)(e.code,{children:"Christmas Day; Some other holiday"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"状态"}),"：节假日当天为",(0,i.jsx)(e.strong,{children:"开启"}),"，其他所有日子为",(0,i.jsx)(e.strong,{children:"关闭"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"属性"}),"：属性显示下一个即将到来的节假日，例如其名称（",(0,i.jsx)(e.code,{children:"message"}),"）、开始和结束时间以及位置。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"日历 实体具有表示下一个即将到来事件（仅此一个）的状态和属性。日历触发器是一种更灵活的方式来驱动自动化，比使用实体状态限制更少。"}),`
`,(0,i.jsxs)(e.h2,{id:"节假日自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#节假日自动化示例",children:"#"}),"节假日自动化示例"]}),`
`,(0,i.jsxs)(e.p,{children:["每个节假日日期都是一个日历事件，因此您可以使用日历触发器在节假日开始或结束时启动自动化。同一天的节假日共享一个标题合并后的事件，因此请检查标题是否包含节假日名称，而不是匹配完整标题。您还可以在条件中使用日历状态来检查今天是否为节假日。有关概览，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/calendar.html#automation",children:"日历自动化"}),"。您可以在条件和动作中使用",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#calendar-triggers",children:"日历触发器变量"}),"，例如事件的 ",(0,i.jsx)(e.code,{children:"summary"})," 和 ",(0,i.jsx)(e.code,{children:"location"}),"。"]}),`
`,(0,i.jsx)(a.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化在圣诞节打开圣诞彩灯",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在圣诞节打开圣诞彩灯",children:"#"}),"自动化：在圣诞节打开圣诞彩灯"]}),`
`,(0,i.jsx)(e.p,{children:"在圣诞节开始时打开您的节日彩灯。条件会检查节假日的名称，因此自动化只在圣诞节运行，而不会在其他节假日运行。当另一个节假日落在同一天时它也能正常工作。节假日名称必须与日历上显示的名称一致，这取决于您的语言。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：日历事件开始
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：德国（",(0,i.jsx)(e.code,{children:"calendar.germany"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),"：事件标题包含 ",(0,i.jsx)(e.code,{children:"Christmas Day"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：打开灯
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：圣诞彩灯（",(0,i.jsx)(e.code,{children:"light.christmas_lights"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"打开圣诞彩灯的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn on the Christmas lights on Christmas Day"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: calendar"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      event: start"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: calendar.germany"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - \"{{ 'Christmas Day' in trigger.calendar_event.summary.split('; ') }}\""})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.christmas_lights"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化在公共节假日保持窗帘关闭",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在公共节假日保持窗帘关闭",children:"#"}),"自动化：在公共节假日保持窗帘关闭"]}),`
`,(0,i.jsxs)(e.p,{children:["在平常的日子早上打开窗帘，但在公共节假日让您睡个懒觉。条件会检查节假日日历是否为",(0,i.jsx)(e.strong,{children:"关闭"}),"，这意味着今天不是节假日。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),"：时间为 07:00"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),"：德国（",(0,i.jsx)(e.code,{children:"calendar.germany"}),"）为",(0,i.jsx)(e.strong,{children:"关闭"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：打开窗帘
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：卧室百叶窗（",(0,i.jsx)(e.code,{children:"cover.bedroom_blinds"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"在公共节假日保持窗帘关闭的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Open the bedroom blinds on non-holidays"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "07:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: calendar.germany"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "off"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: cover.open_cover"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: cover.bedroom_blinds"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"节假日数据包含在集成中，因此不会从互联网获取数据。日历在每天开始时更新其状态。新的节假日和修正来自 holidays 库的更新，这些更新包含在 Home Assistant 的更新中。"}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"日历是只读的。您无法添加、更改或删除节假日。"}),`
`,(0,i.jsxs)(e.li,{children:["所有节假日都是全天事件。来自",(0,i.jsx)(e.strong,{children:"半天"}),"类别的节假日也显示为全天事件。"]}),`
`,(0,i.jsx)(e.li,{children:"同一天的节假日共享一个事件。事件标题合并节假日名称，用分号分隔。"}),`
`,(0,i.jsx)(e.li,{children:"现有条目的国家无法更改。要显示另一个国家的节假日，请重新添加该集成。"}),`
`,(0,i.jsxs)(e.li,{children:["如果国家支持，节假日名称使用 Home Assistant 的系统语言，该语言在",(0,i.jsx)(e.strong,{children:"设置"})," > ",(0,i.jsx)(e.strong,{children:"系统"})," > ",(0,i.jsx)(e.strong,{children:"常规"}),"下设置。否则，它们使用该国的主要语言。不会使用您在用户配置文件中选择的语言。语言在集成启动时设置，因此更改系统语言后，请重新加载该集成。"]}),`
`,(0,i.jsx)(e.li,{children:"日历的名称在添加集成时以系统语言设置。之后更改语言时它不会改变。"}),`
`,(0,i.jsxs)(e.li,{children:["日历只显示节假日，不显示普通工作日或周末。要检查某天是否为工作日，请使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/workday/index.html",children:"Workday"})," 集成。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"我的国家不在列表中"}),`
`,(0,i.jsxs)(e.h3,{id:"症状添加集成时国家不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状添加集成时国家不可用",children:"#"}),"症状：添加集成时国家不可用"]}),`
`,(0,i.jsxs)(e.p,{children:["添加集成时，您的国家没有出现在",(0,i.jsx)(e.strong,{children:"国家/地区"}),"列表中。"]}),`
`,(0,i.jsxs)(e.h4,{id:"描述",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"国家/地区"}),"列表仅显示 ",(0,i.jsx)(e.a,{href:"https://pypi.org/project/holidays/",rel:"noopener noreferrer",target:"_blank",children:"holidays"})," 库支持的国家。"]}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.p,{children:["查看",(0,i.jsx)(e.a,{href:"https://holidays.readthedocs.io/en/latest/#available-countries",rel:"noopener noreferrer",target:"_blank",children:"受支持国家列表"}),"。如果您的国家不受支持，您可以在 ",(0,i.jsx)(e.a,{href:"https://github.com/vacanza/holidays/issues",rel:"noopener noreferrer",target:"_blank",children:"holidays 库仓库"}),"中提出请求。一旦添加支持，它将在以后的 Home Assistant 版本中可用。"]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"添加集成时提示“已配置”"}),`
`,(0,i.jsxs)(e.h3,{id:"症状已配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状已配置",children:"#"}),"症状：“已配置”"]}),`
`,(0,i.jsx)(e.p,{children:"当您添加集成或更改其设置时，表单显示消息“已配置。国家/省份/类别的每种组合只能有一个配置。”"}),`
`,(0,i.jsxs)(e.h4,{id:"描述-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"具有相同国家、地区和类别的条目已存在。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(e.p,{children:"使用现有条目，或选择不同的地区或不同的类别。"}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"“该国家没有可配置的其他类别”"}),`
`,(0,i.jsxs)(e.h3,{id:"症状无法打开选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状无法打开选项",children:"#"}),"症状：无法打开选项"]}),`
`,(0,i.jsxs)(e.p,{children:["当您在条目上选择",(0,i.jsx)(e.strong,{children:"配置"}),"时，显示消息“该国家没有可配置的其他类别”。"]}),`
`,(0,i.jsxs)(e.h4,{id:"描述-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"所选国家只有公共节假日，因此没有可供选择的额外类别。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(e.p,{children:"无需任何操作。公共节假日始终包含在内。"}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"节假日名称语言错误"}),`
`,(0,i.jsxs)(e.h3,{id:"症状节假日名称以其他语言显示",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状节假日名称以其他语言显示",children:"#"}),"症状：节假日名称以其他语言显示"]}),`
`,(0,i.jsx)(e.p,{children:"日历上的节假日名称不是您在 Home Assistant 中使用的语言。"}),`
`,(0,i.jsxs)(e.h4,{id:"描述-3",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"该集成使用 Home Assistant 的系统语言，而不是您在用户配置文件中选择的语言。holidays 库也并非为每个国家都提供翻译。如果您的语言对该国家不可用，名称将使用该国的主要语言。语言仅在集成启动时设置。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-3",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open 设置 > 系统 > 常规 in your Home Assistant instance."})}),"，检查",(0,i.jsx)(e.strong,{children:"语言"}),"是否已设置为您想要的语言。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果您更改了语言，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择 ",(0,i.jsx)(e.strong,{children:"Holiday"}),"，然后重新加载该条目。"]}),`
`,(0,i.jsx)(e.li,{children:"如果名称仍以其他语言显示，则您的语言在 holidays 库中对该国家不可用。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"节假日缺失或日期错误"}),`
`,(0,i.jsxs)(e.h3,{id:"症状节假日缺失或日期错误",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状节假日缺失或日期错误",children:"#"}),"症状：节假日缺失或日期错误"]}),`
`,(0,i.jsx)(e.p,{children:"您期望的节假日不在日历上，或者显示在错误的日期。"}),`
`,(0,i.jsxs)(e.h4,{id:"描述-4",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-4",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"某些节假日仅适用于某个地区或某个附加类别，例如银行或学校节假日。节假日数据本身来自 holidays 库。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-4",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-4",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["检查您是否选择了正确的地区。要更改它，请使用该条目上三点 [mdi:dots-vertical] 菜单中的",(0,i.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["检查该节假日是否属于某个附加类别。要添加类别，请在条目上选择",(0,i.jsx)(e.strong,{children:"配置"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果节假日仍然缺失或错误，请在 ",(0,i.jsx)(e.a,{href:"https://github.com/vacanza/holidays/issues",rel:"noopener noreferrer",target:"_blank",children:"holidays 库仓库"}),"中报告。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fholiday.md"]={toc:[{id:"支持的国家",text:"支持的国家",depth:2},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"日历",text:"日历",depth:3},{id:"节假日自动化示例",text:"节假日自动化示例",depth:2},{id:"自动化在圣诞节打开圣诞彩灯",text:"自动化：在圣诞节打开圣诞彩灯",depth:3},{id:"自动化在公共节假日保持窗帘关闭",text:"自动化：在公共节假日保持窗帘关闭",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状添加集成时国家不可用",text:"症状：添加集成时国家不可用",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状已配置",text:"症状：“已配置”",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状无法打开选项",text:"症状：无法打开选项",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"症状节假日名称以其他语言显示",text:"症状：节假日名称以其他语言显示",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"症状节假日缺失或日期错误",text:"症状：节假日缺失或日期错误",depth:3},{id:"描述-4",text:"描述",depth:4},{id:"解决方法-4",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Holiday",headingTitle:"Holiday",frontmatter:{title:"Holiday",ha_release:2024.1,ha_domain:"holiday",related:[{docs:"/integrations/calendar/"},{title:"日历集成"},{docs:"/integrations/workday/"},{title:"工作日集成"}],ha_category:["Calendars & to-dos"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@jrieger","@gjohansson-ST"],ha_platforms:["calendar","diagnostics"],description:"在 Home Assistant 中使用节假日日历的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中使用节假日日历的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:d})}}]);