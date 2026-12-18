"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ys6"],{Q6g(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function d(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"melcloud",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#melcloud",children:"#"}),"MELCloud"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"MELCloud"})," 集成 集成将三菱电机（Mitsubishi Electric）支持 ",(0,r.jsx)(s.a,{href:"https://www.melcloud.com/",rel:"noopener noreferrer",target:"_blank",children:"MELCloud"})," 的设备接入 Home Assistant。"]}),`
`,(0,r.jsxs)(s.h2,{id:"设备支持",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备支持",children:"#"}),"设备支持"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["空气-空气热泵，例如空调机组 - ",(0,r.jsx)(s.strong,{children:"支持"})]}),`
`,(0,r.jsxs)(s.li,{children:["空气-水热泵 - ",(0,r.jsx)(s.strong,{children:"支持"})]}),`
`,(0,r.jsxs)(s.li,{children:["能量回收通风机 - ",(0,r.jsx)(s.strong,{children:"不支持"})]}),`
`,(0,r.jsxs)(s.li,{children:["其他 - ",(0,r.jsx)(s.strong,{children:"不支持"})]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 MELCloud device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=melcloud",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=melcloud",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"MELCloud"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"空气-空气设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空气-空气设备",children:"#"}),"空气-空气设备"]}),`
`,(0,r.jsxs)(s.p,{children:["空气-空气热泵提供 ",(0,r.jsx)(s.code,{children:"climate"})," 和 ",(0,r.jsx)(s.code,{children:"sensor"})," 平台。设备能力可能会限制可用的参数和传感器。"]}),`
`,(0,r.jsxs)(s.h3,{id:"climate",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#climate",children:"#"}),"Climate"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"climate"})," 平台实体可以控制以下参数："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"电源（通过 HVAC 模式）"}),`
`,(0,r.jsx)(s.li,{children:"目标温度"}),`
`,(0,r.jsx)(s.li,{children:"运行模式（HVAC 模式）"}),`
`,(0,r.jsx)(s.li,{children:"风扇速度"}),`
`,(0,r.jsx)(s.li,{children:"水平与垂直导风板位置"}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"状态属性",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态属性",children:"#"}),"状态属性"]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"属性"}),(0,r.jsx)(s.th,{children:"描述"}),(0,r.jsx)(s.th,{children:"示例"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"vane_horizontal"})}),(0,r.jsx)(s.td,{children:"当前水平导风板位置或模式"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"auto"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"vane_horizontal_positions"})}),(0,r.jsx)(s.td,{children:"可用的水平导风板位置和模式"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"auto, split, swing"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"vane_vertical"})}),(0,r.jsx)(s.td,{children:"当前垂直导风板位置或模式"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"auto"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"vane_vertical_positions"})}),(0,r.jsx)(s.td,{children:"可用的垂直导风板位置和模式"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"auto, split, swing"})})]})]})]}),`
`,(0,r.jsxs)(s.h4,{id:"控制导风板",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制导风板",children:"#"}),"控制导风板"]}),`
`,(0,r.jsxs)(s.p,{children:["可以使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/melcloud.set_vane_horizontal/index.html",children:"Set vane horizontal"})," 和 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/melcloud.set_vane_vertical/index.html",children:"Set vane vertical"})," 动作来控制水平和垂直导风板位置。"]}),`
`,(0,r.jsx)(s.p,{children:"climate 实体的摆动模式也会控制垂直导风板位置，水平摆动模式则控制水平导风板位置。"}),`
`,(0,r.jsxs)(s.h3,{id:"sensor",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensor",children:"#"}),"Sensor"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"sensor"})," 平台实体提供以下属性："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"室内温度"}),`
`,(0,r.jsx)(s.li,{children:"室外温度"}),`
`,(0,r.jsxs)(s.li,{children:["能耗 - 总耗电量（kWh）。",(0,r.jsx)(s.strong,{children:"并非所有型号都支持。"})]}),`
`,(0,r.jsx)(s.li,{children:"每日能耗 - 24 小时内的耗电量（kWh）。该读数会在 MELCloud 服务所在时区的午夜重置。确切时间需要通过观察传感器数值直到检测到重置来确定。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"switch",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switch",children:"#"}),"Switch"]}),`
`,(0,r.jsx)(s.p,{children:"可以使用以下开关："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"防冻保护"}),"：启用或禁用已配置的防冻保护。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"过热保护"}),"：启用或禁用已配置的过热保护。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"空气-水设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空气-水设备",children:"#"}),"空气-水设备"]}),`
`,(0,r.jsxs)(s.p,{children:["空气-水设备提供 ",(0,r.jsx)(s.code,{children:"water_heater"}),"、",(0,r.jsx)(s.code,{children:"climate"}),"、",(0,r.jsx)(s.code,{children:"select"}),"、",(0,r.jsx)(s.code,{children:"number"}),"、",(0,r.jsx)(s.code,{children:"sensor"})," 和 ",(0,r.jsx)(s.code,{children:"binary_sensor"})," 平台。"]}),`
`,(0,r.jsxs)(s.h3,{id:"climate-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#climate-1",children:"#"}),"Climate"]}),`
`,(0,r.jsxs)(s.p,{children:["空气-水系统中的每个暖气区域都会提供一个 ",(0,r.jsx)(s.code,{children:"climate"})," 平台实体。可以控制以下参数："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"电源（开/关）。MELCloud 只暴露一个系统级的电源状态，因此关闭某个区域也会停止其他区域和热水箱。"}),`
`,(0,r.jsxs)(s.li,{children:["HVAC 模式：",(0,r.jsx)(s.code,{children:"heat"})," 或 ",(0,r.jsx)(s.code,{children:"off"}),"，具备制冷能力的系统还支持 ",(0,r.jsx)(s.code,{children:"cool"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"目标室内温度。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["每个区域的温度控制方式（",(0,r.jsx)(s.strong,{children:"Room"}),"、",(0,r.jsx)(s.strong,{children:"Flow"})," 或 ",(0,r.jsx)(s.strong,{children:"Curve"}),"）通过运行模式 ",(0,r.jsx)(s.code,{children:"select"})," 实体选择，在水温（flow temperature）模式下通过水温 ",(0,r.jsx)(s.code,{children:"number"})," 实体设置目标水温。请参阅下文的 ",(0,r.jsx)(s.a,{href:"#select",children:"Select"})," 和 ",(0,r.jsx)(s.a,{href:"#number",children:"Number"})," 部分。"]}),`
`,(0,r.jsxs)(s.h4,{id:"状态属性-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态属性-1",children:"#"}),"状态属性"]}),`















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"属性"}),(0,r.jsx)(s.th,{children:"描述"}),(0,r.jsx)(s.th,{children:"示例"})]})}),(0,r.jsx)(s.tbody,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"status"})}),(0,r.jsx)(s.td,{children:"当前运行状态"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"idle"})})]})})]}),`
`,(0,r.jsxs)(s.h3,{id:"select",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#select",children:"#"}),"Select"]}),`
`,(0,r.jsxs)(s.p,{children:["每个暖气区域都会提供一个运行模式 ",(0,r.jsx)(s.code,{children:"select"})," 实体。它设置区域如何控制温度，对应 MELCloud 应用中的 ",(0,r.jsx)(s.strong,{children:"Room"})," / ",(0,r.jsx)(s.strong,{children:"Flow"})," / ",(0,r.jsx)(s.strong,{children:"Curve"})," 选项："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Room"}),"：区域以 ",(0,r.jsx)(s.code,{children:"climate"})," 实体上设置的室内温度为目标。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Flow"}),"：区域以某个水温为目标。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Curve"}),"：区域遵循设备上配置的天气补偿曲线；目标自动确定。仅限制热。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["制热或制冷方向通过 ",(0,r.jsx)(s.code,{children:"climate"})," 实体的 HVAC 模式单独设置，切换方向时会保留所选的控制方式。"]}),`
`,(0,r.jsxs)(s.h3,{id:"number",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#number",children:"#"}),"Number"]}),`
`,(0,r.jsxs)(s.p,{children:["每个暖气区域都会提供一个水温 ",(0,r.jsx)(s.code,{children:"number"})," 实体，用于设置其目标水温。它跟随区域当前的制热或制冷方向，并且仅在区域由水温方式控制时可用。该设置在其他控制方式下不生效。"]}),`
`,(0,r.jsxs)(s.h3,{id:"sensor-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensor-1",children:"#"}),"Sensor"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"sensor"})," 平台实体提供以下属性："]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"区域传感器"}),"（每个暖气区域）："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"室内温度"}),`
`,(0,r.jsx)(s.li,{children:"区域供水温度，每 1-2 小时轮询一次"}),`
`,(0,r.jsx)(s.li,{children:"区域回水温度，每 1-2 小时轮询一次"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"设备传感器："})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"水箱水温"}),`
`,(0,r.jsx)(s.li,{children:"室外温度 – 精度 1°C，每 1-2 小时轮询一次"}),`
`,(0,r.jsx)(s.li,{children:"系统供水温度"}),`
`,(0,r.jsx)(s.li,{children:"系统回水温度"}),`
`,(0,r.jsx)(s.li,{children:"锅炉供水温度"}),`
`,(0,r.jsx)(s.li,{children:"锅炉回水温度"}),`
`,(0,r.jsx)(s.li,{children:"混合水箱温度"}),`
`,(0,r.jsx)(s.li,{children:"冷凝温度"}),`
`,(0,r.jsx)(s.li,{children:"热泵频率（压缩机频率，单位 Hz）"}),`
`,(0,r.jsx)(s.li,{children:"需求百分比"}),`
`,(0,r.jsxs)(s.li,{children:[`每日制热能耗：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"消耗"}),`
`,(0,r.jsx)(s.li,{children:"产出"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`每日制冷能耗：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"消耗"}),`
`,(0,r.jsx)(s.li,{children:"产出"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`每日热水能耗：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"消耗"}),`
`,(0,r.jsx)(s.li,{children:"产出"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["每日能耗传感器使用状态类 ",(0,r.jsx)(s.code,{children:"total_increasing"}),"，与能源仪表盘兼容。数值会在 MELCloud 服务时区的午夜重置。"]}),`
`,(0,r.jsxs)(s.h3,{id:"binary-sensor",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#binary-sensor",children:"#"}),"Binary sensor"]}),`
`,(0,r.jsx)(s.p,{children:"以下二进制传感器指示部件的运行状态，并被归类为诊断实体："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"锅炉"}),`
`,(0,r.jsx)(s.li,{children:"增温加热器 1"}),`
`,(0,r.jsxs)(s.li,{children:["增温加热器 2 ",(0,r.jsxs)(s.em,{children:["(",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),")"]})]}),`
`,(0,r.jsxs)(s.li,{children:["增温加热器 2+ ",(0,r.jsx)(s.em,{children:"（默认禁用）"})]}),`
`,(0,r.jsx)(s.li,{children:"浸入式加热器"}),`
`,(0,r.jsx)(s.li,{children:"水泵 1"}),`
`,(0,r.jsx)(s.li,{children:"水泵 2"}),`
`,(0,r.jsxs)(s.li,{children:["水泵 3 ",(0,r.jsx)(s.em,{children:"（默认禁用）"})]}),`
`,(0,r.jsxs)(s.li,{children:["水泵 4 ",(0,r.jsx)(s.em,{children:"（默认禁用）"})]}),`
`,(0,r.jsx)(s.li,{children:"三通阀"}),`
`,(0,r.jsxs)(s.li,{children:["两通阀 ",(0,r.jsx)(s.em,{children:"（默认禁用）"})]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"只有当设备报告相应部件状态时才会创建二进制传感器。标记为_默认禁用_的实体可以在实体设置中启用。"}),`
`,(0,r.jsxs)(s.h3,{id:"water-heater",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#water-heater",children:"#"}),"Water heater"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"water_heater"})," 平台实体可以控制以下参数："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"电源 - 控制整个系统。"}),`
`,(0,r.jsx)(s.li,{children:"目标水箱温度"}),`
`,(0,r.jsx)(s.li,{children:"运行模式"}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"状态属性-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态属性-2",children:"#"}),"状态属性"]}),`















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"属性"}),(0,r.jsx)(s.th,{children:"描述"}),(0,r.jsx)(s.th,{children:"示例"})]})}),(0,r.jsx)(s.tbody,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"status"})}),(0,r.jsx)(s.td,{children:"当前运行状态"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"heat"})})]})})]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"melcloud-自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#melcloud-自动化示例",children:"#"}),"MELCloud 自动化示例"]}),`
`,(0,r.jsx)(s.p,{children:"通过导风板动作，您可以决定空调吹出的风吹向哪里。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(s.kbd,{children:"Cmd"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"自动化制冷时让风左右摆动",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化制冷时让风左右摆动",children:"#"}),"自动化：制冷时让风左右摆动"]}),`
`,(0,r.jsx)(s.p,{children:"当空调开始制冷时，让导风板左右摆动，使冷风散布到整个房间。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：状态改变
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：客厅温控器"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"属性"}),"：HVAC 动作"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"到"}),"：制冷"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：MELCloud: Set vane horizontal
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：客厅空调（",(0,r.jsx)(s.code,{children:"climate.living_room"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"位置"}),"：",(0,r.jsx)(s.code,{children:"swing"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"制冷时摆风的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Swing the air from side to side while cooling"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: climate.living_room"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      attribute: hvac_action"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "cooling"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: melcloud.set_vane_horizontal"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: climate.living_room"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        position: swing"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"自动化制热时让风上下摆动",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化制热时让风上下摆动",children:"#"}),"自动化：制热时让风上下摆动"]}),`
`,(0,r.jsx)(s.p,{children:"热空气会上升。当空调开始制热时，让导风板上下摆动，使暖风与室内空气更好地混合。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：状态改变
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：客厅空调（",(0,r.jsx)(s.code,{children:"climate.living_room"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"到"}),"：制热"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：MELCloud: Set vane vertical
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：客厅空调（",(0,r.jsx)(s.code,{children:"climate.living_room"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"位置"}),"：",(0,r.jsx)(s.code,{children:"swing"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"制热时摆风的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Swing the air up and down while heating"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: climate.living_room"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "heat"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: melcloud.set_vane_vertical"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: climate.living_room"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        position: swing"})})]})})}),`
`]}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmelcloud.md"]={toc:[{id:"设备支持",text:"设备支持",depth:2},{id:"配置",text:"配置",depth:2},{id:"空气-空气设备",text:"空气-空气设备",depth:2},{id:"climate",text:"Climate",depth:3},{id:"状态属性",text:"状态属性",depth:4},{id:"控制导风板",text:"控制导风板",depth:4},{id:"sensor",text:"Sensor",depth:3},{id:"switch",text:"Switch",depth:3},{id:"空气-水设备",text:"空气-水设备",depth:2},{id:"climate-1",text:"Climate",depth:3},{id:"状态属性-1",text:"状态属性",depth:4},{id:"select",text:"Select",depth:3},{id:"number",text:"Number",depth:3},{id:"sensor-1",text:"Sensor",depth:3},{id:"binary-sensor",text:"Binary sensor",depth:3},{id:"water-heater",text:"Water heater",depth:3},{id:"状态属性-2",text:"状态属性",depth:4},{id:"动作列表",text:"动作列表",depth:2},{id:"melcloud-自动化示例",text:"MELCloud 自动化示例",depth:2},{id:"自动化制冷时让风左右摆动",text:"自动化：制冷时让风左右摆动",depth:3},{id:"自动化制热时让风上下摆动",text:"自动化：制热时让风上下摆动",depth:3}],title:"MELCloud",headingTitle:"MELCloud",frontmatter:{title:"MELCloud",ha_release:.106,ha_domain:"melcloud",ha_integration_type:"device",ha_category:["Heat pumps & air conditioning"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@erwindouna"],ha_platforms:["binary_sensor","climate","diagnostics","number","select","sensor","water_heater"],description:"MELCloud 集成 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"MELCloud 集成 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:h})}}]);