"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["7pjz"],{KJD(e,r,s){s.N(r);var n=s.r("X1"),t=s.r("l");function o(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"openthread-border-router",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#openthread-border-router",children:"#"}),"OpenThread Border Router"]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"OpenThread Border Router"})," 集成 集成允许从 Python 以及通过 WebSocket 调用 OpenThread 边界路由器的 REST API。"]}),`
`,(0,n.jsxs)(r.p,{children:["当安装了适用于 Home Assistant 的 ",(0,n.jsx)(r.strong,{children:"OpenThread Border Router"})," 应用（以前称为附加组件（add-on））时，此集成会自动安装。对于 Home Assistant Yellow、Connect ZBT-1 或 Connect ZBT-2，请参考以下步骤："]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://support.nabucasa.com/hc/articles/25742476767517",rel:"noopener noreferrer",target:"_blank",children:"在 Home Assistant Yellow 上启用 Thread"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://support.nabucasa.com/hc/sections/26122472719517",rel:"noopener noreferrer",target:"_blank",children:"在 Home Assistant Connect ZBT-1 上启用 Thread"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://support.nabucasa.com/hc/sections/31260019451421",rel:"noopener noreferrer",target:"_blank",children:"在 Home Assistant Connect ZBT-2 上启用 Thread"})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"手动安装此集成属于高级用例，例如当您运行自己的边界路由器时。如果您确实有这样的用例，请按照以下步骤操作："}),`
`,(0,n.jsxs)(r.h2,{id:"配置",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(r.p,{children:"要将 OpenThread Border Router service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=otbr",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=otbr",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["搜索 ",(0,n.jsx)(r.strong,{children:"OpenThread Border Router"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["当要求提供 URL 时，请输入边界路由器 REST API 的地址。该 URL 使用纯 HTTP 而非 HTTPS，并包含边界路由器的主机名和端口。标准的 OpenThread 边界路由器在端口 ",(0,n.jsx)(r.code,{children:"8081"})," 上公开其 REST API，因此您的 URL 通常类似于 ",(0,n.jsx)(r.code,{children:"http://192.168.1.42:8081"}),"。请将 IP 地址替换为您边界路由器的 IP 地址。"]}),`
`,(0,n.jsxs)(r.p,{children:["要查看应用文档，请前往 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Settings > Apps > OpenThread Border Router in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(r.strong,{children:"Documentation"})," 标签页。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...t.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(o,{...e})}):o(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fotbr.md"]={toc:[{id:"配置",text:"配置",depth:2}],title:"OpenThread Border Router",headingTitle:"OpenThread Border Router",frontmatter:{title:"OpenThread Border Router",ha_release:2023.2,ha_domain:"otbr",ha_integration_type:"service",ha_category:["Wireless protocols"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@home-assistant/core"],ha_platforms:["diagnostics"],description:"**OpenThread Border Router** 集成 集成允许从 Python 以及通过 WebSocket 调用 OpenThread 边界路由器的 REST API。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"**OpenThread Border Router** 集成 集成允许从 Python 以及通过 WebSocket 调用 OpenThread 边界路由器的 REST API。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:a})}}]);