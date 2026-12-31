"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["l9"],{dG(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),d=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"denon-heos",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#denon-heos",children:"#"}),"Denon HEOS"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Denon HEOS"})," 集成 用于将 ",(0,n.jsx)(s.a,{href:"https://www.denon.com/en-gb/category/heos/",rel:"noopener noreferrer",target:"_blank",children:"HEOS"})," 系统连接到 Home Assistant。HEOS 是一个无线音频生态系统，允许你将音乐流式传输到来自 ",(0,n.jsx)(s.a,{href:"https://www.denon.com/en-us/category/heos/",rel:"noopener noreferrer",target:"_blank",children:"Denon"})," 和 ",(0,n.jsx)(s.a,{href:"https://www.marantz.com/en/world-of-marantz/heos-built-in.html",rel:"noopener noreferrer",target:"_blank",children:"Marantz"})," 的 HEOS Built-in 产品。"]}),`
`,(0,n.jsx)(s.p,{children:"添加此集成以自动化支持 HEOS 的产品的播放和分组配置。例如，当场景被激活时，设置音量并在你的功放上播放特定的播放列表。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["为每个支持 HEOS 的产品（包括音箱、功放和接收机（Denon 和 Marantz））提供",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/media_player.html",children:"媒体播放器"})," 实体"]}),`
`,(0,n.jsx)(s.li,{children:"查看当前正在播放的媒体"}),`
`,(0,n.jsx)(s.li,{children:"控制播放模式（例如播放/暂停）、音量、静音和随机播放"}),`
`,(0,n.jsx)(s.li,{children:"播放 HEOS 收藏夹、播放列表、快速选择和 URL"}),`
`,(0,n.jsxs)(s.li,{children:["将音源设置为物理输入（例如 ",(0,n.jsx)(s.code,{children:"AUX1"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["浏览 HEOS 音乐服务（例如 ",(0,n.jsx)(s.strong,{children:"Tidal"}),"）和音源（例如 ",(0,n.jsx)(s.strong,{children:"收藏夹"}),"）"]}),`
`,(0,n.jsx)(s.li,{children:"对 HEOS 设备进行分组和取消分组"}),`
`,(0,n.jsx)(s.li,{children:"清除播放列表"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["一台或多台",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/heos.html#supported-devices",children:"支持 HEOS 的产品"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["可选：一个 ",(0,n.jsx)(s.a,{href:"https://support.denon.com/app/answers/detail/a_id/17041",rel:"noopener noreferrer",target:"_blank",children:"HEOS 账户"}),"，用于访问音乐服务、播放列表和收藏夹。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Denon HEOS hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=heos",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=heos",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Denon HEOS"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(d.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
集成的一个实例会将 HEOS 系统中的所有设备添加到 Home Assistant。通过发现功能设置时，它会自动选择最佳的 host。如果配置的主机离线，集成将自动重新连接并故障转移到 HEOS 系统中的其他主机。`})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Host"})}),'：你的支持 HEOS 的产品的主机名或 IP 地址（例如 "192.168.1.2"）。如果你有多个设备，请输入一个通过有线连接到局域网且始终通电的主机。']}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,n.jsx)(s.p,{children:"该集成提供以下配置选项。通过输入你的 HEOS 账户登录信息，集成将能够访问流媒体服务、播放列表、收藏夹和其他功能。当凭据被输入或更新时，集成将验证并登录你的 HEOS 账户，并在凭据保持有效期间确保 HEOS 系统保持登录状态。清除凭据将使 HEOS 系统退出你的账户。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["转到 ",(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Denon HEOS"}),"。选择 ",(0,n.jsx)(s.strong,{children:"Configure"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"输入或清除你的 HEOS 账户凭据。"}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Submit"})," 以保存选项。"]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Username"})}),"：你的 HEOS 账户的用户名或电子邮件地址。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Password"})}),"：你的 HEOS 账户的密码。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"重新配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,n.jsx)(s.p,{children:"设置完成后，可以通过重新配置集成来更改用于访问 HEOS 系统的主机名或 IP 地址。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["转到 ",(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Denon HEOS"}),"。点击三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,n.jsx)(s.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["输入新的",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/heos/index.html#host",children:"主机名或 IP 地址"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"点击 Submit 以完成重新配置。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除",children:"#"}),"移除"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需额外的步骤。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["转到 ",(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Denon HEOS"}),"。点击三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,n.jsx)(s.strong,{children:"Delete"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["除了标准的",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/media_player/index.html#actions",children:"媒体播放器动作"}),"之外，HEOS 集成还提供了控制分组音量和管理播放器队列的动作。"]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsxs)(s.h3,{id:"播放媒体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放媒体",children:"#"}),"播放媒体"]}),`
`,(0,n.jsxs)(s.h4,{id:"播放收藏项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放收藏项",children:"#"}),"播放收藏项"]}),`
`,(0,n.jsxs)(s.p,{children:["你可以使用 ",(0,n.jsx)(s.code,{children:"media_player.play_media"})," 动作按编号或名称播放 HEOS 收藏项。示例动作数据负载："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.office"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "favorite"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1"'})]})]})})}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"数据属性"}),(0,n.jsx)(s.th,{children:"可选"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"entity_id"})}),(0,n.jsx)(s.td,{children:"yes"}),(0,n.jsxs)(s.td,{children:["播放器的 ",(0,n.jsx)(s.code,{children:"entity_id"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"media_content_type"})}),(0,n.jsx)(s.td,{children:"no"}),(0,n.jsxs)(s.td,{children:["设置为值 ",(0,n.jsx)(s.code,{children:"favorite"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"media_content_id"})}),(0,n.jsx)(s.td,{children:"no"}),(0,n.jsxs)(s.td,{children:["HEOS 收藏项的编号（例如 ",(0,n.jsx)(s.code,{children:"1"}),"）或名称（例如 ",(0,n.jsx)(s.code,{children:"Thumbprint Radio"}),"）"]})]})]})]}),`
`,(0,n.jsxs)(s.h4,{id:"播放播放列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放播放列表",children:"#"}),"播放播放列表"]}),`
`,(0,n.jsxs)(s.p,{children:["你可以使用 ",(0,n.jsx)(s.code,{children:"media_player.play_media"})," 动作播放 HEOS 播放列表。示例动作数据负载："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.office"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "playlist"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Awesome Music"'})]})]})})}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"数据属性"}),(0,n.jsx)(s.th,{children:"可选"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"entity_id"})}),(0,n.jsx)(s.td,{children:"yes"}),(0,n.jsxs)(s.td,{children:["播放器的 ",(0,n.jsx)(s.code,{children:"entity_id"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"media_content_type"})}),(0,n.jsx)(s.td,{children:"no"}),(0,n.jsxs)(s.td,{children:["设置为值 ",(0,n.jsx)(s.code,{children:"playlist"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"media_content_id"})}),(0,n.jsx)(s.td,{children:"no"}),(0,n.jsx)(s.td,{children:"HEOS 播放列表的名称"})]})]})]}),`
`,(0,n.jsxs)(s.h4,{id:"播放快速选择",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放快速选择",children:"#"}),"播放快速选择"]}),`
`,(0,n.jsxs)(s.p,{children:["你可以使用 ",(0,n.jsx)(s.code,{children:"media_player.play_media"})," 动作按编号或名称播放 HEOS 快速选择。示例动作数据负载："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.office"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "quick_select"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  media_content_id"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1"'})]})]})})}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"数据属性"}),(0,n.jsx)(s.th,{children:"可选"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"entity_id"})}),(0,n.jsx)(s.td,{children:"yes"}),(0,n.jsxs)(s.td,{children:["播放器的 ",(0,n.jsx)(s.code,{children:"entity_id"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"media_content_type"})}),(0,n.jsx)(s.td,{children:"no"}),(0,n.jsxs)(s.td,{children:["设置为值 ",(0,n.jsx)(s.code,{children:"quick_select"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"media_content_id"})}),(0,n.jsx)(s.td,{children:"no"}),(0,n.jsxs)(s.td,{children:["快速选择编号（例如 ",(0,n.jsx)(s.code,{children:"1"}),"）或名称（例如 ",(0,n.jsx)(s.code,{children:"Quick Select 1"}),"）"]})]})]})]}),`
`,(0,n.jsxs)(s.h4,{id:"播放-url",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放-url",children:"#"}),"播放 URL"]}),`
`,(0,n.jsxs)(s.p,{children:["你可以使用 ",(0,n.jsx)(s.code,{children:"media_player.play_media"})," 动作通过 HEOS 媒体播放器播放 URL。HEOS 播放器必须能够访问该 URL。"]}),`
`,(0,n.jsx)(d.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
由于 HEOS 固件的限制，URL（`,(0,n.jsx)(s.code,{children:"media_content_type"}),"）必须不超过 255 个字符。"]})}),`
`,(0,n.jsx)(s.p,{children:"示例动作数据负载："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.office"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "url"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://path.to/stream.mp3"'})]})]})})}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"数据属性"}),(0,n.jsx)(s.th,{children:"可选"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"entity_id"})}),(0,n.jsx)(s.td,{children:"yes"}),(0,n.jsxs)(s.td,{children:["用于播放 URL 的播放器的 ",(0,n.jsx)(s.code,{children:"entity_id"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"media_content_type"})}),(0,n.jsx)(s.td,{children:"no"}),(0,n.jsxs)(s.td,{children:["设置为值 ",(0,n.jsx)(s.code,{children:"url"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"media_content_id"})}),(0,n.jsx)(s.td,{children:"no"}),(0,n.jsx)(s.td,{children:"流媒体的完整 URL（最多 255 个字符）"})]})]})]}),`
`,(0,n.jsxs)(s.h4,{id:"播放队列项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放队列项",children:"#"}),"播放队列项"]}),`
`,(0,n.jsxs)(s.p,{children:["你可以使用 ",(0,n.jsx)(s.code,{children:"media_player.play_media"})," 动作播放/跳转到播放器队列中的某个项目。将 ",(0,n.jsx)(s.code,{children:"media_content_type"})," 设置为 ",(0,n.jsx)(s.code,{children:"queue"}),"，并将 ",(0,n.jsx)(s.code,{children:"media_content_id"})," 设置为播放队列中某个项目的索引（从 1 开始）。可以使用 ",(0,n.jsx)(s.code,{children:"heos.get_queue"})," 动作枚举播放队列。示例动作数据负载："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.office"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "queue"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1"'})]})]})})}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"数据属性"}),(0,n.jsx)(s.th,{children:"可选"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"entity_id"})}),(0,n.jsx)(s.td,{children:"yes"}),(0,n.jsxs)(s.td,{children:["播放器的 ",(0,n.jsx)(s.code,{children:"entity_id"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"media_content_type"})}),(0,n.jsx)(s.td,{children:"no"}),(0,n.jsxs)(s.td,{children:["设置为值 ",(0,n.jsx)(s.code,{children:"queue"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"media_content_id"})}),(0,n.jsx)(s.td,{children:"no"}),(0,n.jsxs)(s.td,{children:["队列索引（例如 ",(0,n.jsx)(s.code,{children:"1"}),"）"]})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"播放器分组",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放器分组",children:"#"}),"播放器分组"]}),`
`,(0,n.jsxs)(s.h4,{id:"join",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#join",children:"#"}),"Join"]}),`
`,(0,n.jsxs)(s.p,{children:["要将 HEOS 媒体播放器组合在一起以进行同步播放，请使用 ",(0,n.jsx)(s.code,{children:"media_player.join"})," 动作。"]}),`
`,(0,n.jsx)(d.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
所有 `,(0,n.jsx)(s.code,{children:"group_members"})," 都必须是 HEOS 媒体播放器。"]})}),`
`,(0,n.jsxs)(s.p,{children:["下面的示例动作数据负载将把 ",(0,n.jsx)(s.code,{children:"media_player.office"})," 的播放扩展到 ",(0,n.jsx)(s.code,{children:"media_player.kitchen"})," 和 ",(0,n.jsx)(s.code,{children:"media_player.bathroom"})," 播放器："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.join"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.office"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  group_members"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"media_player.kitchen"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"media_player.bathroom"})]})]})})}),`




















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"数据属性"}),(0,n.jsx)(s.th,{children:"可选"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"entity_id"})}),(0,n.jsx)(s.td,{children:"yes"}),(0,n.jsxs)(s.td,{children:["其播放将被扩展到 ",(0,n.jsx)(s.code,{children:"group_members"})," 中指定的播放器的媒体播放器实体。"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"group_members"})}),(0,n.jsx)(s.td,{children:"no"}),(0,n.jsxs)(s.td,{children:["将与来自 ",(0,n.jsx)(s.code,{children:"entity_id"})," 的播放同步的播放器实体。"]})]})]})]}),`
`,(0,n.jsxs)(s.h4,{id:"unjoin",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unjoin",children:"#"}),"Unjoin"]}),`
`,(0,n.jsxs)(s.p,{children:["要将 HEOS 播放器从分组中移除，请使用 ",(0,n.jsx)(s.code,{children:"media_player.unjoin"})," 动作。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.unjoin"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.office"})]})]})})}),`















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"数据属性"}),(0,n.jsx)(s.th,{children:"可选"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsx)(s.tbody,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"entity_id"})}),(0,n.jsx)(s.td,{children:"yes"}),(0,n.jsx)(s.td,{children:"将此媒体播放器从任何播放器分组中移除。"})]})})]}),`
`,(0,n.jsx)(d.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
如果 HEOS 设备无法处理动作，动作可能会失败。例如，当队列为空时尝试调用 `,(0,n.jsx)(s.code,{children:"media_player.clear_playlist"})," 将导致错误。为防止这种情况中断脚本或自动化，请在动作调用中设置 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/building-blocks/index.html#continuing-on-error",children:(0,n.jsx)(s.code,{children:"continue_on_error: true"})}),"。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"Denon 和 Marantz 目前没有发布支持 HEOS 的设备清单，但自 2013 年以来，许多接收机和 hi-fi 产品开始包含 HEOS。请查询你的产品型号以确认是否支持："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Denon ",(0,n.jsx)(s.a,{href:"https://www.denon.com/en-us/online-manuals.html",rel:"noopener noreferrer",target:"_blank",children:"在线手册"}),"和",(0,n.jsx)(s.a,{href:"https://www.denon.com/en-us/support/product-archive/",rel:"noopener noreferrer",target:"_blank",children:"产品存档"})]}),`
`,(0,n.jsxs)(s.li,{children:["Marantz ",(0,n.jsx)(s.a,{href:"https://www.marantz.com/en-us/support/online-manuals.html",rel:"noopener noreferrer",target:"_blank",children:"在线手册"}),"和",(0,n.jsx)(s.a,{href:"https://www.marantz.com/en-us/category/archive/",rel:"noopener noreferrer",target:"_blank",children:"产品存档"})]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"不支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"2013 年之前的 Denon 和 Marantz 产品以及非网络连接的产品（例如黑胶唱机和某些 CD 播放器）不支持 HEOS。"}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"当数据和实体状态实时变化时，HEOS 会通过本地网络将数据推送到 Home Assistant。"}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["AVR 接收机功能（例如区域选择/控制和电源开/关）无法通过此集成进行控制。请使用",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/universal/index.html#denon-avr--heos",children:"通用媒体播放器"}),"将 AVR 接收机功能与此集成结合使用。"]}),`
`,(0,n.jsx)(s.li,{children:"不支持 TTS。"}),`
`,(0,n.jsxs)(s.li,{children:["由于 HEOS 固件的限制，",(0,n.jsx)(s.code,{children:"play_media"})," 动作中可使用的 URL 的最大长度为 255 个字符。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"日志和诊断",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日志和诊断",children:"#"}),"日志和诊断"]}),`
`,(0,n.jsxs)(s.p,{children:["HEOS 集成支持 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"Home Assistant 调试日志和诊断"}),"。诊断信息在集成条目级别和设备级别均可用。"]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"缺少收藏夹",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#缺少收藏夹",children:"#"}),"缺少收藏夹"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状the-heos-system-is-not-logged-in-enter-credentials-in-the-integration-options-to-access-favorites-and-streaming-services",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状the-heos-system-is-not-logged-in-enter-credentials-in-the-integration-options-to-access-favorites-and-streaming-services",children:"#"}),'症状："The HEOS System is not logged in: Enter credentials in the integration options to access favorites and streaming services"']}),`
`,(0,n.jsxs)(s.p,{children:["上述消息在集成启动期间被记录，并且集成的 media_player 实体的 ",(0,n.jsx)(s.code,{children:"source_list"})," 属性为空。尝试为 ",(0,n.jsx)(s.code,{children:"favorite"})," 和 ",(0,n.jsx)(s.code,{children:"playlist"})," 调用 ",(0,n.jsx)(s.code,{children:"media_player.play_media"})," 动作将会失败。集成的其他功能不受影响。"]}),`
`,(0,n.jsxs)(s.h5,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"要访问收藏夹、播放列表和流媒体服务等功能，HEOS 系统必须登录到你的 HEOS 账户。当配置选项中未输入凭据且 HEOS 系统处于未登录状态时，会发生这种情况。"}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你想访问播放列表、收藏夹和流媒体服务，请在",(0,n.jsx)(s.a,{href:"#configuration-options",children:"配置选项"}),"中输入你的 HEOS 账户凭据；否则，可以忽略记录的警告。如果输入了凭据，集成将确保在凭据保持有效期间 HEOS 系统保持登录状态。"]}),`
`,(0,n.jsxs)(s.h3,{id:"提交配置选项时出错",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提交配置选项时出错",children:"#"}),"提交配置选项时出错"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状invalid-authentication",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状invalid-authentication",children:"#"}),'症状："Invalid authentication"']}),`
`,(0,n.jsxs)(s.h5,{id:"描述-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["集成无法使用提供的凭据登录 HEOS 系统。一条信息性日志消息包含具体原因，例如：",(0,n.jsx)(s.code,{children:"User not found (10)"})," 或 ",(0,n.jsx)(s.code,{children:"Invalid credentials (6)"}),"。"]}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"通过登录 HEOS 移动应用来验证你的凭据，然后在配置选项中重新输入你的凭据并再次尝试提交。"}),`
`,(0,n.jsxs)(s.h4,{id:"症状unexpected-error",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状unexpected-error",children:"#"}),'症状："Unexpected error"']}),`
`,(0,n.jsxs)(s.h5,{id:"描述-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"登录或登出你的 HEOS 账户时发生了意外错误。一条错误级别的日志消息包含错误信息。"}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"对集成所连接的主机进行断电重启，然后重试。如果问题仍然存在，请提交 issue 并附上错误信息。"})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fheos.md"]={toc:[{id:"支持的功能",text:"支持的功能",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"移除",text:"移除",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"示例",text:"示例",depth:2},{id:"播放媒体",text:"播放媒体",depth:3},{id:"播放收藏项",text:"播放收藏项",depth:4},{id:"播放播放列表",text:"播放播放列表",depth:4},{id:"播放快速选择",text:"播放快速选择",depth:4},{id:"播放-url",text:"播放 URL",depth:4},{id:"播放队列项",text:"播放队列项",depth:4},{id:"播放器分组",text:"播放器分组",depth:3},{id:"join",text:"Join",depth:4},{id:"unjoin",text:"Unjoin",depth:4},{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"日志和诊断",text:"日志和诊断",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"缺少收藏夹",text:"缺少收藏夹",depth:3},{id:"症状the-heos-system-is-not-logged-in-enter-credentials-in-the-integration-options-to-access-favorites-and-streaming-services",text:'症状："The HEOS System is not logged in: Enter credentials in the integration options to access favorites and streaming services"',depth:4},{id:"提交配置选项时出错",text:"提交配置选项时出错",depth:3},{id:"症状invalid-authentication",text:'症状："Invalid authentication"',depth:4},{id:"症状unexpected-error",text:'症状："Unexpected error"',depth:4}],title:"Denon HEOS",headingTitle:"Denon HEOS",frontmatter:{title:"Denon HEOS",ha_release:.92,ha_domain:"heos",ha_integration_type:"hub",ha_category:["Speakers & audio"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@andrewsayre"],ha_platforms:["diagnostics","media_player"],description:"将 Denon HEOS 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Denon HEOS 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);