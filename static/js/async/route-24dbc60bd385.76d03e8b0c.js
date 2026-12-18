"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ol"],{kXA(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"adax",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#adax",children:"#"}),"Adax"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Adax"})," 集成 将 Adax 取暖器集成到 Home Assistant，并可通过配置选择使用本地接口或云端接口。"]}),`
`,(0,n.jsxs)(e.h2,{id:"本地集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地集成",children:"#"}),"本地集成"]}),`
`,(0,n.jsx)(e.p,{children:"本地集成仅适用于同时支持蓝牙和 Wi-Fi 的较新型号 Adax 取暖器。Home Assistant 使用低功耗蓝牙（Bluetooth LE）来配置取暖器，这意味着_运行_ Home Assistant 的机器需要具备蓝牙适配器，且取暖器在安装过程中需要处于信号范围内。使用本地控制会禁用云端通信，Adax 应用将无法使用。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["按下 ",(0,n.jsx)(e.strong,{children:"+"})," 和 ",(0,n.jsx)(e.strong,{children:"OK"})," 重置取暖器，直到显示屏显示 ",(0,n.jsx)(e.strong,{children:"Reset"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["按住取暖器上的 ",(0,n.jsx)(e.strong,{children:"OK"})," 按钮，直到蓝色 LED 开始闪烁。"]}),`
`,(0,n.jsxs)(e.li,{children:["按下 ",(0,n.jsx)(e.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"此过程可能需要几分钟。"}),`
`,(0,n.jsxs)(e.h2,{id:"云端集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#云端集成",children:"#"}),"云端集成"]}),`
`,(0,n.jsxs)(e.p,{children:["对于云端集成，您需要您的账户 ID。可以在 Adax WiFi 应用中按下 ",(0,n.jsx)(e.strong,{children:"账户"})," 找到它。该 ID 会以数字形式显示在 ",(0,n.jsx)(e.strong,{children:"退出登录"})," 和 ",(0,n.jsx)(e.strong,{children:"关闭账户"})," 按钮之间。"]}),`
`,(0,n.jsx)(e.p,{children:"您还需要一个凭据，可以在 Adax 应用中创建："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"导航至账户选项卡。"}),`
`,(0,n.jsxs)(e.li,{children:["进入 ",(0,n.jsx)(e.strong,{children:"第三方集成"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"远程 API"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"添加凭据"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"为所创建的凭据指定一个名称（例如“Home Assistant”），并复制生成的密码。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"在配置弹出窗口中，您需要账户 ID 以及生成的 API 密码（而不是账户密码）。"}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Adax integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=adax",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=adax",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Adax"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"能耗监测",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能耗监测",children:"#"}),"能耗监测"]}),`
`,(0,n.jsx)(e.p,{children:"使用云端集成时，Adax 集成会提供用于监测取暖器功耗的能耗传感器。这些传感器仅在通过云端连接时可用，因为本地集成不支持能耗数据。"}),`
`,(0,n.jsx)(e.p,{children:"该集成会创建以下能耗传感器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"单独的能耗传感器"})," - 每个 Adax 取暖器一个传感器，以 Wh 为单位显示其能耗"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["这些能耗传感器使用 ",(0,n.jsx)(e.code,{children:"total_increasing"})," 状态类别，因此适合与 Home Assistant 的能源仪表盘配合使用，以便随时间追踪您的采暖成本和能耗。"]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fadax.md"]={toc:[{id:"本地集成",text:"本地集成",depth:2},{id:"云端集成",text:"云端集成",depth:2},{id:"配置",text:"配置",depth:2},{id:"能耗监测",text:"能耗监测",depth:2}],title:"Adax",headingTitle:"Adax",frontmatter:{title:"Adax",ha_release:2021.8,ha_domain:"adax",ha_category:["Thermostats & heating"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@danielhiversen","@lazytarget"],ha_platforms:["climate","sensor"],description:"如何将 Adax 取暖器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 Adax 取暖器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);