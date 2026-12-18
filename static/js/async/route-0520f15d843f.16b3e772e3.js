"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ld"],{PCe(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function o(s){let e={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Netio"})," 集成 集成允许你控制和监控 ",(0,n.jsx)(e.a,{href:"https://www.netio-products.com/en/",rel:"noopener noreferrer",target:"_blank",children:"NETIO"})," 智能电源插座、插排和电源分配单元（PDU）。设备输出在 Home Assistant 中以 switch 实体的形式呈现。带计量功能的输出还会提供 传感器 实体。"]}),`
`,(0,n.jsx)(e.p,{children:"该集成通过 NETIO 机器对机器（M2M）API 的 JSON 版本在本地与设备通信，该 API 在所有当前的 NETIO 设备（如 PowerCable、PowerBox、PowerPDU 和 PowerDIN）以及较旧的 Netio4 系列上均可用。"}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(e.p,{children:"在设置集成之前，必须在设备上启用 JSON M2M API："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"打开 NETIO 设备的网页界面。"}),`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.strong,{children:"Settings"})," > ",(0,n.jsx)(e.strong,{children:"M2M API Protocols"})," > ",(0,n.jsx)(e.strong,{children:"JSON API"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["启用 JSON API 并创建一个具有",(0,n.jsx)(e.strong,{children:"读写"}),"权限的账户。"]}),`
`,(0,n.jsx)(e.li,{children:"记下该账户的用户名和密码；设置集成时需要用到它们。请注意，这些凭据与登录网页界面所用的凭据是分开的。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Netio device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=netio",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=netio",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Netio"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Host"})}),"：你的 NETIO 设备的主机名或 IP 地址。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Port"})}),"：设备上 JSON API 网络服务器的端口。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Username"})}),"：对 JSON API 具有读写权限的设备账户的用户名。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Password"})}),"：设备账户的密码。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Uses an SSL certificate"})}),"：使用 HTTPS 连接到设备。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Verify SSL certificate"})}),"：使用 HTTPS 时验证设备的 SSL 证书。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"提供的实体",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提供的实体",children:"#"}),"提供的实体"]}),`
`,(0,n.jsx)(e.p,{children:"该集成为设备的每个输出提供一个开关实体，允许你打开和关闭输出。实体以设备上配置的输出名称命名。"}),`
`,(0,n.jsx)(e.p,{children:"并非所有 NETIO 设备都提供计量功能：例如 PowerCable 2Px、PowerBOX 3Px 或 PowerPDU 4Px 等型号仅支持开关，不提供传感器实体，而且在某些设备上只有部分输出具有计量功能。"}),`
`,(0,n.jsxs)(e.p,{children:["对于具有计量功能的输出，该集成还会为瞬时负载、电流和功率因数以及电能计数器提供传感器实体。可用的测量项取决于设备型号和固件。例如，较旧的设备（如 PowerPDU 4C）仅提供可重置的 ",(0,n.jsx)(e.strong,{children:"energy"})," 计数器。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"energy"})," 传感器是可重置的计数器，而 ",(0,n.jsx)(e.strong,{children:"total energy"})," 传感器是不可重置的计数器。两者都测量所连接设备消耗的电能。你可以在",(0,n.jsxs)(e.a,{href:"/home-assistant/docs/energy/individual-devices/index.html",children:[(0,n.jsx)(e.strong,{children:"能源"}),"仪表盘"]}),"中将其中任一用作单个设备的用电量。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"reverse energy"})," 和 ",(0,n.jsx)(e.strong,{children:"total reverse energy"})," 传感器测量反向流动的电能。它们默认处于禁用状态。不要将它们用作单个设备的用电量。"]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(e.p,{children:"该集成每 30 秒轮询一次设备。"}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"之后可以在设备网页界面中删除该 JSON API 账户。"}),`
`,(0,n.jsxs)(e.h2,{id:"旧版-yaml-配置已弃用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#旧版-yaml-配置已弃用",children:"#"}),"旧版 YAML 配置（已弃用）"]}),`
`,(0,n.jsx)(e.p,{children:"此集成的先前版本使用基于 Telnet 的（KSHELL）M2M API，并通过 YAML 进行配置。此配置方法已被弃用，将在 Home Assistant 2027.3.0 中移除。请改为按照上述说明通过 UI 设置集成。"}),`
`,(0,n.jsx)(e.p,{children:"请注意，较旧的 Koukaam NETIO-230x 设备不提供 JSON API，仅通过已弃用的 YAML 配置提供支持。"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"已弃用的 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"switch"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" netio"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    host"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 192.168.1.43"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    username"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_USERNAME"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    password"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_PASSWORD"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    outlets"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"      1"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Free"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"      2"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" TV"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"      4"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Lamp"})]})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"host"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "你的 Netio 插座的 IP 地址，例如 `http://192.168.1.32`。"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"port"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 与开关通信的端口。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1234"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"username"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 你的插座的用户名。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" admin"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"password"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 你的插座的密码。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"outlets"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "所有插孔的列表。由编号和名称组成 [No.]: [Name]。"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:'要从 Netio 设备获取推送更新，可以在设备界面中添加以下 Lua 代码，作为由 "Netio" "System variables updated" 触发并使用 \'Always\' 计划的动作：'}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"lua",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"-- this will send socket and consumption status updates via CGI"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"-- to given address. Associate with 'System variables update' event"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"-- to get consumption updates when they show up"})}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"local"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" address"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'ha:8123'"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"local"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" path "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '/api/netio/<host>'"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"local"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" output "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {}"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"for"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" i "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"4"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" do"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" for"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" _, what "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"in"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" pairs"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"({"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'state'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'consumption'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"                        'cumulatedConsumption'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'consumptionStart'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}) "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"do"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    local"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" varname "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" string.format"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'output%d_%s'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", i, what)"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    table.insert"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(output,"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        varname"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:".."}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'='"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:".."}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"tostring"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(devices.system[varname]):"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"gsub"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'" "'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"|"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"))"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"end"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" end"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"local"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" qs "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" table.concat"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(output, "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'&'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"local"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" url "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" string.format"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'http://%s%s?%s'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", address, path, qs)"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"devices.system."}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"CustomCGI"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{url"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"url}"})]})]})})}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(o,{...s})}):o(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnetio.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"提供的实体",text:"提供的实体",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"旧版-yaml-配置已弃用",text:"旧版 YAML 配置（已弃用）",depth:2}],title:"Netio",headingTitle:"",frontmatter:{title:"Netio",ha_release:.24,ha_domain:"netio",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"device",ha_category:["Plugs & switches"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@agners"],ha_platforms:["sensor","switch"],description:"将 Netio 智能电源插座集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Netio 智能电源插座集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);