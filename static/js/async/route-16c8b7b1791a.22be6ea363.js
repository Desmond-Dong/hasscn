"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["c1m"],{hk(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"tuya",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tuya",children:"#"}),"Tuya"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Tuya"})," 集成 集成可接入您已添加到 Tuya Smart 和 Tuya Smart Life 应用中的所有 Powered by Tuya 设备。"]}),`
`,(0,i.jsx)(s.p,{children:"Tuya 集成支持所有 Home Assistant 平台，但锁（lock）和遥控器（remote）平台除外。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"您需要安装 Tuya Smart 或 Smart Life 应用，并已创建账户，且至少向该账户添加了一台设备。"}),`
`,(0,i.jsx)(s.p,{children:"在设置过程中，您需要："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"第二块屏幕（如手机、平板电脑或另一台电脑），用于显示配置过程中出现的二维码"}),`
`,(0,i.jsx)(s.li,{children:"在移动设备上安装 Smart Life 或 Tuya Smart 应用，用于扫描二维码"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果您有蓝牙设备，请通过 Tuya 蓝牙或多模网关将其添加到应用中，而不是直接通过手机添加。更多信息，请参阅",(0,i.jsx)(s.a,{href:"#bluetooth-device-is-unavailable",children:"蓝牙设备不可用"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"获取登录所需的用户码user-code",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取登录所需的用户码user-code",children:"#"}),"获取登录所需的用户码（User Code）"]}),`
`,(0,i.jsxs)(s.p,{children:["要登录，您需要从 Smart Life / Tuya Smart 应用中获取您的",(0,i.jsx)(s.strong,{children:"用户码（User Code）"}),"。您可以通过打开应用并按以下步骤找到它："]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在标签栏中，选择 ",(0,i.jsx)(s.strong,{children:"Me"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择右上角的 ",(0,i.jsx)(s.strong,{children:"⚙️（齿轮）"})," 图标。"]}),`
`,(0,i.jsxs)(s.li,{children:["点击 ",(0,i.jsx)(s.strong,{children:"Account and Security"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在底部将显示",(0,i.jsx)(s.strong,{children:"用户码（User Code）"}),"；设置此集成时需要用到它。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Tuya hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tuya",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tuya",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Tuya"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"扫描二维码",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#扫描二维码",children:"#"}),"扫描二维码"]}),`
`,(0,i.jsx)(s.p,{children:"要在 Smart Life 应用中扫描二维码："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"打开 Smart Life 应用"}),`
`,(0,i.jsxs)(s.li,{children:["点击 ",(0,i.jsx)(s.strong,{children:"+"})," 按钮或 ",(0,i.jsx)(s.strong,{children:"Add Device"})]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Scan"})," 或寻找二维码扫描选项"]}),`
`,(0,i.jsx)(s.li,{children:"扫描 Home Assistant 屏幕上显示的二维码"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"通过 Smart Life 或 Tuya Smart 应用向您的 Tuya 账户添加新设备后，您需要在 Home Assistant 中重新加载 Tuya 集成，新设备才会出现："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})})]}),`
`,(0,i.jsx)(s.li,{children:"找到 Tuya 集成"}),`
`,(0,i.jsx)(s.li,{children:"点击三点菜单"}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"重新加载"})]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"child-devices",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#child-devices",children:"#"}),"Child devices"]}),`
`,(0,i.jsxs)(s.p,{children:["Tuya devices with more than one channel, such as multi-gang switches, power strips, water valve controllers, and energy meters, are added with a ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#parent-and-child-devices",children:"child device"})," for each channel, named ",(0,i.jsx)(s.code,{children:"Channel 1"}),", ",(0,i.jsx)(s.code,{children:"Channel 2"}),`, and so on.
Home Assistant shows the entities of a child device with the name of the parent device in front.
To tell the channels apart, you can `,(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#renaming-a-device",children:"rename a child device"}),", for example to ",(0,i.jsx)(s.code,{children:"Lamp"}),", or ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/organizing/areas/index.html#to-assign-a-device-to-an-area",children:"assign it its own area"}),`.
When a child device has its own area, Home Assistant leaves out the name of the parent device.`]}),`
`,(0,i.jsxs)(s.h2,{id:"scenes",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scenes",children:"#"}),"Scenes"]}),`
`,(0,i.jsx)(s.p,{children:"Tuya 在其应用中支持场景。这些场景允许触发各种设备的一些较复杂模式，例如灯光变化效果。在 Tuya 应用中创建的场景将在集成下次更新时自动出现在 Home Assistant 的场景列表中。"}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"不支持的设备或缺少设备功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备或缺少设备功能",children:"#"}),"不支持的设备或缺少设备功能"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成依赖于 Tuya 提供的官方 ",(0,i.jsx)(s.a,{href:"https://github.com/tuya/tuya-device-sharing-sdk",rel:"noopener noreferrer",target:"_blank",children:"Python SDK"}),"，该 SDK 并未公开 SmartLife 中可用的所有功能。"]}),`
`,(0,i.jsxs)(s.p,{children:["SDK 提供的数据点可在 Home Assistant 设备诊断 JSON 文件中查看，位于 ",(0,i.jsx)(s.code,{children:"status"}),"、",(0,i.jsx)(s.code,{children:"status_range"})," 和 ",(0,i.jsx)(s.code,{children:"function"})," 键下："]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})})]}),`
`,(0,i.jsx)(s.li,{children:"找到 Tuya 集成"}),`
`,(0,i.jsx)(s.li,{children:"选择该设备"}),`
`,(0,i.jsx)(s.li,{children:"在设备信息下方，点击三点菜单"}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"下载诊断"})]}),`
`,(0,i.jsxs)(s.li,{children:["打开诊断文件，手动检查 ",(0,i.jsx)(s.code,{children:"status"}),"、",(0,i.jsx)(s.code,{children:"status_range"})," 和 ",(0,i.jsx)(s.code,{children:"function"})," 键"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果 ",(0,i.jsx)(s.code,{children:"status"}),"、",(0,i.jsx)(s.code,{children:"status_range"})," 和 ",(0,i.jsx)(s.code,{children:"function"})," 均为空，则 Home Assistant 中仅提供在 Tuya 内部声明的场景（如果有的话）。"]}),`
`,(0,i.jsxs)(s.h3,{id:"集成在每次重新加载后都要求重新认证",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成在每次重新加载后都要求重新认证",children:"#"}),"集成在每次重新加载后都要求重新认证"]}),`
`,(0,i.jsx)(s.p,{children:"当 Tuya 更新 iot.tuya.com 的条款和条件时，该集成将要求反复认证。"}),`
`,(0,i.jsx)(s.p,{children:"要解决此问题："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["登录 ",(0,i.jsx)(s.a,{href:"https://iot.tuya.com",rel:"noopener noreferrer",target:"_blank",children:"iot.tuya.com"}),"，并接受条款和条件。"]}),`
`,(0,i.jsx)(s.li,{children:"重启 Home Assistant。"}),`
`,(0,i.jsx)(s.li,{children:"重新配置 Tuya 集成。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"不支持喂食器的喂食计划",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持喂食器的喂食计划",children:"#"}),"不支持喂食器的喂食计划"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状喂食器不受支持警告",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状喂食器不受支持警告",children:"#"}),"症状：“喂食器不受支持”警告"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 显示警告，提示此特定喂食器不受支持。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(s.p,{children:["喂食器依赖于 ",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant-libs/tuya-device-handlers",rel:"noopener noreferrer",target:"_blank",children:"tuya-device-handlers"})," 根据喂食器的 ",(0,i.jsx)(s.code,{children:"product_id"})," 进行集成。"]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.p,{children:["使用从 iot.tuya.com 的 QueryThingsDataModel API 结果（位于 Cloud / API Explorer / Device Control 下）中获取的信息，向 ",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant-libs/tuya-device-handlers",rel:"noopener noreferrer",target:"_blank",children:"tuya-device-handlers"})," 提交一个 issue。"]}),`
`,(0,i.jsxs)(s.h3,{id:"蓝牙设备不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#蓝牙设备不可用",children:"#"}),"蓝牙设备不可用"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状蓝牙设备上的实体显示不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状蓝牙设备上的实体显示不可用",children:"#"}),"症状：蓝牙设备上的实体显示“不可用”"]}),`
`,(0,i.jsx)(s.p,{children:"该设备在 Tuya Smart 或 Smart Life 应用中可以正常工作，但其实体在 Home Assistant 中不可用。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"此集成仅与 Tuya 云通信。它不使用 Home Assistant 的蓝牙集成或蓝牙代理。应用之所以能工作，是因为您的手机通过蓝牙直接连接到设备，而 Home Assistant 依赖的是 Tuya 云报告的内容。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"如果设备已直接与您的手机配对，请改为通过 Tuya 蓝牙或多模网关将其添加到应用中。"}),`
`,(0,i.jsx)(s.li,{children:"如果它已经通过网关连接，请确保网关和设备在应用中显示为在线。"}),`
`,(0,i.jsxs)(s.li,{children:["如果它们显示在线但实体仍然不可用，请",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"提交一个 issue"})," 并附上设备诊断信息。"]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftuya.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"获取登录所需的用户码user-code",text:"获取登录所需的用户码（User Code）",depth:3},{id:"配置",text:"配置",depth:2},{id:"扫描二维码",text:"扫描二维码",depth:3},{id:"child-devices",text:"Child devices",depth:2},{id:"scenes",text:"Scenes",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"不支持的设备或缺少设备功能",text:"不支持的设备或缺少设备功能",depth:3},{id:"集成在每次重新加载后都要求重新认证",text:"集成在每次重新加载后都要求重新认证",depth:3},{id:"不支持喂食器的喂食计划",text:"不支持喂食器的喂食计划",depth:3},{id:"症状喂食器不受支持警告",text:"症状：“喂食器不受支持”警告",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"蓝牙设备不可用",text:"蓝牙设备不可用",depth:3},{id:"症状蓝牙设备上的实体显示不可用",text:"症状：蓝牙设备上的实体显示“不可用”",depth:4},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4}],title:"Tuya",headingTitle:"Tuya",frontmatter:{title:"Tuya",ha_release:.74,ha_domain:"tuya",ha_integration_type:"hub",ha_category:["Smart home hubs"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@Tuya","@zlinoliver"],ha_platforms:["alarm_control_panel","binary_sensor","button","camera","climate","cover","diagnostics","event","fan","humidifier","light","number","scene","select","sensor","siren","switch","vacuum","valve"],description:"关于如何在 Home Assistant 中设置 Tuya 集线器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中设置 Tuya 集线器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);