"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fk"],{qA5(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l");function t(e){let r={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"octoprint",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#octoprint",children:"#"}),"OctoPrint"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.a,{href:"https://octoprint.org/",rel:"noopener noreferrer",target:"_blank",children:"OctoPrint"})," 是一个用于 3D 打印机的网页界面。这是集成 OctoPrint 传感器的主要集成。"]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 OctoPrint service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=octoprint",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(r.details,{children:[`
`,(0,i.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["转到 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:[`在右下角，选择
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=octoprint",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"OctoPrint"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"username"})}),"：服务器的用户名。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"host"})}),"：服务器地址，例如 ",(0,i.jsx)(r.code,{children:"192.168.1.32"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"port"})}),"：服务器端口。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"path"})}),"：服务器的 URL 路径"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"ssl"})}),"：通信时是否使用 SSL。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"verify ssl"})}),"：是否应验证 SSL 证书。"]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"api-密钥",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#api-密钥",children:"#"}),"API 密钥"]}),`
`,(0,i.jsxs)(r.p,{children:["要使集成正常工作，请检查在 OctoPrint 中是否启用了 ",(0,i.jsx)(r.a,{href:"https://docs.octoprint.org/en/master/bundledplugins/discovery.html",rel:"noopener noreferrer",target:"_blank",children:"Discovery 插件"}),"，并在 ",(0,i.jsx)(r.strong,{children:"Settings"})," > ",(0,i.jsx)(r.strong,{children:"Printer Notifications"})," 菜单中勾选了 ",(0,i.jsx)(r.strong,{children:"Enable popups"}),`。
OctoPrint 集成将尝试通过 `,(0,i.jsx)(r.a,{href:"https://docs.octoprint.org/en/master/bundledplugins/appkeys.html",rel:"noopener noreferrer",target:"_blank",children:"Application Keys 插件"})," 注册自身。在 Home Assistant 中提交配置界面后，请使用您刚刚在 Home Assistant 中输入的凭据对应的用户登录 OctoPrint，并在提示中选择 ",(0,i.jsx)(r.strong,{children:"Allow"}),"。"]}),`
`,(0,i.jsxs)(r.p,{children:["注意：您",(0,i.jsx)(r.em,{children:"必须"}),"以要添加到 Home Assistant 的用户身份登录 OctoPrint。如果您以其他任何用户身份登录 OctoPrint，将不会看到允许访问的提示。"]}),`
`,(0,i.jsxs)(r.h2,{id:"二进制传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(r.p,{children:"OctoPrint 集成提供以下二进制传感器："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"正在打印"}),`
`,(0,i.jsx)(r.li,{children:"打印错误"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(r.p,{children:"OctoPrint 集成让您可以监控 3D 打印机及其打印任务的多种状态。"}),`
`,(0,i.jsx)(r.p,{children:"支持的传感器："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"实际热床温度"}),`
`,(0,i.jsx)(r.li,{children:"实际喷头温度"}),`
`,(0,i.jsx)(r.li,{children:"当前打印机状态"}),`
`,(0,i.jsx)(r.li,{children:"预计完成时间"}),`
`,(0,i.jsx)(r.li,{children:"任务完成百分比"}),`
`,(0,i.jsx)(r.li,{children:"预计开始时间"}),`
`,(0,i.jsx)(r.li,{children:"目标热床温度"}),`
`,(0,i.jsx)(r.li,{children:"目标喷头温度"}),`
`,(0,i.jsx)(r.li,{children:"当前文件名"}),`
`,(0,i.jsx)(r.li,{children:"当前文件大小"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"摄像头",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头",children:"#"}),"摄像头"]}),`
`,(0,i.jsx)(r.p,{children:"如果在 OctoPrint 中配置了摄像头，OctoPrint 集成将提供摄像头画面。"}),`
`,(0,i.jsxs)(r.h2,{id:"按钮",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsx)(r.p,{children:"OctoPrint 集成提供以下按钮："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"暂停任务"}),`
`,(0,i.jsx)(r.li,{children:"重启系统"}),`
`,(0,i.jsx)(r.li,{children:"重启 OctoPrint"}),`
`,(0,i.jsx)(r.li,{children:"恢复任务"}),`
`,(0,i.jsx)(r.li,{children:"关闭系统"}),`
`,(0,i.jsx)(r.li,{children:"停止任务"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"数字",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,i.jsx)(r.p,{children:"OctoPrint 集成让您可以设置目标热床和喷头温度。这些可写属性返回与目标温度传感器相同的数据，并且还允许通过自动化、脚本或实体卡片交互来更改目标温度。"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"设置目标热床温度"}),`
`,(0,i.jsx)(r.li,{children:"设置目标喷头温度"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"动作列表",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(r.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(r.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(r.h2,{id:"故障排除",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(r.h3,{id:"设备已为第二个实例配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备已为第二个实例配置",children:"#"}),"设备已为第二个实例配置"]}),`
`,(0,i.jsx)(r.p,{children:"这通常是由于在 OctoPrint 实例之间复制/备份/恢复部分配置文件导致的。"}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsx)(r.li,{children:"通过 SSH 连接到正在添加的 OctoPrint 实例。"}),`
`,(0,i.jsxs)(r.li,{children:["编辑该实例的 ",(0,i.jsx)(r.code,{children:"config.yaml"}),"（通常位于 ",(0,i.jsx)(r.code,{children:"/home/pi/.octoprint"}),"）"]}),`
`,(0,i.jsxs)(r.li,{children:["在 ",(0,i.jsx)(r.code,{children:"plugins/discovery"})," 下，将 ",(0,i.jsx)(r.code,{children:"upnpUuid"})," 的值更改为不同的 uuid。"]}),`
`,(0,i.jsx)(r.li,{children:"重启 OctoPrint 服务"}),`
`,(0,i.jsx)(r.li,{children:"再次尝试添加该实例。"}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Foctoprint.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"api-密钥",text:"API 密钥",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"摄像头",text:"摄像头",depth:2},{id:"按钮",text:"按钮",depth:2},{id:"数字",text:"数字",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"设备已为第二个实例配置",text:"设备已为第二个实例配置",depth:3}],title:"OctoPrint",headingTitle:"OctoPrint",frontmatter:{title:"OctoPrint",ha_release:.19,ha_domain:"octoprint",ha_integration_type:"service",ha_category:["Printers"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@rfleming71"],ha_platforms:["binary_sensor","button","camera","diagnostics","number","sensor"],description:"OctoPrint 与 Home Assistant 之间的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"OctoPrint 与 Home Assistant 之间的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:d})}}]);