"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["n3v"],{Nx(s,r,e){e.N(r);var n=e.r("X1"),i=e.r("l");function t(s){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"sonarr",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sonarr",children:"#"}),"Sonarr"]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Sonarr"})," 集成 集成会从指定的 ",(0,n.jsx)(r.a,{href:"https://sonarr.tv/",rel:"noopener noreferrer",target:"_blank",children:"Sonarr"})," 实例中获取数据。"]}),`
`,(0,n.jsxs)(r.h2,{id:"配置",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(r.p,{children:"要将 Sonarr service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sonarr",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(r.details,{children:[`
`,(0,n.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["转到 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`在右下角，选择
`,(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sonarr",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["搜索 ",(0,n.jsx)(r.strong,{children:"Sonarr"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"URL"})}),"：你的 Sonarr 实例的 URL，包括端口号和基础路径（如适用），例如 ",(0,n.jsx)(r.code,{children:"http://localhost:8989"})," 或 ",(0,n.jsx)(r.code,{children:"http://192.168.1.100:8989/sonarr"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"API Key"})}),"：你的 Sonarr API 密钥。要找到它，请打开 Sonarr 网页界面并前往 ",(0,n.jsx)(r.strong,{children:"Settings"}),"（设置）> ",(0,n.jsx)(r.strong,{children:"General"}),"（常规）。API 密钥列在 ",(0,n.jsx)(r.strong,{children:"Security"}),"（安全）部分下。"]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"日历",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历",children:"#"}),"日历"]}),`
`,(0,n.jsxs)(r.p,{children:["系统会创建一个 日历 实体，显示即将播出的剧集。每个事件的标题包含剧集名称、季数和集数以及单集标题，例如 ",(0,n.jsx)(r.code,{children:"Bob's Burgers - S04E11 - Easy Com-mercial, Easy Go-mercial"}),"。事件的时间根据单集的播出时间和剧集的时长来确定。"]}),`
`,(0,n.jsxs)(r.h2,{id:"传感器",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(r.p,{children:"Sonarr 集成将添加以下传感器："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Upcoming（即将播出）"}),"：即将播出的剧集数量。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Commands（命令）"}),"：正在运行的命令数量。（",(0,n.jsx)(r.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Disk space（磁盘空间）"}),"：可用磁盘空间（以 GB 为单位）。（默认禁用）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Queue（队列）"}),"：下载队列中的剧集数量。（默认禁用）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Shows（剧集）"}),"：Sonarr 中的剧集数量。（默认禁用）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Wanted（缺失）"}),"：仍缺失的剧集数量。（默认禁用）"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"这些传感器提供汇总计数。有关每个项目的详细信息（例如剧集详情或下载进度），请使用下文所述的相应 动作 动作。"}),`
`,(0,n.jsxs)(r.h2,{id:"动作列表",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(r.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(r.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...i.R(),...s.components};return r?(0,n.jsx)(r,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsonarr.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"日历",text:"日历",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"Sonarr",headingTitle:"Sonarr",frontmatter:{title:"Sonarr",ha_release:.34,ha_domain:"sonarr",ha_integration_type:"service",ha_category:["TV & streaming"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@ctalkington"],ha_platforms:["calendar","diagnostics","sensor"],description:"将 Sonarr 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Sonarr 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},e.d(r,{},{default:a})}}]);