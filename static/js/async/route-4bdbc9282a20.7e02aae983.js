"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hmh"],{D7b(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function o(s){let e={a:"a",br:"br",code:"code",details:"details",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"eQ-3 蓝牙智能温控器"}),"集成允许您将 eQ-3 蓝牙智能温控器集成到 Home Assistant 中。"]}),`
`,(0,n.jsxs)(e.p,{children:["当前功能支持设置温度，并借助 ",(0,n.jsx)(e.a,{href:"https://github.com/eulemitkeule/eq3btsmart",rel:"noopener noreferrer",target:"_blank",children:"eq3btsmart"}),` 库控制所支持的模式。
由于设备本身不包含温度传感器（`,(0,n.jsx)(e.a,{href:"https://forum.fhem.de/index.php/topic,39308.15.html",rel:"noopener noreferrer",target:"_blank",children:"了解更多"}),"），我们同时将目标温度报告为当前温度。"]}),`
`,(0,n.jsxs)(e.h3,{id:"配对",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配对",children:"#"}),"配对"]}),`
`,(0,n.jsx)(e.p,{children:"eQ-3 蓝牙智能温控器设备的配对方式因连接方法和设备固件版本而异。"}),`
`,(0,n.jsxs)(e.h4,{id:"esphome-蓝牙代理",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#esphome-蓝牙代理",children:"#"}),(0,n.jsx)(e.a,{href:"https://esphome.io/components/bluetooth_proxy/",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 蓝牙代理"})]}),`
`,(0,n.jsx)(e.p,{children:`对于低于 148 的固件版本，使用 ESPHome 蓝牙代理时无需额外配置。
从 148 版本开始，设备中的一个安全漏洞已被修复，现在需要输入配对码（passkey）。`}),`
`,(0,n.jsx)(e.p,{children:"要配置配对码，请在您的 ESPHome 蓝牙代理配置中添加以下内容："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"esp32_ble"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  io_capability"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" keyboard_only"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"ble_client"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"mac_address"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <MAC>"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" my_eq3_thermostat"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    auto_connect"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    on_passkey_request"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      then"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"ble_client.passkey_reply"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" my_eq3_thermostat"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            passkey"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <PIN code displayed on the thermostat. To display the PIN hold down the main button.>"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["更多信息请参阅 ",(0,n.jsx)(e.a,{href:"https://esphome.io/components/ble_client/#on_passkey_request",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 文档"}),"。"]}),`
`,(0,n.jsxs)(e.h4,{id:"其他",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他",children:"#"}),"其他"]}),`
`,(0,n.jsxs)(e.p,{children:["仅当固件版本高于 120 时才需要配对。",(0,n.jsx)(e.br,{}),`
在配置 Home Assistant 之前，您需要使用 `,(0,n.jsx)(e.code,{children:"bluetoothctl"})," 将温控器与您的蓝牙适配器配对。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"bluetoothctl"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"scan"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" on"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Wait for the thermostat to show up and copy its MAC address"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Expected output: [NEW] Device 00:1A:23:27:F8:4E CC-RT-BLE"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"scan"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" off"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"pair"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"MA"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"C"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Hold down the main button on the thermostat to display the PIN"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Enter the displayed PIN when prompted"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"trust"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"MA"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"C"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"disconnect"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"MA"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"C"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"exit"})})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 eQ-3 Bluetooth Smart Thermostats device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=eq3btsmart",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=eq3btsmart",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"eQ-3 Bluetooth Smart Thermostats"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(o,{...s})}):o(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Feq3btsmart.md"]={toc:[{id:"配对",text:"配对",depth:3},{id:"esphome-蓝牙代理",text:"ESPHome 蓝牙代理",depth:4},{id:"其他",text:"其他",depth:4},{id:"配置",text:"配置",depth:2}],title:"eQ-3 Bluetooth Smart Thermostats",headingTitle:"",frontmatter:{title:"eQ-3 Bluetooth Smart Thermostats",ha_release:2024.5,ha_domain:"eq3btsmart",ha_integration_type:"device",ha_category:["Thermostats & heating"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@eulemitkeule","@dbuezas"],ha_platforms:["binary_sensor","climate","number","sensor","switch"],description:"将 eQ-3 蓝牙智能温控器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 eQ-3 蓝牙智能温控器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);