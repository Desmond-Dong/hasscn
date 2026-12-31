"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8ms"],{Um(e,r,t){t.N(r);var s=t.r("X1"),n=t.r("l");function i(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.h1,{id:"qbittorrent",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#qbittorrent",children:"#"}),"qBittorrent"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"qBittorrent"})," 集成 集成允许您在 Home Assistant 中通过 ",(0,s.jsx)(r.a,{href:"https://www.qbittorrent.org/",rel:"noopener noreferrer",target:"_blank",children:"qBittorrent"})," 监控下载，并根据相关信息设置自动化。您可以通过 ",(0,s.jsx)(r.code,{children:"Alternative speed"})," 开关控制备用速度。"]}),`
`,(0,s.jsxs)(r.h2,{id:"设置",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,s.jsxs)(r.p,{children:["此传感器需要启用 qBittorrent Web UI。",(0,s.jsx)(r.a,{href:"https://github.com/qbittorrent/qBittorrent/wiki#webui-related",rel:"noopener noreferrer",target:"_blank",children:"官方参考文档"}),"介绍了如何设置 Web UI。"]}),`
`,(0,s.jsxs)(r.h2,{id:"配置",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,s.jsx)(r.p,{children:"要将 qBittorrent service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=qbittorrent",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,s.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:["转到 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:[`在右下角，选择
`,(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=qbittorrent",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:["搜索 ",(0,s.jsx)(r.strong,{children:"qBittorrent"})," 并选择它。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"传感器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,s.jsx)(r.p,{children:"qBittorrent 集成将添加以下传感器："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_status"}),"：qBittorrent 的状态 - ",(0,s.jsx)(r.code,{children:"up_down"}),"、",(0,s.jsx)(r.code,{children:"seeding"}),"、",(0,s.jsx)(r.code,{children:"downloading"})," 或 ",(0,s.jsx)(r.code,{children:"idle"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_connection_status"}),"：qBittorrent 的连接状态 - ",(0,s.jsx)(r.code,{children:"connected"}),"、",(0,s.jsx)(r.code,{children:"firewalled"})," 或 ",(0,s.jsx)(r.code,{children:"disconnected"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_upload_speed"}),"：当前总上传速度（kB/s）。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_download_speed"}),"：当前总下载速度（kB/s）。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_upload_speed_limit"}),"：当前生效的 qBittorrent 上传速度限制（",(0,s.jsx)(r.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"）。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_download_speed_limit"}),"：当前生效的 qBittorrent 下载速度限制（默认禁用）。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_alltime_upload"}),"：累计上传的数据总量。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_alltime_download"}),"：累计下载的数据总量。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_global_ratio"}),"：全局分享比率（默认禁用）。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_all_torrents"}),"：qBittorrent 中当前的种子总数。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_completed_torrents"}),"：已完成下载的种子数量，包括正在做种、已停止、排队上传或正在校验的种子。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_active_torrents"}),"：qBittorrent 中当前活跃的种子数量。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_inactive_torrents"}),"：qBittorrent 中当前不活跃的种子数量。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_paused_torrents"}),"：qBittorrent 中当前已暂停的种子数量。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"sensor.qbittorrent_errored_torrents"}),"：qBittorrent 中当前出错的种子数量。"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"开关",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,s.jsx)(r.p,{children:"qBittorrent 集成添加了以下开关："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"Alternative speed"}),"：允许您启用或禁用 qBittorrent 的备用速度。"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"动作列表",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,s.jsxs)(r.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,s.jsx)(r.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(i,{...e})}):i(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fqbittorrent.md"]={toc:[{id:"设置",text:"设置",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"开关",text:"开关",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"qBittorrent",headingTitle:"qBittorrent",frontmatter:{title:"qBittorrent",ha_release:.84,ha_domain:"qbittorrent",ha_integration_type:"service",ha_category:["NAS & servers"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@geoffreylagaisse","@finder39"],ha_platforms:["diagnostics","sensor","switch"],description:"有关如何在 Home Assistant 中集成 qBittorrent 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 qBittorrent 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(r,{},{default:o})}}]);