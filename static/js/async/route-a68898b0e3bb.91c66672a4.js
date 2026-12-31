"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["7tf"],{a2(e,s,r){r.N(s);var n=r.r("X1"),d=r.r("l");function i(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"abode",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#abode",children:"#"}),"Abode"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Abode"})," 集成 允许您将 Abode 家庭安防系统集成到 Home Assistant 中，并使用其报警系统和传感器来触发自动化。"]}),`
`,(0,n.jsxs)(s.p,{children:["请访问 ",(0,n.jsx)(s.a,{href:"https://goabode.com/",rel:"noopener noreferrer",target:"_blank",children:"Abode 网站"})," 了解有关 Abode Security 的更多信息。"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 目前支持以下 设备 类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"报警控制面板"}),"：报告当前报警状态，可用于布防和撤防系统。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"二进制传感器"}),"：报告 ",(0,n.jsx)(s.code,{children:"Quick Actions"}),"、",(0,n.jsx)(s.code,{children:"Door Contacts"}),"、",(0,n.jsx)(s.code,{children:"Connectivity"})," 传感器（遥控器、键盘和状态指示器）、",(0,n.jsx)(s.code,{children:"Moisture"})," 传感器以及 ",(0,n.jsx)(s.code,{children:"Motion"})," 或 ",(0,n.jsx)(s.code,{children:"Occupancy"})," 传感器。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"摄像头"}),"：报告 ",(0,n.jsx)(s.code,{children:"Camera"})," 设备，并会下载并显示最新拍摄的静态图像。可以使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/camera/index.html#action-turn-off",children:(0,n.jsx)(s.code,{children:"camera.turn_off"})})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/camera/index.html#action-turn-on",children:(0,n.jsx)(s.code,{children:"camera.turn_on"})})," 动作 来关闭和开启。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"卷帘"}),"：报告 ",(0,n.jsx)(s.code,{children:"Secure Barriers"}),"，可用于打开和关闭卷帘。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"锁"}),"：报告 ",(0,n.jsx)(s.code,{children:"Door Locks"}),"，可用于锁定和解锁门锁。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"灯"}),"：报告 ",(0,n.jsx)(s.code,{children:"Dimmer"})," 灯，可用于调光或开关灯。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"开关"}),"：报告可开关的 ",(0,n.jsx)(s.code,{children:"Power Switch"})," 和 ",(0,n.jsx)(s.code,{children:"Water Valve"})," 设备。还报告在 Abode 系统中设置的 ",(0,n.jsx)(s.code,{children:"Automations"}),"，并允许您激活或停用它们。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"传感器"}),"：报告 ",(0,n.jsx)(s.code,{children:"Temperature"}),"、",(0,n.jsx)(s.code,{children:"Humidity"})," 和 ",(0,n.jsx)(s.code,{children:"Light"})," 传感器。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Abode integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=abode",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=abode",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Abode"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,n.jsx)(s.p,{children:`Abode 可以触发多个 事件。
它们归入以下事件：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"abode_alarm"}),"：当 Abode 触发报警事件时触发。包括烟雾、一氧化碳、紧急和防盗报警。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"abode_alarm_end"}),"：当 Abode 触发报警结束事件时触发。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"abode_automation"}),"：当 Abode 触发自动化时触发。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"abode_panel_fault"}),"：当 Abode 主机出现故障时触发。包括断电、电池电量低、防拆开关、轮询失败和信号干扰等事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"abode_panel_restore"}),"：当面板故障恢复时触发。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"abode_disarm"}),"：当报警撤防时触发。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"abode_arm"}),"：当报警布防（在家或离家）时触发。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"abode_arm_fault"}),"：当报警布防（在家或离家）且存在故障时触发。包括门窗未关、电池电量低、备用连接故障。存在故障时不会触发 abode_arm。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"abode_test"}),"：当传感器处于测试模式时触发。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"abode_capture"}),"：当捕获图像时触发。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"abode_device"}),"：当设备发生更改/添加/删除时触发。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"所有 事件 都包含以下字段："}),`

























































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"device_id"})}),(0,n.jsx)(s.td,{children:"事件的 Abode 设备 ID。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"device_name"})}),(0,n.jsx)(s.td,{children:"事件的 Abode 设备名称。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"device_type"})}),(0,n.jsx)(s.td,{children:"事件的 Abode 设备类型。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"event_code"})}),(0,n.jsx)(s.td,{children:"事件的事件代码。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"event_name"})}),(0,n.jsx)(s.td,{children:"事件的名称。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"event_type"})}),(0,n.jsx)(s.td,{children:"事件的类型。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"event_utc"})}),(0,n.jsx)(s.td,{children:"事件的 UTC 时间戳。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"user_name"})}),(0,n.jsx)(s.td,{children:"触发事件的 Abode 用户（如适用）。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"app_type"})}),(0,n.jsx)(s.td,{children:"触发事件的 Abode 应用（例如 Web 应用、iOS 应用等）。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"event_by"})}),(0,n.jsx)(s.td,{children:"触发事件的键盘用户。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"date"})}),(0,n.jsxs)(s.td,{children:["事件的日期，格式为 ",(0,n.jsx)(s.code,{children:"MM/DD/YYYY"}),"。"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"time"})}),(0,n.jsxs)(s.td,{children:["事件的时间，格式为 ",(0,n.jsx)(s.code,{children:"HH:MM AM"}),"。"]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:[`已知事件代码的唯一列表定义在
`,(0,n.jsx)(s.a,{href:"https://github.com/jaraco/jaraco.abode/blob/main/jaraco/abode/helpers/events.csv",rel:"noopener noreferrer",target:"_blank",children:"events.csv"}),`
中，推断出的事件组及其事件代码范围定义在
`,(0,n.jsx)(s.a,{href:"https://github.com/jaraco/jaraco.abode/blob/main/jaraco/abode/helpers/timeline.py",rel:"noopener noreferrer",target:"_blank",children:"timeline.py"})," 中。"]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...d.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fabode.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"事件",text:"事件",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"Abode",headingTitle:"Abode",frontmatter:{title:"Abode",ha_release:.52,ha_domain:"abode",ha_category:["Alarm systems"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@shred86"],ha_platforms:["alarm_control_panel","binary_sensor","camera","cover","light","lock","sensor","switch"],description:"将 Abode 家庭安防集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Abode 家庭安防集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);