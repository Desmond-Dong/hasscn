"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ic"],{q8(s,n,e){e.N(n);var r=e.r("X1"),i=e.r("l"),o=e.r("A");function l(s){let n={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(n.h1,{id:"mysensors",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors",children:"#"}),"MySensors"]}),`
`,(0,r.jsxs)(n.p,{children:[(0,r.jsx)(n.a,{href:"https://www.mysensors.org",rel:"noopener noreferrer",target:"_blank",children:"MySensors"})," 项目将 Arduino、ESP8266、Raspberry Pi、NRF24L01+ 和 RFM69 等设备组合起来，构建经济实惠的传感器网络。在完成",(0,r.jsx)(n.a,{href:"#presentation",children:"呈现（presentation）"}),"之后，此集成会自动将所有可用设备添加到 Home Assistant。也就是说，您无需在配置中为这些设备添加任何内容，它们就会被添加。前往 ",(0,r.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(n.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})})," 查找已被识别的设备。"]}),`
`,(0,r.jsxs)(n.h2,{id:"配置",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(n.p,{children:"要将 MySensors hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(n.p,{children:(0,r.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mysensors",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(n.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(n.details,{children:[`
`,(0,r.jsx)(n.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(n.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(n.ul,{children:[`
`,(0,r.jsxs)(n.li,{children:[`
`,(0,r.jsx)(n.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(n.li,{children:[`
`,(0,r.jsxs)(n.p,{children:["转到 ",(0,r.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(n.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(n.li,{children:[`
`,(0,r.jsxs)(n.p,{children:[`在右下角，选择
`,(0,r.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mysensors",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(n.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(n.li,{children:[`
`,(0,r.jsxs)(n.p,{children:["搜索 ",(0,r.jsx)(n.strong,{children:"MySensors"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(n.li,{children:[`
`,(0,r.jsx)(n.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(n.p,{children:"配置取决于您使用的网关类型："}),`
`,(0,r.jsxs)(n.h3,{id:"串口网关",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#串口网关",children:"#"}),"串口网关"]}),`
`,(0,r.jsxs)(n.p,{children:["如果您使用原始 Arduino 作为串口网关，端口将被命名为 ",(0,r.jsx)(n.code,{children:"ttyACM*"}),"。具体编号可以通过下面显示的命令确定。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(n.code,{children:(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"ls"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" /dev/ttyACM*"})]})})})}),`
`,(0,r.jsx)(n.p,{children:"除了串口设备之外，您还需要输入波特率。"}),`
`,(0,r.jsxs)(n.h3,{id:"mqtt-网关",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mqtt-网关",children:"#"}),"MQTT 网关"]}),`
`,(0,r.jsx)(n.p,{children:"如果您使用 MQTT 网关，则需要输入输入和输出的主题前缀。这些需要与网关的设置互换。也就是说，Home Assistant 的输入主题需要是网关的输出（发布）主题。"}),`
`,(0,r.jsx)(o.P,{type:"note",title:"Note",children:(0,r.jsx)(n.p,{children:`
MQTT 网关需要 MySensors 2.0+ 版本，并且仅支持 MQTT 客户端网关。`})}),`
`,(0,r.jsxs)(n.h3,{id:"以太网网关",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#以太网网关",children:"#"}),"以太网网关"]}),`
`,(0,r.jsx)(n.p,{children:"要使用以太网网关，您需要配置网关的 IP 地址和端口。"}),`
`,(0,r.jsxs)(n.h3,{id:"常规选项",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常规选项",children:"#"}),"常规选项"]}),`
`,(0,r.jsx)(n.p,{children:"所有网关都有一些可用选项："}),`
`,(0,r.jsxs)(n.ul,{children:[`
`,(0,r.jsxs)(n.li,{children:[`
`,(0,r.jsx)(n.p,{children:`persistence file（持久化文件）：
Home Assistant 会将检测到的节点存储在一个文件中。这意味着重启 Home Assistant 不需要重新发现所有节点。持久化文件选项允许设置该文件的路径。将此选项留空将使 Home Assistant 在配置目录中自动生成一个文件名。`}),`
`]}),`
`,(0,r.jsxs)(n.li,{children:[`
`,(0,r.jsx)(n.p,{children:`version（版本）：
输入您网关所使用的 MySensors 版本。`}),`
`]}),`
`]}),`
`,(0,r.jsxs)(n.h2,{id:"呈现presentation",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#呈现presentation",children:"#"}),"呈现（Presentation）"]}),`
`,(0,r.jsx)(n.p,{children:"按照以下步骤呈现 MySensors 传感器或执行器："}),`
`,(0,r.jsx)(n.p,{children:"输入您使用的 MySensors 版本"}),`
`,(0,r.jsxs)(n.ol,{children:[`
`,(0,r.jsx)(n.li,{children:"启动 Home Assistant 并配置 MySensors 集成"}),`
`,(0,r.jsxs)(n.li,{children:[`编写您的 MySensors sketch 并上传到传感器。请确保您：
`,(0,r.jsxs)(n.ul,{children:[`
`,(0,r.jsx)(n.li,{children:"发送 sketch 名称。"}),`
`,(0,r.jsxs)(n.li,{children:["呈现传感器的 ",(0,r.jsx)(n.code,{children:"S_TYPE"}),"。"]}),`
`,(0,r.jsxs)(n.li,{children:["为每个 ",(0,r.jsx)(n.code,{children:"V_TYPE"})," 至少发送一个初始值。在 MySensors 2.x 版本中，这必须在 loop 函数中完成。请参阅下面的 2.0 示例，了解如何确保控制器已接收到初始值。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(n.li,{children:"启动传感器。"}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"cpp",children:(0,r.jsxs)(n.code,{children:[(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"/*"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Documentation: https://www.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Support Forum: https://forum.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" *"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * https://www.mysensors.org/build/relay"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" */"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_DEBUG"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_RADIO_NRF24"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_REPEATER_FEATURE"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_NODE_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <SPI.h>"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <MySensors.h>"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <Bounce2.h>"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" RELAY_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  5"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" BUTTON_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  3"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" RELAY_ON"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" RELAY_OFF"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"Bounce debouncer "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" Bounce"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"bool"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"bool"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" initialValueSent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_STATUS"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" setup"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  pinMode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(BUTTON_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" INPUT_PULLUP);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  debouncer"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"attach"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(BUTTON_PIN);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  debouncer"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"interval"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"10"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Make sure relays are off when starting up"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  digitalWrite"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(RELAY_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" RELAY_OFF);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  pinMode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(RELAY_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" OUTPUT);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" presentation"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()  {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  sendSketchInfo"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Relay+button"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  present"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" S_BINARY);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" loop"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"!"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"initialValueSent) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Sending initial value"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(state"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"?"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"RELAY_ON"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"RELAY_OFF));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Requesting initial value from controller"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    request"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_STATUS);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    wait"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"2000"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" C_SET"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_STATUS);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"debouncer"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"update"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"debouncer"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"read"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"LOW) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" !"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"state;"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"      // Send new state and request ack back"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"      send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(state"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"?"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"RELAY_ON"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"RELAY_OFF)"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" receive"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" &"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"message) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"isAck"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"     Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"This is an ack from gateway"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"type "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_STATUS) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"!"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"initialValueSent) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Receiving initial value from controller"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      initialValueSent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Change relay state"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"bool"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"getInt"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    digitalWrite"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(RELAY_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" state"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"?"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"RELAY_ON"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"RELAY_OFF);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(state"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"?"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"RELAY_ON"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"RELAY_OFF));"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(n.h2,{id:"smartsleep",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#smartsleep",children:"#"}),"SmartSleep"]}),`
`,(0,r.jsxs)(n.p,{children:["使用 MySensors 2.0 - 2.1 版本，从 MySensors 设备向 Home Assistant 发送心跳 ",(0,r.jsx)(n.code,{children:"I_HEARTBEAT_RESPONSE"}),"，会激活 Home Assistant 中的 SmartSleep 功能。这意味着消息会被缓冲，只有在收到来自设备的心跳时才会发送到设备。状态变化会被存储，因此只有最后一次请求的状态变化会被发送到设备。其他类型的消息会在 FIFO 队列中排队。SmartSleep 对于等待命令的电池供电执行器非常有用。有关如何发送心跳和使设备休眠的信息，请参阅 MySensors 库 API。"]}),`
`,(0,r.jsxs)(n.p,{children:["在 MySensors 2.2 版本中，串口 API 从使用 ",(0,r.jsx)(n.code,{children:"I_HEARTBEAT_RESPONSE"})," 来发出 SmartSleep 信号，改为使用 ",(0,r.jsx)(n.code,{children:"I_PRE_SLEEP_NOTIFICATION"})," 和 ",(0,r.jsx)(n.code,{children:"I_POST_SLEEP_NOTIFICATION"}),"。Home Assistant 已升级以支持新的消息类型，并且在使用 MySensors 2.2.x 或更高版本时，会在收到 ",(0,r.jsx)(n.code,{children:"I_PRE_SLEEP_NOTIFICATION"})," 类型的消息时激活 SmartSleep。如果 Home Assistant 配置为使用 MySensors 2.0 - 2.1 版本，则保留旧的 SmartSleep 行为。"]}),`
`,(0,r.jsxs)(n.h2,{id:"消息验证",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#消息验证",children:"#"}),"消息验证"]}),`
`,(0,r.jsxs)(n.p,{children:["从 MySensors 设备发送到 Home Assistant 或从 Home Assistant 发送到 MySensors 设备的消息，将根据 MySensors ",(0,r.jsx)(n.a,{href:"https://www.mysensors.org/download/serial_api_20",rel:"noopener noreferrer",target:"_blank",children:"串口 API"})," 进行验证。如果消息未通过验证，它将被丢弃，不会转发到 Home Assistant 或从 Home Assistant 转发出去。在编写 Arduino sketch 时，请确保遵循您所用 MySensors 版本的串口 API。"]}),`
`,(0,r.jsx)(n.p,{children:"日志应会警告您哪些消息未通过验证，或者某个子类型所需的子值缺失。如果例如某个平台所需的一个值类型已收到，但其他所需的值类型缺失，Home Assistant 将以警告级别记录子值验证失败的情况。"}),`
`,(0,r.jsx)(n.p,{children:"消息验证是在 Home Assistant 0.52 版本中引入的。"}),`
`,(0,r.jsxs)(n.h2,{id:"调试日志",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试日志",children:"#"}),"调试日志"]}),`
`,(0,r.jsxs)(n.p,{children:["如果您遇到消息丢失或设备未被添加到 Home Assistant 的情况，请为 ",(0,r.jsx)(n.code,{children:"mysensors"})," 集成和 ",(0,r.jsx)(n.code,{children:"mysensors"})," 包开启调试日志。这将帮助您了解正在发生的情况。如果您在我们的 GitHub issue 跟踪器中报告有关 ",(0,r.jsx)(n.code,{children:"mysensors"})," 集成的问题，请确保使用这些日志设置来收集日志样本。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(n.code,{children:[(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" info"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.mysensors"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    mysensors"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`,(0,r.jsxs)(n.p,{children:["更多信息请访问 MySensors 的",(0,r.jsx)(n.a,{href:"https://www.mysensors.org/download",rel:"noopener noreferrer",target:"_blank",children:"库 API"}),"。"]}),`
`,(0,r.jsxs)(n.h2,{id:"二进制传感器",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsx)(n.p,{children:"支持以下二进制传感器类型："}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-14-及更高版本",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-14-及更高版本",children:"#"}),"MySensors 1.4 及更高版本"]}),`





















`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsxs)(n.tbody,{children:[(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_DOOR"}),(0,r.jsx)(n.td,{children:"V_TRIPPED"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_MOTION"}),(0,r.jsx)(n.td,{children:"V_TRIPPED"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_SMOKE"}),(0,r.jsx)(n.td,{children:"V_TRIPPED"})]})]})]}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-15-及更高版本",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-15-及更高版本",children:"#"}),"MySensors 1.5 及更高版本"]}),`





























`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsxs)(n.tbody,{children:[(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_SPRINKLER"}),(0,r.jsx)(n.td,{children:"V_TRIPPED"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_WATER_LEAK"}),(0,r.jsx)(n.td,{children:"V_TRIPPED"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_SOUND"}),(0,r.jsx)(n.td,{children:"V_TRIPPED"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_VIBRATION"}),(0,r.jsx)(n.td,{children:"V_TRIPPED"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_MOISTURE"}),(0,r.jsx)(n.td,{children:"V_TRIPPED"})]})]})]}),`
`,(0,r.jsxs)(n.h3,{id:"二进制传感器示例-sketch",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器示例-sketch",children:"#"}),"二进制传感器示例 sketch"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"cpp",children:(0,r.jsxs)(n.code,{children:[(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"/**"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Documentation: https://www.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Support Forum: https://forum.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" *"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * https://www.mysensors.org/build/binary"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" */"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <MySensor.h>"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <SPI.h>"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <Bounce2.h>"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "BinarySensor"'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SV"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0"'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" BUTTON_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Arduino Digital I/O pin for button/reed switch."})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"MySensor gw;"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"Bounce debouncer "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" Bounce"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_TRIPPED"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" setup"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"begin"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"sendSketchInfo"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" SV);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Setup the button."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  pinMode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(BUTTON_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" INPUT_PULLUP);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // After setting up the button, setup debouncer."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  debouncer"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"attach"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(BUTTON_PIN);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  debouncer"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"interval"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"5"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"present"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" S_DOOR);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"));"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" loop"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"debouncer"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"update"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()) {"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Get the update value."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    int"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" value "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" debouncer"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"read"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Send in the new value."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"    gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(value "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" LOW "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"?"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" :"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"));"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(n.h2,{id:"气候climate",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候climate",children:"#"}),"气候（Climate）"]}),`
`,(0,r.jsx)(n.p,{children:"支持以下执行器类型："}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-15-及更高版本-1",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-15-及更高版本-1",children:"#"}),"MySensors 1.5 及更高版本"]}),`













`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsx)(n.tbody,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_HVAC"}),(0,r.jsx)(n.td,{children:"V_HVAC_FLOW_STATE*, V_HVAC_SETPOINT_HEAT, V_HVAC_SETPOINT_COOL, V_HVAC_SPEED, V_TEMP"})]})})]}),`
`,(0,r.jsx)(n.p,{children:"V_HVAC_FLOW_STATE 按如下方式映射到 Home Assistant 中气候（Climate）集成的状态："}),`

























`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"Home Assistant 状态"}),(0,r.jsx)(n.th,{children:"MySensors 状态"})]})}),(0,r.jsxs)(n.tbody,{children:[(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"HVAC_MODE_COOL"}),(0,r.jsx)(n.td,{children:"CoolOn"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"HVAC_MODE_HEAT"}),(0,r.jsx)(n.td,{children:"HeatOn"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"HVAC_MODE_AUTO"}),(0,r.jsx)(n.td,{children:"AutoChangeOver"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"HVAC_MODE_OFF"}),(0,r.jsx)(n.td,{children:"Off"})]})]})]}),`
`,(0,r.jsx)(n.p,{children:"目前不支持湿度（humidity）、离家模式（away_mode）、辅助加热（aux_heat）和摆动模式（swing_mode）。这些将在后续可行版本中包含。"}),`
`,(0,r.jsx)(n.p,{children:"在制热模式下使用 V_HVAC_SETPOINT_HEAT 设置目标温度，在制冷模式下使用 V_HVAC_SETPOINT_COOL。在任何自动切换（Auto Change Over）模式下，您可以同时使用 V_HVAC_SETPOINT_HEAT 和 V_HVAC_SETPOINT_COOL 来设置设备的下限和上限温度。"}),`
`,(0,r.jsx)(n.p,{children:"您可以使用 V_HVAC_SPEED 来控制 HVAC 中风扇的速度设置。"}),`
`,(0,r.jsx)(n.p,{children:"您可以使用 V_TEMP 将当前温度从节点发送到 Home Assistant。"}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-2x-的气候示例-sketch",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-2x-的气候示例-sketch",children:"#"}),"MySensors 2.x 的气候示例 sketch"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"cpp",children:(0,r.jsxs)(n.code,{children:[(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"/*"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Documentation: https://www.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Support Forum: https://forum.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" */"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// Enable debug prints to serial monitor"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_DEBUG"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_RADIO_NRF24"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <MySensors.h>"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" // sketch tested with version 2.3.2"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SENSOR_NAME"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Heatpump Sensor"'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SENSOR_VERSION"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2.3"'})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" CHILD_ID_HVAC"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" IR_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  3"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Arduino pin tied to the IR led using Arduino PWM"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// Uncomment your heatpump model"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"//#include <FujitsuHeatpumpIR.h>"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"//#include <PanasonicCKPHeatpumpIR.h>"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"//#include <PanasonicHeatpumpIR.h>"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"//#include <CarrierHeatpumpIR.h>"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"//#include <MideaHeatpumpIR.h>"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"//#include <MitsubishiHeatpumpIR.h>"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"//#include <SamsungHeatpumpIR.h>"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" // sketch tested with version 1.0.15, see http://librarymanager#HeatpumpIR by Toni Arte"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"//#include <SharpHeatpumpIR.h>"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"//#include <DaikinHeatpumpIR.h>"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"//Some global variables to hold the numeric states sent to the airco unit"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"int"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" POWER_STATE;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"int"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" TEMP_STATE;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"int"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" FAN_STATE;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"int"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" MODE_STATE;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"int"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" VDIR_STATE;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"int"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" HDIR_STATE;"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"//Some global variables to hold the text states sent to the home assistant controller"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"String FAN_STATE_TXT;"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:'  // possible values ("Min", "Normal", "Max", "Auto")'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"String MODE_STATE_TXT;"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:' // possible values ("Off", "HeatOn", "CoolOn", or "AutoChangeOver")'})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"IRSenderPWM"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" irSender"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"IR_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"//Change to your own Heatpump"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"//HeatpumpIR *heatpumpIR = new SamsungAQV12MSANHeatpumpIR();"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"/*"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"new PanasonicDKEHeatpumpIR()"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"new PanasonicJKEHeatpumpIR()"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"new PanasonicNKEHeatpumpIR()"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"new CarrierHeatpumpIR()"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"new MideaHeatpumpIR()"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"new FujitsuHeatpumpIR()"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"new MitsubishiFDHeatpumpIR()"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"new MitsubishiFEHeatpumpIR()"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"new SamsungAQVHeatpumpIR()"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"new SamsungFJMHeatpumpIR()"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// new SamsungHeatpumpIR() is a protected generic method, cannot be created directly"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"new SharpHeatpumpIR()"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"new DaikinHeatpumpIR()"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"*/"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" msgHVACSetPointC"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID_HVAC"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_HVAC_SETPOINT_COOL"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" msgHVACSpeed"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID_HVAC"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_HVAC_SPEED"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" msgHVACFlowState"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID_HVAC"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_HVAC_FLOW_STATE"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"bool"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" initialValueSent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" presentation"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Send the sketch version information to the gateway and Controller"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  sendSketchInfo"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(SENSOR_NAME"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" SENSOR_VERSION);"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Register all sensors to gw (they will be created as child devices) by their ID and S_TYPE"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  present"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(CHILD_ID_HVAC"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" S_HVAC"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Thermostat"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" setup"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" loop"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // put your main code here, to run repeatedly:"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"!"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"initialValueSent) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    FAN_STATE_TXT "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Auto"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" // default fan start state"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    TEMP_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 20"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" // default start temperature"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    MODE_STATE_TXT "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Off"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" // default mode state"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgHVACSetPointC"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(TEMP_STATE));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgHVACSpeed"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"FAN_STATE_TXT"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"c_str"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgHVACFlowState"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"MODE_STATE_TXT"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"c_str"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()));"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    initialValueSent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" receive"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" &"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"message) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"isAck"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"     Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"This is an ack from gateway"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"     return"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"print"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Incoming message for: "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"print"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"sensor);"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  String"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" recvData "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"data;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  recvData"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"trim"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"print"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'", New status: "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(recvData);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  switch"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"type) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    case"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_HVAC_SPEED"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"V_HVAC_SPEED"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"      if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"recvData"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"equalsIgnoreCase"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"auto"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:")) FAN_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"      else"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"recvData"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"equalsIgnoreCase"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"min"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:")) FAN_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"      else"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"recvData"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"equalsIgnoreCase"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"normal"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:")) FAN_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"      else"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"recvData"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"equalsIgnoreCase"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"max"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:")) FAN_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      FAN_STATE_TXT "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" recvData;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    break"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    case"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_HVAC_SETPOINT_COOL"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"V_HVAC_SETPOINT_COOL"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      TEMP_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"getFloat"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(TEMP_STATE);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    break"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    case"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_HVAC_FLOW_STATE"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"V_HVAC_FLOW_STATE"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"      if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"recvData"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"equalsIgnoreCase"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"coolon"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:")) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"        POWER_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"        MODE_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" MODE_COOL;"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"      else"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"recvData"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"equalsIgnoreCase"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"heaton"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:")) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"        POWER_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"        MODE_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" MODE_HEAT;"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"      else"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"recvData"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"equalsIgnoreCase"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"autochangeover"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:")) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"        POWER_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"        MODE_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" MODE_AUTO;"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"      else"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"recvData"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"equalsIgnoreCase"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"off"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:")){"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"        POWER_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      MODE_STATE_TXT "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" recvData;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"      break"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  sendHeatpumpCommand"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  sendNewStateToGateway"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" sendNewStateToGateway"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Status update send to HA:"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"*************************"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Mode = "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" +"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" MODE_STATE_TXT "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"+"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "("'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" +"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" (String)MODE_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"+"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ")"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Fan = "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" +"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" FAN_STATE_TXT "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"+"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "("'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" +"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" (String)FAN_STATE "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"+"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ")"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Temp = "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" +"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" (String)TEMP_STATE);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgHVACFlowState"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"MODE_STATE_TXT"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"c_str"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgHVACSpeed"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"FAN_STATE_TXT"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"c_str"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgHVACSetPointC"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(TEMP_STATE));"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" sendHeatpumpCommand"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Heatpump commands send to airco:"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"********************************"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Power = "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" +"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" (String)POWER_STATE);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Mode = "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" +"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" (String)MODE_STATE);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Fan = "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" +"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" (String)FAN_STATE);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Temp = "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" +"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" (String)TEMP_STATE);"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  heatpumpIR"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"->"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(irSender"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" POWER_STATE"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" MODE_STATE"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" FAN_STATE"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" TEMP_STATE"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" VDIR_AUTO"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" HDIR_AUTO);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(n.h2,{id:"窗帘cover",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#窗帘cover",children:"#"}),"窗帘（Cover）"]}),`
`,(0,r.jsx)(n.p,{children:"支持以下执行器类型："}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-14",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-14",children:"#"}),"MySensors 1.4"]}),`













`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsx)(n.tbody,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_COVER"}),(0,r.jsx)(n.td,{children:"V_UP, V_DOWN, V_STOP, [V_DIMMER or V_LIGHT]"})]})})]}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-15-及更高版本-2",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-15-及更高版本-2",children:"#"}),"MySensors 1.5 及更高版本"]}),`













`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsx)(n.tbody,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_COVER"}),(0,r.jsx)(n.td,{children:"V_UP, V_DOWN, V_STOP, [V_PERCENTAGE or V_STATUS]"})]})})]}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-24-及更高版本",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-24-及更高版本",children:"#"}),"MySensors 2.4 及更高版本"]}),`













`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsx)(n.tbody,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_COVER"}),(0,r.jsx)(n.td,{children:"V_UP, V_DOWN, V_STOP, [V_PERCENTAGE or V_STATUS], [V_TILT]"})]})})]}),`
`,(0,r.jsxs)(n.p,{children:["对于 MySensors 2.4 及更高版本，",(0,r.jsx)(n.code,{children:"V_UP"}),"、",(0,r.jsx)(n.code,{children:"V_DOWN"}),"、",(0,r.jsx)(n.code,{children:"V_STOP"})," 以及 ",(0,r.jsx)(n.code,{children:"V_PERCENTAGE"})," 或 ",(0,r.jsx)(n.code,{children:"V_STATUS"})," 之一是必需的。",(0,r.jsx)(n.code,{children:"V_TILT"})," 对于支持倾斜位置的窗帘是可选的。如果您知道窗帘的精确百分比位置，请使用 V_PERCENTAGE（或 V_DIMMER）。如果不知道，请使用 V_STATUS（或 V_LIGHT）。"]}),`
`,(0,r.jsxs)(n.h3,{id:"窗帘示例-sketch",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#窗帘示例-sketch",children:"#"}),"窗帘示例 sketch"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"cpp",children:(0,r.jsxs)(n.code,{children:[(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"/*"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Documentation: https://www.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Support Forum: https://forum.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" */"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// Enable debug prints to serial monitor"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_DEBUG"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_RADIO_NRF24"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <MySensors.h>"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cover"'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SV"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.1"'})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// Actuators for moving the cover up and down respectively."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" COVER_UP_ACTUATOR_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" COVER_DOWN_ACTUATOR_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// Sensors for finding out when the cover has reached its up/down position."})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// These could be simple buttons or linear hall sensors."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" COVER_UP_SENSOR_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 4"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" COVER_DOWN_SENSOR_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// Internal representation of the cover state."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"enum"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" State"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  IDLE"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  UP"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" // Window covering. Up."})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  DOWN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" // Window covering. Down."})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"};"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"static"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" int"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" IDLE;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"static"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" int"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" status "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" // 0=cover is down, 1=cover is up"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"static"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" bool"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" initial_state_sent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" upMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_UP"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" downMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_DOWN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" stopMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_STOP"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" statusMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_STATUS"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" sendState"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Send current state and status to gateway."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"upMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" UP));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"downMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" DOWN));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"stopMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" IDLE));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"statusMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(status));"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" setup"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  pinMode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(COVER_UP_SENSOR_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" INPUT);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  pinMode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(COVER_DOWN_SENSOR_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" INPUT);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" presentation"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  sendSketchInfo"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" SV);"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  present"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" S_COVER);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" loop"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"!"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"initial_state_sent) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    sendState"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    initial_state_sent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" (state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" IDLE) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    digitalWrite"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(COVER_UP_ACTUATOR_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" LOW);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    digitalWrite"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(COVER_DOWN_ACTUATOR_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" LOW);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" (state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" UP "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"&&"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" digitalRead"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(COVER_UP_SENSOR_PIN) "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" HIGH) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Cover is up."'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Update status and state; send it to the gateway."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    status "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" IDLE;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    sendState"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Actuators will be disabled in next loop() iteration."})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" (state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" DOWN "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"&&"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" digitalRead"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(COVER_DOWN_SENSOR_PIN) "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" HIGH) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Cover is down."'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Update status and state; send it to the gateway."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    status "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" IDLE;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    sendState"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Actuators will be disabled in next loop() iteration."})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" receive"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" &"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"message) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"type "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_UP) {"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Set state to covering up and send it back to the gateway."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" UP;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    sendState"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Moving cover up."'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Activate actuator until the sensor returns HIGH in loop()."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    digitalWrite"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(COVER_UP_ACTUATOR_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" HIGH);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"type "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_DOWN) {"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Set state to covering up and send it back to the gateway."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" DOWN;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    sendState"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Moving cover down."'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Activate actuator until the sensor returns HIGH in loop()."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    digitalWrite"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(COVER_DOWN_ACTUATOR_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" HIGH);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"type "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_STOP) {"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Set state to idle and send it back to the gateway."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" IDLE;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    sendState"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Stopping cover."'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Actuators will be switched off in loop()."})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(n.h4,{id:"基于电机运行时间进行位置测量的窗帘-sketch-示例",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基于电机运行时间进行位置测量的窗帘-sketch-示例",children:"#"}),"基于电机运行时间进行位置测量的窗帘 sketch 示例"]}),`
`,(0,r.jsx)(n.p,{children:"此 sketch 非常适合星型拓扑布线。您可以使用一块 Arduino Mega 板和一些继电器运行多达 12 个窗帘。您只需为一个窗帘设置一行参数。不过，您也可以将它用于基于 Arduino Nano 甚至 ESP8266 板的单个窗帘。"}),`
`,(0,r.jsx)(n.p,{children:(0,r.jsx)(n.a,{href:"https://github.com/gryzli133/RollerShutterSplit",rel:"noopener noreferrer",target:"_blank",children:"在 GitHub 上查看代码。"})}),`
`,(0,r.jsxs)(n.h2,{id:"设备跟踪器device-tracker",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备跟踪器device-tracker",children:"#"}),"设备跟踪器（Device tracker）"]}),`
`,(0,r.jsx)(n.p,{children:"支持以下传感器类型："}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-20-及更高版本",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-20-及更高版本",children:"#"}),"MySensors 2.0 及更高版本"]}),`













`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsx)(n.tbody,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_GPS"}),(0,r.jsx)(n.td,{children:"V_POSITION"})]})})]}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-2x-的设备跟踪器示例-sketch",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-2x-的设备跟踪器示例-sketch",children:"#"}),"MySensors 2.x 的设备跟踪器示例 sketch"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"cpp",children:(0,r.jsxs)(n.code,{children:[(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"/**"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Documentation: https://www.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Support Forum: https://forum.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" *"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * https://www.mysensors.org/build/gps"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" */"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// Enable debug prints to serial monitor"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_DEBUG"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_RADIO_NRF24"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <MySensors.h>"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "GPS Sensor"'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SV"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0"'})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// GPS position send interval (in milliseconds)"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" GPS_SEND_INTERVAL"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 30000"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// The child id used for the gps sensor"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" CHILD_ID_GPS"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID_GPS"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_POSITION"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// Last time GPS position was sent to controller"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"unsigned"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" long"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" lastGPSSent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" -"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"31000"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// Some buffers"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"char"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" latBuf"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"["}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"11"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"];"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"char"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" lngBuf"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"["}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"11"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"];"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"char"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" altBuf"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"["}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"6"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"];"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"char"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" payload"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"["}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"30"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"];"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// Dummy values. Implementation of real GPS device is not done."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"float"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" gpsLocationLat "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 40.741895"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"float"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" gpsLocationLng "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" -"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"73.989308"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"float"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" gpsAltitudeMeters "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 12.0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" setup"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" presentation"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  sendSketchInfo"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" SV);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  present"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(CHILD_ID_GPS"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" S_GPS);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" loop"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  unsigned"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" long"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" currentTime "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" millis"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Evaluate if it is time to send a new position"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  bool"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" timeToSend "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" currentTime "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"-"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" lastGPSSent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" GPS_SEND_INTERVAL;"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" (timeToSend) {"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Send current gps location"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Build position and altitude string to send"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    dtostrf"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(gpsLocationLat"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 6"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" latBuf);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    dtostrf"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(gpsLocationLng"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 6"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" lngBuf);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    dtostrf"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(gpsAltitudeMeters"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" altBuf);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    sprintf"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(payload"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"%s"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"%s"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"%s"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" latBuf"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" lngBuf"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" altBuf);"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"print"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"F"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Position: "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(payload);"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(payload));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    lastGPSSent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" currentTime;"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(n.h2,{id:"灯light",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯light",children:"#"}),"灯（Light）"]}),`
`,(0,r.jsx)(n.p,{children:"支持以下执行器类型："}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-14-1",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-14-1",children:"#"}),"MySensors 1.4"]}),`













`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsx)(n.tbody,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_DIMMER"}),(0,r.jsx)(n.td,{children:"V_DIMMER*, V_LIGHT*"})]})})]}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-15-及更高版本-3",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-15-及更高版本-3",children:"#"}),"MySensors 1.5 及更高版本"]}),`





















`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsxs)(n.tbody,{children:[(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_DIMMER"}),(0,r.jsx)(n.td,{children:"[V_DIMMER* or V_PERCENTAGE*], [V_LIGHT* or V_STATUS*]"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_RGB_LIGHT"}),(0,r.jsx)(n.td,{children:"V_RGB*, [V_LIGHT* or V_STATUS*], [V_DIMMER or V_PERCENTAGE]"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_RGBW_LIGHT"}),(0,r.jsx)(n.td,{children:"V_RGBW*, [V_LIGHT* or V_STATUS*], [V_DIMMER or V_PERCENTAGE]"})]})]})]}),`
`,(0,r.jsx)(n.p,{children:"带星号（*）的 V_TYPES 表示应在 sketch 启动时发送的 V_TYPES。对于 S_DIMMER，请同时发送 V_DIMMER/V_PERCENTAGE 和 V_LIGHT/V_STATUS 消息。对于 S_RGB_LIGHT，请同时发送 V_RGB 和 V_LIGHT/V_STATUS 消息，V_DIMMER/V_PERCENTAGE 消息为可选。同样的原则也适用于 S_RGBW_LIGHT 和 V_RGBW。"}),`
`,(0,r.jsx)(n.p,{children:"Sketch 应使用相同类型确认从控制器发送的命令。如果命令将状态更改为关闭状态（包括值为零的 V_PERCENTAGE、V_RGB 或 V_RGBW 消息），则只应发送值为零的 V_STATUS 消息。示例请参阅下面的 sketch。"}),`
`,(0,r.jsxs)(n.h4,{id:"mysensors-2x-的灯示例-sketch",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-2x-的灯示例-sketch",children:"#"}),"MySensors 2.x 的灯示例 sketch"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"cpp",children:(0,r.jsxs)(n.code,{children:[(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"/*"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Example Dimmable Light"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Code adapted from https://github.com/mysensors/MySensors/tree/master/examples/DimmableLight"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" *"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Documentation: https://www.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Support Forum: https://forum.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" *"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" */"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// Enable debug prints"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_DEBUG"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_RADIO_NRF24"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <MySensors.h>"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" CHILD_ID_LIGHT"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" LIGHT_OFF"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" LIGHT_ON"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Dimmable Light"'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SV"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0"'})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"int16_t"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" last_state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" LIGHT_ON;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"int16_t"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" last_dim "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" light_msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID_LIGHT"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_STATUS"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" );"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" dimmer_msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID_LIGHT"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_PERCENTAGE"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" );"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" setup"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  update_light"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Node ready to receive messages..."'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" );"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" loop"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  //In MySensors2.x, first message must come from within loop()"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  static"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" bool"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" first_message_sent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ( first_message_sent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Sending initial state..."'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" );"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send_dimmer_message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send_status_message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    first_message_sent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" presentation"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Send the sketch version information to the gateway"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  sendSketchInfo"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" SV );"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  present"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( CHILD_ID_LIGHT"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" S_DIMMER );"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" receive"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" &"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"message)"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  //When receiving a V_STATUS command, switch the light between OFF"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  //and the last received dimmer value"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"type "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_STATUS ) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"V_STATUS command received..."'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" );"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    int"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" lstate "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"getInt"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" (( lstate "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ) "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"||"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ( lstate "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" )) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"V_STATUS data invalid (should be 0/1)"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" );"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"      return"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    last_state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" lstate;"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    //If last dimmer state is zero, set dimmer to 100"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" (( last_state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" LIGHT_ON ) "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"&&"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ( last_dim "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" )) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      last_dim"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"100"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Update controller status"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send_status_message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  } "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"else"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"type "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_PERCENTAGE ) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"V_PERCENTAGE command received..."'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" );"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    int"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" dim_value "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" constrain"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"getInt"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" );"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ( dim_value "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      last_state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" LIGHT_OFF;"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"      // Update controller with dimmer value & status"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"      send_dimmer_message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"      send_status_message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    } "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"else"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      last_state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" LIGHT_ON;"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      last_dim "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" dim_value;"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"      // Update controller with dimmer value"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"      send_dimmer_message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  } "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"else"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Invalid command received..."'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" );"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    return"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  //Here you set the actual light state/level"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  update_light"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" update_light"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  //For this example, just print the light status to console."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ( last_state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" LIGHT_OFF ) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Light state: OFF"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" );"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  } "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"else"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"print"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Light state: ON, Level: "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" );"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( last_dim );"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" send_dimmer_message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"dimmer_msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( last_dim ) );"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" send_status_message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ( last_state "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" LIGHT_OFF ) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"light_msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"int16_t"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:") );"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  } "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"else"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"light_msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"( ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"int16_t"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"1"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:") );"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(n.h2,{id:"遥控器remote",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控器remote",children:"#"}),"遥控器（Remote）"]}),`
`,(0,r.jsx)(n.p,{children:"支持以下类型组合："}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-14-及更高版本-1",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-14-及更高版本-1",children:"#"}),"MySensors 1.4 及更高版本"]}),`













`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsx)(n.tbody,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_IR"}),(0,r.jsx)(n.td,{children:"V_IR_SEND, V_LIGHT"})]})})]}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-15-及更高版本-4",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-15-及更高版本-4",children:"#"}),"MySensors 1.5 及更高版本"]}),`













`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsx)(n.tbody,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_IR"}),(0,r.jsx)(n.td,{children:"V_IR_SEND, V_STATUS"})]})})]}),`
`,(0,r.jsx)(n.p,{children:"需要 V_LIGHT 或 V_STATUS 来报告遥控器的开/关状态。根据库版本使用 V_LIGHT 或 V_STATUS。"}),`
`,(0,r.jsxs)(n.h3,{id:"红外收发器示例-sketch",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#红外收发器示例-sketch",children:"#"}),"红外收发器示例 sketch"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"cpp",children:(0,r.jsxs)(n.code,{children:[(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"/*"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Documentation: https://www.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Support Forum: https://forum.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" *"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * https://www.mysensors.org/build/ir"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" */"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <MySensor.h>"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <SPI.h>"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <IRLib.h>"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "IR Sensor"'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SV"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0"'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"MySensor gw;"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"char"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" code"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"["}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"10"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"] "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "abcd01234"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"char"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" oldCode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"["}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"10"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"] "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "abcd01234"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" msgCodeRec"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_IR_RECEIVE"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" msgCode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_IR_SEND"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" msgSendCode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_LIGHT"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" setup"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"begin"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(incomingMessage);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"sendSketchInfo"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" SV);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"present"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" S_IR);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Send initial values."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgCodeRec"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(code));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgCode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(code));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgSendCode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"));"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" loop"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"process"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // IR receiver not implemented, just a dummy report of code when it changes"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"String"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(code) "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"!="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" String"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(oldCode)) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"print"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Code received "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(code);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"    gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgCodeRec"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(code));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    strcpy"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(oldCode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" code);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" incomingMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" &"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"message) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"type"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"V_LIGHT) {"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // IR sender not implemented, just a dummy print."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"getBool"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"print"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Sending code "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(code);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"    gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgSendCode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"getBool"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"?"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" :"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"));"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Always turn off device"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"    gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"wait"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"100"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"    gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgSendCode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"));"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"type "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_IR_SEND) {"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Retrieve the IR code value from the incoming message."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    String"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" codestring "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"getString"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"    codestring"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"toCharArray"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(code"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" sizeof"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(code));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"print"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Changing code to "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(code);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"    gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgCode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(code));"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(n.h2,{id:"传感器sensor",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器sensor",children:"#"}),"传感器（Sensor）"]}),`
`,(0,r.jsx)(n.p,{children:"支持以下传感器类型："}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-14-及更高版本-2",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-14-及更高版本-2",children:"#"}),"MySensors 1.4 及更高版本"]}),`









































































`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsxs)(n.tbody,{children:[(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_TEMP"}),(0,r.jsx)(n.td,{children:"V_TEMP"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_HUM"}),(0,r.jsx)(n.td,{children:"V_HUM"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_BARO"}),(0,r.jsx)(n.td,{children:"V_PRESSURE, V_FORECAST"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_WIND"}),(0,r.jsx)(n.td,{children:"V_WIND, V_GUST, V_DIRECTION"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_RAIN"}),(0,r.jsx)(n.td,{children:"V_RAIN, V_RAINRATE"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_UV"}),(0,r.jsx)(n.td,{children:"V_UV"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_WEIGHT"}),(0,r.jsx)(n.td,{children:"V_WEIGHT, V_IMPEDANCE"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_POWER"}),(0,r.jsx)(n.td,{children:"V_WATT, V_KWH"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_DISTANCE"}),(0,r.jsx)(n.td,{children:"V_DISTANCE"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_LIGHT_LEVEL"}),(0,r.jsx)(n.td,{children:"V_LIGHT_LEVEL"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_IR"}),(0,r.jsx)(n.td,{children:"V_IR_RECEIVE"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_WATER"}),(0,r.jsx)(n.td,{children:"V_FLOW, V_VOLUME"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_AIR_QUALITY"}),(0,r.jsx)(n.td,{children:"V_DUST_LEVEL"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_CUSTOM"}),(0,r.jsx)(n.td,{children:"V_VAR1, V_VAR2, V_VAR3, V_VAR4, V_VAR5"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_DUST"}),(0,r.jsx)(n.td,{children:"V_DUST_LEVEL"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_SCENE_CONTROLLER"}),(0,r.jsx)(n.td,{children:"V_SCENE_ON, V_SCENE_OFF"})]})]})]}),`
`,(0,r.jsxs)(n.h4,{id:"mysensors-15-及更高版本-5",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-15-及更高版本-5",children:"#"}),"MySensors 1.5 及更高版本"]}),`









































`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsxs)(n.tbody,{children:[(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_COLOR_SENSOR"}),(0,r.jsx)(n.td,{children:"V_RGB"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_MULTIMETER"}),(0,r.jsx)(n.td,{children:"V_VOLTAGE, V_CURRENT, V_IMPEDANCE"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_SOUND"}),(0,r.jsx)(n.td,{children:"V_LEVEL"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_VIBRATION"}),(0,r.jsx)(n.td,{children:"V_LEVEL"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_MOISTURE"}),(0,r.jsx)(n.td,{children:"V_LEVEL"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_LIGHT_LEVEL"}),(0,r.jsx)(n.td,{children:"V_LEVEL"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_AIR_QUALITY"}),(0,r.jsx)(n.td,{children:"V_LEVEL (replaces V_DUST_LEVEL)"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_DUST"}),(0,r.jsx)(n.td,{children:"V_LEVEL (replaces V_DUST_LEVEL)"})]})]})]}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-20-及更高版本-1",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-20-及更高版本-1",children:"#"}),"MySensors 2.0 及更高版本"]}),`





























`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsxs)(n.tbody,{children:[(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_INFO"}),(0,r.jsx)(n.td,{children:"V_TEXT"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_GAS"}),(0,r.jsx)(n.td,{children:"V_FLOW, V_VOLUME"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_GPS"}),(0,r.jsx)(n.td,{children:"V_POSITION"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_IR"}),(0,r.jsx)(n.td,{children:"V_IR_RECORD"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_WATER_QUALITY"}),(0,r.jsx)(n.td,{children:"V_TEMP, V_PH, V_ORP, V_EC"})]})]})]}),`
`,(0,r.jsxs)(n.h3,{id:"自定义计量单位",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自定义计量单位",children:"#"}),"自定义计量单位"]}),`
`,(0,r.jsx)(n.p,{children:"某些传感器值类型并不特定于某种传感器类型。这些类型在 Home Assistant 中没有默认的计量单位。例如，V_LEVEL 类型可用于不同的传感器类型，如灰尘、声音或振动。"}),`
`,(0,r.jsx)(n.p,{children:"通过使用 V_UNIT_PREFIX，可以为任何传感器设置自定义单位。对于所定义的传感器，为 V_UNIT_PREFIX 发送的字符串值将优先于任何其他计量单位使用。V_UNIT_PREFIX 不能作为独立的传感器值类型使用。还必须从上面的表格中发送受支持的值类型和值。V_UNIT_PREFIX 在 MySensors 1.5 及更高版本中可用。"}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-2x-的传感器示例-sketch",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-2x-的传感器示例-sketch",children:"#"}),"MySensors 2.x 的传感器示例 sketch"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"cpp",children:(0,r.jsxs)(n.code,{children:[(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"/**"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Documentation: https://www.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Support Forum: https://forum.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" *"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * https://www.mysensors.org/build/light"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" */"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// Enable debug prints to serial monitor"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_DEBUG"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_RADIO_NRF24"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <BH1750.h>"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <Wire.h>"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <MySensors.h>"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "LightLuxSensor"'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SV"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0"'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"unsigned"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" long"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" SLEEP_TIME "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 30000"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" // Sleep time between reads (in milliseconds)"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"BH1750 lightSensor;"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_LEVEL"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" msgPrefix"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_UNIT_PREFIX"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Custom unit message."})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"uint16_t"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" lastlux "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"bool"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" initialValueSent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" setup"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  sendSketchInfo"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" SV);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  present"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" S_LIGHT_LEVEL);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  lightSensor"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"begin"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" loop"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"!"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"initialValueSent) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Sending initial value"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgPrefix"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"custom_lux"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"));"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Set custom unit."})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(lastlux));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Requesting initial value from controller"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    request"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_LEVEL);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    wait"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"2000"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" C_SET"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_LEVEL);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  uint16_t"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" lux "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" lightSensor"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"readLightLevel"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Get Lux value"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" (lux "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"!="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" lastlux) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"      send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(lux));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      lastlux "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" lux;"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  sleep"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(SLEEP_TIME);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" receive"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" &"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"message) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"type "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_LEVEL) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"!"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"initialValueSent) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Receiving initial value from controller"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      initialValueSent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(n.h2,{id:"开关switch",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switch",children:"#"}),"开关（Switch）"]}),`
`,(0,r.jsx)(n.p,{children:"支持以下执行器类型："}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-14-及更高版本-3",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-14-及更高版本-3",children:"#"}),"MySensors 1.4 及更高版本"]}),`





























`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsxs)(n.tbody,{children:[(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_DOOR"}),(0,r.jsx)(n.td,{children:"V_ARMED"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_MOTION"}),(0,r.jsx)(n.td,{children:"V_ARMED"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_SMOKE"}),(0,r.jsx)(n.td,{children:"V_ARMED"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_LIGHT"}),(0,r.jsx)(n.td,{children:"V_LIGHT"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_LOCK"}),(0,r.jsx)(n.td,{children:"V_LOCK_STATUS"})]})]})]}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-15-及更高版本-6",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-15-及更高版本-6",children:"#"}),"MySensors 1.5 及更高版本"]}),`





































`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsxs)(n.tbody,{children:[(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_LIGHT"}),(0,r.jsx)(n.td,{children:"V_STATUS"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_BINARY"}),(0,r.jsx)(n.td,{children:"[V_STATUS or V_LIGHT]"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_SPRINKLER"}),(0,r.jsx)(n.td,{children:"V_STATUS"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_WATER_LEAK"}),(0,r.jsx)(n.td,{children:"V_ARMED"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_SOUND"}),(0,r.jsx)(n.td,{children:"V_ARMED"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_VIBRATION"}),(0,r.jsx)(n.td,{children:"V_ARMED"})]}),(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_MOISTURE"}),(0,r.jsx)(n.td,{children:"V_ARMED"})]})]})]}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-20-及更高版本-2",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-20-及更高版本-2",children:"#"}),"MySensors 2.0 及更高版本"]}),`













`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsx)(n.tbody,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_WATER_QUALITY"}),(0,r.jsx)(n.td,{children:"V_STATUS"})]})})]}),`
`,(0,r.jsx)(n.p,{children:"上面每个 S_TYPE 的所有 V_TYPES 都是激活该平台执行器所必需的。在需要该 V_TYPE 的情况下，根据库版本使用 V_LIGHT 或 V_STATUS。"}),`
`,(0,r.jsxs)(n.h3,{id:"开关示例-sketch",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关示例-sketch",children:"#"}),"开关示例 sketch"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"cpp",children:(0,r.jsxs)(n.code,{children:[(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"/*"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Documentation: https://www.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Support Forum: https://forum.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" *"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * https://www.mysensors.org/build/relay"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" */"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <MySensor.h>"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <SPI.h>"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Relay"'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SV"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0"'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" RELAY_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"MySensor gw;"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" msgRelay"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_STATUS"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" setup"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"begin"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(incomingMessage);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"sendSketchInfo"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" SV);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Initialize the digital pin as an output."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  pinMode"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(RELAY_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" OUTPUT);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"present"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" S_BINARY);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgRelay"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"));"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" loop"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"  gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"process"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" incomingMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" &"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"message)"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"type "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_STATUS) {"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"     // Change relay state."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"     digitalWrite"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(RELAY_PIN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"getBool"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"?"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" :"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"     gw"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"msgRelay"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"getBool"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"?"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" :"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"));"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(n.h2,{id:"文本text",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文本text",children:"#"}),"文本（Text）"]}),`
`,(0,r.jsx)(n.p,{children:"支持以下传感器类型："}),`
`,(0,r.jsxs)(n.h3,{id:"mysensors-20-及更高版本-3",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mysensors-20-及更高版本-3",children:"#"}),"MySensors 2.0 及更高版本"]}),`













`,(0,r.jsxs)(n.table,{children:[(0,r.jsx)(n.thead,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.th,{children:"S_TYPE"}),(0,r.jsx)(n.th,{children:"V_TYPE"})]})}),(0,r.jsx)(n.tbody,{children:(0,r.jsxs)(n.tr,{children:[(0,r.jsx)(n.td,{children:"S_INFO"}),(0,r.jsx)(n.td,{children:"V_TEXT"})]})})]}),`
`,(0,r.jsxs)(n.h3,{id:"文本示例-sketch",children:[(0,r.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文本示例-sketch",children:"#"}),"文本示例 sketch"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"cpp",children:(0,r.jsxs)(n.code,{children:[(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"/*"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Documentation: https://www.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" * Support Forum: https://forum.mysensors.org"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:" */"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"// Enable debug prints to serial monitor"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_DEBUG"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MY_RADIO_NRF24"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <MySensors.h>"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#include"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <SPI.h>"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "TextSensor"'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" SV"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0"'})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"#define"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" textMsg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" V_TEXT"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"bool"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" initialValueSent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" setup"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:") {"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" presentation"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  sendSketchInfo"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(SN"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" SV);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"  present"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" S_INFO"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "TextSensor1"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" loop"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"() {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"!"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"initialValueSent) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Sending initial value"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Send initial values."})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"textMsg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"-"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"));"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Requesting initial value from controller"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    request"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"(CHILD_ID"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_TEXT);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    wait"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"2000"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" C_SET"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_TEXT);"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(n.span,{className:"line"}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" receive"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:" MyMessage"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" &"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"message) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"type "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"=="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" V_TEXT) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"    if"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"!"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"initialValueSent) {"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Receiving initial value from controller"'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"      initialValueSent "}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Dummy print"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"print"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Message: "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"print"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"sensor);"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"print"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:'", Message: "'}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    Serial"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"println"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"getString"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"());"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Send message to controller"})}),`
`,(0,r.jsxs)(n.span,{className:"line",children:[(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"    send"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"textMsg"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"getString"}),(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"()));"})]}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(n.span,{className:"line",children:(0,r.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:n}={...i.R(),...s.components};return n?(0,r.jsx)(n,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmysensors.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"串口网关",text:"串口网关",depth:3},{id:"mqtt-网关",text:"MQTT 网关",depth:3},{id:"以太网网关",text:"以太网网关",depth:3},{id:"常规选项",text:"常规选项",depth:3},{id:"呈现presentation",text:"呈现（Presentation）",depth:2},{id:"smartsleep",text:"SmartSleep",depth:2},{id:"消息验证",text:"消息验证",depth:2},{id:"调试日志",text:"调试日志",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"mysensors-14-及更高版本",text:"MySensors 1.4 及更高版本",depth:3},{id:"mysensors-15-及更高版本",text:"MySensors 1.5 及更高版本",depth:3},{id:"二进制传感器示例-sketch",text:"二进制传感器示例 sketch",depth:3},{id:"气候climate",text:"气候（Climate）",depth:2},{id:"mysensors-15-及更高版本-1",text:"MySensors 1.5 及更高版本",depth:3},{id:"mysensors-2x-的气候示例-sketch",text:"MySensors 2.x 的气候示例 sketch",depth:3},{id:"窗帘cover",text:"窗帘（Cover）",depth:2},{id:"mysensors-14",text:"MySensors 1.4",depth:3},{id:"mysensors-15-及更高版本-2",text:"MySensors 1.5 及更高版本",depth:3},{id:"mysensors-24-及更高版本",text:"MySensors 2.4 及更高版本",depth:3},{id:"窗帘示例-sketch",text:"窗帘示例 sketch",depth:3},{id:"基于电机运行时间进行位置测量的窗帘-sketch-示例",text:"基于电机运行时间进行位置测量的窗帘 sketch 示例",depth:4},{id:"设备跟踪器device-tracker",text:"设备跟踪器（Device tracker）",depth:2},{id:"mysensors-20-及更高版本",text:"MySensors 2.0 及更高版本",depth:3},{id:"mysensors-2x-的设备跟踪器示例-sketch",text:"MySensors 2.x 的设备跟踪器示例 sketch",depth:3},{id:"灯light",text:"灯（Light）",depth:2},{id:"mysensors-14-1",text:"MySensors 1.4",depth:3},{id:"mysensors-15-及更高版本-3",text:"MySensors 1.5 及更高版本",depth:3},{id:"mysensors-2x-的灯示例-sketch",text:"MySensors 2.x 的灯示例 sketch",depth:4},{id:"遥控器remote",text:"遥控器（Remote）",depth:2},{id:"mysensors-14-及更高版本-1",text:"MySensors 1.4 及更高版本",depth:3},{id:"mysensors-15-及更高版本-4",text:"MySensors 1.5 及更高版本",depth:3},{id:"红外收发器示例-sketch",text:"红外收发器示例 sketch",depth:3},{id:"传感器sensor",text:"传感器（Sensor）",depth:2},{id:"mysensors-14-及更高版本-2",text:"MySensors 1.4 及更高版本",depth:3},{id:"mysensors-15-及更高版本-5",text:"MySensors 1.5 及更高版本",depth:4},{id:"mysensors-20-及更高版本-1",text:"MySensors 2.0 及更高版本",depth:3},{id:"自定义计量单位",text:"自定义计量单位",depth:3},{id:"mysensors-2x-的传感器示例-sketch",text:"MySensors 2.x 的传感器示例 sketch",depth:3},{id:"开关switch",text:"开关（Switch）",depth:2},{id:"mysensors-14-及更高版本-3",text:"MySensors 1.4 及更高版本",depth:3},{id:"mysensors-15-及更高版本-6",text:"MySensors 1.5 及更高版本",depth:3},{id:"mysensors-20-及更高版本-2",text:"MySensors 2.0 及更高版本",depth:3},{id:"开关示例-sketch",text:"开关示例 sketch",depth:3},{id:"文本text",text:"文本（Text）",depth:2},{id:"mysensors-20-及更高版本-3",text:"MySensors 2.0 及更高版本",depth:3},{id:"文本示例-sketch",text:"文本示例 sketch",depth:3}],title:"MySensors",headingTitle:"MySensors",frontmatter:{title:"MySensors",ha_release:.73,ha_domain:"mysensors",ha_integration_type:"hub",ha_category:["Boards & hardware interfaces"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@MartinHjelmare","@functionpointer"],ha_platforms:["binary_sensor","climate","cover","device_tracker","light","remote","sensor","switch","text"],description:"将 MySensors 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 MySensors 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},e.d(n,{},{default:a})}}]);