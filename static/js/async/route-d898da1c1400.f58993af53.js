"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tj"],{WY6(e,i,s){s.N(i);var t=s.r("X1"),r=s.r("l"),n=s.r("A");function l(e){let i={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(i.h1,{id:"tilt-pi",children:[(0,t.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tilt-pi",children:"#"}),"Tilt Pi"]}),`
`,(0,t.jsxs)(i.p,{children:[(0,t.jsx)(i.strong,{children:"Tilt Pi"})," 集成 集成允许您将 Tilt Pi 连接到 Home Assistant，以自动发现 Tilt Hydrometer 设备。"]}),`
`,(0,t.jsx)(i.p,{children:"Tilt Pi 是一款基于 Raspberry Pi 的设备，可以从 Tilt Hydrometer 读取数据并通过网络进行广播。Tilt Pi 可用于监测啤酒、葡萄酒、苹果酒及其他饮品的发酵过程。"}),`
`,(0,t.jsx)(i.p,{children:"Tilt Pi 的优势在于，它可以放置在比 Tilt Hydrometer 本身信号接收更好的位置，从而实现更可靠的数据采集。"}),`
`,(0,t.jsx)(n.P,{type:"note",title:"Note",children:(0,t.jsxs)(i.p,{children:[`
如果您只有 Tilt Hydrometer 而没有 Tilt Pi，请考虑使用 `,(0,t.jsx)(i.a,{href:"/home-assistant/integrations/tilt_ble.html",children:"Tilt Hydrometer 集成"}),"。"]})}),`
`,(0,t.jsxs)(i.h2,{id:"前提条件",children:[(0,t.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,t.jsxs)(i.ol,{children:[`
`,(0,t.jsx)(i.li,{children:"拥有一台安装了 Tilt Pi 软件的 Raspberry Pi。"}),`
`,(0,t.jsx)(i.li,{children:"在 Tilt Pi 的信号范围内放置一个 Tilt Hydrometer。"}),`
`,(0,t.jsx)(i.li,{children:"知道 Tilt Pi 的 IP 地址或主机名。"}),`
`]}),`
`,(0,t.jsxs)(i.h2,{id:"配置",children:[(0,t.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(i.p,{children:"要将 Tilt Pi hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(i.p,{children:(0,t.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tilt_pi",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(i.details,{children:[`
`,(0,t.jsx)(i.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(i.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(i.ul,{children:[`
`,(0,t.jsxs)(i.li,{children:[`
`,(0,t.jsx)(i.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(i.li,{children:[`
`,(0,t.jsxs)(i.p,{children:["转到 ",(0,t.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(i.li,{children:[`
`,(0,t.jsxs)(i.p,{children:[`在右下角，选择
`,(0,t.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tilt_pi",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(i.li,{children:[`
`,(0,t.jsxs)(i.p,{children:["搜索 ",(0,t.jsx)(i.strong,{children:"Tilt Pi"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(i.li,{children:[`
`,(0,t.jsx)(i.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(i.ul,{children:[`
`,(0,t.jsxs)(i.li,{children:[(0,t.jsx)(i.strong,{children:(0,t.jsx)(i.code,{children:"Host"})}),"：Tilt Pi 的主机名或 IP 地址。"]}),`
`,(0,t.jsxs)(i.li,{children:[(0,t.jsx)(i.strong,{children:(0,t.jsx)(i.code,{children:"Port"})}),"：Tilt Pi 的端口。默认端口为 1880。"]}),`
`]}),`
`,(0,t.jsxs)(i.h2,{id:"支持的功能",children:[(0,t.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,t.jsxs)(i.h3,{id:"实体",children:[(0,t.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,t.jsx)(i.p,{children:"添加集成后，您可以将 Tilt Pi 设备添加到 Home Assistant 中。如果找到了 Tilt Pi，并且其信号范围内有 Tilt Hydrometer，则会为每个 Tilt Hydrometer 创建实体。"}),`
`,(0,t.jsx)(i.p,{children:"然后，您可以在自动化、脚本、仪表盘和其他集成中使用这些实体。"}),`
`,(0,t.jsxs)(i.h4,{id:"传感器",children:[(0,t.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,t.jsxs)(i.ul,{children:[`
`,(0,t.jsxs)(i.li,{children:[`
`,(0,t.jsx)(i.p,{children:(0,t.jsx)(i.strong,{children:"Tilt Hydrometer 温度"})}),`
`,(0,t.jsxs)(i.ul,{children:[`
`,(0,t.jsxs)(i.li,{children:[(0,t.jsx)(i.strong,{children:"描述"}),"：Tilt Hydrometer 的当前温度。"]}),`
`,(0,t.jsxs)(i.li,{children:[(0,t.jsx)(i.strong,{children:"实体名称"}),"：",(0,t.jsx)(i.code,{children:"tilt_<tilt-pi-color>_temperature"})]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(i.li,{children:[`
`,(0,t.jsx)(i.p,{children:(0,t.jsx)(i.strong,{children:"Tilt Hydrometer 比重"})}),`
`,(0,t.jsxs)(i.ul,{children:[`
`,(0,t.jsxs)(i.li,{children:[(0,t.jsx)(i.strong,{children:"描述"}),"：Tilt Hydrometer 的当前比重。"]}),`
`,(0,t.jsxs)(i.li,{children:[(0,t.jsx)(i.strong,{children:"实体名称"}),"：",(0,t.jsx)(i.code,{children:"tilt_<tilt-pi-color>_gravity"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(i.h2,{id:"数据更新",children:[(0,t.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,t.jsx)(i.p,{children:"Tilt Pi 集成每 60 秒轮询一次 Tilt Pi 以获取数据。此间隔目前不可配置。"}),`
`,(0,t.jsxs)(i.h2,{id:"支持的设备",children:[(0,t.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,t.jsx)(i.p,{children:"以下设备已知可被该集成支持："}),`
`,(0,t.jsxs)(i.ul,{children:[`
`,(0,t.jsx)(i.li,{children:(0,t.jsx)(i.a,{href:"https://tilthydrometer.com/collections/tilt-pi/products/tilt-pi-v2-bookworm-may24-raspberry-pi-sd-card-image-download",rel:"noopener noreferrer",target:"_blank",children:"Tilt™ Pi v2 Bookworm May24"})}),`
`]}),`
`,(0,t.jsxs)(i.h2,{id:"移除集成",children:[(0,t.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,t.jsx)(i.p,{children:"此集成遵循标准的集成移除流程，无需执行任何额外步骤。"}),`
`,(0,t.jsxs)(i.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,t.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,t.jsxs)(i.ol,{children:[`
`,(0,t.jsxs)(i.li,{children:["前往 ",(0,t.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,t.jsxs)(i.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,t.jsx)(i.strong,{children:"删除"}),`。
`,(0,t.jsxs)(i.ul,{children:[`
`,(0,t.jsxs)(i.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,t.jsxs)(i.ul,{children:[`
`,(0,t.jsx)(i.li,{children:(0,t.jsx)(i.strong,{children:"设备"})}),`
`,(0,t.jsx)(i.li,{children:(0,t.jsx)(i.strong,{children:"集线器"})}),`
`,(0,t.jsx)(i.li,{children:(0,t.jsx)(i.strong,{children:"服务"})}),`
`,(0,t.jsx)(i.li,{children:(0,t.jsx)(i.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(i.li,{children:["要确认，请选择",(0,t.jsx)(i.strong,{children:"删除"}),`。
`,(0,t.jsxs)(i.ul,{children:[`
`,(0,t.jsx)(i.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,t.jsxs)(i.li,{children:["如果 Home Assistant 要求你重启，请",(0,t.jsx)(i.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,t.jsxs)(i.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,t.jsx)(i.strong,{children:"移除"}),"或",(0,t.jsx)(i.strong,{children:"保留"}),`。
`,(0,t.jsxs)(i.ul,{children:[`
`,(0,t.jsx)(i.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,t.jsxs)(i.li,{children:["要稍后删除它们，请参阅",(0,t.jsx)(i.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...r.R(),...e.components};return i?(0,t.jsx)(i,{...e,children:(0,t.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftilt_pi.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"实体",text:"实体",depth:3},{id:"传感器",text:"传感器",depth:4},{id:"数据更新",text:"数据更新",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Tilt Pi",headingTitle:"Tilt Pi",frontmatter:{title:"Tilt Pi",ha_release:2025.7,ha_domain:"tilt_pi",related:[{url:"https://tilthydrometer.com/collections/tilt-pi"},{title:"Tilt Pi 产品页面"}],ha_integration_type:"hub",ha_category:["Cooking"],ha_iot_class:"Local Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@michaelheyman"],ha_platforms:["sensor"],description:"配置 Tilt Pi 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"配置 Tilt Pi 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(i,{},{default:d})}}]);