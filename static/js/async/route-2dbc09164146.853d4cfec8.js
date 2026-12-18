"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["54o"],{E4B(r,e,s){s.N(e);var a=s.r("X1"),i=s.r("l");function n(r){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...r.components};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(e.h1,{id:"radarr",children:[(0,a.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#radarr",children:"#"}),"Radarr"]}),`
`,(0,a.jsxs)(e.p,{children:[(0,a.jsx)(e.strong,{children:"Radarr"})," 集成 会从指定的 ",(0,a.jsx)(e.a,{href:"https://radarr.video/",rel:"noopener noreferrer",target:"_blank",children:"Radarr"}),` 实例拉取数据。
您的 API 密钥可以在 Radarr Web UI 的 Settings > General 中找到。`]}),`
`,(0,a.jsxs)(e.h2,{id:"配置",children:[(0,a.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,a.jsx)(e.p,{children:"要将 Radarr service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,a.jsx)(e.p,{children:(0,a.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=radarr",rel:"noopener noreferrer",target:"_blank",children:(0,a.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,a.jsxs)(e.details,{children:[`
`,(0,a.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,a.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,a.jsxs)(e.ul,{children:[`
`,(0,a.jsxs)(e.li,{children:[`
`,(0,a.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,a.jsxs)(e.li,{children:[`
`,(0,a.jsxs)(e.p,{children:["转到 ",(0,a.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,a.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,a.jsxs)(e.li,{children:[`
`,(0,a.jsxs)(e.p,{children:[`在右下角，选择
`,(0,a.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=radarr",rel:"noopener noreferrer",target:"_blank",children:(0,a.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,a.jsxs)(e.li,{children:[`
`,(0,a.jsxs)(e.p,{children:["搜索 ",(0,a.jsx)(e.strong,{children:"Radarr"})," 并选择它。"]}),`
`]}),`
`,(0,a.jsxs)(e.li,{children:[`
`,(0,a.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,a.jsxs)(e.h2,{id:"集成实体",children:[(0,a.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成实体",children:"#"}),"集成实体"]}),`
`,(0,a.jsxs)(e.h3,{id:"二进制传感器binary-sensor",children:[(0,a.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器binary-sensor",children:"#"}),"二进制传感器（binary sensor）"]}),`
`,(0,a.jsxs)(e.ul,{children:[`
`,(0,a.jsxs)(e.li,{children:[(0,a.jsx)(e.strong,{children:"Health"}),"：显示 Radarr 实例是否健康。如果 Radarr 无法与任何已启用的下载客户端通信，或者没有可用于 RSS 订阅或搜索的索引器，则判定存在问题。"]}),`
`]}),`
`,(0,a.jsxs)(e.h3,{id:"日历",children:[(0,a.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历",children:"#"}),"日历"]}),`
`,(0,a.jsx)(e.p,{children:"还会创建一个 日历 实体，用于指示发布日期和发布类型，例如影院（Cinemas）、数字（Digital）或实体（Physical）。"}),`
`,(0,a.jsx)(e.p,{children:"会创建一个日历实体，用于指示发布日期和发布类型，例如影院（Cinemas）、数字（Digital）或实体（Physical）。"}),`
`,(0,a.jsxs)(e.h3,{id:"传感器",children:[(0,a.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,a.jsxs)(e.ul,{children:[`
`,(0,a.jsxs)(e.li,{children:[(0,a.jsx)(e.strong,{children:"Disk space"}),"：显示 Radarr 可用的磁盘空间（以 GB 为单位）。会为 Radarr 中配置的每个存储路径创建一个单独的传感器（例如：",(0,a.jsx)(e.code,{children:"sensor.radarr_disk_space_movies"}),"）。"]}),`
`,(0,a.jsxs)(e.li,{children:[(0,a.jsx)(e.strong,{children:"Movies"}),"：显示 Radarr 数据库中的电影数量。（",(0,a.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"）"]}),`
`,(0,a.jsxs)(e.li,{children:[(0,a.jsx)(e.strong,{children:"Queue"}),"：下载队列中的电影数量。（默认禁用）"]}),`
`,(0,a.jsxs)(e.li,{children:[(0,a.jsx)(e.strong,{children:"Start time"}),"：Radarr 上次重启的时间。（默认禁用）"]}),`
`]}),`
`,(0,a.jsxs)(e.h2,{id:"动作列表",children:[(0,a.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,a.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,a.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function t(){let r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...r.components};return e?(0,a.jsx)(e,{...r,children:(0,a.jsx)(n,{...r})}):n(r)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fradarr.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"集成实体",text:"集成实体",depth:2},{id:"二进制传感器binary-sensor",text:"二进制传感器（binary sensor）",depth:3},{id:"日历",text:"日历",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"动作列表",text:"动作列表",depth:2}],title:"Radarr",headingTitle:"Radarr",frontmatter:{title:"Radarr",ha_release:.47,ha_domain:"radarr",ha_integration_type:"service",ha_category:["TV & streaming"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@tkdrob"],ha_platforms:["binary_sensor","calendar","sensor"],description:"将 Radarr 传感器与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Radarr 传感器与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(e,{},{default:t})}}]);