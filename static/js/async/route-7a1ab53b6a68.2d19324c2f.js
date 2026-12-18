"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fng"],{CFwK(e,s,r){r.N(s);var i=r.r("X1"),t=r.r("l"),n=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"ikea-trådfri",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ikea-trådfri",children:"#"}),"IKEA TRÅDFRI"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"IKEA TRÅDFRI"})," 集成 集成允许您将 IKEA Trådfri 网关连接到 Home Assistant。该网关可以控制连接到它的兼容的基于 Zigbee 的灯具（通过 Zigbee Light Link 认证的产品）。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 IKEA TRÅDFRI hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tradfri",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tradfri",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"IKEA TRÅDFRI"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["系统会提示您通过 Home Assistant 界面配置网关。配置过程非常简单：在提示时，输入印在 IKEA Trådfri 网关底部贴纸上的安全密钥，然后点击 ",(0,i.jsx)(s.em,{children:"configure"}),"（配置）。"]}),`
`,(0,i.jsx)(n.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
如果您看到“无法连接”的消息，请重启网关并重试。别忘了在路由器或 DHCP 服务器上为您的 IKEA Tr\xe5dfri 网关分配一个固定的 IP 地址。`})}),`
`,(0,i.jsxs)(n.P,{type:"note",title:"Note",children:[(0,i.jsx)(s.p,{children:`
目前还没有针对 2022 年 10 月发布的 Dirigera 集线器的专用核心集成。`}),(0,i.jsxs)(s.p,{children:["不过，Dirigera 集线器可以通过 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/homekit_controller/index.html",children:"HomeKit 设备"}),"集成或 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/matter/index.html#using-a-matter-bridge",children:"Matter"})," 集成直接接入。从集线器版本 2.615.8（2024 年 9 月）开始，通过 Matter Bridge 支持以下设备类型：灯具（包括驱动器）、智能插头/插座、联网窗帘、遥控器、运动传感器、门窗传感器、空气净化器和空气质量传感器。"]})]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"安全密钥错误",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安全密钥错误",children:"#"}),"安全密钥错误"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"Fatal DTLS error: code 20"})," 可能表示安全密钥缺失或不正确。请特别注意，例如“I”和“l”很容易混淆。"]}),`
`,(0,i.jsxs)(s.h3,{id:"固件更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#固件更新",children:"#"}),"固件更新"]}),`
`,(0,i.jsxs)(s.p,{children:["更新 IKEA Trådfri 网关固件后，可能需要重新执行配置过程。固件更新后您可能遇到的一个错误是 ",(0,i.jsx)(s.code,{children:"Fatal DTLS error: code 115"}),"。如果遇到问题："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果是通过该集成配置的：请通过 设置 > 集成 > Tradfri > 删除（垃圾桶图标）移除该集成"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["然后重启 Home Assistant。在提示时，输入安全密钥并点击 ",(0,i.jsx)(s.em,{children:"configure"}),"（配置），就像初次设置时一样。"]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["TRÅDFRI Shortcut 按钮、遥控器和运动传感器只会向 Home Assistant 发送其电池状态信息，而不发送事件，因此无法用于自动化。如果您想使用这些设备进行自动化，则需要使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/zha/index.html",children:"ZHA"}),"，或如上所述的 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/homekit_controller.html",children:"HomeKit 设备"}),"集成。"]}),`
`,(0,i.jsxs)(s.li,{children:["您在应用中找到的分组不会被导入 Home Assistant，因为已知它们会导致稳定性问题。我们建议您改用原生的",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/group.html#binary-sensor-light-and-switch-groups",children:"灯分组"}),"。"]}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftradfri.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"安全密钥错误",text:"安全密钥错误",depth:3},{id:"固件更新",text:"固件更新",depth:3},{id:"已知限制",text:"已知限制",depth:2}],title:"IKEA TRÅDFRI",headingTitle:"IKEA TRÅDFRI",frontmatter:{title:"IKEA TRÅDFRI",featured:!0,ha_release:.43,ha_domain:"tradfri",ha_integration_type:"hub",ha_category:["Smart home hubs","Bulbs & lamps"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_platforms:["cover","diagnostics","fan","light","sensor","switch"],description:"访问并控制您的 IKEA Trådfri 网关及其连接的基于 Zigbee 的设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"访问并控制您的 IKEA Trådfri 网关及其连接的基于 Zigbee 的设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);