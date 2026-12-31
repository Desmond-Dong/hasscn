"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["yp"],{sZH(e,r,i){i.N(r);var t=i.r("X1"),s=i.r("l");function n(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(r.h1,{id:"nuki-bridge",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nuki-bridge",children:"#"}),"Nuki Bridge"]}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:"Nuki Bridge"})," 集成 集成允许您通过 ",(0,t.jsx)(r.a,{href:"https://help.nuki.io/hc/en-001/sections/360004474718-Bridge",rel:"noopener noreferrer",target:"_blank",children:"Nuki Bridge"})," 控制 ",(0,t.jsx)(r.a,{href:"https://nuki.io/en/smart-lock/",rel:"noopener noreferrer",target:"_blank",children:"Nuki 智能锁"}),`。
许多 Nuki 智能锁还支持使用其他集成的`,(0,t.jsx)(r.a,{href:"#local-integration-alternatives",children:"本地集成"}),"。"]}),`
`,(0,t.jsxs)(r.h2,{id:"前提条件",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,t.jsxs)(r.p,{children:["要将 Nuki bridge 添加到您的安装中，您需要将设备连接到 WiFi，启用开发者模式，并定义端口和访问令牌。这可以通过 ",(0,t.jsx)(r.a,{href:"https://play.google.com/store/apps/details?id=io.nuki",rel:"noopener noreferrer",target:"_blank",children:"Android 应用"})," 或 ",(0,t.jsx)(r.a,{href:"https://apps.apple.com/app/id1044998081",rel:"noopener noreferrer",target:"_blank",children:"iPhone 应用"}),` 完成。进入管理我的设备，选择 bridge 或支持 WiFi 的智能锁并连接到设备。打开 HTTP API 并检查屏幕上的详细信息。API 令牌长度应为 6-20 个字符，尽管应用允许您设置更长的令牌。
为了更快地更新，可以使用 Nuki bridge 的回调功能。这要求您的 Home Assistant 能够通过 HTTP 被 Nuki bridge 访问到，因为 Nuki bridge 不支持 HTTPS。`]}),`
`,(0,t.jsxs)(r.h2,{id:"配置",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(r.p,{children:"要将 Nuki Bridge hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(r.p,{children:(0,t.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nuki",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:["转到 ",(0,t.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[`在右下角，选择
`,(0,t.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nuki",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:["搜索 ",(0,t.jsx)(r.strong,{children:"Nuki Bridge"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.code,{children:"Host"})}),"：您的 Nuki bridge 的主机名或 IP 地址，例如 ",(0,t.jsx)(r.code,{children:"192.168.1.25"}),"。"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.code,{children:"Port"})}),"：Nuki bridge HTTP API 的端口，默认为 ",(0,t.jsx)(r.code,{children:"8080"}),"。"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.code,{children:"Token"})}),"：用于向 Nuki bridge HTTP API 进行身份验证的令牌。"]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:(0,t.jsx)(r.code,{children:"Use an encrypted token for authentication"})}),"：使用加密令牌对 bridge 进行 API 调用。仅当您遇到 API 问题（身份验证等）时才应停用此选项。默认为 ",(0,t.jsx)(r.code,{children:"True"}),"。"]}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"动作列表",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,t.jsxs)(r.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,t.jsx)(r.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,t.jsxs)(r.h2,{id:"事件",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,t.jsxs)(r.h3,{id:"事件-nuki_event",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件-nuki_event",children:"#"}),"事件 ",(0,t.jsx)(r.code,{children:"nuki_event"})]}),`
`,(0,t.jsxs)(r.p,{children:["Nuki 生成的事件将作为 ",(0,t.jsx)(r.code,{children:"nuki_event"})," 类型的事件发送，内容如下："]}),`

















`,(0,t.jsxs)(r.table,{children:[(0,t.jsx)(r.thead,{children:(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.th,{children:"事件数据属性"}),(0,t.jsx)(r.th,{children:"描述"})]})}),(0,t.jsxs)(r.tbody,{children:[(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:(0,t.jsx)(r.code,{children:"type"})}),(0,t.jsxs)(r.td,{children:["事件的类型。取值：",(0,t.jsx)(r.code,{children:"ring"})]})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:(0,t.jsx)(r.code,{children:"entity_id"})}),(0,t.jsx)(r.td,{children:"生成事件的实体（entity）的 ID。"})]})]})]}),`
`,(0,t.jsxs)(r.h2,{id:"本地集成替代方案",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地集成替代方案",children:"#"}),"本地集成替代方案"]}),`
`,(0,t.jsxs)(r.p,{children:["许多 Nuki 智能锁支持本地替代方案。请查阅 ",(0,t.jsx)(r.a,{href:"https://help.nuki.io/hc/en-001/categories/360003042457-Integrations-Services",rel:"noopener noreferrer",target:"_blank",children:"Nuki 网站"})," 以获取最新的集成选项和支持设备列表。"]}),`
`,(0,t.jsxs)(r.h3,{id:"homekit-支持",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#homekit-支持",children:"#"}),"HomeKit 支持"]}),`
`,(0,t.jsxs)(r.p,{children:["第 2 代和第 3 代智能锁支持",(0,t.jsx)(r.a,{href:"https://help.nuki.io/hc/en-001/articles/19948907390737-Apple-HomeKit-via-Bluetooth",rel:"noopener noreferrer",target:"_blank",children:"通过蓝牙使用 HomeKit"}),"，并可以通过 ",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/homekit_controller/index.html#adding-a-homekit-device-through-bluetooth",children:"HomeKit 集成"})," 直接与 Home Assistant 集成。"]}),`
`,(0,t.jsxs)(r.h3,{id:"mqtt-支持",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mqtt-支持",children:"#"}),"MQTT 支持"]}),`
`,(0,t.jsxs)(r.p,{children:["Nuki Smart Lock 3.0 Pro 和第 4 代设备支持 ",(0,t.jsx)(r.a,{href:"%5Bhttps://support.nuki.io/hc/en-us/articles/12947926779409-MQTT-support%5D",children:"MQTT"}),"，并可以通过 ",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/mqtt/index.html#mqtt-discovery",children:"MQTT 发现"}),` 直接与 Home Assistant 集成。
详情请见`,(0,t.jsx)(r.a,{href:"https://developer.nuki.io/t/mqtt-api-specification-v1-3/17626",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"。"]}),`
`,(0,t.jsxs)(r.h3,{id:"matter-支持",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#matter-支持",children:"#"}),"Matter 支持"]}),`
`,(0,t.jsxs)(r.p,{children:["Smart Lock Ultra、Smart Lock Pro、Smart Lock Go 以及第 4 代智能锁支持通过 Thread 使用 ",(0,t.jsx)(r.a,{href:"https://help.nuki.io/hc/en-001/sections/14596766576401-Matter",rel:"noopener noreferrer",target:"_blank",children:"Matter"}),"，并可以通过 ",(0,t.jsx)(r.a,{href:"/home-assistant/integrations/matter/index.html#adding-a-matter-device-to-home-assistant",children:"Matter 集成"})," 直接与 Home Assistant 集成。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...s.R(),...e.components};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnuki.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"事件",text:"事件",depth:2},{id:"事件-nuki_event",text:"事件 `nuki_event`",depth:3},{id:"本地集成替代方案",text:"本地集成替代方案",depth:2},{id:"homekit-支持",text:"HomeKit 支持",depth:3},{id:"mqtt-支持",text:"MQTT 支持",depth:3},{id:"matter-支持",text:"Matter 支持",depth:3}],title:"Nuki Bridge",headingTitle:"Nuki Bridge",frontmatter:{title:"Nuki Bridge",ha_release:.38,ha_domain:"nuki",ha_integration_type:"hub",ha_category:["Locks & access"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@pschmitt","@pvizeli","@pree"],ha_platforms:["binary_sensor","diagnostics","lock","sensor"],description:"关于如何集成 Nuki Bridge 以控制其智能锁设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何集成 Nuki Bridge 以控制其智能锁设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(r,{},{default:a})}}]);