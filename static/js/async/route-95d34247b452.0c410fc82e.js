"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["sv"],{Hb(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function l(e){let s={a:"a",blockquote:"blockquote",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"edl21",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#edl21",children:"#"}),"EDL21"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"EDL21"})," 集成 集成（integration）让您可以从 Home Assistant 通过 ",(0,n.jsx)(s.a,{href:"https://de.wikipedia.org/wiki/Smart_Message_Language",rel:"noopener noreferrer",target:"_blank",children:"SML"})," 读取德国 EDL21 智能电表的数据。"]}),`
`,(0,n.jsx)(s.p,{children:"要连接智能电表，需要一个红外收发器。"}),`
`,(0,n.jsx)(s.p,{children:"兼容的收发器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://wiki.volkszaehler.org/hardware/controllers/ir-schreib-lesekopf-rs232-ausgang",rel:"noopener noreferrer",target:"_blank",children:"DIY"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://shop.weidmann-elektronik.de/index.php?page=product&info=24",rel:"noopener noreferrer",target:"_blank",children:"Weidmann Elektronik Schreib-/Lesekopf USB"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://www.smartcircuits.de",rel:"noopener noreferrer",target:"_blank",children:"Wattwächter"})}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"经过测试的智能电表："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"APATOR Norax 3D（按照手册说明启用 InF 模式以获取完整数据）"}),`
`,(0,n.jsx)(s.li,{children:"DZG DWS76（按照手册说明启用 InF 以获取完整数据）"}),`
`,(0,n.jsx)(s.li,{children:"Iskraemeco MT175（ISKRA MT175-D2A51-V22-K0t）"}),`
`,(0,n.jsx)(s.li,{children:"EMH metering eHZ Generation K（按照手册说明启用 InF 以获取完整数据）"}),`
`,(0,n.jsx)(s.li,{children:"efr SGM-C4（按照手册说明启用 InF 以获取完整数据）"}),`
`,(0,n.jsxs)(s.li,{children:["easymeter Q3（",(0,n.jsx)(s.a,{href:"https://www.easymeter.com/products/zaehler/q3a",rel:"noopener noreferrer",target:"_blank",children:"链接"}),"）"]}),`
`,(0,n.jsx)(s.li,{children:"EBZ DD3（测试版本：DD3 2R06 DTA - SMZ1）"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 EDL21 device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=edl21",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=edl21",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"EDL21"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"inf-模式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#inf-模式",children:"#"}),"InF 模式"]}),`
`,(0,n.jsx)(s.p,{children:`启用 InF 模式所需的步骤因电表类型而异，但最常见的情况是您需要输入从电网运营商处获得的 PIN 码。获得 PIN 码后，将其输入电表，然后切换到 InF 菜单，在那里您可以将 InF=Off 切换为 InF=On。
输入 PIN 码可以使用手电筒，或者（如果有的话）通过电表上的物理按钮完成。`}),`
`,(0,n.jsx)(s.p,{children:"对于 efr SGM-C4，操作如下："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"闪烁三次以进入 PIN 输入模式"}),`
`,(0,n.jsx)(s.li,{children:"通过较快的闪烁输入 PIN，每位数字之间等待 3 秒"}),`
`,(0,n.jsx)(s.li,{children:"PIN 码被接受"}),`
`,(0,n.jsx)(s.li,{children:"闪烁 7 次以进入 InF=OFF"}),`
`,(0,n.jsx)(s.li,{children:"闪烁 5 秒以切换到 InF=ON"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"现在您将获得更多读数，例如当前功率、电压和相位角。有些电表不支持此功能，在这种情况下只会提供总读数。"}),`
`,(0,n.jsxs)(s.h3,{id:"ser2net",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ser2net",children:"#"}),"ser2net"]}),`
`,(0,n.jsxs)(s.p,{children:["要将此集成与远程收发器一起使用，您可以使用 ",(0,n.jsx)(s.a,{href:"https://linux.die.net/man/8/ser2net",rel:"noopener noreferrer",target:"_blank",children:"ser2net"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"ser2net.conf"})," 配置文件示例："]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsx)(s.p,{children:"2001:raw:0:/dev/ttyUSB0:9600 8DATABITS NONE 1STOPBIT"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"ser2net.yaml"}),"（",(0,n.jsx)(s.code,{children:"ser2net"})," 版本 4.3.3）配置条目示例："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"connection"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" &"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"con2001"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  enable"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" on"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  accepter"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" tcp,2001"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  options"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    telnet-brk-on-sync"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    kickolduser"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  connector"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" serialdev,/dev/ttyUSB0,9600n81,local"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["添加智能电表并要求输入“USB 设备路径”时，请使用 ",(0,n.jsx)(s.code,{children:"socket://<ip-of-host>:2001"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"如果您需要将读取头放置在远程位置，这个技巧也适用于通过 Waveshare RS485 转以太网转换器连接的基于 RS485 的读取头。"})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fedl21.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"inf-模式",text:"InF 模式",depth:2},{id:"ser2net",text:"ser2net",depth:3}],title:"EDL21",headingTitle:"EDL21",frontmatter:{title:"EDL21",ha_release:.107,ha_domain:"edl21",ha_integration_type:"device",ha_category:["Meters & monitoring"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_platforms:["sensor"],description:"将基于 SML 的 EDL21 智能电表集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将基于 SML 的 EDL21 智能电表集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);