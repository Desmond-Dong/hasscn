"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["53a"],{aS(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"version",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#version",children:"#"}),"Version"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Version"})," 集成 可以显示当前的 Home Assistant Core 版本。"]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Version integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=version",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=version",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Version"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"版本来源",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#版本来源",children:"#"}),"版本来源"]}),`
`,(0,r.jsx)(e.p,{children:"通过此 集成，您可以选择多种来源来获取版本。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Local installation"})}),"：这将获取您当前正在运行的版本。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Home Assistant Versions"})}),"：这将使用与 Supervisor 相同的来源，根据您选择的通道和镜像检查更新。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Home Assistant Website"})}),"：这将检查您当前阅读此内容的网站，以查找最新版本。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Docker Hub"})}),"：这将根据您选择的通道和镜像，检查发布到 Docker Hub 的最新标签。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Python Package Index (PyPI)"})}),"：这将在 PyPI 上检查最新发布的软件包。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,r.jsx)(e.p,{children:"此 集成 创建的实体取决于您设置时选择的来源（您也可以多次设置该 集成 以使用更多来源）。"}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(e.p,{children:["对于所有来源，该 集成 都会创建一个 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/sensor.html",children:"sensor"})," 实体，显示发布到该来源的最新版本。"]}),`
`,(0,r.jsxs)(e.h3,{id:"二进制传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsxs)(e.p,{children:["对于所有来源（",(0,r.jsx)(e.a,{href:"#local-installation",children:'"Local installation"'})," 来源除外），该 集成 都会创建一个 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/binary_sensor.html",children:"binary_sensor"})," 实体，显示该来源上是否发布了比您当前运行版本更新的版本。"]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fversion.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"版本来源",text:"版本来源",depth:2},{id:"实体",text:"实体",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3}],title:"Version",headingTitle:"Version",frontmatter:{title:"Version",ha_release:.52,ha_domain:"version",ha_category:["Monitoring"],ha_iot_class:"Local Push",ha_quality_scale:"internal",ha_config_flow:!0,ha_codeowners:["@ludeeus"],ha_platforms:["binary_sensor","diagnostics","sensor"],description:"将 Version 集成接入 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Version 集成接入 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);