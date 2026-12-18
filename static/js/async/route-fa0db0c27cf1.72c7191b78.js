"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["k8p"],{LXY(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"vizio-smartcast",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vizio-smartcast",children:"#"}),"VIZIO SmartCast"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"VIZIO SmartCast"})," 集成 集成允许您从 Home Assistant 本地控制兼容 ",(0,r.jsx)(s.a,{href:"https://www.vizio.com/smartcast-app",rel:"noopener noreferrer",target:"_blank",children:"SmartCast"})," 的电视和回音壁（2016 年及之后的型号）。"]}),`
`,(0,r.jsxs)(s.h2,{id:"使用场景",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"从仪表盘和自动化中控制您的电视或回音壁（电源、音量、输入源和应用程序）。"}),`
`,(0,r.jsx)(s.li,{children:"在激活电影之夜场景时打开电视并启动特定应用。"}),`
`,(0,r.jsx)(s.li,{children:"在夜间或门铃响起时自动降低音量。"}),`
`,(0,r.jsx)(s.li,{children:"从自动化或脚本中发送遥控器按键（导航、播放、频道控制）。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.p,{children:["您的设备必须与 Home Assistant 连接到同一网络。如果启用了 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/zeroconf/index.html",children:"Zeroconf"})," 发现功能，您的设备将被自动发现，您可以从发现的卡片开始设置。"]}),`
`,(0,r.jsx)(s.p,{children:"电视需要访问令牌才能与 Home Assistant 通信。您无需事先准备：在设置过程中将访问令牌字段留空，集成将引导您完成配对过程，配对过程中电视屏幕上会显示一个 PIN 码。回音壁不需要访问令牌。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 VIZIO SmartCast device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vizio",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vizio",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"VIZIO SmartCast"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Name"})}),"：在 Home Assistant 中用于该设备及其实体的名称。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Host"})}),"：您设备的 ",(0,r.jsx)(s.code,{children:"IP address:port"}),"（例如 ",(0,r.jsx)(s.code,{children:"192.168.1.10:7345"}),"）。如果您不知道该地址，请参阅",(0,r.jsx)(s.a,{href:"#finding-your-devices-address",children:"查找设备地址"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Device type"})}),"：设备是 ",(0,r.jsx)(s.code,{children:"tv"}),"（电视）还是 ",(0,r.jsx)(s.code,{children:"speaker"}),"（回音壁）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Access token"})}),"：用于向您的电视进行身份验证的访问令牌。留空即可启动将提供令牌的配对过程。扬声器不需要此令牌。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"查找设备地址",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查找设备地址",children:"#"}),"查找设备地址"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您的设备未被自动发现，您可以在同一网络中的任何一台计算机上使用 ",(0,r.jsx)(s.a,{href:"https://github.com/raman325/vizaio",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.code,{children:"vizaio"})})," 命令行工具查找其地址："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pip3"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'vizaio[cli]'"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"vizaio"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" discover"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["如果找不到 ",(0,r.jsx)(s.code,{children:"pip3"})," 命令，请将其替换为 ",(0,r.jsx)(s.code,{children:"pip"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["记下您要添加的设备的 IP 地址和端口号。如果您在查找预期设备时遇到困难，可以尝试通过添加 ",(0,r.jsx)(s.code,{children:"--timeout"})," 选项来延长发现超时时间（例如 ",(0,r.jsx)(s.code,{children:"vizaio discover --timeout 10"}),"）。"]}),`
`,(0,r.jsxs)(s.h3,{id:"使用-vizaio-手动配对",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-vizaio-手动配对",children:"#"}),"使用 ",(0,r.jsx)(s.code,{children:"vizaio"})," 手动配对"]}),`
`,(0,r.jsxs)(s.p,{children:["建议通过 Home Assistant 前端进行配对，但您也可以手动获取访问令牌。确保您的电视已开机，然后将 ",(0,r.jsx)(s.code,{children:"DEVICE_IP:DEVICE_PORT"})," 替换为上一节中获取的地址，运行交互式配对命令："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"vizaio"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" pair"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" interactive"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" DEVICE_IP:DEVICE_PORT"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["电视屏幕顶部将显示一个 PIN 码。在提示时输入该 PIN 码。对于脚本化使用，",(0,r.jsx)(s.code,{children:"vizaio pair begin DEVICE_IP:DEVICE_PORT"})," 会开始配对并打印出匹配的 ",(0,r.jsx)(s.code,{children:"vizaio pair complete"})," 命令，其中除 PIN 码外的所有内容均已填写。在设置过程中，将返回的身份验证令牌填入访问令牌字段。"]}),`
`,(0,r.jsxs)(s.h2,{id:"选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,r.jsx)(s.p,{children:"要为 VIZIO SmartCast 定义选项，请按照以下步骤操作："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"如果配置了多个 VIZIO SmartCast 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此设备的选项。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/home-assistant/images/screenshots/device-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,r.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Volume step size"})}),"：每次音量增大或减小命令时音量变化的级数。默认为 1。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Include or exclude apps?"})}),"：对于电视，所选应用是包含在源列表中还是从源列表中排除。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Apps to include or exclude"})}),"：应包含在源列表中或从源列表中排除的应用。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"获取可包含或排除的有效应用列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取可包含或排除的有效应用列表",children:"#"}),"获取可包含或排除的有效应用列表"]}),`
`,(0,r.jsxs)(s.p,{children:["应用列表每天从 VIZIO 的应用目录中获取（",(0,r.jsx)(s.a,{href:"https://github.com/raman325/vizaio",rel:"noopener noreferrer",target:"_blank",children:"vizaio"})," 库中捆绑了一份副本作为后备）。要查看您可以包含或排除的名称，请在 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})})," 下检查您电视的媒体播放器实体的 ",(0,r.jsx)(s.code,{children:"source_list"})," 属性。"]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(s.h3,{id:"媒体播放器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,r.jsx)(s.p,{children:"该集成为每个已配置的设备创建一个媒体播放器实体。根据设备类型，它支持："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"电源开/关和电源状态。"}),`
`,(0,r.jsx)(s.li,{children:"按配置的音量步长增大/减小音量、设置绝对音量级别以及静音。"}),`
`,(0,r.jsx)(s.li,{children:"源选择：对于电视，源列表将设备的物理输入与可用的 SmartCast 应用组合在一起，选择一个应用即可启动它。对于扬声器，源列表仅包含物理输入。"}),`
`,(0,r.jsx)(s.li,{children:"声音模式选择（当设备报告均衡器声音模式时）。"}),`
`,(0,r.jsx)(s.li,{children:"播放/暂停和下一曲/上一曲（在电视上，下一曲/上一曲会切换频道）。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"当电视上正在运行某个应用时，媒体播放器会显示该应用的名称。"}),`
`,(0,r.jsxs)(s.h4,{id:"获取应用配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取应用配置",children:"#"}),"获取应用配置"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您希望从 Home Assistant 启动某个默认未被检测到的应用，您可以在该（未知的）应用在设备上运行时，从媒体播放器实体的 ",(0,r.jsx)(s.code,{children:"app_id"})," 属性中读取该应用的配置。"]}),`
`,(0,r.jsxs)(s.h3,{id:"遥控器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控器",children:"#"}),"遥控器"]}),`
`,(0,r.jsxs)(s.p,{children:["该集成为每个已配置的设备（电视和扬声器）创建一个遥控器实体。您可以使用它通过 ",(0,r.jsx)(s.code,{children:"remote.send_command"})," 动作发送遥控命令。命令不区分大小写。您可以使用原生按键名称（例如 ",(0,r.jsx)(s.code,{children:"vol_up"}),"）或更人性化的别名（例如 ",(0,r.jsx)(s.code,{children:"volume_up"}),"）。"]}),`
`,(0,r.jsxs)(s.h4,{id:"电视命令",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电视命令",children:"#"}),"电视命令"]}),`






















































































































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{style:{textAlign:"left"},children:"命令"}),(0,r.jsx)(s.th,{style:{textAlign:"left"},children:"其他别名"}),(0,r.jsx)(s.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"back"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"返回上一个屏幕"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"ch_down"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"channel_down"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"频道减"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"ch_prev"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"previous_channel"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"跳转到上一个观看的频道"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"ch_up"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"channel_up"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"频道加"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"down"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"向下导航"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"exit"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"退出当前菜单"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"guide"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"打开频道指南"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"info"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"显示当前频道或输入源的信息"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"input_next"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"next_input"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"循环切换到下一个输入源"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"left"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"向左导航"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"menu"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"打开屏幕菜单"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"mute_off"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"取消静音"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"mute_on"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"静音"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"mute_toggle"})}),(0,r.jsxs)(s.td,{style:{textAlign:"left"},children:[(0,r.jsx)(s.code,{children:"mute"}),", ",(0,r.jsx)(s.code,{children:"toggle_mute"})]}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"切换静音状态"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{style:{textAlign:"left"},children:[(0,r.jsx)(s.code,{children:"num_0"})," 到 ",(0,r.jsx)(s.code,{children:"num_9"})]}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"输入频道数字（不带调谐器的型号会拒绝这些命令）"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"ok"})}),(0,r.jsxs)(s.td,{style:{textAlign:"left"},children:[(0,r.jsx)(s.code,{children:"enter"}),", ",(0,r.jsx)(s.code,{children:"select"})]}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"确认当前选择"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"pause"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"暂停播放"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"play"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"恢复播放"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"pow_off"})}),(0,r.jsxs)(s.td,{style:{textAlign:"left"},children:[(0,r.jsx)(s.code,{children:"off"}),", ",(0,r.jsx)(s.code,{children:"power_off"})]}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"关闭设备"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"pow_on"})}),(0,r.jsxs)(s.td,{style:{textAlign:"left"},children:[(0,r.jsx)(s.code,{children:"on"}),", ",(0,r.jsx)(s.code,{children:"power_on"})]}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"打开设备"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"pow_toggle"})}),(0,r.jsxs)(s.td,{style:{textAlign:"left"},children:[(0,r.jsx)(s.code,{children:"power"}),", ",(0,r.jsx)(s.code,{children:"power_toggle"}),", ",(0,r.jsx)(s.code,{children:"toggle_power"})]}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"切换电源状态"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"right"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"向右导航"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"seek_back"})}),(0,r.jsxs)(s.td,{style:{textAlign:"left"},children:[(0,r.jsx)(s.code,{children:"reverse"}),", ",(0,r.jsx)(s.code,{children:"rewind"})]}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"快退播放"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"seek_fwd"})}),(0,r.jsxs)(s.td,{style:{textAlign:"left"},children:[(0,r.jsx)(s.code,{children:"forward"}),", ",(0,r.jsx)(s.code,{children:"fast_forward"}),", ",(0,r.jsx)(s.code,{children:"ff"})]}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"快进播放"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"smartcast"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"打开 SmartCast 主屏幕"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"up"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"}}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"向上导航"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"vol_down"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"volume_down"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"减小音量"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"vol_up"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:(0,r.jsx)(s.code,{children:"volume_up"})}),(0,r.jsx)(s.td,{style:{textAlign:"left"},children:"增大音量"})]})]})]}),`
`,(0,r.jsxs)(s.h4,{id:"扬声器命令",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#扬声器命令",children:"#"}),"扬声器命令"]}),`
`,(0,r.jsx)(s.p,{children:"扬声器支持上述命令的一个子集："}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"input_next"}),", ",(0,r.jsx)(s.code,{children:"mute_off"}),", ",(0,r.jsx)(s.code,{children:"mute_on"}),", ",(0,r.jsx)(s.code,{children:"mute_toggle"}),", ",(0,r.jsx)(s.code,{children:"pause"}),", ",(0,r.jsx)(s.code,{children:"play"}),", ",(0,r.jsx)(s.code,{children:"pow_off"}),", ",(0,r.jsx)(s.code,{children:"pow_on"}),", ",(0,r.jsx)(s.code,{children:"pow_toggle"}),", ",(0,r.jsx)(s.code,{children:"vol_down"}),", ",(0,r.jsx)(s.code,{children:"vol_up"})]}),`
`,(0,r.jsxs)(s.p,{children:["映射到这些命令的别名（例如 ",(0,r.jsx)(s.code,{children:"mute"}),"、",(0,r.jsx)(s.code,{children:"volume_up"}),"、",(0,r.jsx)(s.code,{children:"on"}),"、",(0,r.jsx)(s.code,{children:"off"}),"）在扬声器上也有效。"]}),`
`,(0,r.jsxs)(s.h4,{id:"遥控命令示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控命令示例",children:"#"}),"遥控命令示例"]}),`
`,(0,r.jsx)(s.p,{children:"发送单个命令："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.send_command"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.vizio_smartcast"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  command"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"enter"})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"发送多个命令："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.send_command"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.vizio_smartcast"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  command"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"down"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"down"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"enter"})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"以一定延迟重复某个命令："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.send_command"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.vizio_smartcast"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  command"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"volume_up"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  num_repeats"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  delay_secs"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.4"})]})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"crave-便携式扬声器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#crave-便携式扬声器",children:"#"}),"Crave 便携式扬声器"]}),`
`,(0,r.jsx)(s.p,{children:"电池供电的 VIZIO Crave 便携式扬声器（Crave Go、Crave 360 和 Crave Pro）可作为扬声器获得支持。设置扬声器时，集成会自动检测它是否为 Crave 型号——无需额外配置。在此检测功能存在之前设置的扬声器将在集成下次加载时重新检查。"}),`
`,(0,r.jsx)(s.p,{children:"Crave 扬声器还提供两个诊断实体："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"电池"}),"：以百分比表示的当前电池电量。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"充电中"}),"：电池充电时处于开启状态。充满电的扬声器不再吸收电量并报告为关闭状态，因此请使用电池电量来判断是否已充满。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["在扬声器的电源关闭时，两者都显示为 ",(0,r.jsx)(s.code,{children:"unknown"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"vizio-smartcast-自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vizio-smartcast-自动化示例",children:"#"}),"VIZIO SmartCast 自动化示例"]}),`
`,(0,r.jsx)(s.p,{children:"以下是一个帮助您入门的示例。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(s.kbd,{children:"Cmd"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"自动化开始电影之夜",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化开始电影之夜",children:"#"}),"自动化：开始电影之夜"]}),`
`,(0,r.jsxs)(s.p,{children:["当您开始电影之夜时，此自动化会打开电视并启动一个应用。它由一个名为 ",(0,r.jsx)(s.strong,{children:"Movie night"})," 的开关型 辅助元素 触发，您需要在 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Settings > Devices & services > Helpers in your Home Assistant instance."})})," 下单独创建它。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：状态改变
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：Movie night（",(0,r.jsx)(s.code,{children:"input_boolean.movie_night"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"到"}),"：On"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：打开媒体播放器
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：VIZIO SmartCast（",(0,r.jsx)(s.code,{children:"media_player.vizio_smartcast"}),"）"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：选择媒体播放器源
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：VIZIO SmartCast（",(0,r.jsx)(s.code,{children:"media_player.vizio_smartcast"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"源"}),"：Netflix"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"启动电影之夜的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Movie night"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: input_boolean.movie_night"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: media_player.turn_on"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.vizio_smartcast"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: media_player.select_source"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.vizio_smartcast"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        source: Netflix"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"此集成使用本地 轮询：每 30 秒轮询一次设备的电源状态、音量、当前输入源和正在运行的应用。"}),`
`,(0,r.jsxs)(s.p,{children:["用于构建电视源列表的 SmartCast 应用目录每天从 VIZIO 的服务器获取一次。如果无法获取该目录，则使用 ",(0,r.jsx)(s.a,{href:"https://github.com/raman325/vizaio",rel:"noopener noreferrer",target:"_blank",children:"vizaio"})," 库中捆绑的副本作为后备。"]}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.h3,{id:"切换曲目",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#切换曲目",children:"#"}),"切换曲目"]}),`
`,(0,r.jsx)(s.p,{children:"切换曲目类似于切换频道。如果当前输入源不是普通电视，此命令可能不起作用。"}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"设置期间无法访问设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置期间无法访问设备",children:"#"}),"设置期间无法访问设备"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"确保设备已开机并与 Home Assistant 连接到同一网络。"}),`
`,(0,r.jsxs)(s.li,{children:["验证地址和端口。运行 ",(0,r.jsx)(s.code,{children:"vizaio discover"})," 会显示网络上每台设备的正确地址和端口。"]}),`
`,(0,r.jsx)(s.li,{children:"某些设备只有在开机时才会响应网络请求。在设置之前请先打开设备。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"无法打开设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法打开设备",children:"#"}),"无法打开设备"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您设备的 ",(0,r.jsx)(s.code,{children:"Power Mode"})," 设置为 ",(0,r.jsx)(s.code,{children:"Eco Mode"}),"，则设备在关机时不会监听网络流量，因此从 Home Assistant 打开它将无法工作。请将电源模式设置为 ",(0,r.jsx)(s.code,{children:"Quick Start"}),"，以便能够打开设备。"]}),`
`,(0,r.jsxs)(s.h3,{id:"设备的-ip-地址更改后变为不可用",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备的-ip-地址更改后变为不可用",children:"#"}),"设备的 IP 地址更改后变为不可用"]}),`
`,(0,r.jsx)(s.p,{children:"如果启用了 Zeroconf 发现功能，集成会在设备被重新发现时自动更新其地址。否则，为设备分配静态 IP 地址（通过路由器中的 DHCP 保留）可以防止地址更改。"}),`
`,(0,r.jsxs)(s.h3,{id:"配对失败",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配对失败",children:"#"}),"配对失败"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"确保 PIN 码的输入与电视上显示的完全一致，并且在配对过程中电视保持开机状态。"}),`
`,(0,r.jsx)(s.li,{children:"如果 PIN 码界面从未出现，请将电视断电重启并重新开始设置。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvizio.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"查找设备地址",text:"查找设备地址",depth:3},{id:"使用-vizaio-手动配对",text:"使用 `vizaio` 手动配对",depth:3},{id:"选项",text:"选项",depth:2},{id:"获取可包含或排除的有效应用列表",text:"获取可包含或排除的有效应用列表",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"媒体播放器",text:"媒体播放器",depth:3},{id:"获取应用配置",text:"获取应用配置",depth:4},{id:"遥控器",text:"遥控器",depth:3},{id:"电视命令",text:"电视命令",depth:4},{id:"扬声器命令",text:"扬声器命令",depth:4},{id:"遥控命令示例",text:"遥控命令示例",depth:4},{id:"动作列表",text:"动作列表",depth:2},{id:"crave-便携式扬声器",text:"Crave 便携式扬声器",depth:3},{id:"vizio-smartcast-自动化示例",text:"VIZIO SmartCast 自动化示例",depth:2},{id:"自动化开始电影之夜",text:"自动化：开始电影之夜",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"切换曲目",text:"切换曲目",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"设置期间无法访问设备",text:"设置期间无法访问设备",depth:3},{id:"无法打开设备",text:"无法打开设备",depth:3},{id:"设备的-ip-地址更改后变为不可用",text:"设备的 IP 地址更改后变为不可用",depth:3},{id:"配对失败",text:"配对失败",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"VIZIO SmartCast",headingTitle:"VIZIO SmartCast",frontmatter:{title:"VIZIO SmartCast",ha_release:.49,ha_domain:"vizio",ha_integration_type:"device",ha_category:["TV & streaming","Speakers & audio"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@raman325"],ha_platforms:["binary_sensor","diagnostics","media_player","remote","sensor"],description:"将 VIZIO SmartCast 电视和回音壁集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 VIZIO SmartCast 电视和回音壁集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);