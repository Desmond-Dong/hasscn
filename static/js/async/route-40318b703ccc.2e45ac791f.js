"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["a0"],{xE(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"prusalink",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#prusalink",children:"#"}),"PrusaLink"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"PrusaLink"})," 集成 允许您在 Home Assistant 中监控您的 ",(0,i.jsx)(e.a,{href:"https://www.prusa3d.com",rel:"noopener noreferrer",target:"_blank",children:"Prusa 3D 打印机"}),"及其打印进度。此集成适用于 Prusa MINI/MINI+、Prusa MK3.9/MK4、Prusa XL、Prusa CORE One，以及较旧的基于 Raspberry Pi 的 Prusa MK2.5/MK3。"]}),`
`,(0,i.jsx)(e.p,{children:"此集成已更新为使用最新的 v1 API 端点，该端点要求固件版本为 4.7.0 或更高。如果您使用的是 Prusa MINI/MINI+，请确保您的打印机运行固件 5.1.0 或更新版本。此型号无法使用 4.7.x 和 5.0.x 版本的固件。Prusa CORE One 可使用其默认固件。对于 Prusa MK2.5/MK3，此集成要求 PrusaLink 版本为 0.7.2 或更高。"}),`
`,(0,i.jsx)(e.p,{children:"固件更新指南可在此处找到："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://help.prusa3d.com/article/firmware-updating-mini-mini_124784",rel:"noopener noreferrer",target:"_blank",children:"Prusa MINI/MINI+"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://help.prusa3d.com/article/how-to-update-firmware-mk4-xl_453086",rel:"noopener noreferrer",target:"_blank",children:"Prusa MK3.9/MK4/XL"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://help.prusa3d.com/article/how-to-update-firmware-core-one-mk4-s-mk3-9-s-mk3-5-s-xl_453086",rel:"noopener noreferrer",target:"_blank",children:"Prusa CORE One"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://help.prusa3d.com/guide/how-to-update-prusalink-mk2-5-s-mk3-s-_650837",rel:"noopener noreferrer",target:"_blank",children:"Prusa MK2.5/MK3"})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"获取主机名用户名和密码",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取主机名用户名和密码",children:"#"}),"获取主机名、用户名和密码"]}),`
`,(0,i.jsxs)(e.h3,{id:"prusa-miniminimk39mk4xlcore-one",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#prusa-miniminimk39mk4xlcore-one",children:"#"}),"Prusa MINI/MINI+/MK3.9/MK4/XL/CORE One"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在打印机上，导航至 ",(0,i.jsx)(e.strong,{children:"Settings"}),"（设置）> ",(0,i.jsx)(e.strong,{children:"Network"}),"（网络）> ",(0,i.jsx)(e.strong,{children:"PrusaLink"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["找到设备的 ",(0,i.jsx)(e.strong,{children:"IP 地址"}),"。或者，您也可以在路由器上查找打印机的 IP 地址或主机名。"]}),`
`,(0,i.jsxs)(e.li,{children:["请注意，某些型号的用户名可能不可见，因为它被硬编码为 ",(0,i.jsx)(e.code,{children:"maker"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["根据您的型号，密码项可能不叫 ",(0,i.jsx)(e.strong,{children:"Password"}),"（密码），而是 ",(0,i.jsx)(e.strong,{children:"API key"}),"（API 密钥）。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"prusa-mk25mk3",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#prusa-mk25mk3",children:"#"}),"Prusa MK2.5/MK3"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["PrusaLink 启动后，设备的 ",(0,i.jsx)(e.strong,{children:"IP 地址"}),"会显示在打印机 LCD 上。或者，您也可以在路由器上查找打印机的 IP 地址或主机名。"]}),`
`,(0,i.jsxs)(e.li,{children:["使用您在初始 PrusaLink 设置时输入的",(0,i.jsx)(e.strong,{children:"用户名"}),"和",(0,i.jsx)(e.strong,{children:"密码"}),"（而非 API 密钥）。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 PrusaLink device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=prusalink",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=prusalink",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"PrusaLink"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Host"})}),"：打印机的 IP 地址或主机名。如果省略 ",(0,i.jsx)(e.code,{children:"http://"})," 或 ",(0,i.jsx)(e.code,{children:"https://"}),"，集成将使用 ",(0,i.jsx)(e.code,{children:"http://"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Username"})}),"：PrusaLink 用户名。默认为 ",(0,i.jsx)(e.code,{children:"maker"}),"，这是某些型号上的固定用户名。在 MK2.5 和 MK3 上，请使用您 PrusaLink 设置中的用户名。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Password"})}),"：PrusaLink 密码。某些型号称之为 ",(0,i.jsx)(e.strong,{children:"API key"}),"（API 密钥）。在 MK2.5 和 MK3 上，请使用您 PrusaLink 设置中的密码，而非 API 密钥。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"此集成每 30 秒轮询一次打印机。当您按下其某个任务按钮（如暂停或恢复）后，它会在接下来的 30 秒内每 5 秒轮询一次，以便新状态能够快速显示。"}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fprusalink.md"]={toc:[{id:"获取主机名用户名和密码",text:"获取主机名、用户名和密码",depth:2},{id:"prusa-miniminimk39mk4xlcore-one",text:"Prusa MINI/MINI+/MK3.9/MK4/XL/CORE One",depth:3},{id:"prusa-mk25mk3",text:"Prusa MK2.5/MK3",depth:3},{id:"配置",text:"配置",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"PrusaLink",headingTitle:"PrusaLink",frontmatter:{title:"PrusaLink",ha_release:2022.9,ha_domain:"prusalink",related:[{url:"https://help.prusa3d.com/article/prusa-connect-and-prusalink-explained_302608"},{title:"PrusaLink 文档"},{url:"https://help.prusa3d.com/guide/prusalink-and-prusa-connect-setup-mk3-s-_221744"},{title:"Prusa MK3 with Raspberry Pi Zero W 的 PrusaLink 安装指南"},{url:"https://help.prusa3d.com/guide/prusalink-prusa-connect-with-rpi-3-4-usb-mk2-5-s-mk3-s-_469341"},{title:"Prusa MK2.5/MK3 with Raspberry Pi 3/4 的 PrusaLink 安装指南"}],ha_integration_type:"device",ha_category:["Printers"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_platforms:["binary_sensor","button","camera","diagnostics","sensor"],description:"使用 PrusaLink 监控 Prusa 3D 打印机的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"使用 PrusaLink 监控 Prusa 3D 打印机的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);