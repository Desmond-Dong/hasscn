"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["b98"],{Wy(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"motionblinds-bluetooth",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#motionblinds-bluetooth",children:"#"}),"Motionblinds Bluetooth"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成为 ",(0,i.jsx)(e.a,{href:"https://motionblinds.com/",rel:"noopener noreferrer",target:"_blank",children:"Motionblinds"}),` 蓝牙电机提供支持。想为您现有的窗帘加装电机？可以使用 Motionblinds 电机 CMD-03 来实现。配备 Motionblinds 的定制窗帘可通过全球经销商网络购买。
请注意，此集成不适用于 Eve Motionblinds 电机。Eve Motionblinds 可以通过 `,(0,i.jsx)(e.a,{href:"/home-assistant/integrations/homekit_controller/index.html",children:"HomeKit Device"})," 集成或 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/matter/index.html",children:"Matter"})," 集成添加到 Home Assistant。"]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Motionblinds Bluetooth device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=motionblinds_ble",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=motionblinds_ble",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Motionblinds Bluetooth"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"设置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,i.jsx)(e.p,{children:"在设置 Motionblinds 蓝牙电机时，系统会询问您拥有哪种类型的窗帘。共有 8 种不同的窗帘类型："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"卷帘（Roller blind）"}),"：可以改变位置和速度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"蜂巢帘（Honeycomb blind）"}),"：可以改变位置和速度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"罗马帘（Roman blind）"}),"：可以改变位置和速度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"百叶帘（Venetian blind）"}),"：可以改变位置、叶片角度和速度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"百叶帘（仅调角度）"}),"：可以改变叶片角度和速度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"双层卷帘（Double Roller blind）"}),"：可以改变位置、叶片角度和速度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"开合帘（Curtain blind）"}),"：可以改变位置。如果丢失了端点位置，可能需要校准，可以通过使用打开/关闭窗帘按钮或设置窗帘位置的滑块来完成。这将触发一次校准，窗帘会先找到端点位置，然后运行到所下达指令指定的位置。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"垂直帘（Vertical blind）"}),"：可以改变位置和叶片角度。如果丢失了端点位置，可能需要校准，必须使用 Motionblinds 蓝牙应用来完成。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,i.jsx)(e.p,{children:"Motionblinds 蓝牙设备提供以下实体："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/integrations/cover/index.html",children:"Cover"})," 实体：根据设置时选择的窗帘类型，此实体包含一个滑块，可用于改变位置和叶片角度，以及用于打开窗帘、关闭窗帘、调开叶片、调闭叶片和停止的按钮。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/integrations/button/index.html",children:"Button"}),` 实体：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"连接按钮：允许您连接到窗帘。"}),`
`,(0,i.jsx)(e.li,{children:"断开连接按钮：允许您断开与窗帘的连接。"}),`
`,(0,i.jsx)(e.li,{children:"收藏按钮：允许您将窗帘移动到收藏位置。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/integrations/select/index.html",children:"Select"}),` 实体：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"速度选择：允许您将电机速度更改为低、中或高。除开合帘和垂直帘外，所有窗帘均可用。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/integrations/sensor/index.html",children:"Sensor"}),` 实体：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"电池传感器：显示电池电量百分比。图标还会反映电机当前是否正在充电，以及电机是否为有线供电（因此没有电池）。"}),`
`,(0,i.jsx)(e.li,{children:"校准传感器：显示窗帘是否仍处于已校准状态。当电机在断电状态下被移动到其他位置时，可能会进入未校准状态。此传感器适用于开合帘和垂直帘，因为它们可以在断电状态下被移动。"}),`
`,(0,i.jsx)(e.li,{children:"连接传感器：显示窗帘是已连接、已断开、正在连接还是正在断开连接。"}),`
`,(0,i.jsx)(e.li,{children:"信号强度传感器：以 dBm 显示信号强度。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,i.jsxs)(e.p,{children:["由于 Motionblinds 蓝牙电机需要蓝牙连接才能控制，Home Assistant 默认不会自动获取电机的状态更新。因此，您可以对属于 Motionblinds 蓝牙设备的任何实体使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:"homeassistant.update_entity"})," 动作，它将连接到您的 Motionblinds 蓝牙电机并更新属于该设备的所有实体的状态。但请注意，这样做可能会影响电池续航时间。"]}),`
`,(0,i.jsx)(e.p,{children:"这也可以通过 YAML 自动化来实现。例如，以下自动化每 24 小时连接一次您的 Motionblinds，以更新其在 Home Assistant 中的状态："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Motionblinds Bluetooth polling automation"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    hours"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/24"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant.update_entity"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.motion_shade"})]})]})})})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmotionblinds_ble.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"设置",text:"设置",depth:2},{id:"实体",text:"实体",depth:2},{id:"动作",text:"动作",depth:2}],title:"Motionblinds Bluetooth",headingTitle:"Motionblinds Bluetooth",frontmatter:{title:"Motionblinds Bluetooth",ha_release:2024.4,ha_domain:"motionblinds_ble",ha_integration_type:"device",ha_category:["Blinds & curtains"],ha_iot_class:"Assumed State",ha_config_flow:!0,ha_codeowners:["@LennP","@jerrybboy"],ha_platforms:["button","cover","diagnostics","select","sensor"],description:"有关如何将 Motionblinds 蓝牙电机集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Motionblinds 蓝牙电机集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:l})}}]);