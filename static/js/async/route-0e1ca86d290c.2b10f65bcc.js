"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["oo"],{z2k(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"1-wire",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#1-wire",children:"#"}),"1-Wire"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"1-Wire"})," 集成 集成将 1-Wire 总线上的设备接入 Home Assistant。1-Wire 是一种低成本总线，在 DIY 项目中非常流行。一对双绞线即可连接多个温度传感器、计数器和输入/输出芯片。"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成连接到一个 ",(0,n.jsx)(s.a,{href:"https://owfs.org/",rel:"noopener noreferrer",target:"_blank",children:"owserver"})," 实例，由它与您的 1-Wire 适配器通信。例如，您可以："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"使用 DS18B20 传感器监测房间、冰柜、鱼缸或供暖管道的温度。"}),`
`,(0,n.jsx)(s.li,{children:"使用 DS2423 计数器统计水表、燃气表或电表的脉冲。"}),`
`,(0,n.jsx)(s.li,{children:"使用 DS2408 或 DS2413 输入/输出芯片控制继电器并读取触点状态。"}),`
`,(0,n.jsx)(s.li,{children:"使用多合一传感器测量湿度、气压或光照。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["每个 1-Wire 设备都有一个全局唯一的 ID。前两个字符是设备系列（family），集成据此判断设备类型。例如，",(0,n.jsx)(s.code,{children:"28.FF5C68521604"})," 是一个 DS18B20 温度传感器（系列 ",(0,n.jsx)(s.code,{children:"28"}),"）。"]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"支持以下设备系列："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"05"})}),"：",(0,n.jsx)(s.a,{href:"https://datasheets.maximintegrated.com/en/ds/DS2405.pdf",rel:"noopener noreferrer",target:"_blank",children:"DS2405"})," 可寻址开关"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"10"})}),"：",(0,n.jsx)(s.a,{href:"https://www.maximintegrated.com/en/products/sensors/DS18S20.html",rel:"noopener noreferrer",target:"_blank",children:"DS18S20"})," 温度传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"12"})}),"：",(0,n.jsx)(s.a,{href:"https://datasheets.maximintegrated.com/en/ds/DS2406.pdf",rel:"noopener noreferrer",target:"_blank",children:"DS2406"})," 双路可寻址开关，也用于 TAI-8570 气压传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"1D"})}),"：",(0,n.jsx)(s.a,{href:"https://datasheets.maximintegrated.com/en/ds/DS2423.pdf",rel:"noopener noreferrer",target:"_blank",children:"DS2423"})," 双路计数器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"1F"})}),"：",(0,n.jsx)(s.a,{href:"https://datasheets.maximintegrated.com/en/ds/DS2409.pdf",rel:"noopener noreferrer",target:"_blank",children:"DS2409"})," 总线分支耦合器，会创建一个没有实体的设备"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"20"})}),"：",(0,n.jsx)(s.a,{href:"https://datasheets.maximintegrated.com/en/ds/DS2450.pdf",rel:"noopener noreferrer",target:"_blank",children:"DS2450"})," 四路模数转换器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"22"})}),"：",(0,n.jsx)(s.a,{href:"https://datasheets.maximintegrated.com/en/ds/DS1822.pdf",rel:"noopener noreferrer",target:"_blank",children:"DS1822"})," 温度传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"26"})})," 和 ",(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"A6"})}),"：",(0,n.jsx)(s.a,{href:"https://datasheets.maximintegrated.com/en/ds/DS2438.pdf",rel:"noopener noreferrer",target:"_blank",children:"DS2438"})," 智能电池监测器，常用作多合一传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"28"})}),"：",(0,n.jsx)(s.a,{href:"https://datasheets.maximintegrated.com/en/ds/DS18B20.pdf",rel:"noopener noreferrer",target:"_blank",children:"DS18B20"})," 温度传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"29"})}),"：",(0,n.jsx)(s.a,{href:"https://datasheets.maximintegrated.com/en/ds/DS2408.pdf",rel:"noopener noreferrer",target:"_blank",children:"DS2408"})," 8 通道可寻址开关"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"30"})}),"：",(0,n.jsx)(s.a,{href:"https://pdfserv.maximintegrated.com/en/ds/DS2760.pdf",rel:"noopener noreferrer",target:"_blank",children:"DS2760"})," 电池监测器，常与 K 型热电偶搭配使用"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"3A"})}),"：",(0,n.jsx)(s.a,{href:"https://datasheets.maximintegrated.com/en/ds/DS2413.pdf",rel:"noopener noreferrer",target:"_blank",children:"DS2413"})," 双通道可寻址开关"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"3B"})}),"：",(0,n.jsx)(s.a,{href:"https://datasheets.maximintegrated.com/en/ds/DS1825.pdf",rel:"noopener noreferrer",target:"_blank",children:"DS1825"})," 温度传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"42"})}),"：",(0,n.jsx)(s.a,{href:"https://datasheets.maximintegrated.com/en/ds/DS28EA00.pdf",rel:"noopener noreferrer",target:"_blank",children:"DS28EA00"})," 温度传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"7E"})}),"：",(0,n.jsx)(s.a,{href:"https://www.embeddeddatasystems.com/assets/images/supportFiles/manuals/EN-UserMan%20%20OW-ENV%20Sensor%20v13.pdf",rel:"noopener noreferrer",target:"_blank",children:"Embedded Data Systems"})," 多合一传感器：EDS0065（温度和湿度）、EDS0066（温度和气压）以及 EDS0068（温度、湿度、气压和光照）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"EF"})}),"：Hobby Boards 温湿度传感器、土壤湿度计和集线器"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["系列为 ",(0,n.jsx)(s.code,{children:"01"}),"（ID 芯片）和 ",(0,n.jsx)(s.code,{children:"81"}),"（适配器 ID 芯片）的设备会被识别，但它们不提供任何实体。"]}),`
`,(0,n.jsxs)(s.h3,{id:"基于-ds2438-和-ds2760-的多合一传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基于-ds2438-和-ds2760-的多合一传感器",children:"#"}),"基于 DS2438 和 DS2760 的多合一传感器"]}),`
`,(0,n.jsx)(s.p,{children:"DS2438 和 DS2760 常被用作通用测量芯片。通过添加标准组件，它们可以测量湿度、气压、光照或热电偶温度。owserver 为这些配置提供了现成的转换，集成会读取这些转换结果："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"湿度"}),"：在 DS2438 上连接兼容的 Honeywell（HIH3600、HIH4000、HIH5030）或 Humirel（HTM1735）传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"气压"}),"：在 DS2438 上连接 B1-R1-A 气压计"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"照度"}),"：在 DS2438 上连接 S3-R1-A 光照传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"热电偶温度"}),"：在 DS2760 上连接 K 型热电偶"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["这些芯片的原始测量值也可以作为单独的实体获取。更多详情，请参阅 ",(0,n.jsx)(s.a,{href:"https://owfs.org/index_php_page_ds2438.html",rel:"noopener noreferrer",target:"_blank",children:"DS2438"})," 和 ",(0,n.jsx)(s.a,{href:"https://owfs.org/index_php_page_ds2760.html",rel:"noopener noreferrer",target:"_blank",children:"DS2760"})," 的 owfs 文档。"]}),`
`,(0,n.jsx)(s.p,{children:"AAG Electronica 的 TAI-8570 将 DS2406 与气压计和温度传感器组合在一起。集成可以读取其气压和温度。"}),`
`,(0,n.jsx)(s.p,{children:"Hobby Boards 曾销售 DIY 1-Wire 板卡。该公司已不再运营，但集成仍然支持其温湿度传感器、土壤湿度计和集线器。"}),`
`,(0,n.jsxs)(s.h2,{id:"不支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"以下设备不受支持："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["未在",(0,n.jsx)(s.a,{href:"#supported-devices",children:"支持的设备"}),"中列出的设备系列和类型。集成会忽略它们，并在日志中写入警告。"]}),`
`,(0,n.jsx)(s.li,{children:"无法通过 owserver 访问的 1-Wire 设备，例如未通过 owserver 而直接连接到 Raspberry Pi GPIO 引脚的传感器。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"一个 1-Wire 适配器，例如 USB、串口或 I2C 适配器，并将您的设备连接到其上。"}),`
`,(0,n.jsxs)(s.li,{children:["一个可以访问该适配器的 owserver 实例。owserver 是 ",(0,n.jsx)(s.a,{href:"https://owfs.org/",rel:"noopener noreferrer",target:"_blank",children:"owfs 1-Wire 文件系统"}),"的一部分。您可以在与 Home Assistant 相同的机器上运行它，也可以在网络上另一台机器上运行。如果您使用 Home Assistant Operating System，可以将 owserver 作为社区 应用 安装。"]}),`
`,(0,n.jsxs)(s.li,{children:["owserver 的主机名或 IP 地址以及端口。默认端口为 ",(0,n.jsx)(s.code,{children:"4304"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 1-Wire hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=onewire",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=onewire",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"1-Wire"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 可以自动发现 owserver，无论是在它向网络广播自身时，还是当它作为 应用 运行时。在这种情况下，当 Home Assistant 询问时确认设置即可。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Host"})}),"：您的 owserver 实例的主机名或 IP 地址。默认为 ",(0,n.jsx)(s.code,{children:"localhost"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Port"})}),"：您的 owserver 实例的端口。默认为 ",(0,n.jsx)(s.code,{children:"4304"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以更改集成读取 DS18B20 温度传感器（系列 ",(0,n.jsx)(s.code,{children:"28"}),"）时使用的精度。较低的精度使传感器响应更快，但准确性较低。所选精度显示在",(0,n.jsx)(s.strong,{children:"温度"}),"实体的 ",(0,n.jsx)(s.code,{children:"device_file"})," 属性中，例如 ",(0,n.jsx)(s.code,{children:"/28.FF5C68521604/temperature11"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["此选项仅更改 Home Assistant 读取传感器的方式。要更改存储在传感器本身的分辨率，请改用",(0,n.jsx)(s.strong,{children:"温度分辨率"}),"选择实体。"]}),`
`,(0,n.jsxs)(s.p,{children:["要更改选项，请前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(s.strong,{children:"1-Wire"}),"，然后选择该条目上的齿轮图标 [mdi:cog-outline]。保存选项后，Home Assistant 会重新加载该集成。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Reset all device customizations"})}),"：将所有设备的选项重置为默认值。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Customize specific devices"})}),"：选择您要配置的 DS18B20 传感器。随后 Home Assistant 会询问每个所选传感器的",(0,n.jsx)(s.strong,{children:"传感器精度"}),"。如果没有连接 DS18B20 传感器，Home Assistant 会显示未找到可配置的设备。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Sensor precision"})}),"：温度读数的精度：",(0,n.jsx)(s.strong,{children:"默认"}),"、",(0,n.jsx)(s.strong,{children:"9 位"}),"、",(0,n.jsx)(s.strong,{children:"10 位"}),"、",(0,n.jsx)(s.strong,{children:"11 位"}),"或 ",(0,n.jsx)(s.strong,{children:"12 位"}),"。默认为",(0,n.jsx)(s.strong,{children:"默认"}),"，即使用存储在传感器中的精度。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.p,{children:["集成会为它在总线上找到的每个 1-Wire 设备创建一个设备。连接到 DS2409 耦合器的设备会与该耦合器关联。每个实体都有一个 ",(0,n.jsx)(s.code,{children:"device_file"})," 属性，包含该值在 owserver 中的路径，例如 ",(0,n.jsx)(s.code,{children:"/28.FF5C68521604/temperature"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["许多实体",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认处于禁用状态"}),"，这样集成就不会从总线读取不必要的数据。您可以在设备页面上启用它们。"]}),`
`,(0,n.jsxs)(s.h3,{id:"二元传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二元传感器",children:"#"}),"二元传感器"]}),`
`,(0,n.jsx)(s.p,{children:"所有二元传感器默认处于禁用状态。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Sensed"}),"、",(0,n.jsx)(s.strong,{children:"Sensed A"}),"/",(0,n.jsx)(s.strong,{children:"B"})," 和 ",(0,n.jsx)(s.strong,{children:"Sensed 0"}),"–",(0,n.jsx)(s.strong,{children:"7"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：输入通道的状态"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：DS2405（",(0,n.jsx)(s.code,{children:"05"}),"）、DS2406（",(0,n.jsx)(s.code,{children:"12"}),"）、DS2408（",(0,n.jsx)(s.code,{children:"29"}),"）和 DS2413（",(0,n.jsx)(s.code,{children:"3A"}),"）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Hub short on branch 0"}),"–",(0,n.jsx)(s.strong,{children:"3"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：集线器分支上是否检测到短路"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：Hobby Boards 集线器（",(0,n.jsx)(s.code,{children:"EF"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"选择器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择器",children:"#"}),"选择器"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"温度分辨率"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：存储在温度传感器中的分辨率"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"选项"}),"：9 位（0.5°C，最快，最长 93.75ms）、10 位（0.25°C，最长 187.5ms）、11 位（0.125°C，最长 375ms）、12 位（0.0625°C，最慢，最长 750ms）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：DS18B20（",(0,n.jsx)(s.code,{children:"28"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"备注"}),"：此实体默认处于禁用状态"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"温度"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：测得的温度"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：温度传感器（",(0,n.jsx)(s.code,{children:"10"}),"、",(0,n.jsx)(s.code,{children:"22"}),"、",(0,n.jsx)(s.code,{children:"28"}),"、",(0,n.jsx)(s.code,{children:"3B"}),"、",(0,n.jsx)(s.code,{children:"42"}),"）、带 TAI-8570 的 DS2406（",(0,n.jsx)(s.code,{children:"12"}),"）、DS2438（",(0,n.jsx)(s.code,{children:"26"}),"、",(0,n.jsx)(s.code,{children:"A6"}),"）、DS2760（",(0,n.jsx)(s.code,{children:"30"}),"）、Embedded Data Systems（",(0,n.jsx)(s.code,{children:"7E"}),"）以及 Hobby Boards 温湿度传感器（",(0,n.jsx)(s.code,{children:"EF"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"备注"}),"：对于 TAI-8570 默认处于禁用状态"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"湿度"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：测得的相对湿度"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：DS2438（",(0,n.jsx)(s.code,{children:"26"}),"、",(0,n.jsx)(s.code,{children:"A6"}),"）、Embedded Data Systems EDS0065 和 EDS0068（",(0,n.jsx)(s.code,{children:"7E"}),"）以及 Hobby Boards 温湿度传感器（",(0,n.jsx)(s.code,{children:"EF"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"备注"}),"：对于 DS2438 默认处于禁用状态"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"HIH3600 湿度"}),"、",(0,n.jsx)(s.strong,{children:"HIH4000 湿度"}),"、",(0,n.jsx)(s.strong,{children:"HIH5030 湿度"}),"和 ",(0,n.jsx)(s.strong,{children:"HTM1735 湿度"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：相对湿度，针对连接到 DS2438 的湿度传感器进行了换算"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：DS2438（",(0,n.jsx)(s.code,{children:"26"}),"、",(0,n.jsx)(s.code,{children:"A6"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"备注"}),"：这些实体默认处于禁用状态"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"原始湿度"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：修正前的相对湿度"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：Hobby Boards 温湿度传感器（",(0,n.jsx)(s.code,{children:"EF"}),"）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"气压"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：测得的气压，单位为 mbar"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：带 TAI-8570 的 DS2406（",(0,n.jsx)(s.code,{children:"12"}),"）、带 B1-R1-A 的 DS2438（",(0,n.jsx)(s.code,{children:"26"}),"、",(0,n.jsx)(s.code,{children:"A6"}),"）以及 Embedded Data Systems EDS0066 和 EDS0068（",(0,n.jsx)(s.code,{children:"7E"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"备注"}),"：对于 DS2406 和 DS2438 默认处于禁用状态"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"照度"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：测得的光照强度，单位为 lx"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：带 S3-R1-A 的 DS2438（",(0,n.jsx)(s.code,{children:"26"}),"、",(0,n.jsx)(s.code,{children:"A6"}),"）以及 Embedded Data Systems EDS0068（",(0,n.jsx)(s.code,{children:"7E"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"备注"}),"：对于 DS2438 默认处于禁用状态"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"计数器 A"}),"/",(0,n.jsx)(s.strong,{children:"B"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：每个计数器输入的脉冲计数"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：DS2423（",(0,n.jsx)(s.code,{children:"1D"}),"）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"电压 A"}),"–",(0,n.jsx)(s.strong,{children:"D"})," 和 ",(0,n.jsx)(s.strong,{children:"最新电压 A"}),"–",(0,n.jsx)(s.strong,{children:"D"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：每个输入的电压"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：DS2450（",(0,n.jsx)(s.code,{children:"20"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"备注"}),"：",(0,n.jsx)(s.strong,{children:"电压"}),"会启动一次新的转换，而",(0,n.jsx)(s.strong,{children:"最新电压"}),"读取上一次转换的值。",(0,n.jsx)(s.strong,{children:"最新电压"}),"实体默认处于禁用状态"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"VAD 电压"}),"、",(0,n.jsx)(s.strong,{children:"VDD 电压"}),"和 ",(0,n.jsx)(s.strong,{children:"VIS 电压差"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：DS2438 测得的原始电压"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：DS2438（",(0,n.jsx)(s.code,{children:"26"}),"、",(0,n.jsx)(s.code,{children:"A6"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"备注"}),"：这些实体默认处于禁用状态"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"电压"}),"、",(0,n.jsx)(s.strong,{children:"VIS 电压梯度"}),"和",(0,n.jsx)(s.strong,{children:"热电偶 K 温度"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：DS2760 测得的原始电压，以及所连接 K 型热电偶的温度"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：DS2760（",(0,n.jsx)(s.code,{children:"30"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"备注"}),"：这些实体默认处于禁用状态"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"湿度 0"}),"–",(0,n.jsx)(s.strong,{children:"3"})," 或 ",(0,n.jsx)(s.strong,{children:"湿润度 0"}),"–",(0,n.jsx)(s.strong,{children:"3"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：每个通道的土壤湿度（单位为 cbar）或叶片湿润度（单位为 %），取决于为该通道配置的传感器类型"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：Hobby Boards 土壤湿度计（",(0,n.jsx)(s.code,{children:"EF"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"备注"}),"：使用",(0,n.jsx)(s.strong,{children:"叶片传感器"}),"或",(0,n.jsx)(s.strong,{children:"湿度传感器"}),"开关更改通道的传感器类型后，请重新加载集成以获取对应的实体"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsx)(s.p,{children:"所有开关默认处于禁用状态。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可编程输入输出"}),"、",(0,n.jsx)(s.strong,{children:"可编程输入输出 A"}),"/",(0,n.jsx)(s.strong,{children:"B"})," 和",(0,n.jsx)(s.strong,{children:"可编程输入输出 0"}),"–",(0,n.jsx)(s.strong,{children:"7"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：打开或关闭输出通道"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：DS2405（",(0,n.jsx)(s.code,{children:"05"}),"）、DS2406（",(0,n.jsx)(s.code,{children:"12"}),"）、DS2408（",(0,n.jsx)(s.code,{children:"29"}),"）和 DS2413（",(0,n.jsx)(s.code,{children:"3A"}),"）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"锁存器 A"}),"/",(0,n.jsx)(s.strong,{children:"B"})," 和",(0,n.jsx)(s.strong,{children:"锁存器 0"}),"–",(0,n.jsx)(s.strong,{children:"7"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：输入通道的活动锁存器，记录输入是否发生变化"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：DS2406（",(0,n.jsx)(s.code,{children:"12"}),"）和 DS2408（",(0,n.jsx)(s.code,{children:"29"}),"）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"电流 A/D 控制"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：打开或关闭 DS2438 的电流测量"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：DS2438（",(0,n.jsx)(s.code,{children:"26"}),"、",(0,n.jsx)(s.code,{children:"A6"}),"）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"集线器分支 0"}),"–",(0,n.jsx)(s.strong,{children:"3"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：打开或关闭集线器分支"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：Hobby Boards 集线器（",(0,n.jsx)(s.code,{children:"EF"}),"）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"叶片传感器 0"}),"–",(0,n.jsx)(s.strong,{children:"3"})," 和",(0,n.jsx)(s.strong,{children:"湿度传感器 0"}),"–",(0,n.jsx)(s.strong,{children:"3"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：将每个通道的传感器类型设置为叶片湿润度或土壤湿度"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"适用于"}),"：Hobby Boards 土壤湿度计（",(0,n.jsx)(s.code,{children:"EF"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"1-wire-自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#1-wire-自动化示例",children:"#"}),"1-Wire 自动化示例"]}),`
`,(0,n.jsx)(s.p,{children:`1-Wire 传感器和开关常用于监测和控制家中的各种事物。
以下是一些帮助您入门的想法。`}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化冰柜温度过高时收到通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化冰柜温度过高时收到通知",children:"#"}),"自动化：冰柜温度过高时收到通知"]}),`
`,(0,n.jsx)(s.p,{children:"在冰柜中使用 DS18B20 温度传感器，当温度超过 -10°C 持续 10 分钟时向手机发送通知。请将示例中的实体 ID 替换为您的传感器和手机的实体 ID。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：您冰柜的",(0,n.jsx)(s.strong,{children:"温度"}),"传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"高于"}),"：",(0,n.jsx)(s.code,{children:"-10"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"持续至少"}),"：10 分钟"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：My Device（",(0,n.jsx)(s.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"冰柜温度过高时发送通知的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the freezer gets too warm"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.28_ff5c68521604_temperature"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      above: -10"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      for:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        minutes: 10"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The freezer temperature is above -10°C."'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化温室变冷时打开加热器继电器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化温室变冷时打开加热器继电器",children:"#"}),"自动化：温室变冷时打开加热器继电器"]}),`
`,(0,n.jsxs)(s.p,{children:["使用温度传感器和连接到 DS2413 输出的继电器来保护植物免受霜冻。此示例在温度降至 5°C 以下时打开继电器。",(0,n.jsx)(s.strong,{children:"可编程输入输出"}),"开关默认处于禁用状态，因此请先启用您使用的那个。请将示例中的实体 ID 替换为您的传感器和开关的实体 ID。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：您温室的",(0,n.jsx)(s.strong,{children:"温度"}),"传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"低于"}),"：",(0,n.jsx)(s.code,{children:"5"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：打开开关
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：您继电器的",(0,n.jsx)(s.strong,{children:"可编程输入输出 A"})," 开关"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"温室变冷时打开加热器继电器的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn on the greenhouse heater when it gets cold"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.28_a05966040000_temperature"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 5"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switch.turn_on"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.3a_0b2c4e000000_programmed_input_output_a"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"1-Wire"})," 集成每 30 秒轮询一次每个实体。"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成还会每 5 分钟扫描一次总线以查找新设备。新设备及其实体会自动添加，因此连接新传感器后无需重新加载集成。在 DS2409 耦合器上，集成会同时搜索 ",(0,n.jsx)(s.code,{children:"main"})," 和 ",(0,n.jsx)(s.code,{children:"aux"})," 两个分支。"]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"该集成仅连接到 owserver。它无法直接从适配器或 Raspberry Pi 的 GPIO 引脚读取 1-Wire 设备。"}),`
`,(0,n.jsx)(s.li,{children:"总线分支仅支持使用 DS2409 耦合器。"}),`
`,(0,n.jsx)(s.li,{children:"只有 DS18B20 温度传感器具有配置选项。"}),`
`,(0,n.jsxs)(s.li,{children:["您从总线上断开的设备不会被自动移除，因为暂时无法访问的设备与已移除的设备看起来是一样的。要移除不再使用的设备，请参阅",(0,n.jsx)(s.a,{href:"#removing-a-device-you-no-longer-use",children:"移除不再使用的设备"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"连接新设备后，最多可能需要 5 分钟才会出现在 Home Assistant 中。"}),`
`,(0,n.jsx)(s.li,{children:"在 Hobby Boards 土壤湿度计上，传感器类型的更改只有在重新加载集成后才会生效。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"Home Assistant 无法连接到 owserver"}),`
`,(0,n.jsxs)(s.h3,{id:"症状设置失败并出现连接错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置失败并出现连接错误",children:"#"}),"症状：设置失败并出现连接错误"]}),`
`,(0,n.jsxs)(s.p,{children:["设置集成时，您会收到 Home Assistant 连接失败的错误。或者，设置完成后，集成显示",(0,n.jsx)(s.strong,{children:"与 1-Wire 服务器通信出错"}),"，后跟主机和端口。"]}),`
`,(0,n.jsxs)(s.h4,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 无法访问您输入的主机和端口上的 owserver。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"如果 Home Assistant 启动时 owserver 不可访问，集成会自动重试。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"检查 owserver 是否正在运行，以及它是否可以访问您的 1-Wire 适配器。"}),`
`,(0,n.jsxs)(s.li,{children:["检查主机和端口。默认端口为 ",(0,n.jsx)(s.code,{children:"4304"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 owserver 运行在另一台机器上，请检查它是否接受来自您网络的连接，而不仅仅是来自 ",(0,n.jsx)(s.code,{children:"localhost"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 owserver 的地址发生了变化，请前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(s.strong,{children:"1-Wire"}),"，然后选择条目旁边的三个点 [mdi:dots-vertical] 菜单，并选择",(0,n.jsx)(s.strong,{children:"重新配置"}),"。输入新的主机和端口。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"总线上的设备未出现"}),`
`,(0,n.jsxs)(s.h3,{id:"症状已连接的设备在-home-assistant-中缺失",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状已连接的设备在-home-assistant-中缺失",children:"#"}),"症状：已连接的设备在 Home Assistant 中缺失"]}),`
`,(0,n.jsx)(s.p,{children:"设备已连接到总线，但 Home Assistant 未显示它。"}),`
`,(0,n.jsxs)(s.h4,{id:"描述-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["集成只会添加",(0,n.jsx)(s.a,{href:"#supported-devices",children:"支持的设备系列"}),"中的设备，并且每 5 分钟扫描一次新设备。该设备也可能对 owserver 不可见。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"等待 5 分钟以进行下一次扫描。"}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open 设置 > 系统 > 日志 in your Home Assistant instance."})}),"，查找集成忽略未知设备系列或类型的消息。"]}),`
`,(0,n.jsxs)(s.li,{children:["检查该设备是否出现在 owserver 中，例如使用 ",(0,n.jsx)(s.code,{children:"owdir"})," 命令或在 owhttpd 网页界面中查看。"]}),`
`,(0,n.jsx)(s.li,{children:"检查设备的接线。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"部分实体缺失"}),`
`,(0,n.jsxs)(s.h3,{id:"症状设备的实体数量少于本页所列",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设备的实体数量少于本页所列",children:"#"}),"症状：设备的实体数量少于本页所列"]}),`
`,(0,n.jsx)(s.p,{children:"设备出现在 Home Assistant 中，但它的部分实体缺失。"}),`
`,(0,n.jsxs)(s.h4,{id:"描述-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"许多实体默认处于禁用状态，包括所有二元传感器和开关。某些实体只有在连接了相应硬件时才存在，例如 TAI-8570 传感器。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(s.strong,{children:"1-Wire"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"选择该设备。"}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"+N 个已禁用的实体"}),"，其中 N 是已禁用实体的数量。"]}),`
`,(0,n.jsx)(s.li,{children:"选择该实体，然后选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,n.jsxs)(s.li,{children:["打开",(0,n.jsx)(s.strong,{children:"已启用"}),"，并选择",(0,n.jsx)(s.strong,{children:"更新"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"实体不可用"}),`
`,(0,n.jsxs)(s.h3,{id:"症状实体显示为不可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状实体显示为不可用",children:"#"}),"症状：实体显示为不可用"]}),`
`,(0,n.jsxs)(s.p,{children:["实体显示为",(0,n.jsx)(s.strong,{children:"不可用"}),"，并且 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open 设置 > 系统 > 日志 in your Home Assistant instance."})})," 中包含一条关于获取数据出错的消息。"]}),`
`,(0,n.jsxs)(s.h4,{id:"描述-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 无法从 owserver 读取该值。这通常发生在设备与总线的连接丢失时。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"检查设备的接线和供电。"}),`
`,(0,n.jsx)(s.li,{children:"检查该设备是否仍出现在 owserver 中。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"实体会在下一次成功读取时自动恢复。"}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"DS18B20 报告 85°C"}),`
`,(0,n.jsxs)(s.h3,{id:"症状ds18b20-温度传感器报告-85c",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状ds18b20-温度传感器报告-85c",children:"#"}),"症状：DS18B20 温度传感器报告 85°C"]}),`
`,(0,n.jsx)(s.p,{children:"DS18B20 温度传感器突然报告 85°C，尽管实际温度并非如此。"}),`
`,(0,n.jsxs)(s.h4,{id:"描述-4",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-4",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"85°C 是 DS18B20 的上电默认值。当传感器在测量过程中断电时会报告该值，例如由于接线问题或使用寄生供电时。无法区分真实的 85°C 读数和错误的读数。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-4",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-4",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"检查传感器的接线。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果可能，请使用单独的供电线为传感器供电，而不是寄生供电。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["如果问题仍然存在，您可以创建一个模板传感器 辅助元素 来过滤该值。前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open 设置 > 设备与服务 > 辅助元素 in your Home Assistant instance."})}),"，创建一个",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/template/index.html",children:"模板传感器"}),"，并使用如下状态模板："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" states("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'sensor.28_a05966040000_temperature'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") | float(0) "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"!="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" 85 %}"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {{ states("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'sensor.28_a05966040000_temperature'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"else"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  None"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"endif"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`]}),`
`]}),`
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
`]}),`
`,(0,n.jsxs)(s.h3,{id:"移除不再使用的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除不再使用的设备",children:"#"}),"移除不再使用的设备"]}),`
`,(0,n.jsx)(s.p,{children:"集成不会移除您从总线上断开的设备。要移除设备："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"将设备从总线上断开。"}),`
`,(0,n.jsx)(s.li,{children:"等待最多 5 分钟，直到下一次总线扫描。"}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(s.strong,{children:"1-Wire"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择该设备，然后选择三个点 [mdi:dots-vertical] 菜单并选择",(0,n.jsx)(s.strong,{children:"删除"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"您只能删除集成在总线上不再找到的设备。如果您之后重新连接该设备，它会在下一次扫描时再次被添加。"})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(d,{...e})}):d(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fonewire.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"基于-ds2438-和-ds2760-的多合一传感器",text:"基于 DS2438 和 DS2760 的多合一传感器",depth:3},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二元传感器",text:"二元传感器",depth:3},{id:"选择器",text:"选择器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"1-wire-自动化示例",text:"1-Wire 自动化示例",depth:2},{id:"自动化冰柜温度过高时收到通知",text:"自动化：冰柜温度过高时收到通知",depth:3},{id:"自动化温室变冷时打开加热器继电器",text:"自动化：温室变冷时打开加热器继电器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状设置失败并出现连接错误",text:"症状：设置失败并出现连接错误",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状已连接的设备在-home-assistant-中缺失",text:"症状：已连接的设备在 Home Assistant 中缺失",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状设备的实体数量少于本页所列",text:"症状：设备的实体数量少于本页所列",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"症状实体显示为不可用",text:"症状：实体显示为不可用",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"症状ds18b20-温度传感器报告-85c",text:"症状：DS18B20 温度传感器报告 85°C",depth:3},{id:"描述-4",text:"描述",depth:4},{id:"解决方法-4",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"移除不再使用的设备",text:"移除不再使用的设备",depth:3}],title:"1-Wire",headingTitle:"1-Wire",frontmatter:{title:"1-Wire",ha_release:.12,ha_domain:"onewire",ha_integration_type:"hub",ha_category:["Boards & hardware interfaces","Temperature & humidity"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@garbled1","@epenet"],ha_platforms:["binary_sensor","diagnostics","select","sensor","switch"],description:"关于如何使用 owserver 将 1-Wire 传感器和开关集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何使用 owserver 将 1-Wire 传感器和开关集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);