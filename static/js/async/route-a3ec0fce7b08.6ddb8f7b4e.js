"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["n8"],{rf(e,s,r){r.N(s);var i=r.r("X1"),t=r.r("l"),n=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"vera",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vera",children:"#"}),"Vera"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://getvera.com/",rel:"noopener noreferrer",target:"_blank",children:"Vera"})," 网关是一款主要用于连接 Z-Wave 设备的控制器。"]}),`
`,(0,i.jsx)(s.p,{children:"受支持的 Vera 网关（Edge、Plus 和 Secure）已不再销售，厂商也不再积极更新其固件。新的 Z-Wave 设备无法直接获得支持，因此不容易添加到该平台。"}),`
`,(0,i.jsx)(s.p,{children:"较新的 Ezlo 网关使用不同的固件，不受此集成支持。"}),`
`,(0,i.jsxs)(s.p,{children:["对于新的 Z-Wave 用户或希望支持新 Z-Wave 设备的用户，",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/zwave_js/index.html",children:"Z-Wave JS"})," 是更好的选择。"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 目前支持以下设备类型："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"二进制传感器"}),`
`,(0,i.jsx)(s.li,{children:"卷帘"}),`
`,(0,i.jsx)(s.li,{children:"灯"}),`
`,(0,i.jsx)(s.li,{children:"锁"}),`
`,(0,i.jsx)(s.li,{children:"场景"}),`
`,(0,i.jsx)(s.li,{children:"传感器"}),`
`,(0,i.jsx)(s.li,{children:"开关"}),`
`,(0,i.jsx)(s.li,{children:"温控"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"当 HA 连接到您的 Vera 控制器时，它们会被自动添加。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Vera hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vera",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vera",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Vera"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(n.P,{type:"important",title:"Important",children:(0,i.jsxs)(s.p,{children:[`
请确保在`,(0,i.jsx)(s.strong,{children:"控制器 URL"})," 中包含协议和端口。例如 ",(0,i.jsx)(s.code,{children:"http://192.168.1.1:3480"}),"。"]})}),`
`,(0,i.jsx)(n.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
建议为您的 Vera 控制器分配一个静态 IP 地址。这样可以确保其 IP 地址不会变化，因此即使它重启后使用了不同的 IP 地址，您也无需更改 `,(0,i.jsx)(s.code,{children:"vera_controller_url"}),"。有关如何设置的详细信息，请参阅路由器的说明书。如果您需要 Vera 的 MAC 地址，请查看设备底部的标签。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,i.jsx)(s.p,{children:"配置 Vera 集成后，您可以在该集成中点击齿轮图标来设置其他选项。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Vera 开关设备 - 默认情况下，您的开关会作为开关（switch）添加到 Home Assistant 中；但如果其中一些是灯具开关，您可以通过提供灯的 id 列表来告知 Home Assistant。"}),`
`,(0,i.jsx)(s.li,{children:"要排除的 Vera 设备 id - Vera 会将详细的 Z-Wave 设备导入 Home Assistant。这可能包括系统设备和其他您不使用的设备；您可以通过提供设备 id 列表来告知 Home Assistant 不要加载这些设备。"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["您可以在 Vera UI 中查看设备的高级属性来找到 Vera 设备 id，也可以通过查看导入到 Home Assistant 中的每个设备的 ",(0,i.jsx)(s.code,{children:"Vera Device Id"})," 属性来找到（位于",(0,i.jsx)(s.strong,{children:"设置"})," > ",(0,i.jsx)(s.strong,{children:"工具"}),"）。"]}),`
`,(0,i.jsxs)(s.h3,{id:"在自动化中使用-z-wave-设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中使用-z-wave-设备",children:"#"}),"在自动化中使用 Z-Wave 设备"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您想在 Home Assistant 自动化中使用 Vera 控制器上的 Z-Wave 设备，您需要实体 id。在 Home Assistant UI 中，您可以在",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})}),"下找到所有实体的列表。查找属性中包含 'Vera Device Id' 的实体，您就能在左侧找到实体 id。"]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"vera"})," 平台允许您在 Home Assistant 中从 ",(0,i.jsx)(s.a,{href:"https://getvera.com/",rel:"noopener noreferrer",target:"_blank",children:"Vera"})," 传感器获取数据。"]}),`
`,(0,i.jsx)(s.p,{children:"某些 Vera 传感器（例如_移动_和_水浸_传感器）是_可布防的_，这意味着当它们处于_布防_状态并改变状态时，Vera 会发送警报（电子邮件或短信）。"}),`
`,(0,i.jsx)(s.p,{children:"无论_布防_状态如何，Home Assistant 都会显示这些传感器的状态。"}),`
`,(0,i.jsx)(s.p,{children:"为了让您能够更改_布防状态_，Home Assistant 会为每个_可布防_传感器同时创建一个开关和一个传感器。"})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvera.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"在自动化中使用-z-wave-设备",text:"在自动化中使用 Z-Wave 设备",depth:3},{id:"传感器",text:"传感器",depth:3}],title:"Vera",headingTitle:"Vera",frontmatter:{title:"Vera",ha_release:"pre 0.7",ha_domain:"vera",ha_integration_type:"hub",ha_category:["Smart home hubs"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_platforms:["binary_sensor","climate","cover","light","lock","scene","sensor","switch"],description:"关于如何在 Home Assistant 中设置 Vera Z-Wave 网关并配置设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中设置 Vera Z-Wave 网关并配置设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);