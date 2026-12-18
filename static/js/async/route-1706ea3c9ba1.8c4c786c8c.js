"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zwz"],{QyP(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"rain-bird",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rain-bird",children:"#"}),"Rain Bird"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Rain Bird"})," 集成 集成允许在 Home Assistant 中与 Rain Bird 灌溉系统的 ",(0,r.jsx)(e.a,{href:"https://www.rainbird.com/products/lnk-wifi-module",rel:"noopener noreferrer",target:"_blank",children:"LNK WiFi"})," 模块进行交互。"]}),`
`,(0,r.jsx)(e.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#binary-sensor",children:"二进制传感器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#button",children:"按钮"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#calendar",children:"日历"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#number",children:"数字"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#sensor",children:"传感器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#switch",children:"开关"})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 允许您控制灌溉阀门、记录设备详细信息（包括可选的雨水传感器），并允许您在日历上查看即将进行的灌溉计划。"}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"按照 Rain Bird 的说明设置您的洒水系统"}),`
`,(0,r.jsx)(e.li,{children:"按照安装指南安装您的 LNK WiFi 模块"}),`
`,(0,r.jsx)(e.li,{children:"在 Rain Bird 应用中完成必要的步骤"}),`
`,(0,r.jsx)(e.li,{children:"Home Assistant 应该会根据 MAC 地址自动发现网络上的设备。否则，您需要知道设备在网络上的 IP 地址，以便让 Home Assistant 知道如何连接到它。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Rain Bird hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rainbird",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rainbird",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Rain Bird"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Host"})}),"：您的 Rain Bird 设备的 IP 地址。您可以在 Rain Bird 应用的设备页面 ",(0,r.jsx)(e.strong,{children:"Controller Settings"})," > ",(0,r.jsx)(e.strong,{children:"Network Info"})," 下找到该 IP 地址。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Password"})}),"：",(0,r.jsx)(e.strong,{children:"控制器密码"}),"，即您首次配置 Rain Bird WiFi 控制器时设置的密码。这不是您的 Rain Bird 账户密码。它由 4-8 个字母或数字组成；如果您使用 Rain Bird 2.0 应用进行设置，则为 6 位数字 PIN 码。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"控制器密码特定于控制器，用于保护其网络和共享设置。Rain Bird 在此处提供了相关文档："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"https://wifi.rainbird.com/articles/wifi-controller-password-and-what-it-protects/",rel:"noopener noreferrer",target:"_blank",children:"WiFi 控制器密码及其保护的内容"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"https://wifi.rainbird.com/articles/how-do-i-change-my-controller-password/",rel:"noopener noreferrer",target:"_blank",children:"如何更改我的控制器密码？"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"https://wifi.rainbird.com/articles/forgotten-controller-passwords/",rel:"noopener noreferrer",target:"_blank",children:"忘记控制器密码"})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,r.jsx)(e.p,{children:"该集成提供以下配置选项："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Default irrigation time"})}),"：打开区域（zone）开关时灌溉运行的分钟数。默认为 6 分钟。可以通过动作（action）覆盖此设置（见下文）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(e.p,{children:"Rain Bird 集成会获取一次可用的灌溉区域，然后每分钟轮询一次以检查每个阀门的当前状态。灌溉计划每 15 分钟才获取一次，且仅在日历或程序下次运行传感器启用时才会获取。"}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(e.h3,{id:"实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,r.jsx)(e.p,{children:"Rain Bird 集成提供以下实体。"}),`
`,(0,r.jsxs)(e.h4,{id:"二进制传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"雨水传感器"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：雨水传感器会告知您设备是否检测到降雨。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用设备"}),"：雨水传感器是从 Rain Bird 购买的设备可选配件。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"按钮",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"运行程序"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：为控制器支持的每个程序创建一个按钮（Run PGM A、Run PGM B 等）。按下该按钮会立即启动该程序，使用存储在控制器上的区域和运行时间，与在控制器上手动启动程序相同。您可以在自动化中将其与 ",(0,r.jsx)(e.code,{children:"button.press"})," 动作一起使用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用设备"}),"：全部。按钮的数量取决于您的控制器型号支持多少个程序。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"同步时间"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：将控制器的日期和时间设置为您的 Home Assistant 时区的当前时间。用于校正已经漂移的控制器时钟，例如在断电或夏令时变更之后。该按钮",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。要使用它，请从控制器的设备页面启用它。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用设备"}),"：全部"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"日历",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历",children:"#"}),"日历"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"控制器灌溉计划"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：为在 Rain Bird 应用中配置的每个计划创建一个灌溉计划日历实体。您可以在 Home Assistant 日历 UI 中查看程序计划，或基于灌溉开始或结束时间触发其他自动化。每个事件的描述列出了程序浇水的区域以及每个区域的运行时间（以分钟为单位），例如 ",(0,r.jsx)(e.code,{children:"Zone 1: 25 min"}),"。在自动化中，它以 ",(0,r.jsx)(e.code,{children:"trigger.calendar_event.description"})," 的形式提供。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用设备"}),"：仅适用于 Rain Bird 设备的灌溉计划。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"数字",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"雨水延迟"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：允许您设置和查看自动灌溉计划因降雨而延迟的天数（如有）。您可以将该数字实体与自动化结合使用，例如在 Home Assistant 中结合另一个天气预报集成来增加灌溉延迟的天数。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用设备"}),"：仅适用于 Rain Bird 设备的灌溉计划。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"程序下次运行"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：每个程序一个传感器（例如，",(0,r.jsx)(e.strong,{children:"PGM A next run"}),"），显示程序计划启动的下一次时间，并考虑任何雨水延迟。一旦某次运行开始，它就会切换到下一次运行。如果程序没有启动时间或区域，则该传感器为未知状态。这些传感器默认禁用。要使用其中一个，请从控制器的设备页面启用它。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用设备"}),"：仅适用于带有灌溉程序的 Rain Bird 设备。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"开关",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"灌溉区域"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：会为已配置控制器的所有可用区域自动添加开关。打开开关将打开该区域的灌溉阀门。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用设备"}),"：全部"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"动作列表",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsx)(e.p,{children:"由 Rain Bird 2.x 应用和更新固件更新的控制器通过 HTTPS 而非 HTTP 提供其本地 API。Home Assistant 2026.3.1 或更高版本会同时尝试两者，因此支持这些控制器，并且仍然在本地进行控制，无需云端。在较早的版本上，设置会因连接错误而失败。"}),`
`,(0,r.jsx)(e.p,{children:"Rain Bird LNK WiFi 一次只能接收一个传入请求。当您同时在使用 Rain Bird 应用时，Home Assistant 可能无法向设备发送命令。Home Assistant 会谨慎地限制与设备的连接，以避免失败。"}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"可以通过以下步骤移除此集成："}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(d,{...s})}):d(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Frainbird.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"实体",text:"实体",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:4},{id:"按钮",text:"按钮",depth:4},{id:"日历",text:"日历",depth:4},{id:"数字",text:"数字",depth:4},{id:"传感器",text:"传感器",depth:4},{id:"开关",text:"开关",depth:4},{id:"动作列表",text:"动作列表",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Rain Bird",headingTitle:"Rain Bird",frontmatter:{title:"Rain Bird",ha_release:.61,ha_domain:"rainbird",ha_integration_type:"hub",ha_category:["Garden & plants"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@konikvranik","@allenporter"],ha_platforms:["binary_sensor","button","calendar","diagnostics","number","sensor","switch"],description:"关于如何在 Home Assistant 中集成 Rain Bird LNK WiFi 模块的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 Rain Bird LNK WiFi 模块的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);