"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["e0"],{uIF(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"openwrt-luci",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#openwrt-luci",children:"#"}),"OpenWrt (luci)"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"OpenWrt (luci)"})," 集成 会追踪连接到运行 ",(0,n.jsx)(s.a,{href:"https://openwrt.org/",rel:"noopener noreferrer",target:"_blank",children:"OpenWrt"})," 并带有 ",(0,n.jsx)(s.a,{href:"https://openwrt.org/docs/techref/luci",rel:"noopener noreferrer",target:"_blank",children:"LuCI"})," Web 界面的路由器上的设备。Home Assistant 会在本地轮询路由器，因此你可以根据手机或其他设备的存在来判断谁在家，并据此触发自动化（automation）。"]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"此集成适用于运行 OpenWrt、安装了 LuCI Web 界面及其 RPC 软件包的路由器。它已在各种支持 OpenWrt 的硬件上使用过。"}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(s.p,{children:"在添加此集成之前，请先准备好你的路由器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"在你的 OpenWrt 路由器上安装 LuCI RPC 软件包。通过 SSH 连接到路由器并运行："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"apk"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"apk"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" luci-mod-rpc"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["在使用较旧软件包管理器的 OpenWrt 版本上，请改用 ",(0,n.jsx)(s.code,{children:"opkg update"})," 和 ",(0,n.jsx)(s.code,{children:"opkg install luci-mod-rpc"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["准备好路由器 ",(0,n.jsx)(s.code,{children:"root"})," 账户的密码。LuCI RPC 软件包仅支持 ",(0,n.jsx)(s.code,{children:"root"})," 账户。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 OpenWrt (luci) hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=luci",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=luci",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"OpenWrt (luci)"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Host"})}),"：路由器的主机名或 IP 地址，例如 ",(0,n.jsx)(s.code,{children:"192.168.1.1"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Username"})}),"：登录路由器的用户名。请使用 ",(0,n.jsx)(s.code,{children:"root"}),"，这是唯一能与 LuCI RPC 软件包配合使用的账户。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Password"})}),"：该账户的密码。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"SSL"})}),"：通过 HTTPS 连接到路由器。默认启用。如果你的路由器仅通过 HTTP 提供 LuCI 界面，请关闭此选项。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Verify SSL certificate"})}),"：验证路由器的 SSL 证书。默认禁用，因为大多数路由器使用自签名证书。仅当你的路由器提供的证书能被 Home Assistant 验证时才启用此选项。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"如果之后路由器的凭据发生更改，Home Assistant 会要求你输入新的用户名和密码以便重新连接。你无需删除并重新添加此集成。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(s.p,{children:"对于它在路由器上发现的每台设备，此集成都会创建一个 设备跟踪器 实体（entity），用于显示该设备是在家还是离开。每个实体还会显示设备的 IP 地址、主机名和 MAC 地址。"}),`
`,(0,n.jsx)(s.p,{children:"当路由器停止报告某台设备时，该实体会在下一次轮询时变为离开状态，并保留其最后已知的 IP 地址和主机名。"}),`
`,(0,n.jsxs)(s.p,{children:["为防止短暂断开连接触发自动化，请使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/state/index.html",children:(0,n.jsx)(s.strong,{children:"State changed"})})," 触发器（trigger），将 ",(0,n.jsx)(s.strong,{children:"To"})," 设置为 ",(0,n.jsx)(s.strong,{children:"Away"}),"，并设置 ",(0,n.jsx)(s.strong,{children:"For at least"})," 持续时间。只有当设备保持离开状态达到该持续时间时，自动化才会运行。这只会延迟自动化，而不会延迟设备追踪器的状态（state）变化。"]}),`
`,(0,n.jsxs)(s.p,{children:["要选择追踪哪些设备以及它们的显示方式，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/device_tracker/index.html",children:"设备追踪器集成页面"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"此集成每 30 秒轮询一次路由器。"}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"部分设备追踪器缺失或不再更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#部分设备追踪器缺失或不再更新",children:"#"}),"部分设备追踪器缺失或不再更新"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状remove-leftover-known-devices-for-openwrt-luci",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状remove-leftover-known-devices-for-openwrt-luci",children:"#"}),'症状："Remove leftover known devices for OpenWrt (luci)"']}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 显示标题为 ",(0,n.jsx)(s.strong,{children:"Remove leftover known devices for OpenWrt (luci)"})," 的修复问题，并且此集成创建的部分设备追踪器缺失或已停止更新。"]}),`
`,(0,n.jsxs)(s.h4,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成的早期版本将其追踪的设备存储在 ",(0,n.jsx)(s.code,{children:"known_devices.yaml"})," 文件中。此集成现在会创建自己的实体，但该文件中遗留的条目使用了相同的实体 ID。因此，Home Assistant 启动时会丢弃这些新实体。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["在你的 Home Assistant 配置目录（与 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件相同的位置）中打开 ",(0,n.jsx)(s.code,{children:"known_devices.yaml"})," 文件。"]}),`
`,(0,n.jsx)(s.li,{children:"删除修复问题中列出的条目。"}),`
`,(0,n.jsx)(s.li,{children:"重启 Home Assistant。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fluci.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"部分设备追踪器缺失或不再更新",text:"部分设备追踪器缺失或不再更新",depth:3},{id:"症状remove-leftover-known-devices-for-openwrt-luci",text:'症状："Remove leftover known devices for OpenWrt (luci)"',depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"OpenWrt (luci)",headingTitle:"OpenWrt (luci)",frontmatter:{title:"OpenWrt (luci)",ha_release:"pre 0.7",ha_domain:"luci",ha_integration_type:"hub",ha_category:["Network presence","Routers & network"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@mzdrale"],ha_platforms:["device_tracker"],description:"有关如何将 OpenWrt 路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 OpenWrt 路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);