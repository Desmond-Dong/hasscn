"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["j6"],{hEr(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"swiss-public-transport",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#swiss-public-transport",children:"#"}),"Swiss public transport"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Swiss public transport"}),` 集成 集成为您提供瑞士的公共交通时刻表数据。
您可以添加两种类型的条目：`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"两个车站之间的连接"}),"：从指定地点到另一地点的接下来三班出发时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"某个车站的出发信息"}),"：来自一个或多个车站的接下来三班出发信息，就像车站里的出发显示屏一样。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["数据来自 ",(0,n.jsx)(e.a,{href:"https://transport.opendata.ch/",rel:"noopener noreferrer",target:"_blank",children:"Swiss public transport API"}),`，这是由 Opendata.ch 运营的免费服务。
您无需账户或 API 密钥。
有关数据更新频率的详细信息，请参阅`,(0,n.jsx)(e.a,{href:"#data-updates",children:"数据更新"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["添加该集成时，您首先需要选择要设置的内容。以下选项适用于",(0,n.jsx)(e.strong,{children:"两个车站之间的连接"}),"。有关",(0,n.jsx)(e.strong,{children:"某个车站的出发信息"}),"的选项，请参阅",(0,n.jsx)(e.a,{href:"#set-up-departures-from-a-station",children:"设置某个车站的出发信息"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Start station"})}),"：连接起点的出发车站（例如，",(0,n.jsx)(e.code,{children:"Zürich HB"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"End station"})}),"：连接终点的到达车站（例如，",(0,n.jsx)(e.code,{children:"Geneva"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Via stations"})}),"：最多 5 个途经车站的列表（例如，",(0,n.jsx)(e.code,{children:"Bern"}),"、",(0,n.jsx)(e.code,{children:"Lausanne"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Means of transport"})}),"：仅显示使用所选交通方式的连接（火车、有轨电车、船舶、巴士、缆车）。留空则允许所有交通方式。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Departure or arrival time"})}),"：选择要显示的连接的出发时间或到达时间"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Time mode"})}),"：连接的时间模式（例如，",(0,n.jsx)(e.code,{children:"now"}),"、",(0,n.jsx)(e.code,{children:"fixed"}),"、",(0,n.jsx)(e.code,{children:"offset"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Fixed time of day (only when time mode is set to fixed)"})}),"：连接的相关时间（例如每天早上 7:12:00）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Offset time from now (only when time mode is set to fixed)"})}),"：添加到最早可能连接的时间偏移量（例如添加 +00:05:00 的偏移量，以考虑步行到车站的时间）"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["使用 ",(0,n.jsx)(e.a,{href:"https://transport.opendata.ch/examples/stationboard.html",rel:"noopener noreferrer",target:"_blank",children:"Stationboard"})," 查找确切的车站名称。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Swiss public transport service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=swiss_public_transport",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=swiss_public_transport",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Swiss public transport"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["公共时刻表数据来自 ",(0,n.jsx)(e.a,{href:"https://transport.opendata.ch/",rel:"noopener noreferrer",target:"_blank",children:"Swiss public transport"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"设置连接",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置连接",children:"#"}),"设置连接"]}),`
`,(0,n.jsx)(e.p,{children:'连接的最低配置需要一个_起点_车站和_终点_车站（例如，"Zürich HB"）。'}),`
`,(0,n.jsx)(e.p,{children:"您还可以选择提供最多 5 个额外的_途经_车站，连接必须经过这些车站。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/swiss_public_transport/config_flow.png",alt:"Config flow"})}),`
`,(0,n.jsxs)(e.h3,{id:"交通方式",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#交通方式",children:"#"}),"交通方式"]}),`
`,(0,n.jsx)(e.p,{children:"默认情况下，连接可以使用任何交通方式。这包括以步行到附近站点开始的连接，例如步行几分钟到火车站旁边的巴士站。此时传感器会将该步行的开始时间显示为出发时间。"}),`
`,(0,n.jsxs)(e.p,{children:["选择一个或多个_交通方式_，以仅获取使用这些方式的连接。例如，选择",(0,n.jsx)(e.strong,{children:"火车"}),"以仅获取某个车站的火车出发信息，即使该车站也有附近的巴士线路。"]}),`
`,(0,n.jsx)(e.p,{children:"此选择之后无法更改。要使用不同的选择，请重新添加该连接。"}),`
`,(0,n.jsxs)(e.h3,{id:"时间模式",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间模式",children:"#"}),"时间模式"]}),`
`,(0,n.jsx)(e.p,{children:"_时间模式_允许您指定连接的时间。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"现在（默认）：提供接下来的连接。"}),`
`,(0,n.jsx)(e.li,{children:"在一天的固定时间：提供在一天中固定时间出发的连接（例如，晚上 18:15）"}),`
`,(0,n.jsx)(e.li,{children:"从现在起的偏移量：提供在指定偏移量之后出发的下一个可能的连接（例如，从现在起 15 分钟，这有助于考虑步行 15 分钟到车站的时间）"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/swiss_public_transport/config_flow_time_mode.png",alt:"Time mode option"})}),`
`,(0,n.jsxs)(e.h4,{id:"使用场景我附近巴士站的下一班车",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景我附近巴士站的下一班车",children:"#"}),"使用场景：我附近巴士站的下一班车"]}),`
`,(0,n.jsxs)(e.p,{children:["通常，从家步行到最近的巴士站需要一些时间，这可以通过_时间模式_下拉菜单中的 ",(0,n.jsx)(e.code,{children:"offset"})," 选项来建模，从而过滤掉已经无法赶上的连接。然后可以在门口或您的移动设备上显示此信息。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/swiss_public_transport/config_flow_time_offset.png",alt:"Offset time mode option"})}),`
`,(0,n.jsxs)(e.h4,{id:"使用场景每天回家的火车",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景每天回家的火车",children:"#"}),"使用场景：每天回家的火车"]}),`
`,(0,n.jsxs)(e.p,{children:["对于按工作时间上班的人来说，使用_时间模式_中的 ",(0,n.jsx)(e.code,{children:"fixed"})," 选项进行设置，可以让您每天识别同一班通勤回家的火车。设置一个自动化来发送推送通知，以便提前获知。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/swiss_public_transport/config_flow_time_fixed.png",alt:"Fixed time mode option"})}),`
`,(0,n.jsxs)(e.h3,{id:"出发与到达",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#出发与到达",children:"#"}),"出发与到达"]}),`
`,(0,n.jsxs)(e.p,{children:["通常，人们想知道连接何时",(0,n.jsx)(e.strong,{children:"出发"}),"（默认），但在需要相反信息、想知道连接何时",(0,n.jsx)(e.strong,{children:"到达"}),'的情况下，请在时间参考下拉菜单中选择"显示终点站的到达时间"。']}),`
`,(0,n.jsx)(e.p,{children:"配置为到达时间后，传感器将显示到达目的地的时间，而不是从起点车站出发的时间。这对于需要根据到达时间触发的自动化特别有用。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/swiss_public_transport/config_flow_departure_arrival.png",alt:"Departure versus arrival option"})}),`
`,(0,n.jsxs)(e.h4,{id:"使用场景通知家人火车晚点到达",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景通知家人火车晚点到达",children:"#"}),"使用场景：通知家人火车晚点到达"]}),`
`,(0,n.jsx)(e.p,{children:"一个常见的使用场景是了解您的家人是否晚点，并发送推送通知或在家中显示其到达时间。"}),`
`,(0,n.jsxs)(e.h2,{id:"设置某个车站的出发信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置某个车站的出发信息",children:"#"}),"设置某个车站的出发信息"]}),`
`,(0,n.jsx)(e.p,{children:`Stationboard 显示某个车站接下来的出发信息，就像车站本身的出发显示屏一样。
当您想知道您的站点接下来有什么车出发（无论开往哪里），或者当多条线路都服务于您想出行的方向时，可以使用它。`}),`
`,(0,n.jsxs)(e.p,{children:["要设置 stationboard，请添加该集成并选择",(0,n.jsx)(e.strong,{children:"某个车站的出发信息"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/swiss_public_transport/config_flow_stationboard.png",alt:"Setup dialog for departures from a station, with Bern as the station and Bern Wankdorf under Stops at"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Stations"})}),"：最多 3 个车站的列表，其出发信息合并到一个 stationboard 中（例如，",(0,n.jsx)(e.code,{children:"Bern"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Stops at"})}),"：仅显示之后停靠这些车站之一的出发信息（例如，",(0,n.jsx)(e.code,{children:"Bern Wankdorf"}),"）。留空则显示所有出发信息。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:`车站之后无法更改。
要使用不同的车站，请重新添加 stationboard。`}),`
`,(0,n.jsxs)(e.h3,{id:"连接还是-stationboard",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接还是-stationboard",children:"#"}),"连接还是 stationboard"]}),`
`,(0,n.jsx)(e.p,{children:'两种类型的条目都可以回答"下一班火车什么时候出发？"，但它们的工作方式不同：'}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"连接会规划从起点车站到终点车站的路线。结果可以包括换乘，并且可以以步行到附近站点开始。"}),`
`,(0,n.jsx)(e.li,{children:"Stationboard 列出从您输入的车站出发的车次。它从不包括步行或换乘，也不需要终点车站。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["要获取您的车站开往某个方向的出发信息，请使用带有",(0,n.jsx)(e.strong,{children:"停靠站"}),"车站的 stationboard。"]}),`
`,(0,n.jsxs)(e.h3,{id:"合并多个车站",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#合并多个车站",children:"#"}),"合并多个车站"]}),`
`,(0,n.jsx)(e.p,{children:`如果您输入多个车站，它们的出发信息会合并到一个列表中。
这对于相邻的车站很有用，例如一个火车站和它前面的巴士站。`}),`
`,(0,n.jsx)(e.p,{children:`传感器不会显示某班出发信息是从哪个车站出发的。
在大多数情况下，线路名称可以说明这一点。`}),`
`,(0,n.jsxs)(e.h3,{id:"使用停靠站按方向过滤",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用停靠站按方向过滤",children:"#"}),"使用停靠站按方向过滤"]}),`
`,(0,n.jsxs)(e.p,{children:["如果没有",(0,n.jsx)(e.strong,{children:"停靠站"}),`车站，stationboard 会显示所有方向的所有出发信息。
如果有一个或多个`,(0,n.jsx)(e.strong,{children:"停靠站"}),"车站，它只显示在其路线上之后停靠其中某个车站的出发信息。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果某班出发信息停靠您输入的任何车站，就会显示。它不需要停靠所有车站。这与连接的途经车站不同，连接的路线必须经过每个途经车站。"}),`
`,(0,n.jsxs)(e.li,{children:["如果您的目的地有多个站点，例如 ",(0,n.jsx)(e.code,{children:"Luzern"})," 和 ",(0,n.jsx)(e.code,{children:"Luzern, Bahnhof"}),"，请输入所有站点以查看到达那里的所有方式。"]}),`
`,(0,n.jsxs)(e.li,{children:["Home Assistant 会查找您输入的每个车站，并以官方名称保存。例如，",(0,n.jsx)(e.code,{children:"luzern"})," 会变成 ",(0,n.jsx)(e.code,{children:"Luzern"}),'。Stationboard 的名称会显示结果，例如"Bern stops at Bern Wankdorf"。']}),`
`,(0,n.jsxs)(e.li,{children:["设置了",(0,n.jsx)(e.strong,{children:"停靠站"}),"车站时，Home Assistant 会搜索每个车站接下来的 40 班出发信息。在非常繁忙的站点，这些出发信息中可能少于三班停靠您的",(0,n.jsx)(e.strong,{children:"停靠站"}),"车站。此时没有匹配出发信息的传感器将显示为未知。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"stationboard-传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#stationboard-传感器",children:"#"}),"Stationboard 传感器"]}),`
`,(0,n.jsx)(e.p,{children:"Stationboard 提供以下传感器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Departure"}),"：下一班出发的时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Departure +1"}),"：第二班出发的时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Departure +2"}),"：第三班出发的时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Destination"}),"：下一班出发的终点站。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Platform"}),"：下一班出发的站台或站点。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Delay"}),"：下一班出发的延误时间，以分钟为单位。未报告延误时显示为未知。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Line"}),"：下一班出发的线路，例如 ",(0,n.jsx)(e.code,{children:"S3"})," 或 ",(0,n.jsx)(e.code,{children:"IC1"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"swiss-public-transport-自动化示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#swiss-public-transport-自动化示例",children:"#"}),"Swiss public transport 自动化示例"]}),`
`,(0,n.jsxs)(e.p,{children:["设置好 stationboard 后，您可以在自动化中使用其传感器和",(0,n.jsx)(e.strong,{children:"获取出发信息"}),`动作。
以下是一些帮助您入门的想法。`]}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化下一班出发延误时发送通知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化下一班出发延误时发送通知",children:"#"}),"自动化：下一班出发延误时发送通知"]}),`
`,(0,n.jsxs)(e.p,{children:[`当您的 stationboard 上的下一班出发延误超过 5 分钟时收到通知。
此示例使用上方截图中 stationboard 的传感器，车站为 `,(0,n.jsx)(e.code,{children:"Bern"}),"，",(0,n.jsx)(e.strong,{children:"停靠站"}),"为 ",(0,n.jsx)(e.code,{children:"Bern Wankdorf"}),`。
请将它们替换为您自己 stationboard 的传感器。`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：数值状态
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：您的 stationboard 的 ",(0,n.jsx)(e.strong,{children:"Delay"})," 传感器（",(0,n.jsx)(e.code,{children:"sensor.bern_stops_at_bern_wankdorf_delay"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"高于"}),"：5"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,n.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"消息"}),"：",(0,n.jsx)(e.code,{children:"{{ states('sensor.bern_stops_at_bern_wankdorf_line') }} to {{ states('sensor.bern_stops_at_bern_wankdorf_destination') }} is {{ states('sensor.bern_stops_at_bern_wankdorf_delay') }} minutes late."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"下一班出发延迟时发送通知的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the next departure is delayed"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.bern_stops_at_bern_wankdorf_delay"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 5"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states('sensor.bern_stops_at_bern_wankdorf_line') }} to"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states('sensor.bern_stops_at_bern_wankdorf_destination') }} is"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states('sensor.bern_stops_at_bern_wankdorf_delay') }} minutes late."})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化出门前发送接下来的出发信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化出门前发送接下来的出发信息",children:"#"}),"自动化：出门前发送接下来的出发信息"]}),`
`,(0,n.jsx)(e.p,{children:"每天早上以通知形式在手机上获取您站点的接下来五班出发信息，以便您知道何时出门。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),"：时间：在 07:00"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：获取出发信息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实例"}),"：您的 stationboard"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"限制"}),"：5"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"响应变量"}),"：",(0,n.jsx)(e.code,{children:"stationboard"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,n.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"消息"}),"：列出每班出发的时间、线路和目的地的模板。从 YAML 示例中复制。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"早上发送下一班出发信息的 YAML 示例"}),`
`,(0,n.jsxs)(e.p,{children:["粘贴示例后，在",(0,n.jsx)(e.strong,{children:"实例"}),"下选择您的 stationboard，以替换 ",(0,n.jsx)(e.code,{children:"YOUR_CONFIG_ENTRY_ID"}),"。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Send the next departures in the morning"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "07:00:00"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: swiss_public_transport.fetch_departures"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        config_entry_id: YOUR_CONFIG_ENTRY_ID"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        limit: 5"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      response_variable: stationboard"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {% for departure in stationboard.departures %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ as_timestamp(departure.departure) | timestamp_custom('%H:%M') }}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ departure.line }} to {{ departure.destination }}."})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {% endfor %}"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(e.p,{children:["该集成每 90 秒对您添加的每个连接和每个 stationboard 轮询 一次 ",(0,n.jsx)(e.a,{href:"https://transport.opendata.ch/",rel:"noopener noreferrer",target:"_blank",children:"Swiss public transport API"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:`该 API 对每个客户端的请求数量没有固定限制。
该服务由许多应用程序共享，因此在繁忙或客户端发送请求过于频繁时，仍可能拒绝请求。
发生这种情况时，受影响的连接或 stationboard 的传感器将变为不可用，直到下一次成功更新。`}),`
`,(0,n.jsx)(e.p,{children:"为了保持服务的负载较低："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"只添加您使用的连接和 stationboard。"}),`
`,(0,n.jsxs)(e.li,{children:["要获取您的车站开往某个方向的出发信息，优先使用带有",(0,n.jsx)(e.strong,{children:"停靠站"}),"车站的 stationboard，而不是连接。连接需要由该服务的路线规划器进行规划，而这是最容易繁忙的部分。Stationboard 则直接从时刻表中读取。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果您不需要每 90 秒更新一次，可以考虑",(0,n.jsx)(e.a,{href:"#defining-a-custom-polling-interval",children:"定义自定义轮询间隔"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"定义自定义轮询间隔",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定义自定义轮询间隔",children:"#"}),"定义自定义轮询间隔"]}),`
`,(0,n.jsx)(e.p,{children:"如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。"}),`
`,(0,n.jsx)(e.p,{children:"要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择您的集成。"]}),`
`,(0,n.jsxs)(e.li,{children:["在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,n.jsx)(e.strong,{children:"系统选项"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["关闭",(0,n.jsx)(e.strong,{children:"启用变更轮询"}),"，然后选择",(0,n.jsx)(e.strong,{children:"更新"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果 Home Assistant 要求您重启，请重启它。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，并选择",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"添加您希望轮询数据时的触发器和条件。"}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"添加动作"}),"，选择",(0,n.jsx)(e.strong,{children:"按类型"}),"，选择",(0,n.jsx)(e.strong,{children:"执行动作"}),"，然后选择",(0,n.jsx)(e.strong,{children:"执行动作"}),"旁边的 ",(0,n.jsx)(e.strong,{children:"+"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"动作"}),"下，搜索并选择",(0,n.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:(0,n.jsx)(e.strong,{children:"更新实体"})}),"动作。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"要更新的实体"}),`下，选择您想要轮询的实体。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"您只能选择实体。不支持区域、设备和标签。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。"}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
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
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fswiss_public_transport.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"设置连接",text:"设置连接",depth:2},{id:"交通方式",text:"交通方式",depth:3},{id:"时间模式",text:"时间模式",depth:3},{id:"使用场景我附近巴士站的下一班车",text:"使用场景：我附近巴士站的下一班车",depth:4},{id:"使用场景每天回家的火车",text:"使用场景：每天回家的火车",depth:4},{id:"出发与到达",text:"出发与到达",depth:3},{id:"使用场景通知家人火车晚点到达",text:"使用场景：通知家人火车晚点到达",depth:4},{id:"设置某个车站的出发信息",text:"设置某个车站的出发信息",depth:2},{id:"连接还是-stationboard",text:"连接还是 stationboard",depth:3},{id:"合并多个车站",text:"合并多个车站",depth:3},{id:"使用停靠站按方向过滤",text:"使用停靠站按方向过滤",depth:3},{id:"stationboard-传感器",text:"Stationboard 传感器",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"swiss-public-transport-自动化示例",text:"Swiss public transport 自动化示例",depth:2},{id:"自动化下一班出发延误时发送通知",text:"自动化：下一班出发延误时发送通知",depth:3},{id:"自动化出门前发送接下来的出发信息",text:"自动化：出门前发送接下来的出发信息",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"定义自定义轮询间隔",text:"定义自定义轮询间隔",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Swiss public transport",headingTitle:"Swiss public transport",frontmatter:{title:"Swiss public transport",ha_release:"pre 0.7",ha_domain:"swiss_public_transport",ha_integration_type:"service",ha_category:["Public transport"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@fabaff","@miaucl"],ha_platforms:["sensor"],description:"在 Home Assistant 中集成瑞士境内出行时刻表数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成瑞士境内出行时刻表数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);