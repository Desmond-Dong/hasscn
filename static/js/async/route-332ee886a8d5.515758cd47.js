"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5ee"],{RW(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),d=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"minecraft-server",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#minecraft-server",children:"#"}),"Minecraft Server"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://www.minecraft.net/en-us",rel:"noopener noreferrer",target:"_blank",children:"Minecraft"})," 是由 Mojang Studios 开发的一款沙盒视频游戏。Minecraft 服务器允许玩家通过互联网或局域网与其他玩家一起游戏。",(0,i.jsx)(s.strong,{children:"Minecraft Server"})," 集成可让您在 Home Assistant 中从 Minecraft 服务器获取信息。它支持 ",(0,i.jsx)(s.strong,{children:"Legacy Java Edition"}),"、",(0,i.jsx)(s.strong,{children:"Java Edition"})," 和 ",(0,i.jsx)(s.strong,{children:"Bedrock Edition"})," 服务器。"]}),`
`,(0,i.jsxs)(s.h2,{id:"使用场景",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"监控 Minecraft 服务器是否在线并正常响应。"}),`
`,(0,i.jsx)(s.li,{children:"跟踪玩家数量和服务器容量。"}),`
`,(0,i.jsx)(s.li,{children:"查看服务器运行的版本。"}),`
`,(0,i.jsx)(s.li,{children:"当服务器离线或玩家加入、离开时触发自动化。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Minecraft Java Edition 服务器必须是 beta 版本 1.8+ 或正式版本 1.0+。"}),`
`,(0,i.jsxs)(s.li,{children:["正式版本 1.16+ 的 Minecraft Java Edition 服务器必须在服务器配置文件（",(0,i.jsx)(s.code,{children:"server.properties"}),"）中将配置参数 ",(0,i.jsx)(s.code,{children:"enable-status"})," 设置为 ",(0,i.jsx)(s.code,{children:"true"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Minecraft Server service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=minecraft_server",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=minecraft_server",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Minecraft Server"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["在设置过程中，系统会提示您选择",(0,i.jsx)(s.strong,{children:"服务器版本类型"}),"并输入",(0,i.jsx)(s.strong,{children:"服务器地址"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"服务器版本类型",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#服务器版本类型",children:"#"}),"服务器版本类型"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"服务器版本类型"}),"决定了从服务器获取状态信息时使用哪种协议。请从以下选项中选择一个："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Legacy Java Edition"}),"：Java Edition beta 1.8 至正式版本 1.6.4"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Java Edition"}),"：Java Edition 正式版本 1.7+"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Bedrock Edition"}),"：所有 Bedrock Edition 版本"]}),`
`]}),`
`,(0,i.jsx)(d.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
默认为 `,(0,i.jsx)(s.strong,{children:"Java Edition"}),"。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"服务器地址",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#服务器地址",children:"#"}),"服务器地址"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"服务器地址"}),"由主机名和端口组成，其中端口是可选的。对于 SRV 记录，端口会自动提取。对于其他情况，如果省略端口，则使用默认端口（Java Edition 为 25565，Bedrock Edition 为 19132）。以下是一些服务器地址示例："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"SRV 记录"}),"：",(0,i.jsx)(s.code,{children:"hypixel.net"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"主机名"}),"：",(0,i.jsx)(s.code,{children:"mc.hypixel.net:25565"})," 或 ",(0,i.jsx)(s.code,{children:"mc.hypixel.net"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"IP 地址"}),"：",(0,i.jsx)(s.code,{children:"192.168.0.123:19132"})," 或 ",(0,i.jsx)(s.code,{children:"192.168.0.123"})]}),`
`]}),`
`,(0,i.jsx)(d.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
默认为 `,(0,i.jsx)(s.code,{children:"localhost:25565"}),"。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(s.p,{children:"此集成提供以下实体。"}),`
`,(0,i.jsxs)(s.h3,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"连接状态"})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"延迟"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"版本"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"协议版本"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"在线玩家数量"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果可用，会在状态属性中包含玩家名称列表。请参阅",(0,i.jsx)(s.a,{href:"#known-limitations",children:"已知限制"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"最大玩家数量"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"世界消息 / 每日消息（MOTD）"})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"对于 Bedrock Edition 服务器，还提供以下传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"版本类型"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Minecraft Pocket Edition（MCPE）或 Minecraft Education Edition（MCEE）"}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"游戏模式"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"地图名称"})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"自动化示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,i.jsx)(s.p,{children:"创建自动化的最简单方法是导入现成的蓝图，然后在 UI 中进行调整。以下示例涵盖了 Minecraft 服务器的常见警报和状态更新。"}),`
`,(0,i.jsx)(s.p,{children:"如果您想构建自定义自动化："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"创建自动化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择一个触发器，例如",(0,i.jsx)(s.strong,{children:"状态"}),"或",(0,i.jsx)(s.strong,{children:"数值状态"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择相关的 Minecraft 服务器",(0,i.jsx)(s.strong,{children:"实体"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["添加您想要运行的任何",(0,i.jsx)(s.strong,{children:"条件"}),"和",(0,i.jsx)(s.strong,{children:"动作"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"您也可以从蓝图开始，在导入后对其进行自定义。"}),`
`,(0,i.jsxs)(s.h3,{id:"离线警报",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#离线警报",children:"#"}),"离线警报"]}),`
`,(0,i.jsx)(s.p,{children:`当您的 Minecraft 服务器在所选时长内保持离线时执行动作。
包含一个可编辑的默认动作，可以在 UI 中自定义或删除。`}),`
`,(0,i.jsxs)(s.h3,{id:"延迟警报",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#延迟警报",children:"#"}),"延迟警报"]}),`
`,(0,i.jsx)(s.p,{children:`当 Minecraft 服务器的延迟在所选时长内超过所选阈值时执行动作。
包含一个可编辑的默认动作，可以在 UI 中自定义或删除。`}),`
`,(0,i.jsxs)(s.h3,{id:"玩家数量变化",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#玩家数量变化",children:"#"}),"玩家数量变化"]}),`
`,(0,i.jsx)(s.p,{children:`当您的 Minecraft 服务器上在线玩家数量发生变化时执行动作。
包含一个可编辑的默认动作，可以在 UI 中自定义或删除。`}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"此集成每 60 秒轮询一次已配置的 Minecraft 服务器，以刷新其状态信息。如果无法访问服务器，相关实体将变为不可用，连接状态传感器将关闭。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"玩家名称仅在正式版本 1.7.2+ 的 Java Edition 服务器上可用。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"视服务器而定，玩家名称列表可能无法完整显示。某些服务器和插件会限制或完全隐藏此列表，甚至用虚假的玩家名称替换，以便在其中显示一些自定义消息。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"Bedrock Edition 服务器不支持 SRV 记录查询。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"服务器无法访问",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#服务器无法访问",children:"#"}),"服务器无法访问"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状无法连接到服务器或连接传感器保持关闭",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状无法连接到服务器或连接传感器保持关闭",children:"#"}),"症状：“无法连接到服务器”或连接传感器保持关闭"]}),`
`,(0,i.jsx)(s.p,{children:"在设置集成时，连接检查失败，或连接传感器保持关闭。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"这通常意味着 Minecraft 服务器完全没有响应状态请求，或未按预期响应。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确认所配置的主机名或 IP 地址以及端口是否正确。"}),`
`,(0,i.jsx)(s.li,{children:"如果您使用主机名或 SRV 记录，请确认 DNS 解析正确。"}),`
`,(0,i.jsx)(s.li,{children:"如果服务器位于另一个网络中，请检查防火墙和端口转发规则。"}),`
`,(0,i.jsxs)(s.li,{children:["对于正式版本 1.16+ 的 Java Edition 服务器，请确认在服务器配置文件（",(0,i.jsx)(s.code,{children:"server.properties"}),"）中配置参数 ",(0,i.jsx)(s.code,{children:"enable-status"})," 已设置为 ",(0,i.jsx)(s.code,{children:"true"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需执行额外步骤。"}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fminecraft_server.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"服务器版本类型",text:"服务器版本类型",depth:3},{id:"服务器地址",text:"服务器地址",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"自动化示例",text:"自动化示例",depth:2},{id:"离线警报",text:"离线警报",depth:3},{id:"延迟警报",text:"延迟警报",depth:3},{id:"玩家数量变化",text:"玩家数量变化",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"服务器无法访问",text:"服务器无法访问",depth:3},{id:"症状无法连接到服务器或连接传感器保持关闭",text:"症状：“无法连接到服务器”或连接传感器保持关闭",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Minecraft Server",headingTitle:"Minecraft Server",frontmatter:{title:"Minecraft Server",ha_release:.106,ha_domain:"minecraft_server",ha_integration_type:"service",ha_category:["Gaming"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@elmurato","@zachdeibert"],ha_platforms:["binary_sensor","diagnostics","sensor"],description:"有关如何将 Minecraft 服务器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Minecraft 服务器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);