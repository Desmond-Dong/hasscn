"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zd"],{rMq(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function a(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(s.p,{children:"这是一个适用于符合 DSMR（Dutch Smart Meter Requirements，荷兰智能电表要求）标准的比利时、荷兰、卢森堡和瑞典智能电表的传感器平台，这些电表也被称为“Slimme meter”或“P1 poort”。此集成不支持带有“HAN 端口”的瑞典电表。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["目前通过 Nigel Dokter 开发的 ",(0,n.jsx)(s.a,{href:"https://github.com/ndokter/dsmr_parser",rel:"noopener noreferrer",target:"_blank",children:"dsmr_parser"})," 模块支持 DSMR V2.2、V3、V4、V5、比利时 V5 变体、卢森堡 V5 变体（Smarty）、瑞典 V5 变体以及 EasyMeter Q3D（德国）。"]}),`
`,(0,n.jsxs)(s.li,{children:["有关 DSMR 的官方信息，请参阅：",(0,n.jsx)(s.a,{href:"https://www.netbeheernederland.nl/dossiers/slimme-meter-15",rel:"noopener noreferrer",target:"_blank",children:"DSMR 文档"})]}),`
`,(0,n.jsxs)(s.li,{children:["有关 P1 端口的官方信息，请参阅：",(0,n.jsx)(s.a,{href:"https://www.netbeheernederland.nl/sites/default/files/2024-02/dsmr_5.0.2_p1_companion_standard.pdf",rel:"noopener noreferrer",target:"_blank",children:"P1 Companion Standard"})]}),`
`,(0,n.jsxs)(s.li,{children:["有关非官方的硬件连接示例，请参阅：",(0,n.jsx)(s.a,{href:"http://domoticx.com/p1-poort-slimme-meter-hardware/",rel:"noopener noreferrer",target:"_blank",children:"Domoticx"})]}),`
`,(0,n.jsxs)(s.li,{children:["有关瑞典变体的官方信息，请参阅：",(0,n.jsx)(s.a,{href:"https://www.energiforetagen.se/globalassets/energiforetagen/det-erbjuder-vi/kurser-och-konferenser/elnat/branschrekommendation-lokalt-granssnitt-v2_0-201912.pdf",rel:"noopener noreferrer",target:"_blank",children:"瑞典规范"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["有关 E.ON 匈牙利变体的官方信息，请参阅：",(0,n.jsx)(s.a,{href:"https://www.eon.hu/content/dam/eon/eon-hungary/documents/Lakossagi/aram/muszaki-ugyek/P1_port_felhasznaloi_interfesz_felhasznaloi_tajekoztato_%2020240702.pdf",rel:"noopener noreferrer",target:"_blank",children:"E.ON 匈牙利 P1 端口规范"})]}),`
`,(0,n.jsxs)(s.li,{children:["有关 RFXCOM 硬件，请参阅 ",(0,n.jsx)(s.a,{href:"https://rfxcom.com/download/RFXtrx_User_Guide.pdf",rel:"noopener noreferrer",target:"_blank",children:"RFXtrx 用户指南第 19 章"}),"，了解支持的 P1 智能电表连接方式。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/screenshots/dsmr.png"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["对于比利时电表，请选择 DSMR 版本 ",(0,n.jsx)(s.code,{children:"5B"})]}),`
`,(0,n.jsxs)(s.li,{children:["对于荷兰电表，请选择 DSMR 版本 ",(0,n.jsx)(s.code,{children:"2.2"}),"、",(0,n.jsx)(s.code,{children:"4"})," 或 ",(0,n.jsx)(s.code,{children:"5"})]}),`
`,(0,n.jsxs)(s.li,{children:["对于卢森堡电表，请选择 DSMR 版本 ",(0,n.jsx)(s.code,{children:"5L"})]}),`
`,(0,n.jsxs)(s.li,{children:["对于瑞典电表，请选择 DSMR 版本 ",(0,n.jsx)(s.code,{children:"5S"})]}),`
`,(0,n.jsxs)(s.li,{children:["对于 EasyMeter Q3D，请选择 DSMR 版本 ",(0,n.jsx)(s.code,{children:"Q3D"})]}),`
`,(0,n.jsxs)(s.li,{children:["对于 E-ON 匈牙利电表（以及大多数其他匈牙利电表），请选择 DSMR 版本 ",(0,n.jsx)(s.code,{children:"5EONHU"})]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsxs)(s.p,{children:["要配置 DSMR 集成的选项，请前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，并在 DSMR 卡片上按 ",(0,n.jsx)(s.strong,{children:"选项"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"更新间隔时间",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新间隔时间",children:"#"}),"更新间隔时间"]}),`
`,(0,n.jsx)(s.p,{children:"通常，智能电表每 5-10 秒发送一次新数据。此值定义了实体（entity）更新之间的最小时间间隔（以秒为单位）。将此值设置为 0 将在每次从智能电表接收到数据时更新实体。"}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsx)(s.p,{children:`
减少默认的更新间隔时间会增加生成的事件数量，并可能使系统被事件淹没。`})}),`
`,(0,n.jsxs)(s.h3,{id:"支持的电表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的电表",children:"#"}),"支持的电表"]}),`
`,(0,n.jsx)(s.p,{children:"此集成已知适用于以下电表："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Iskra ME382 / MT382（DSMR 2.2）"}),`
`,(0,n.jsx)(s.li,{children:"ISKRA AM550（DSMR 5.0）"}),`
`,(0,n.jsx)(s.li,{children:"Landis+Gyr E350（DSMR 4）"}),`
`,(0,n.jsx)(s.li,{children:"Landis+Gyr E360（DSMR 5）*"}),`
`,(0,n.jsx)(s.li,{children:"Landis+Gyr ZCF110 / ZM F110（DSMR 4.2）"}),`
`,(0,n.jsx)(s.li,{children:"Kaifa E0026"}),`
`,(0,n.jsx)(s.li,{children:"Kaifa MA304C（DSMR 4.2）"}),`
`,(0,n.jsx)(s.li,{children:"Kamstrup 382JxC（DSMR 2.2）"}),`
`,(0,n.jsx)(s.li,{children:"Sagemcom XS210 ESMR5"}),`
`,(0,n.jsx)(s.li,{children:"Sagemcom T211"}),`
`,(0,n.jsx)(s.li,{children:"Sagemcom MA304"}),`
`,(0,n.jsx)(s.li,{children:"Ziv E0058 ESMR5"}),`
`,(0,n.jsx)(s.li,{children:"EasyMeter Q3D"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:`备注：
* E360 需要专用的 P1 线缆，多家网店有专门针对 E360 出售此类线缆。`}),`
`,(0,n.jsxs)(s.h3,{id:"m-bus-支持",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#m-bus-支持",children:"#"}),"M-Bus 支持"]}),`
`,(0,n.jsxs)(s.p,{children:["智能电表可以有多个子设备，也称为 ",(0,n.jsx)(s.a,{href:"https://m-bus.com/",rel:"noopener noreferrer",target:"_blank",children:"M-Bus"}),` 设备。
对于 `,(0,n.jsx)(s.abbr,{title:"Dutch smart meter requirement",children:"DSMR"})," 5B 版本，已添加对水和燃气 M-Bus 设备的支持。这意味着您的 ",(0,n.jsx)(s.abbr,{title:"Dutch smart meter requirement",children:"DSMR"}),` 电表上最多可以有 4 个子设备。
以前仅支持 1 个燃气表，现在支持多个燃气表和水表。`]}),`
`,(0,n.jsxs)(s.h3,{id:"比利时-dsmr-5b-诊断",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#比利时-dsmr-5b-诊断",children:"#"}),"比利时 DSMR 5B 诊断"]}),`
`,(0,n.jsx)(s.p,{children:"比利时 DSMR 5B 电表可以提供额外的诊断信息，包括 P1 版本、电表标识符、电闸位置和电表文本消息。当这些字段存在于电表报文中时，燃气 M-Bus 设备还可以公开其设备类型、表标识符和阀门位置。"}),`
`,(0,n.jsxs)(s.p,{children:["这些额外的静态诊断实体默认处于禁用状态。要使用其中某个实体，请前往 ",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"设备与服务"})," > ",(0,n.jsx)(s.strong,{children:"DSMR Smart Meter"}),"，选择该设备，并在其设置中启用该实体。可用实体取决于首次成功接收到的报文中包含的字段。"]}),`
`,(0,n.jsxs)(s.h4,{id:"历史月度最大需量",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#历史月度最大需量",children:"#"}),"历史月度最大需量"]}),`
`,(0,n.jsxs)(s.p,{children:["如果比利时 DSMR 5B 电表提供历史最大需量缓冲区，则 ",(0,n.jsx)(s.strong,{children:"历史月度最大需量"})," 传感器会以 kW 为单位显示最近一个已完成月份的峰值功率。其 ",(0,n.jsx)(s.code,{children:"monthly_peaks"})," 属性包含可用的月度记录，包括月份、以 kW 为单位的峰值功率以及峰值发生的时间。"]}),`
`,(0,n.jsx)(s.p,{children:"例如："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"monthly_peaks"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"month"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2025-09"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    peak"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3.175"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    occurred"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2025-09-28T16:15:00+00:00"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"month"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2025-10"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    peak"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3.277"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    occurred"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2025-10-29T16:30:00+00:00"'})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"occurred"})," 时间戳包含其时区偏移量。这是一个传感器，其属性中包含月度峰值列表，而不是每个月一个单独的传感器。可用月份数量取决于电表的数据；无效的占位记录会被排除。此集成不会从 Home Assistant 自身的统计信息中重建缺失的峰值。"]}),`
`,(0,n.jsxs)(s.h3,{id:"连接到电表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接到电表",children:"#"}),"连接到电表"]}),`
`,(0,n.jsxs)(s.p,{children:[`可以通过 USB 转串口连接器直接连接到电表，或通过串口转网络代理进行连接。
有关将 RFXtrx433XL 或 RFX433 连接到 P1 智能电表的详细信息，请参阅 `,(0,n.jsx)(s.a,{href:"https://rfxcom.com/download/RFXtrx_User_Guide.pdf",rel:"noopener noreferrer",target:"_blank",children:"RFXtrx 用户指南第 19 章"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"usb-串口转换器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#usb-串口转换器",children:"#"}),"USB 串口转换器："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"廉价（Banggood/ebay）通用 PL2303"}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://www.sossolutions.nl/slimme-meter-kabel",rel:"noopener noreferrer",target:"_blank",children:"SOS Solutions"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://nl.aliexpress.com/item/32945187155.html",rel:"noopener noreferrer",target:"_blank",children:"AliExpress"})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["Docker 用户必须通过在运行命令中添加 ",(0,n.jsx)(s.code,{children:"--device /dev/ttyUSB21:/dev/ttyUSB21"})," 来允许 Docker 访问 USB 转串口转换器："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:'$ docker run --device /dev/ttyUSB0:/dev/ttyUSB0 -d --name="home-assistant" -v /home/USERNAME/hass:/config -v /etc/localtime:/etc/localtime:ro --net=host {{ site.installation.container }}'})})})})}),`
`,(0,n.jsxs)(s.h4,{id:"串口转网络代理",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#串口转网络代理",children:"#"}),"串口转网络代理："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://ser2net.sourceforge.net",rel:"noopener noreferrer",target:"_blank",children:"ser2net"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://github.com/legolasbo/smartmeterBridge",rel:"noopener noreferrer",target:"_blank",children:"Smart Meter bridge"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://www.wiznet.io/product-item/wiz110sr/",rel:"noopener noreferrer",target:"_blank",children:"WIZnet WIZ110SR"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://www.domohab.be/categorie-produit/passerelle/",rel:"noopener noreferrer",target:"_blank",children:"esp8266 SmartMeter (Poluket)"}),"（为 DSMR5 / ESMR5 电表创建）"]}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://smartgateways.nl/",rel:"noopener noreferrer",target:"_blank",children:"Smart Gateways NL"})}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"DIY 解决方案（基于 ESP8266）："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://github.com/daniel-jong/esp8266_p1meter",rel:"noopener noreferrer",target:"_blank",children:"esp8266_p1meter (daniel-jong)"}),"（在 ESP8266 上解析并发布到 MQTT）"]}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://github.com/mmakaay/dsmr-reader-for-esphome",rel:"noopener noreferrer",target:"_blank",children:"DSMR reader for ESPHome (mmakaay)"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://github.com/DavyLandman/p1-esp8266",rel:"noopener noreferrer",target:"_blank",children:"p1-esp8266 (DavyLandman)"}),"（将 ESP8266 变成串口转发器）"]}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://github.com/maximevince/Simple-DSMR-P1-meter",rel:"noopener noreferrer",target:"_blank",children:"Simple DSMR P1 Meter (maximevince)"})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置-1",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 DSMR Smart Meter hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=dsmr",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=dsmr",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"DSMR Smart Meter"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"ser2net 3.x.x 的可选配置示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sh",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example /etc/ser2net.conf for proxying USB/serial connections to DSMRv4 smart meters"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"2001:raw:600:/dev/ttyUSB0:115200"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" NONE"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 1STOPBIT"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 8DATABITS"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" XONXOFF"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" LOCAL"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -RTSCTS"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"或"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sh",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example /etc/ser2net.conf for proxying USB/serial connections to DSMRv2.2 smart meters"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"2001:raw:600:/dev/ttyUSB0:9600"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" EVEN"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 1STOPBIT"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 7DATABITS"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" XONXOFF"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" LOCAL"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -RTSCTS"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"ser2net 4.x.x 的可选配置示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sh",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example /etc/ser2net.yaml for proxying USB/serial connections to DSMRv4 smart meters"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"connection:"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:" &"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"con0096"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"    accepter:"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" tcp,2001"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"    enable:"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" on"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"    options:"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"      banner:"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" *banner"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"      kickolduser:"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"      telnet-brk-on-sync:"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"    connector:"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" serialdev,"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"              /dev/ttyUSB0,"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"              115200n81,local"})})]})})}),`
`,(0,n.jsx)(s.p,{children:"Smart Meter Bridge 的可选配置示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"serial_port"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/dev/ttyUSB0"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"dsmr_version"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "4"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"server"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  port"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 9988"})]})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"技术概述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#技术概述",children:"#"}),"技术概述"]}),`
`,(0,n.jsx)(s.p,{children:"DSMR 是荷兰智能电表必须遵守的标准。它规定智能电表必须通过串口每 10 秒（对于 DSMR 5.0 设备为每秒）发送一次“报文”（telegram）。"}),`
`,(0,n.jsx)(s.p,{children:"此报文的内容因版本而异，但通常由包含“obis”（Object Identification System，对象标识系统，即某个值的数字 ID）的行以及随后的值和单位组成。"}),`
`,(0,n.jsx)(s.p,{children:"比利时、卢森堡和瑞典的智能电表提供的报文内容大体相同。"}),`
`,(0,n.jsxs)(s.p,{children:["此模块使用 ",(0,n.jsx)(s.code,{children:"dsmr_parser"})," 模块设置一个异步读取循环，该循环等待完整的报文，对其进行解析，并将其作为 ",(0,n.jsx)(s.code,{children:"obis"}),"/对象映射的字典放入异步队列中。每个值的数值和单位可以从对象的属性中读取。由于每个 DSMR 版本的 ",(0,n.jsx)(s.code,{children:"obis"})," 都是已知的，因此此集成的实体是在引导（bootstrap）期间创建的。"]}),`
`,(0,n.jsx)(s.p,{children:"另一个循环（DSMR 类）会读取报文队列，存储/缓存最新的报文，并通知实体报文已更新。"})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fdsmr.md"]={toc:[{id:"配置",text:"配置",depth:3},{id:"选项",text:"选项",depth:3},{id:"更新间隔时间",text:"更新间隔时间",depth:4},{id:"支持的电表",text:"支持的电表",depth:3},{id:"m-bus-支持",text:"M-Bus 支持",depth:3},{id:"比利时-dsmr-5b-诊断",text:"比利时 DSMR 5B 诊断",depth:3},{id:"历史月度最大需量",text:"历史月度最大需量",depth:4},{id:"连接到电表",text:"连接到电表",depth:3},{id:"usb-串口转换器",text:"USB 串口转换器：",depth:4},{id:"串口转网络代理",text:"串口转网络代理：",depth:4},{id:"配置-1",text:"配置",depth:2},{id:"技术概述",text:"技术概述",depth:3}],title:"DSMR Smart Meter",headingTitle:"",frontmatter:{title:"DSMR Smart Meter",ha_release:.34,ha_domain:"dsmr",ha_integration_type:"hub",ha_category:["Meters & monitoring","Meters & leak detection"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@Robbie1221"],ha_platforms:["diagnostics","sensor"],description:"将 DSMR 智能电表集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 DSMR 智能电表集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);