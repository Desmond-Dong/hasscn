"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["75u"],{x4E(e,s,r){r.N(s);var d=r.r("X1"),i=r.r("l");function n(e){let s={a:"a",br:"br",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(s.h1,{id:"hvv-departures",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hvv-departures",children:"#"}),"HVV Departures"]}),`
`,(0,d.jsxs)(s.p,{children:[(0,d.jsx)(s.strong,{children:"HVV Departures"})," 集成 集成将显示汉堡的公交、火车和轮渡的出发信息。"]}),`
`,(0,d.jsxs)(s.h2,{id:"配置",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,d.jsx)(s.p,{children:"要将 HVV Departures service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,d.jsx)(s.p,{children:(0,d.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hvv_departures",rel:"noopener noreferrer",target:"_blank",children:(0,d.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,d.jsxs)(s.details,{children:[`
`,(0,d.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,d.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[`
`,(0,d.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[`
`,(0,d.jsxs)(s.p,{children:["转到 ",(0,d.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,d.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[`
`,(0,d.jsxs)(s.p,{children:[`在右下角，选择
`,(0,d.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hvv_departures",rel:"noopener noreferrer",target:"_blank",children:(0,d.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[`
`,(0,d.jsxs)(s.p,{children:["搜索 ",(0,d.jsx)(s.strong,{children:"HVV Departures"})," 并选择它。"]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[`
`,(0,d.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.p,{children:["需要 API 凭据？请参阅",(0,d.jsx)(s.a,{href:"#how-to-get-the-api-credentials",children:"如何获取 API 凭据"}),"。"]}),`
`,(0,d.jsxs)(s.h2,{id:"选项",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,d.jsxs)(s.p,{children:["菜单：",(0,d.jsx)(s.em,{children:"配置"})," > ",(0,d.jsx)(s.em,{children:"集成"})," > ",(0,d.jsx)(s.em,{children:"选择你的新集成"})," > ",(0,d.jsx)(s.em,{children:"点击左上角的齿轮"})]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"select lines"}),"：过滤车站的出发信息，仅显示所选线路的出发信息。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"offset"}),"：如果你希望列出未来几分钟的出发信息，请设置此项，例如，如果你距离车站有十分钟路程。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"use realtime data"}),"：启用此项以包含延误和取消信息。"]}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"出发传感器",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#出发传感器",children:"#"}),"出发传感器"]}),`
`,(0,d.jsx)(s.p,{children:"该集成会为所选车站的出发信息创建一个传感器。"}),`
`,(0,d.jsxs)(s.h3,{id:"状态",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态",children:"#"}),"状态"]}),`
`,(0,d.jsx)(s.p,{children:"状态是一个时间戳，表示下一班车的出发时间，不包括延误。"}),`
`,(0,d.jsxs)(s.h3,{id:"属性",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性",children:"#"}),"属性"]}),`





































`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"属性"}),(0,d.jsx)(s.th,{children:"描述"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"line"})}),(0,d.jsx)(s.td,{children:"下一班车的线路编号"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"origin"})}),(0,d.jsx)(s.td,{children:"交通工具的始发站"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"direction"})}),(0,d.jsx)(s.td,{children:"交通工具的终点站"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"type"})}),(0,d.jsxs)(s.td,{children:["交通工具的类型，例如 ",(0,d.jsx)(s.code,{children:"Bus"})," 或 ",(0,d.jsx)(s.code,{children:"S"})]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"id"})}),(0,d.jsxs)(s.td,{children:["线路的唯一标识符。在大多数情况下，",(0,d.jsx)(s.code,{children:"line"})," 足以识别线路"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"delay"})}),(0,d.jsx)(s.td,{children:"关于交通工具延误的实时数据（以秒为单位）。将其加到出发时间上即可得到实际出发时间"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"next"})}),(0,d.jsxs)(s.td,{children:["即将出发的班次列表。每个元素都具有上述属性，以及包含时间戳的 ",(0,d.jsx)(s.code,{children:"departure"})]})]})]})]}),`
`,(0,d.jsxs)(s.h2,{id:"电梯传感器",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电梯传感器",children:"#"}),"电梯传感器"]}),`
`,(0,d.jsx)(s.p,{children:"如果所选车站有电梯，则可以使用二进制传感器。"}),`
`,(0,d.jsxs)(s.h3,{id:"状态-1",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态-1",children:"#"}),"状态"]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["OK（",(0,d.jsx)(s.code,{children:"off"}),"）：电梯正常运行。"]}),`
`,(0,d.jsxs)(s.li,{children:["Problem（",(0,d.jsx)(s.code,{children:"on"}),"）：电梯故障。有关更多信息，请参阅 cause 属性。"]}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"属性-1",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性-1",children:"#"}),"属性"]}),`





































`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"属性"}),(0,d.jsx)(s.th,{children:"描述"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"cabin_width"})}),(0,d.jsx)(s.td,{children:"电梯轿厢的宽度"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"cabin_length"})}),(0,d.jsx)(s.td,{children:"电梯轿厢的长度"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"door_width"})}),(0,d.jsx)(s.td,{children:"电梯门的宽度"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"elevator_type"})}),(0,d.jsx)(s.td,{children:"电梯的类型"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"button_type"})}),(0,d.jsxs)(s.td,{children:["电梯按钮的类型，可以是以下之一：",(0,d.jsx)(s.br,{}),(0,d.jsxs)(s.ul,{children:[(0,d.jsx)(s.li,{children:(0,d.jsx)(s.code,{children:"BRAILLE"})}),(0,d.jsx)(s.li,{children:(0,d.jsx)(s.code,{children:"ACUSTIC"})}),(0,d.jsx)(s.li,{children:(0,d.jsx)(s.code,{children:"COMBI"})}),(0,d.jsx)(s.li,{children:(0,d.jsx)(s.code,{children:"UNKNOWN"})})]})]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"cause"})}),(0,d.jsxs)(s.td,{children:["如果传感器状态为 ",(0,d.jsx)(s.code,{children:"on"}),'（"Problem"），则 ',(0,d.jsx)(s.code,{children:"cause"})," 属性可能包含有关原因的更多信息"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"lines"})}),(0,d.jsx)(s.td,{children:"使用此电梯可以到达的线路列表"})]})]})]}),`
`,(0,d.jsxs)(s.h2,{id:"如何获取-api-凭据",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何获取-api-凭据",children:"#"}),"如何获取 API 凭据"]}),`
`,(0,d.jsxs)(s.p,{children:["你必须通过 HVV 网站申请凭据。你可以在",(0,d.jsx)(s.a,{href:"https://www.hvv.de/de/fahrplaene/abruf-fahrplaninfos/datenabruf",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"查看他们的官方指南（该页面仅提供德语版本）。"]}),`
`,(0,d.jsx)(s.p,{children:"在你的邮件中，告诉他们你将 API 凭据用于 Home Assistant。随后他们会在后续回复中发送你的 API 凭据。"}),`
`,(0,d.jsxs)(s.h2,{id:"数据",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据",children:"#"}),"数据"]}),`
`,(0,d.jsxs)(s.p,{children:["数据由 ",(0,d.jsx)(s.a,{href:"https://www.hvv.de/",rel:"noopener noreferrer",target:"_blank",children:"HVV"})," 提供。"]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,d.jsx)(s,{...e,children:(0,d.jsx)(n,{...e})}):n(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhvv_departures.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"出发传感器",text:"出发传感器",depth:2},{id:"状态",text:"状态",depth:3},{id:"属性",text:"属性",depth:3},{id:"电梯传感器",text:"电梯传感器",depth:2},{id:"状态-1",text:"状态",depth:3},{id:"属性-1",text:"属性",depth:3},{id:"如何获取-api-凭据",text:"如何获取 API 凭据",depth:2},{id:"数据",text:"数据",depth:2}],title:"HVV Departures",headingTitle:"HVV Departures",frontmatter:{title:"HVV Departures",ha_release:.112,ha_domain:"hvv_departures",ha_integration_type:"service",ha_category:["Public transport"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@vigonotion"],ha_platforms:["binary_sensor","sensor"],description:"在 Home Assistant 中显示汉堡的公交、火车和轮渡的出发信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中显示汉堡的公交、火车和轮渡的出发信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);