"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["uti"],{u3L(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function h(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",section:"section",span:"span",strong:"strong",summary:"summary",sup:"sup",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"bosch-alarm",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bosch-alarm",children:"#"}),"Bosch Alarm"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Bosch Alarm Panel"})," 集成 允许您将 ",(0,i.jsx)(s.a,{href:"https://www.boschsecurity.com",rel:"noopener noreferrer",target:"_blank",children:"Bosch Alarm Panel"})," 连接到 Home Assistant，以控制和监控您的 Bosch 报警主机。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Bosch Alarm device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=bosch_alarm",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=bosch_alarm",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Bosch Alarm"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Host"})}),"：您报警主机的 IP 地址。您可以在路由器中找到它，或在 A-Link Plus / RPS 中找到。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Port"})}),"：您的报警主机使用的端口。通常为 7700，除非在配置报警主机时进行了更改。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Password"})}),"：为您的报警主机设置的自动化密码。可以在 A-Link Plus 或 RPS 中找到。由 AMAX、B 和 G 系列报警主机使用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"User code"})}),"：此集成与报警主机通信时所使用的用户码。通常就是您通过键盘布防或撤防报警主机时使用的码。由 Solution 系列报警主机使用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Installer code"})}),"：您的报警主机的安装员码。可以在 A-Link Plus 中找到。由 AMAX 系列报警主机使用。"]}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsxs)(s.p,{children:[`
由于 `,(0,i.jsx)(s.em,{children:"Mode 2"})," 自动化用户拥有“超级用户”权限，它会绕过常规配置的报警密码：通过集成进行布防/撤防时，",(0,i.jsx)(s.em,{children:"不会"})," 提示您输入 ",(0,i.jsx)(s.em,{children:"User"})," 码。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:"Solution 2000/3000/4000"})}),`
`,(0,i.jsxs)(s.li,{children:["B 系列：",(0,i.jsx)(s.em,{children:"B3512/B4512/B5512/B6512"})]}),`
`,(0,i.jsxs)(s.li,{children:["G 系列：",(0,i.jsx)(s.em,{children:"B8512G/B9512G"})]}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:"AMAX 2100/3000/4000"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"D7412GV4/D9412GV4"})," ",(0,i.jsx)(s.sup,{children:(0,i.jsx)(s.a,{href:"#user-content-fn-1",id:"user-content-fnref-1","data-footnote-ref":"","aria-describedby":"footnote-label",children:"1"})})]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"提供的实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提供的实体",children:"#"}),"提供的实体"]}),`
`,(0,i.jsx)(s.p,{children:"提供以下 实体："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#alarm-control-panel",children:"Alarm Control Panel"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#binary-sensor",children:"Binary Sensor"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#sensor",children:"Sensor"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#switch",children:"Switch"})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"alarm-control-panel",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#alarm-control-panel",children:"#"}),"Alarm Control Panel"]}),`
`,(0,i.jsxs)(s.p,{children:[`此集成为每个已配置的区域添加一个 Alarm Control Panel 设备，可以发出布防/撤防命令。
该实体报告状态，例如 `,(0,i.jsx)(s.em,{children:"disarmed"}),"（已撤防）或 ",(0,i.jsx)(s.em,{children:"armed_away"}),"（外出布防）。"]}),`
`,(0,i.jsxs)(s.h3,{id:"binary-sensor",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#binary-sensor",children:"#"}),"Binary Sensor"]}),`
`,(0,i.jsx)(s.p,{children:"为报警主机上配置的每个防区添加一个二进制传感器。"}),`
`,(0,i.jsx)(s.p,{children:"为每个区域添加两个二进制传感器，用于指示其是否可以外出布防或在家布防。"}),`
`,(0,i.jsxs)(s.h3,{id:"sensor",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensor",children:"#"}),"Sensor"]}),`
`,(0,i.jsx)(s.p,{children:"为每个区域提供一个传感器，列出当前处于故障状态的防区数量。"}),`
`,(0,i.jsx)(s.p,{children:"为以下每种报警类型提供一个传感器，显示该报警的健康状况："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"火警"}),`
`,(0,i.jsx)(s.li,{children:"燃气"}),`
`,(0,i.jsx)(s.li,{children:"入侵"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"传感器的状态可以是以下之一："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"无问题"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"故障（Trouble）"}),`
`,(0,i.jsx)(s.p,{children:"这些信号表示系统内部出现故障或失效。这些信号通常指向某些问题，如果不加以解决，可能导致整个系统失效。例如，断线或烟雾探测器故障可能会触发故障信号。这些信号通常需要及时处理，以确保系统继续按预期工作。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"监管（Supervisory）"}),`
`,(0,i.jsx)(s.p,{children:"这些信号与需要关注但不会立即失效的系统组件有关。它们通常不紧急，表示系统中的某些部分需要维护或运行欠佳。这些信号可能包括已关闭的阀门或停用的灭火器。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"报警"}),`
`,(0,i.jsx)(s.p,{children:"报警当前已触发。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"switch",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switch",children:"#"}),"Switch"]}),`
`,(0,i.jsxs)(s.p,{children:["为报警主机上配置的每个输出添加一个开关。请注意，对于某些报警主机，只有类型设置为 ",(0,i.jsx)(s.strong,{children:"remote output"})," 的输出才能通过 ",(0,i.jsx)(s.em,{children:"Mode 2"})," API 进行控制。"]}),`
`,(0,i.jsx)(s.p,{children:"每扇门添加三个开关，用于锁门、设防或临时解锁。"}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"身份验证",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#身份验证",children:"#"}),"身份验证"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.em,{children:"Mode 2"})," API 的主要身份验证方式是 ",(0,i.jsx)(s.em,{children:"Automation"})," 密码。它长度至少为 10 个字符，并且与 ",(0,i.jsx)(s.em,{children:"User"}),` 码不同——后者是用于布防/撤防报警主机的较短数字密码。
集成会提示输入所需的密码，具体取决于报警主机的类型。`]}),`

























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"报警主机"}),(0,i.jsx)(s.th,{children:"码"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Solution"}),(0,i.jsxs)(s.td,{children:["User ",(0,i.jsx)(s.sup,{children:(0,i.jsx)(s.a,{href:"#user-content-fn-2",id:"user-content-fnref-2","data-footnote-ref":"","aria-describedby":"footnote-label",children:"2"})})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"B 系列"}),(0,i.jsx)(s.td,{children:"Automation"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"G 系列"}),(0,i.jsx)(s.td,{children:"Automation"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"AMAX"}),(0,i.jsx)(s.td,{children:"两者"})]})]})]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsxs)(s.p,{children:[`
由于 `,(0,i.jsx)(s.em,{children:"Mode 2"})," 自动化用户拥有“超级用户”权限，它会绕过常规配置的报警密码：通过集成进行布防/撤防时，",(0,i.jsx)(s.em,{children:"不会"})," 提示您输入 ",(0,i.jsx)(s.em,{children:"User"})," 码。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Bosch Alarm"}),` 集成 每 30 秒从设备获取一次数据。
较新的设备和固件版本支持推送数据，而无需依赖 轮询。
在启动时，集成会检查您的报警主机是否支持推送数据更新，如果不支持，则回退到 轮询。`]}),`
`,(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(s.h3,{id:"走进房间时打开灯光",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#走进房间时打开灯光",children:"#"}),"走进房间时打开灯光"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Turn on light when walking into room"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"binary_sensor.bosch_solution_3000_bedroom"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        to"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_on"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.bedroom_light"})]}),`
`,(0,i.jsx)(s.span,{className:"line"})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"重新配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,i.jsx)(s.p,{children:"此集成支持重新配置，因此可以在配置完成后更改 IP 地址等配置。"}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"bosch-solution-200030004000-报警主机的问题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bosch-solution-200030004000-报警主机的问题",children:"#"}),"Bosch Solution 2000/3000/4000 报警主机的问题"]}),`
`,(0,i.jsx)(s.p,{children:`我们发现某些报警主机上的配置与集成不兼容。
发生这种情况时，即使凭据正确，您在与报警主机通信时也会收到连接错误。
如果您在重启报警主机后仍然遇到连接错误，则说明您的配置存在问题。
解决此问题的最简单方法是按照下面概述的完整重置和恢复流程操作。`}),`
`,(0,i.jsxs)(s.h4,{id:"重置配置并恢复集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重置配置并恢复集成",children:"#"}),"重置配置并恢复集成"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`更新固件（推荐）。
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"从 Bosch Security 网站下载并安装适用于控制面板和 IP 模块的最新固件。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`备份现有配置。
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"通过 A-Link Plus 连接到报警主机。"}),`
`,(0,i.jsx)(s.li,{children:"执行报警主机配置的上传。"}),`
`,(0,i.jsx)(s.li,{children:"将配置保存到您的计算机。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`将控制面板恢复出厂设置。
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"按下报警主机上的默认/重置按钮。"}),`
`,(0,i.jsx)(s.li,{children:"使用安装员码 1234。"}),`
`,(0,i.jsxs)(s.li,{children:[`设置：
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"Location 0081 = 3（启用 IP 模块模式）"}),`
`,(0,i.jsx)(s.li,{children:"Location 4456 = 4（启用 RSC+ 通信）"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["使用主码 ",(0,i.jsx)(s.code,{children:"25806#"})," 设置日期和时间。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`首次 Home Assistant 测试。
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"重置报警主机后等待 2 到 5 分钟。"}),`
`,(0,i.jsx)(s.li,{children:"使用报警主机的 IP 地址在面板上设置集成。"}),`
`,(0,i.jsx)(s.li,{children:"Home Assistant 应使用默认配置连接并显示报警主机状态。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`恢复您的原始配置。
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"使用 A-Link Plus 重新连接到报警主机。"}),`
`,(0,i.jsx)(s.li,{children:"修改防区、输出和用户码以匹配原始设置。"}),`
`,(0,i.jsx)(s.li,{children:"保存并将更新后的配置下载到报警主机。"}),`
`,(0,i.jsx)(s.li,{children:"等待 2 到 5 分钟。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`重新连接到 Home Assistant。
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"打开 Home Assistant。"}),`
`,(0,i.jsx)(s.li,{children:"集成现在应检测到更新后的配置。"}),`
`,(0,i.jsx)(s.li,{children:"所有相关实体（防区、分区、输出）应自动出现。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"重启报警主机的网络堆栈",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启报警主机的网络堆栈",children:"#"}),"重启报警主机的网络堆栈"]}),`
`,(0,i.jsxs)(s.p,{children:["我们发现 Solution 报警主机存在一个缺陷，可能会进入网络模块停止让我们使用 ",(0,i.jsx)(s.em,{children:"Mode 2"}),` API 的状态。
如果您的配置信息正确，但仍然无法连接到报警主机，那么您很可能遇到了此缺陷。
可以通过重启网络模块来解决，具体步骤如下。`]}),`
`,(0,i.jsxs)(s.h5,{id:"重置网络模块-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重置网络模块-1",children:"#"}),"重置网络模块 1"]}),`
`,(0,i.jsxs)(s.p,{children:["使用键盘，输入您的主码，然后依次按 ",(0,i.jsx)(s.code,{children:"[9][4][1]"})," 和 ",(0,i.jsx)(s.code,{children:"[#]"})," 键。"]}),`
`,(0,i.jsxs)(s.h5,{id:"重置网络模块-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重置网络模块-2",children:"#"}),"重置网络模块 2"]}),`
`,(0,i.jsxs)(s.p,{children:["使用键盘，输入您的主码，然后依次按 ",(0,i.jsx)(s.code,{children:"[9][4][2]"})," 和 ",(0,i.jsx)(s.code,{children:"[#]"})," 键。"]}),`
`,(0,i.jsxs)(s.h3,{id:"bosch-bg-系列b3512b4512b5512b8512b9512的问题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bosch-bg-系列b3512b4512b5512b8512b9512的问题",children:"#"}),"Bosch B/G 系列（B3512/B4512/B5512/B8512/B9512）的问题"]}),`
`,(0,i.jsx)(s.p,{children:"可以使用以下流程正确配置报警主机，使其与集成配合工作。"}),`
`,(0,i.jsxs)(s.h4,{id:"报警主机配置流程",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报警主机配置流程",children:"#"}),"报警主机配置流程"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`更新固件（推荐）。
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"使用 RPS 将控制面板和 B426（如使用 IP 模块）更新到最新固件。"}),`
`,(0,i.jsx)(s.li,{children:"从 Bosch Security 网站下载固件。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`设置 IP 地址。
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"使用 RPS 或通过键盘配置报警主机的 IP 设置。"}),`
`,(0,i.jsx)(s.li,{children:"初始设置使用 DHCP（可选），或分配静态 IP。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`配置自动化设备。
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`在 RPS 中：
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["将 ",(0,i.jsx)(s.strong,{children:"Automation Device"})," 设置为 ",(0,i.jsx)(s.strong,{children:"Mode 2"}),"（Bosch 标准协议）。"]}),`
`,(0,i.jsx)(s.li,{children:"设置您的自动化密码（用于 Home Assistant 身份验证）。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`等待更改生效。
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"等待 2 到 5 分钟，让报警主机重启并应用设置。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`连接到 Home Assistant。
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"使用报警主机的 IP 地址设置集成。"}),`
`,(0,i.jsx)(s.li,{children:"在 Home Assistant 配置中输入自动化密码。"}),`
`,(0,i.jsx)(s.li,{children:"Home Assistant 应连接并显示报警主机状态、防区和分区。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"tls-问题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tls-问题",children:"#"}),"TLS 问题"]}),`
`,(0,i.jsx)(s.p,{children:"这些报警主机的某些较旧固件使用 Home Assistant 不再信任的过期证书。如果您在连接时遇到问题并在日志中看到 TLS 错误，请更新报警主机上的固件。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"该集成不允许您配置报警主机；您可以通过报警主机的配置工具来进行配置。"}),`
`,(0,i.jsx)(s.li,{children:"Solution / AMAX 系列报警主机的某些较旧固件版本一次仅支持单个连接。如果您在这些报警主机上同时使用云连接和该集成，报警主机的网络堆栈可能会锁死，集成将停止工作。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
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
`]}),`
`,(0,i.jsxs)(s.section,{"data-footnotes":"",className:"footnotes",children:[(0,i.jsxs)(s.h2,{className:"sr-only",id:"footnote-label",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#footnote-label",children:"#"}),"Footnotes"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{id:"user-content-fn-1",children:[`
`,(0,i.jsxs)(s.p,{children:["固件 2.0+ ",(0,i.jsx)(s.a,{href:"#user-content-fnref-1","data-footnote-backref":"","aria-label":"Back to reference 1",className:"data-footnote-backref",children:"↩"})]}),`
`]}),`
`,(0,i.jsxs)(s.li,{id:"user-content-fn-2",children:[`
`,(0,i.jsxs)(s.p,{children:["如果您希望与历史事件交互，该用户需要拥有“主码功能”权限。 ",(0,i.jsx)(s.a,{href:"#user-content-fnref-2","data-footnote-backref":"","aria-label":"Back to reference 2",className:"data-footnote-backref",children:"↩"})]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(h,{...e})}):h(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fbosch_alarm.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"提供的实体",text:"提供的实体",depth:2},{id:"alarm-control-panel",text:"Alarm Control Panel",depth:3},{id:"binary-sensor",text:"Binary Sensor",depth:3},{id:"sensor",text:"Sensor",depth:3},{id:"switch",text:"Switch",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"身份验证",text:"身份验证",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"示例",text:"示例",depth:2},{id:"走进房间时打开灯光",text:"走进房间时打开灯光",depth:3},{id:"重新配置",text:"重新配置",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"bosch-solution-200030004000-报警主机的问题",text:"Bosch Solution 2000/3000/4000 报警主机的问题",depth:3},{id:"重置配置并恢复集成",text:"重置配置并恢复集成",depth:4},{id:"重启报警主机的网络堆栈",text:"重启报警主机的网络堆栈",depth:4},{id:"bosch-bg-系列b3512b4512b5512b8512b9512的问题",text:"Bosch B/G 系列（B3512/B4512/B5512/B8512/B9512）的问题",depth:3},{id:"报警主机配置流程",text:"报警主机配置流程",depth:4},{id:"tls-问题",text:"TLS 问题",depth:4},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Bosch Alarm",headingTitle:"Bosch Alarm",frontmatter:{title:"Bosch Alarm",ha_release:2025.4,ha_domain:"bosch_alarm",ha_integration_type:"device",ha_category:["Alarm systems"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@mag1024","@sanjay900"],ha_platforms:["alarm_control_panel","binary_sensor","diagnostics","sensor","switch"],description:"集成 Bosch 报警主机。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"集成 Bosch 报警主机。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);