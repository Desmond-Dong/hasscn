"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0ws"],{H7S(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),a=i.r("A");function l(e){let s={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Meraki"})," 集成 通过 ",(0,r.jsx)(s.a,{href:"https://developer.cisco.com/meraki/api-v1/",rel:"noopener noreferrer",target:"_blank",children:"Meraki Dashboard API"})," 将 Home Assistant 连接到 ",(0,r.jsx)(s.a,{href:"https://meraki.cisco.com/",rel:"noopener noreferrer",target:"_blank",children:"Cisco Meraki"})," 网络。它会跟踪您网络中的客户端（例如 Wi-Fi 上的手机和笔记本电脑，或 Meraki 交换机上的计算机）是否已连接。"]}),`
`,(0,r.jsxs)(s.p,{children:["通过 Meraki CMX 位置服务进行在场检测的旧方式通过 YAML 设置；请参阅",(0,r.jsx)(s.a,{href:"#presence-detection-with-the-cmx-location-service",children:"使用 CMX 位置服务进行在场检测"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"使用场景",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"知道谁在家：连接到您 Wi-Fi 的手机会将其主人标记为在家。"}),`
`,(0,r.jsx)(s.li,{children:"注意有线设备（例如 NAS）何时从网络中掉线。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.p,{children:["该集成需要一个有权访问您组织的 Meraki Dashboard API 密钥。在 Meraki Dashboard 中，为组织启用 API 访问并创建 API 密钥，如 Meraki 的",(0,r.jsx)(s.a,{href:"https://developer.cisco.com/meraki/api-v1/authorization/",rel:"noopener noreferrer",target:"_blank",children:"授权指南"}),"所述。具有只读权限的管理员密钥即可。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Meraki hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=meraki",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=meraki",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Meraki"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"API key"})}),"：您的 Meraki Dashboard API 密钥。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Organization"})}),"：要添加的 Meraki 组织。仅当 API 密钥有权访问多个组织时才会显示此步骤。要添加多个组织，请为每个组织再次添加该集成。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(s.h3,{id:"设备跟踪器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备跟踪器",children:"#"}),"设备跟踪器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"客户端"}),"：为过去一小时内组织的网络中出现的每个 Wi-Fi 或有线客户端提供一个跟踪器。当 Meraki 报告该客户端在线时，它显示为在家，并显示该客户端的 IP 地址、MAC 地址和主机名。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"每个客户端都有自己的设备，以客户端命名并通过其 MAC 地址标识。与其他基于网络的跟踪器一样，新跟踪器默认处于禁用状态，直到您为想要跟踪的客户端启用它们。"}),`
`,(0,r.jsxs)(s.h2,{id:"自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,r.jsxs)(s.h3,{id:"当所有人都离开时关灯",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当所有人都离开时关灯",children:"#"}),"当所有人都离开时关灯"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"YAML 配置示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off the lights when the phones leave"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - device_tracker.pixel_9"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - device_tracker.iphone"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      to: not_home"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      for: "00:10:00"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - device_tracker.pixel_9"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - device_tracker.iphone"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      state: not_home"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_off"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        area_id: living_room"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"该集成每分钟轮询一次 Meraki Dashboard API：一次请求获取组织的网络，另外为每个网络的客户端各发送一次请求。网络数量不多时，这完全在 Meraki 每秒每组织 10 次请求的速率限制之内。"}),`
`,(0,r.jsx)(s.p,{children:"连接的客户端会在大约一分钟内显示为在家。Meraki 只在客户端约五分钟没有流量后才将其标记为离线，因此离开或关闭 Wi-Fi 的手机会在大约五到六分钟后显示为离开。对于响应有人离开的自动化，请记住这一点。"}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"每个组织都作为单独的条目添加。同一个 API 密钥可用于多个组织。"}),`
`,(0,r.jsx)(s.li,{children:"Dashboard API 不提供客户端的位置，因此与 CMX 在场检测不同，这些跟踪器不会在地图上显示设备。它们只告知设备是否在家。"}),`
`,(0,r.jsx)(s.li,{children:"蓝牙设备尚未被跟踪。CMX 在场检测仍然支持它们。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"api-密钥不被接受",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#api-密钥不被接受",children:"#"}),"API 密钥不被接受"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"确保已在 Meraki Dashboard 中为组织启用 API 访问。"}),`
`,(0,r.jsx)(s.li,{children:"确保 API 密钥属于您要添加的组织的管理员。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"集成在之前正常工作后设置失败",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成在之前正常工作后设置失败",children:"#"}),"集成在之前正常工作后设置失败"]}),`
`,(0,r.jsx)(s.p,{children:"API 密钥已被撤销，或其管理员失去了对该组织的访问权限。在 Meraki Dashboard 中为有权访问该组织的管理员创建新的 API 密钥，或先恢复该管理员的访问权限。然后移除该集成，并使用新密钥重新添加。"}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,r.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"设备"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集线器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"服务"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["要确认，请选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(s.strong,{children:"移除"}),"或",(0,r.jsx)(s.strong,{children:"保留"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["下文描述的 CMX 在场检测通过 YAML 设置，通过从您的 ",(0,r.jsx)(s.code,{children:"configuration.yaml"})," 文件中移除其配置来移除。"]}),`
`,(0,r.jsxs)(s.h2,{id:"使用-cmx-位置服务进行在场检测",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-cmx-位置服务进行在场检测",children:"#"}),"使用 CMX 位置服务进行在场检测"]}),`
`,(0,r.jsxs)(a.P,{type:"important",title:"Important",children:[(0,r.jsx)(s.p,{children:`
使用 CMX 位置服务进行在场检测已被弃用，并将在 Home Assistant 2027.5 中停止工作。要切换到在 UI 中设置的集成：`}),(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["从 ",(0,r.jsx)(s.code,{children:"configuration.yaml"})," 文件的 ",(0,r.jsx)(s.code,{children:"device_tracker"})," 部分中移除 ",(0,r.jsx)(s.code,{children:"meraki"})," 平台，并从您的 ",(0,r.jsx)(s.code,{children:"known_devices.yaml"})," 文件中移除它跟踪的设备。"]}),`
`,(0,r.jsx)(s.li,{children:"重启 Home Assistant。"}),`
`,(0,r.jsx)(s.li,{children:"使用 Meraki Dashboard API 密钥在 UI 中添加 Meraki 集成，如上所述。"}),`
`,(0,r.jsx)(s.li,{children:"启用您想要跟踪的设备的跟踪器，因为它们默认处于禁用状态，并更新使用旧跟踪器的自动化和脚本。"}),`
`]}),(0,r.jsx)(s.p,{children:"该集成跟踪 Wi-Fi 和有线客户端是否已连接，但不提供它们在地图上的位置。蓝牙设备尚未被跟踪。"})]}),`
`,(0,r.jsx)(s.p,{children:"将您的 Meraki AP 用作设备跟踪器。请注意，Meraki 会看到所有设备，而不仅仅是连接到网络的设备。这要求 Home Assistant 可以从互联网访问，因为 Meraki 会将数据发送给它。"}),`
`,(0,r.jsxs)(s.h3,{id:"前提条件-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"转到 Network-wide/General 页面，找到 Location and scanning 部分。"}),`
`,(0,r.jsx)(s.li,{children:"确保分析和 Scanning API 均已启用。"}),`
`,(0,r.jsxs)(s.li,{children:["记下 Validator 字符串，它将用于 ",(0,r.jsx)(s.code,{children:"device_tracker"})," 配置。"]}),`
`,(0,r.jsxs)(s.li,{children:["点击 ",(0,r.jsx)(s.strong,{children:"Add a Post URL"}),`：
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["将 Post URL 设置为 ",(0,r.jsx)(s.code,{children:"https://YOUR_HOSTNAME/api/meraki"})]}),`
`,(0,r.jsxs)(s.li,{children:["将 Secret 设置为随机生成的字符串，并记下它以用于 ",(0,r.jsx)(s.code,{children:"device_tracker"})," 配置。"]}),`
`,(0,r.jsxs)(s.li,{children:["确保 API Version 设置为 ",(0,r.jsx)(s.code,{children:"2.0"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["点击页面右下角的 ",(0,r.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"配置-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置-1",children:"#"}),"配置"]}),`
`,(0,r.jsxs)(s.p,{children:["配置好对 Meraki CMX API 的访问后，将以下内容添加到您的 ",(0,r.jsx)(s.code,{children:"configuration.yaml"}),` 文件中。
更改 `,(0,r.jsx)(s.code,{children:"configuration.yaml"})," 文件后，",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。  该集成现在显示在集成页面的 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下方。其实体列在集成卡片本身以及 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Entities in your Home Assistant instance."})})," 标签页上。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"device_tracker"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" meraki"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    secret"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" your_secret"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    validator"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" meraki_validator"})]})]})})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"secret"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 在 Meraki 中添加的密钥代码。"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  validator"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 来自 Meraki 的验证字符串。"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    required"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmeraki.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"设备跟踪器",text:"设备跟踪器",depth:3},{id:"自动化示例",text:"自动化示例",depth:2},{id:"当所有人都离开时关灯",text:"当所有人都离开时关灯",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"api-密钥不被接受",text:"API 密钥不被接受",depth:3},{id:"集成在之前正常工作后设置失败",text:"集成在之前正常工作后设置失败",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"使用-cmx-位置服务进行在场检测",text:"使用 CMX 位置服务进行在场检测",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"配置-1",text:"配置",depth:3}],title:"Meraki",headingTitle:"",frontmatter:{title:"Meraki",ha_release:.6,ha_domain:"meraki",related:[{url:"https://dashboard.meraki.com/"},{title:"Meraki Dashboard"},{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"hub",ha_category:["Network presence","Routers & network"],ha_iot_class:"Cloud Polling",ha_quality_scale:"legacy",ha_config_flow:!0,ha_codeowners:["@felixblang"],ha_platforms:["device_tracker"],description:"关于如何在 Home Assistant 中使用 Cisco Meraki 网络进行在场检测的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中使用 Cisco Meraki 网络进行在场检测的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:t})}}]);