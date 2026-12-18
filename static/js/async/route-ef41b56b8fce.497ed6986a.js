"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["7ot"],{vi(s,e,i){i.N(e);var r=i.r("X1"),l=i.r("l"),n=i.r("A");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...l.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"fully-kiosk-browser",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fully-kiosk-browser",children:"#"}),"Fully Kiosk Browser"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"https://www.fully-kiosk.com",rel:"noopener noreferrer",target:"_blank",children:"Fully Kiosk Browser"})," 是一款适用于 Android 设备的强大 Kiosk 浏览器。它提供了多种用于监控和控制 Android 设备的功能。此集成让您能够在 Home Assistant 中控制您的设备并查看其状态。"]}),`
`,(0,r.jsxs)(e.h2,{id:"要求",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#要求",children:"#"}),"要求"]}),`
`,(0,r.jsx)(e.p,{children:"此集成要求在 Fully Kiosk Browser 应用中启用 Fully Remote Admin 功能。该功能需要付费的 Fully Plus 许可证。您可以免费试用，但 Fully Kiosk Browser 会在您的设备上显示水印。"}),`
`,(0,r.jsx)(e.p,{children:"您需要设备的 IP 地址，以及在 Fully Kiosk Browser 应用中设置的 Fully Remote Admin 密码。"}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Fully Kiosk Browser device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fully_kiosk",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fully_kiosk",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Fully Kiosk Browser"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"主机"})}),"：设备的 IP 地址或主机名。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"密码"})}),"：来自 Fully Kiosk Browser 应用的 Fully Remote Admin 密码。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"使用 SSL 证书"})}),"：Fully Kiosk Browser 是否配置为使用 SSL 证书进行连接。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"验证 SSL 证书"})}),"：连接到 Fully Kiosk Browser 时是否验证 SSL 证书。对于自签名证书，此项应关闭。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能",children:"#"}),"功能"]}),`
`,(0,r.jsx)(e.p,{children:"以下内容以传感器形式提供："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"设备已插入"}),`
`,(0,r.jsx)(e.li,{children:"Kiosk 模式启用/禁用"}),`
`,(0,r.jsx)(e.li,{children:"电池电量"}),`
`,(0,r.jsx)(e.li,{children:"当前页面"}),`
`,(0,r.jsx)(e.li,{children:"当前前台应用"}),`
`,(0,r.jsx)(e.li,{children:"设备可用存储空间"}),`
`,(0,r.jsx)(e.li,{children:"设备可用 RAM"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"以下控件可用："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"将 Fully Kiosk 调至前台"}),`
`,(0,r.jsx)(e.li,{children:"将 Fully Kiosk 调至后台"}),`
`,(0,r.jsx)(e.li,{children:"加载起始 URL"}),`
`,(0,r.jsx)(e.li,{children:"重启 Fully Kiosk Browser 应用"}),`
`,(0,r.jsx)(e.li,{children:"重启您的设备（需要 root 权限）"}),`
`,(0,r.jsx)(e.li,{children:"维护模式开/关"}),`
`,(0,r.jsx)(e.li,{children:"锁定/解锁 Kiosk 模式"}),`
`,(0,r.jsx)(e.li,{children:"运动检测开/关"}),`
`,(0,r.jsx)(e.li,{children:"屏幕保护程序开/关"}),`
`,(0,r.jsx)(e.li,{children:"屏幕保护程序计时器"}),`
`,(0,r.jsx)(e.li,{children:"屏幕保护程序亮度"}),`
`,(0,r.jsx)(e.li,{children:"屏幕开/关"}),`
`,(0,r.jsx)(e.li,{children:"屏幕关闭计时器"}),`
`,(0,r.jsx)(e.li,{children:"屏幕亮度"}),`
`,(0,r.jsx)(e.li,{children:"播放和停止媒体文件"}),`
`,(0,r.jsx)(e.li,{children:"设置设备音量"}),`
`,(0,r.jsx)(e.li,{children:"清除 Fully Kiosk Browser 缓存"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"以下内容以摄像头实体形式提供："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["摄像头（仅当",(0,r.jsx)(e.strong,{children:"运动检测"}),"设置为",(0,r.jsx)(e.strong,{children:"开启"}),"时，Fully Kiosk 中的摄像头才起作用）。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"以下内容以图像实体形式提供："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"截图"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["以下通知实体可用，可传递给 ",(0,r.jsx)(e.code,{children:"notify.send_message"})," 动作："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"文本转语音"}),`
`,(0,r.jsx)(e.li,{children:"覆盖消息"}),`
`]}),`
`,(0,r.jsx)(n.P,{type:"note",title:"Note",children:(0,r.jsx)(e.p,{children:`
Fully Kiosk Browser 应用不提供有关设备音量或媒体播放状态的反馈，因此我们无法显示当前音量级别或播放状态。`})}),`
`,(0,r.jsxs)(e.h2,{id:"动作列表",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(e.p,{children:"此集成每 30 秒对每台 Fully Kiosk Browser 设备 轮询 一次。"}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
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
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...l.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffully_kiosk.md"]={toc:[{id:"要求",text:"要求",depth:2},{id:"配置",text:"配置",depth:2},{id:"功能",text:"功能",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Fully Kiosk Browser",headingTitle:"Fully Kiosk Browser",frontmatter:{title:"Fully Kiosk Browser",ha_release:2022.9,ha_domain:"fully_kiosk",ha_integration_type:"device",ha_category:["Computers & network"],ha_iot_class:"Local Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@cgarwood"],ha_platforms:["binary_sensor","button","camera","diagnostics","image","media_player","notify","number","sensor","switch"],description:"将 Fully Kiosk Browser 与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Fully Kiosk Browser 与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:d})}}]);