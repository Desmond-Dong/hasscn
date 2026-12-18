"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["z4"],{Nbp(e,s,t){t.N(s);var i=t.r("X1"),r=t.r("l");function n(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"keymitt-microbot-push",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#keymitt-microbot-push",children:"#"}),"Keymitt MicroBot Push"]}),`
`,(0,i.jsx)(s.p,{children:"此集成允许您在本地控制 MicroBot Push（此前由 Naran 制造，现归 Keymitt 品牌）。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["要使用此集成，必须在运行 Home Assistant 的设备上设置好可用的 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"}),"。不需要 Naran/Keymitt 网关。"]}),`
`,(0,i.jsx)(s.p,{children:"在添加到 Home Assistant 之前，设备需要处于配对模式。要重置 MicroBot Push，请将其关闭后再打开，并在 LED 呈红色时立即按住推送按钮。大约 5 秒后，LED 会快速闪烁，此时松开按钮。如果配对模式已成功激活，LED 将闪烁蓝光。"}),`
`,(0,i.jsx)(s.p,{children:"如果您有多个设备，则需要知道设备的 BTLE MAC 地址以区分它们。"}),`
`,(0,i.jsx)(s.p,{children:"设备不能保持与 MicroBot 应用程序的配对状态，此集成才能正常工作。它们将专门与 Home Assistant 配对。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Keymitt MicroBot Push device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=keymitt_ble",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=keymitt_ble",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Keymitt MicroBot Push"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"此集成仅适用于 MicroBot Push。不支持 Keymitt 锁。"}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"错误代码和故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#错误代码和故障排除",children:"#"}),"错误代码和故障排除"]}),`
`,(0,i.jsxs)(s.p,{children:["一旦 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth/index.html",children:"Bluetooth"})," 集成启用并正常工作，该集成将自动发现设备。"]}),`
`,(0,i.jsx)(s.p,{children:"由于设备在长时间无活动后会进入深度睡眠，在极端情况下响应时间可能长达一分钟。通常情况下会快得多。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"配对失败"}),`
`,(0,i.jsx)(s.p,{children:"请确保您的设备已通电、在范围内并处于配对模式。按下 MicroBot Push 上的按钮使其退出深度睡眠也可能有所帮助。"}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"未找到未配置的设备"}),`
`,(0,i.jsx)(s.p,{children:"请确保您的设备已通电、在范围内并处于配对模式。按下 MicroBot Push 上的按钮使其退出深度睡眠也可能有所帮助。"}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(n,{...e})}):n(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fkeymitt_ble.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"错误代码和故障排除",text:"错误代码和故障排除",depth:2}],title:"Keymitt MicroBot Push",headingTitle:"Keymitt MicroBot Push",frontmatter:{title:"Keymitt MicroBot Push",ha_release:2022.1,ha_domain:"keymitt_ble",ha_integration_type:"device",ha_category:["Buttons & remotes"],ha_iot_class:"Assumed State",ha_config_flow:!0,ha_codeowners:["@spycle"],ha_platforms:["switch"],description:"设置 MicroBot Push 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"设置 MicroBot Push 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:a})}}]);