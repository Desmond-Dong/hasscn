"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5dg"],{pO(e,i,s){s.N(i);var r=s.r("X1"),n=s.r("l"),d=s.r("A");function h(e){let i={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",hr:"hr",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(i.h1,{id:"blebox-devices",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#blebox-devices",children:"#"}),"BleBox devices"]}),`
`,(0,r.jsxs)(i.p,{children:[(0,r.jsx)(i.a,{href:"https://blebox.eu/",rel:"noopener noreferrer",target:"_blank",children:"BleBox"})," 生产用于家庭自动化的紧凑型、低功耗、功能丰富的 Wi-Fi 设备。您可以在 ",(0,r.jsx)(i.a,{href:"https://blebox.eu/en/products/",rel:"noopener noreferrer",target:"_blank",children:"BleBox 产品页面"})," 和 ",(0,r.jsx)(i.a,{href:"https://blebox.eu/en/products/katalog/",rel:"noopener noreferrer",target:"_blank",children:"BleBox 产品目录"})," 中查看完整的产品系列。"]}),`
`,(0,r.jsxs)(i.h2,{id:"使用场景",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"自动控制您的卷帘、百叶窗以及车库门或大门。例如，在日落时或风速超过设定阈值时关闭它们。"}),`
`,(0,r.jsx)(i.li,{children:"通过单一仪表盘管理您的灯具和调光器，并创建根据一天中的时间或人员占用情况调节亮度的自动化。"}),`
`,(0,r.jsx)(i.li,{children:"使用 smartMeter DIN 设备监测能耗，并将数据用于 Home Assistant 能源仪表盘。"}),`
`,(0,r.jsx)(i.li,{children:"使用 saunaBox 或 thermoBox 自动化您的桑拿房或供暖系统，设置目标温度，让您到家时即可使用。"}),`
`,(0,r.jsx)(i.li,{children:"通过 actionBox 作为桥接，从墙壁按钮和遥控器触发自动化，无需更换您现有的开关。"}),`
`,(0,r.jsx)(i.li,{children:"当 floodSensor 检测到水，或 airSensor 报告的空气质量降至可接受水平以下时，接收通知。"}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"前提条件",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(i.p,{children:"在 Home Assistant 能够发现您的 BleBox 设备之前，该设备必须已连接到您的 Wi-Fi 网络。"}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:["按照 ",(0,r.jsx)(i.a,{href:"https://blebox.eu/start",rel:"noopener noreferrer",target:"_blank",children:"BleBox 入门指南"}),"，使用 wBox 应用将您的设备连接到 Wi-Fi 网络。"]}),`
`,(0,r.jsx)(i.li,{children:"连接后，Home Assistant 将自动发现该设备。"}),`
`]}),`
`,(0,r.jsx)(d.P,{type:"note",title:"Note",children:(0,r.jsx)(i.p,{children:`
为获得最佳体验，请确保您的 BleBox 设备已安装最新的可用固件。`})}),`
`,(0,r.jsxs)(i.h2,{id:"配置",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(i.p,{children:"要将 BleBox devices device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=blebox",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(i.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["转到 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:[`在右下角，选择
`,(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=blebox",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["搜索 ",(0,r.jsx)(i.strong,{children:"BleBox devices"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Host"})}),"：您的 BleBox 设备的 IP 地址或主机名，例如 ",(0,r.jsx)(i.code,{children:"192.168.1.100"})," 或 ",(0,r.jsx)(i.code,{children:"blebox-device.local"}),"。主机名只有在您的本地网络中能够解析时才有效。您可以在路由器或 wBox 应用中找到该地址。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Port"})}),"：用于与您的 BleBox 设备通信的端口。默认端口为 ",(0,r.jsx)(i.code,{children:"80"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Username"})}),"：您的 BleBox 设备的用户名（如果您已设置访问凭据）。此项为可选。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Password"})}),"：您的 BleBox 设备的密码（如果您已设置访问凭据）。此项为可选。"]}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"数据更新",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(i.p,{children:"此集成使用本地轮询来获取 BleBox 设备的当前状态。轮询间隔取决于实体类型："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"灯光、传感器、开关和气候实体每 5 秒轮询一次。"}),`
`,(0,r.jsx)(i.li,{children:"二进制传感器、按钮和卷帘每 30 秒轮询一次（Home Assistant 默认值）。"}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"blebox-控制器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#blebox-控制器",children:"#"}),"BleBox 控制器"]}),`
`,(0,r.jsxs)(i.h3,{id:"rollergate",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rollergate",children:"#"}),"rollerGate"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"关闭"}),`
`,(0,r.jsx)(i.li,{children:"位置"}),`
`,(0,r.jsx)(i.li,{children:"停止"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"gatebox",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gatebox",children:"#"}),"gateBox"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-1",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-1",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开（触发主输出）"}),`
`,(0,r.jsx)(i.li,{children:"关闭（触发主输出）"}),`
`,(0,r.jsx)(i.li,{children:"大门状态（打开、关闭、未知）"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"附加功能",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能",children:"#"}),"附加功能"]}),`
`,(0,r.jsx)(i.p,{children:"辅助输出的呈现方式取决于您在 wBox 应用或设备网页上的配置方式："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["如果设置为停止，则卷帘实体支持",(0,r.jsx)(i.strong,{children:"停止"}),"。"]}),`
`,(0,r.jsx)(i.li,{children:"如果设置为行人门或其他功能，则会添加一个按钮实体来触发该输出。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"gatebox-pro",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gatebox-pro",children:"#"}),"gateBox Pro"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-2",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-2",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开（触发主输出）"}),`
`,(0,r.jsx)(i.li,{children:"关闭（触发主输出）"}),`
`,(0,r.jsx)(i.li,{children:"大门状态（打开、关闭、未知）"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"附加功能-1",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能-1",children:"#"}),"附加功能"]}),`
`,(0,r.jsx)(i.p,{children:"辅助输出的呈现方式取决于您在 wBox 应用或设备网页上的配置方式："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["如果设置为停止，则卷帘实体支持",(0,r.jsx)(i.strong,{children:"停止"}),"。"]}),`
`,(0,r.jsx)(i.li,{children:"如果设置为行人门或其他功能，则会添加一个按钮实体来触发该输出。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"doorbox",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#doorbox",children:"#"}),"doorBox"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-3",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-3",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"门状态（打开、关闭、未知）"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"doorbox-pro",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#doorbox-pro",children:"#"}),"doorBox PRO"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-4",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-4",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"门状态（打开、关闭、未知）"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"saunabox",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#saunabox",children:"#"}),"saunaBox"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为气候（climate）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-5",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-5",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"设置目标温度"}),`
`,(0,r.jsx)(i.li,{children:"读取当前温度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"thermobox",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#thermobox",children:"#"}),"thermoBox"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 1 个气候（climate）实体和 2 个传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-6",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-6",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"设置目标温度"}),`
`,(0,r.jsx)(i.li,{children:"读取当前温度"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"附加功能-2",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能-2",children:"#"}),"附加功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"更改运行模式（制冷/制热）需要直接访问设备或通过 wBox 应用进行"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"shutterbox",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#shutterbox",children:"#"}),"shutterBox"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-7",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-7",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"关闭"}),`
`,(0,r.jsx)(i.li,{children:"停止"}),`
`,(0,r.jsx)(i.li,{children:"位置"}),`
`,(0,r.jsx)(i.li,{children:"角度调节（90 度和 180 度模式）"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"shutterboxdc",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#shutterboxdc",children:"#"}),"shutterBoxDC"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-8",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-8",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"关闭"}),`
`,(0,r.jsx)(i.li,{children:"停止"}),`
`,(0,r.jsx)(i.li,{children:"位置"}),`
`,(0,r.jsx)(i.li,{children:"角度调节"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"shutterbox-din",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#shutterbox-din",children:"#"}),"shutterBox DIN"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为卷帘（cover）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-9",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-9",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"关闭"}),`
`,(0,r.jsx)(i.li,{children:"停止"}),`
`,(0,r.jsx)(i.li,{children:"位置"}),`
`,(0,r.jsx)(i.li,{children:"角度调节（90 度和 180 度模式）"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"switchbox",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switchbox",children:"#"}),"switchBox"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 1 个开关（switch）实体和 3 个传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-10",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-10",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"有功功率测量"}),`
`,(0,r.jsx)(i.li,{children:"上一小时能耗测量"}),`
`,(0,r.jsx)(i.li,{children:"电压测量"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"switchbox-din",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switchbox-din",children:"#"}),"switchBox DIN"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 1 个开关（switch）实体和 3 个传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-11",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-11",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"有功功率测量"}),`
`,(0,r.jsx)(i.li,{children:"上一小时能耗测量"}),`
`,(0,r.jsx)(i.li,{children:"电压测量"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"switchboxd",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switchboxd",children:"#"}),"switchBoxD"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 2 个开关（switch）实体和 3 个传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-12",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-12",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"有功功率测量"}),`
`,(0,r.jsx)(i.li,{children:"上一小时能耗测量"}),`
`,(0,r.jsx)(i.li,{children:"电压测量"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"switchboxd-din",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switchboxd-din",children:"#"}),"switchBoxD DIN"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 2 个开关（switch）实体和 3 个传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-13",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-13",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"有功功率测量"}),`
`,(0,r.jsx)(i.li,{children:"上一小时能耗测量"}),`
`,(0,r.jsx)(i.li,{children:"电压测量"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"switchboxdc",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switchboxdc",children:"#"}),"switchBoxDC"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 1 个开关（switch）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-14",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-14",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"switchboxd-dc-din",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switchboxd-dc-din",children:"#"}),"switchBoxD DC DIN"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 2 个开关（switch）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-15",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-15",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"switchbox-light",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switchbox-light",children:"#"}),"switchBox LIGHT"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 1 个开关（switch）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-16",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-16",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"switchboxt-pro",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switchboxt-pro",children:"#"}),"switchBoxT PRO"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 3 个开关（switch）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-17",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-17",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"dimmerbox",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dimmerbox",children:"#"}),"dimmerBox"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为灯光（light）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-18",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-18",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"wlightbox",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wlightbox",children:"#"}),"wLightBox"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备添加到 Home Assistant，作为："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"多个 MONO 灯光实体，"}),`
`,(0,r.jsx)(i.li,{children:"1 或 2 个 CCT 灯光实体，"}),`
`,(0,r.jsx)(i.li,{children:"1 个 RGB、RGBW 或 RGBCCT 灯光实体。"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-19",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-19",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`,(0,r.jsx)(i.li,{children:"颜色（仅限 RGB、RGBW、RGBCCT 模式）"}),`
`,(0,r.jsx)(i.li,{children:"白色色温控制（仅限 RGBCCT 和 CCT 模式）"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"附加功能-3",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能-3",children:"#"}),"附加功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中更改控制模式（线性/伽马校正）。"}),`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中更改颜色模式（MONO/CCT）。"}),`
`,(0,r.jsx)(i.li,{children:"您可以创建自己的效果。效果创建器可在 wBox 应用中使用。"}),`
`,(0,r.jsx)(i.li,{children:"更改设置后，需要重新加载设备。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"wlightbox-pro",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wlightbox-pro",children:"#"}),"wLightBox PRO"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备添加到 Home Assistant，作为："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"多个 MONO 灯光实体，"}),`
`,(0,r.jsx)(i.li,{children:"1 或 2 个 CCT 灯光实体，"}),`
`,(0,r.jsx)(i.li,{children:"1 个 RGB、RGBW 或 RGBCCT 灯光实体。"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-20",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-20",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`,(0,r.jsx)(i.li,{children:"颜色（仅限 RGB、RGBW、RGBCCT 模式）"}),`
`,(0,r.jsx)(i.li,{children:"白色色温控制（仅限 RGBCCT 和 CCT 模式）"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"附加功能-4",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能-4",children:"#"}),"附加功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中更改控制模式（线性/伽马校正）。"}),`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中更改颜色模式（MONO/CCT）。"}),`
`,(0,r.jsx)(i.li,{children:"您可以创建自己的效果。效果创建器可在 wBox 应用中使用。"}),`
`,(0,r.jsx)(i.li,{children:"更改设置后，需要重新加载设备。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"wlightboxs",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wlightboxs",children:"#"}),"wLightBoxS"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为灯光（light）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-21",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-21",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"dacboxd-dc",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dacboxd-dc",children:"#"}),"dacBoxD DC"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 2 个 MONO 灯光实体或 1 个 CCT 灯光实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-22",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-22",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"亮度/线性百分比控制（取决于设备设置）"}),`
`,(0,r.jsx)(i.li,{children:"白色色温控制（仅限 CCT 模式）"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"附加功能-5",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能-5",children:"#"}),"附加功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中更改控制模式（线性/伽马校正）。"}),`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中更改颜色模式（MONO/CCT）。"}),`
`,(0,r.jsx)(i.li,{children:"可以创建自定义效果。效果创建器可在 wBox 应用中使用。"}),`
`,(0,r.jsx)(i.li,{children:"更改设置后，需要重新加载设备。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"wlightboxs-pro",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wlightboxs-pro",children:"#"}),"wLightBoxS PRO"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为灯光（light）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-23",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-23",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"pixelbox",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pixelbox",children:"#"}),"pixelBox"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为灯光（light）实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-24",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-24",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`,(0,r.jsx)(i.li,{children:"颜色"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"tempsensor",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tempsensor",children:"#"}),"tempSensor"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-25",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-25",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取温度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"tempsensorac",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tempsensorac",children:"#"}),"tempSensorAC"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-26",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-26",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取所有探头的温度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"tempsensor-pro",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tempsensor-pro",children:"#"}),"tempSensor PRO"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-27",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-27",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取所有探头的温度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"tempsensor-din",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tempsensor-din",children:"#"}),"tempSensor DIN"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-28",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-28",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取所有探头的温度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"floodsensor",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#floodsensor",children:"#"}),"floodSensor"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为湿度二进制传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-29",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-29",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取湿度状态，为“检测到”或“已清除”。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"humiditysensor",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#humiditysensor",children:"#"}),"humiditySensor"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-30",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-30",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取湿度"}),`
`,(0,r.jsx)(i.li,{children:"定期读取温度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"rainsensor",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rainsensor",children:"#"}),"rainSensor"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为二进制传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-31",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-31",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取降雨检测状态"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"inputsensord",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#inputsensord",children:"#"}),"inputSensorD"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 2 个二进制传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-32",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-32",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取 2 个输入传感器的状态"}),`
`]}),`
`,(0,r.jsx)(d.P,{type:"note",title:"Note",children:(0,r.jsxs)(i.p,{children:[`
如果您需要即时响应（无本地轮询延迟），也可以像 `,(0,r.jsx)(i.a,{href:"#actionbox-actionboxs-and-proxibox",children:"actionBox、actionBoxS 和 proxiBox"})," 一样，使用 Webhook 和自动化来集成该设备。"]})}),`
`,(0,r.jsxs)(i.h3,{id:"inputsensorq",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#inputsensorq",children:"#"}),"inputSensorQ"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 4 个二进制传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-33",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-33",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取 4 个输入传感器的状态"}),`
`]}),`
`,(0,r.jsx)(d.P,{type:"note",title:"Note",children:(0,r.jsxs)(i.p,{children:[`
如果您需要即时响应（无本地轮询延迟），也可以像 `,(0,r.jsx)(i.a,{href:"#actionbox-actionboxs-and-proxibox",children:"actionBox、actionBoxS 和 proxiBox"})," 一样，使用 Webhook 和自动化来集成该设备。"]})}),`
`,(0,r.jsxs)(i.h3,{id:"airsensor",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#airsensor",children:"#"}),"airSensor"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-34",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-34",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[`定期读取：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"pm1"}),`
`,(0,r.jsx)(i.li,{children:"pm2.5"}),`
`,(0,r.jsx)(i.li,{children:"pm10"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"co2sensor",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#co2sensor",children:"#"}),"co2Sensor"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 2 个传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-35",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-35",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取 CO2 浓度"}),`
`,(0,r.jsx)(i.li,{children:"定期读取 CO2 浓度等级描述"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"windsensor-pro",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#windsensor-pro",children:"#"}),"windSensor PRO"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-36",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-36",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取当前风速"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"luxsensor",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#luxsensor",children:"#"}),"luxSensor"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-37",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-37",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取照度（单位：lx）"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"opensensor",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#opensensor",children:"#"}),"openSensor"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 1 个传感器实体和 1 个二进制传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-38",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-38",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取打开状态（根据配置为 2 或 3 种状态）"}),`
`,(0,r.jsx)(i.li,{children:"定期读取打开/关闭状态（二进制传感器）"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"附加功能-6",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能-6",children:"#"}),"附加功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中更改检测模式。"}),`
`,(0,r.jsx)(i.li,{children:"更改设置后，需要重新加载设备。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"tanksensor-pro",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tanksensor-pro",children:"#"}),"tankSensor PRO"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为 3 个传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-39",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-39",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取水箱液位"}),`
`,(0,r.jsx)(i.li,{children:"定期读取液体高度"}),`
`,(0,r.jsx)(i.li,{children:"定期读取液体体积"}),`
`]}),`
`,(0,r.jsx)(d.P,{type:"note",title:"Note",children:(0,r.jsxs)(i.p,{children:[`
根据设备配置，某些读数可能不可用。如果探头未配置，Home Assistant 会显示修复提示。详情请参阅 `,(0,r.jsx)(i.a,{href:"#tanksensor-probe-is-not-configured",children:"tankSensor 探头未配置"}),"。"]})}),`
`,(0,r.jsxs)(i.h3,{id:"energymeter-din",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#energymeter-din",children:"#"}),"energyMeter DIN"]}),`
`,(0,r.jsx)(i.p,{children:"此集成将 BleBox 设备作为多个传感器实体添加到 Home Assistant。"}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-40",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-40",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"定期读取能耗（有功和无功，正向和反向）"}),`
`,(0,r.jsx)(i.li,{children:"定期读取功率（有功、无功和视在）"}),`
`,(0,r.jsx)(i.li,{children:"定期读取电压、电流和频率"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"附加功能-7",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能-7",children:"#"}),"附加功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中配置相数（1 或 3）。"}),`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中启用/禁用反向电能测量。"}),`
`,(0,r.jsx)(i.li,{children:"更改设置后，需要重新加载设备。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"actionboxactionboxs-和-proxibox",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#actionboxactionboxs-和-proxibox",children:"#"}),"actionBox、actionBoxS 和 proxiBox"]}),`
`,(0,r.jsx)(i.p,{children:"本集成不直接支持 actionBox、actionBoxS 和 proxiBox 设备。不过，可以通过 webhooks 和 wBox 手机应用，使用自动化将这些设备集成到 Home Assistant 中。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"使用 actionBox 及其 4 个输入，您可以在 Home Assistant 中配置最多 8 个自动化（每个按钮支持短按和长按）。"}),`
`,(0,r.jsx)(i.li,{children:"使用各有一个输入的 actionBoxS 和 proxiBox，您可以在 Home Assistant 中配置最多 2 个自动化（短按和长按/触摸）。"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:"使用 webhooks 将 actionBox、actionBoxS 或 proxiBox 集成到 Home Assistant 包含两个步骤："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#generating-the-compatible-webhook-in-home-assistant",children:"在 Home Assistant 中生成兼容的 webhook"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#configuring-the-device-in-the-wbox-app",children:"在 wBox 应用中配置设备"})}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"在-home-assistant-中生成兼容的-webhook",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-中生成兼容的-webhook",children:"#"}),"在 Home Assistant 中生成兼容的 webhook"]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，在右下角选择 ",(0,r.jsx)(i.strong,{children:"Create automation"})," 按钮。"]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{src:"/home-assistant/images/integrations/blebox/automation_create_button.png",alt:"Automations page with Create automation button"})}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["选择 ",(0,r.jsx)(i.strong,{children:"Create new automation"}),"。"]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{src:"/home-assistant/images/integrations/blebox/automation_creation.png",alt:"Create automation dialog"})}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["选择 ",(0,r.jsx)(i.strong,{children:"Webhook"})," 作为触发器类型。记下 webhook ID，稍后会用到。"]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{src:"/home-assistant/images/integrations/blebox/webhook_trigger.png",alt:"New automation with webhook trigger"})}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["在 webhook ID 旁边，选择 [mdi:cog] 齿轮图标，并确保已启用 ",(0,r.jsx)(i.strong,{children:"GET"})," 方法。"]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{src:"/home-assistant/images/integrations/blebox/webhook_get_method.png",alt:"Webhook settings with GET method enabled"})}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"通过选择 webhook ID 旁边的复制图标，将 webhook URL 复制到剪贴板。保存以备后用。"}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["如有需要，添加所需的条件（",(0,r.jsx)(i.strong,{children:"And if"})," 部分）和动作（",(0,r.jsx)(i.strong,{children:"Then do"})," 部分）。"]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{src:"/home-assistant/images/integrations/blebox/automation_action.png",alt:"Automation with action configured"})}),`
`]}),`
`]}),`
`,(0,r.jsx)(d.P,{type:"note",title:"Note",children:(0,r.jsx)(i.p,{children:`
webhook ID 稍后在第二阶段会用到，需要输入到 wBox 手机应用中。您可以选择使用更方便的文本值。但请记住，这是您网络中验证 webhook 的唯一凭据。请像对待密码一样对待此 ID。`})}),`
`,(0,r.jsxs)(i.h4,{id:"在-wbox-应用中配置设备",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-wbox-应用中配置设备",children:"#"}),"在 wBox 应用中配置设备"]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:'通过添加类型为 "send URL" 的动作来配置设备。'}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{src:"/home-assistant/images/integrations/blebox/wbox_add_action.jpg",alt:"wBox app Actions screen with Add action button"})}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"输入您在生成 webhook 时复制的 webhook URL。这就是该动作的 URL 地址。"}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{src:"/home-assistant/images/integrations/blebox/wbox_webhook_action_steps.jpg",alt:"wBox app steps: setting trigger, entering webhook URL, summary, and actions list"})}),`
`]}),`
`]}),`
`,(0,r.jsx)(d.P,{type:"note",title:"Note",children:(0,r.jsxs)(i.p,{children:[`
要使此集成流程正常工作，webhook URL 的主机必须能够在设备网络中被解析并访问。如有疑问，请参阅`,(0,r.jsx)(i.a,{href:"/home-assistant/triggers/webhook/index.html",children:"使用 webhook 触发器的自动化的一般文档"}),"。"]})}),`
`,(0,r.jsxs)(i.h3,{id:"配有-actionbox-或-simon-go-control-中枢的遥控器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配有-actionbox-或-simon-go-control-中枢的遥控器",children:"#"}),"配有 actionBox 或 Simon GO Control 中枢的遥控器"]}),`
`,(0,r.jsx)(i.p,{children:"本集成不直接支持 BleBox μWiFi 遥控器或 Simon GO Control B。您仍然可以将每个遥控器与一个中枢配对，用它们在 Home Assistant 中触发自动化。中枢接收来自遥控器的按钮按下操作，并调用 Home Assistant 中的 webhook。"}),`
`,(0,r.jsx)(i.p,{children:"您可以使用以下遥控器："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"μRemote（4 个通道，每个通道 3 个按钮 = 12 个自动化）"}),`
`,(0,r.jsx)(i.li,{children:"sRemote（1 个通道，4 个按钮 = 4 个自动化）"}),`
`,(0,r.jsx)(i.li,{children:"inBox（4 个通道，每个支持短按和长按 = 8 个自动化）"}),`
`,(0,r.jsx)(i.li,{children:"Simon 24 GO、Simon 54 GO 或 Simon 55 GO 系列的 Simon GO Control B"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:"您可以使用以下设备作为中枢："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"actionBox"}),`
`,(0,r.jsx)(i.li,{children:"Simon 24 GO、Simon 54 GO 或 Simon 55 GO 系列的 Simon GO Control"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:"您可以将任何这些遥控器与任何这些中枢配对，因此 BleBox 和 Simon GO 设备可以协同工作。例如，您可以将 μRemote 与 Simon GO Control 配对，或将 Simon GO Control B 与 actionBox 配对。"}),`
`,(0,r.jsx)(i.p,{children:"当您按下已配对遥控器上的按钮时，中枢的反应就像其某个输入上发生了触发器一样。例如，按下与 actionBox 配对的 μRemote 上的按钮 1，会触发该 actionBox 上配置了“输入 1 短按”触发器的所有动作。"}),`
`,(0,r.jsx)(i.p,{children:"遥控器按钮只激活您分配给它的那一个触发器。这不同于连接到中枢输入的物理按钮，后者的短按还会激活其他匹配的触发器，例如“上升沿”。因此，中枢通过遥控器可以处理比物理按钮更多的独立动作。"}),`
`,(0,r.jsx)(i.p,{children:"一个 actionBox 最多支持 20 个已配对的遥控器。它提供 4 个输入和 5 种触发器类型，因此您可以通过单个 actionBox 设置最多 20 个自动化。"}),`
`,(0,r.jsx)(i.p,{children:"集成遥控器包含三个步骤："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#generating-the-compatible-webhook-in-home-assistant",children:"在 Home Assistant 中生成兼容的 webhook"})}),`
`,(0,r.jsxs)(i.li,{children:["为中枢",(0,r.jsx)(i.a,{href:"#configuring-the-device-in-the-wbox-app",children:"在 wBox 应用中配置设备"})]}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#configuring-the-remote-in-the-wbox-app",children:"在 wBox 应用中配置遥控器"})}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"在-wbox-应用中配置遥控器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-wbox-应用中配置遥控器",children:"#"}),"在 wBox 应用中配置遥控器"]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["按照 ",(0,r.jsx)(i.a,{href:"https://blebox.eu/en/manuals/",rel:"noopener noreferrer",target:"_blank",children:"BleBox 手册页面"}),"上提供的遥控器配对说明，将遥控器与中枢配对。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["在 wBox 应用中，前往中枢设置并选择 ",(0,r.jsx)(i.strong,{children:"Remote controls"})," 选项卡。"]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{src:"/home-assistant/images/integrations/blebox/wbox_remote_controls.jpg",alt:"wBox app Remote controls tab showing paired remote"})}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["选择已配对的遥控器，然后选择 ",(0,r.jsx)(i.strong,{children:"Actions"}),"。"]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{src:"/home-assistant/images/integrations/blebox/wbox_remote.jpg",alt:"wBox app paired remote detail with Actions option"})}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"编辑遥控器动作："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"选择遥控器按钮应模拟的触发器，例如“短按”。"}),`
`,(0,r.jsx)(i.li,{children:"选择遥控器按钮应模拟的中枢输入，例如输入 1。"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{src:"/home-assistant/images/integrations/blebox/wbox_remote_actions.jpg",alt:"wBox app remote actions editor showing button gesture and input number"})}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["配置完成后，按下遥控器上的按钮会触发中枢，中枢会调用您在",(0,r.jsx)(i.a,{href:"#generating-the-compatible-webhook-in-home-assistant",children:"在 Home Assistant 中生成兼容的 webhook"})," 部分中设置的 webhook URL。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(i.hr,{}),`
`,(0,r.jsxs)(i.h2,{id:"blebox-inside---simon-24-go",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#blebox-inside---simon-24-go",children:"#"}),'"BleBox inside" - Simon 24 GO']}),`
`,(0,r.jsxs)(i.p,{children:["Simon 24 GO 是一系列集成了 BleBox Wi-Fi 模块的墙壁开关和配件。完整产品系列可在 ",(0,r.jsx)(i.a,{href:"https://www.kontakt-simon.com.pl/pl/Katalog/1426/",rel:"noopener noreferrer",target:"_blank",children:"Simon 24 GO 目录"}),"中查看。"]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-24-go-shutter-nez1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-24-go-shutter-nez1w01",children:"#"}),"Simon 24 GO SHUTTER (NEZ1W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 24 GO 设备（"blebox inside"）作为卷帘（cover）实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-41",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-41",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"关闭"}),`
`,(0,r.jsx)(i.li,{children:"停止"}),`
`,(0,r.jsx)(i.li,{children:"位置"}),`
`,(0,r.jsx)(i.li,{children:"百叶调节（90 度和 180 度模式）"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-24-go-switchshutt",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-24-go-switchshutt",children:"#"}),"Simon 24 GO SWITCHSHUTT"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 24 GO 设备（"blebox inside"）作为开关（switch）实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-42",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-42",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-24-go-switch-new1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-24-go-switch-new1w01",children:"#"}),"Simon 24 GO SWITCH (NEW1W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 24 GO 设备（"blebox inside"）作为 1 个开关实体和 2 个传感器实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-43",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-43",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"有功功率测量"}),`
`,(0,r.jsx)(i.li,{children:"上一小时能耗测量"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-24-go-switch-d-new2w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-24-go-switch-d-new2w01",children:"#"}),"Simon 24 GO SWITCH D (NEW2W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 24 GO 设备（"blebox inside"）作为 1 个开关实体和 2 个传感器实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-44",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-44",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"有功功率测量"}),`
`,(0,r.jsx)(i.li,{children:"上一小时能耗测量"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-24-go-switch-q-new4w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-24-go-switch-q-new4w01",children:"#"}),"Simon 24 GO SWITCH Q (NEW4W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 24 GO 设备（"blebox inside"）作为开关实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-45",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-45",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-24-go-dimmer-230v-nesl1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-24-go-dimmer-230v-nesl1w01",children:"#"}),"Simon 24 GO DIMMER 230V (NESL1W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 24 GO 设备（"blebox inside"）作为灯（light）实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-46",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-46",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-24-go-led-mono",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-24-go-led-mono",children:"#"}),"Simon 24 GO LED MONO"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 24 GO 设备（"blebox inside"）作为灯实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-47",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-47",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-24-go-rgbw-nesrgb1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-24-go-rgbw-nesrgb1w01",children:"#"}),"Simon 24 GO RGBW (NESRGB1W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 24 GO 设备（"blebox inside"）添加到 Home Assistant，作为：'}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"多个 MONO 灯实体，"}),`
`,(0,r.jsx)(i.li,{children:"1 或 2 个 CCT 灯实体，"}),`
`,(0,r.jsx)(i.li,{children:"1 个 RGB 或 RGBW 灯实体。"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-48",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-48",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`,(0,r.jsx)(i.li,{children:"颜色（仅限 RGB、RGBW 模式）"}),`
`,(0,r.jsx)(i.li,{children:"白色色温控制（仅限 CCT 模式）"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"附加功能-8",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能-8",children:"#"}),"附加功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中更改控制模式（线性 / 伽马校正）。"}),`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中更改颜色模式（MONO/CCT）。"}),`
`,(0,r.jsx)(i.li,{children:"您可以创建自己的效果。效果创建器可在 wBox 应用中使用。"}),`
`,(0,r.jsx)(i.li,{children:"更改设置后，需要重新加载设备。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-24-go-control-nek1w01-和-simon-24-go-groupshutt",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-24-go-control-nek1w01-和-simon-24-go-groupshutt",children:"#"}),"Simon 24 GO CONTROL (NEK1W.01) 和 Simon 24 GO GROUPSHUTT"]}),`
`,(0,r.jsx)(i.p,{children:"本集成不直接支持 Simon 24 GO Control 和 Simon 24 GO groupShutt 设备。不过，可以通过 webhooks 和 wBox 手机应用，使用自动化将这些设备集成到 Home Assistant 中。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"使用 Simon 24 GO Control 及其 4 个按钮，您可以在 Home Assistant 中配置最多 8 个自动化（每个按钮支持短按和长按）。"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:"配置包含两个步骤："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#generating-the-compatible-webhook-in-home-assistant",children:"在 Home Assistant 中生成兼容的 webhook"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#configuring-the-device-in-the-wbox-app",children:"在 wBox 应用中配置设备"})}),`
`]}),`
`,(0,r.jsxs)(i.p,{children:["Simon 24 GO Control 也可以作为遥控器（如 μRemote 或 Simon GO Control B）的中枢使用。详情请参阅",(0,r.jsx)(i.a,{href:"#remotes-with-an-actionbox-or-simon-go-control-hub",children:"配有 actionBox 或 Simon GO Control 中枢的遥控器"}),"。"]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-24-go-control-b-nenb1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-24-go-control-b-nenb1w01",children:"#"}),"Simon 24 GO CONTROL B (NENB1W.01)"]}),`
`,(0,r.jsxs)(i.p,{children:["本集成不直接支持 Simon 24 GO Control B 设备。您可以将其作为遥控器与 actionBox 或 Simon GO Control 中枢配对使用。详情请参阅",(0,r.jsx)(i.a,{href:"#remotes-with-an-actionbox-or-simon-go-control-hub",children:"配有 actionBox 或 Simon GO Control 中枢的遥控器"}),"。"]}),`
`,(0,r.jsxs)(i.h2,{id:"blebox-inside---simon-54-go",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#blebox-inside---simon-54-go",children:"#"}),'"BleBox inside" - Simon 54 GO']}),`
`,(0,r.jsxs)(i.p,{children:["Simon 54 GO 是一系列集成了 BleBox Wi-Fi 模块的墙壁开关和配件。完整产品系列可在 ",(0,r.jsx)(i.a,{href:"https://www.kontakt-simon.com.pl/pl/Katalog/1252/",rel:"noopener noreferrer",target:"_blank",children:"Simon 54 GO 目录"}),"中查看。"]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-54-go-shutter-dez1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-54-go-shutter-dez1w01",children:"#"}),"Simon 54 GO SHUTTER (DEZ1W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 54 GO 设备（"blebox inside"）作为卷帘（cover）实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-49",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-49",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"关闭"}),`
`,(0,r.jsx)(i.li,{children:"停止"}),`
`,(0,r.jsx)(i.li,{children:"位置"}),`
`,(0,r.jsx)(i.li,{children:"百叶调节（90 度和 180 度模式）"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-54-go-switchshutt",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-54-go-switchshutt",children:"#"}),"Simon 54 GO SWITCHSHUTT"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 54 GO 设备（"blebox inside"）作为开关实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-50",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-50",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-54-go-switch-dew1wa01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-54-go-switch-dew1wa01",children:"#"}),"Simon 54 GO SWITCH (DEW1WA.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 54 GO 设备（"blebox inside"）作为 1 个开关实体和 2 个传感器实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-51",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-51",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"有功功率测量"}),`
`,(0,r.jsx)(i.li,{children:"上一小时能耗测量"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-54-go-switch-d-dew2w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-54-go-switch-d-dew2w01",children:"#"}),"Simon 54 GO SWITCH D (DEW2W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 54 GO 设备（"blebox inside"）作为 1 个开关实体和 2 个传感器实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-52",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-52",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"有功功率测量"}),`
`,(0,r.jsx)(i.li,{children:"上一小时能耗测量"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-54-go-switch-q-dew4w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-54-go-switch-q-dew4w01",children:"#"}),"Simon 54 GO SWITCH Q (DEW4W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 54 GO 设备（"blebox inside"）作为开关实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-53",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-53",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-54-go-dimmer-230v-desl1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-54-go-dimmer-230v-desl1w01",children:"#"}),"Simon 54 GO DIMMER 230V (DESL1W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 54 GO 设备（"blebox inside"）作为灯实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-54",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-54",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-54-go-led-mono-desw1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-54-go-led-mono-desw1w01",children:"#"}),"Simon 54 GO LED MONO (DESW1W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 54 GO 设备（"blebox inside"）作为灯实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-55",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-55",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-54-go-rgbw-desrgb1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-54-go-rgbw-desrgb1w01",children:"#"}),"Simon 54 GO RGBW (DESRGB1W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 54 GO 设备（"blebox inside"）添加到 Home Assistant，作为：'}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"多个 MONO 灯实体，"}),`
`,(0,r.jsx)(i.li,{children:"1 或 2 个 CCT 灯实体，"}),`
`,(0,r.jsx)(i.li,{children:"1 个 RGB 或 RGBW 灯实体。"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-56",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-56",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`,(0,r.jsx)(i.li,{children:"颜色（仅限 RGB、RGBW 模式）"}),`
`,(0,r.jsx)(i.li,{children:"白色色温控制（仅限 CCT 模式）"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"附加功能-9",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能-9",children:"#"}),"附加功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中更改控制模式（线性 / 伽马校正）。"}),`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中更改颜色模式（MONO/CCT）。"}),`
`,(0,r.jsx)(i.li,{children:"您可以创建自己的效果。效果创建器可在 wBox 应用中使用。"}),`
`,(0,r.jsx)(i.li,{children:"更改设置后，需要重新加载设备。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-54-go-control-dek1w01-和-simon-54-go-groupshutt",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-54-go-control-dek1w01-和-simon-54-go-groupshutt",children:"#"}),"Simon 54 GO CONTROL (DEK1W.01) 和 Simon 54 GO GROUPSHUTT"]}),`
`,(0,r.jsx)(i.p,{children:"本集成不直接支持 Simon 54 GO Control 和 Simon 54 GO groupShutt 设备。不过，可以通过 webhooks 和 wBox 手机应用，使用自动化将这些设备集成到 Home Assistant 中。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"使用 Simon 54 GO Control 及其 4 个按钮，您可以在 Home Assistant 中配置最多 8 个自动化（每个按钮支持短按和长按）。"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:"配置包含两个步骤："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#generating-the-compatible-webhook-in-home-assistant",children:"在 Home Assistant 中生成兼容的 webhook"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#configuring-the-device-in-the-wbox-app",children:"在 wBox 应用中配置设备"})}),`
`]}),`
`,(0,r.jsxs)(i.p,{children:["Simon 54 GO Control 也可以作为遥控器（如 μRemote 或 Simon GO Control B）的中枢使用。详情请参阅",(0,r.jsx)(i.a,{href:"#remotes-with-an-actionbox-or-simon-go-control-hub",children:"配有 actionBox 或 Simon GO Control 中枢的遥控器"}),"。"]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-54-go-control-b-denb1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-54-go-control-b-denb1w01",children:"#"}),"Simon 54 GO CONTROL B (DENB1W.01)"]}),`
`,(0,r.jsxs)(i.p,{children:["本集成不直接支持 Simon 54 GO Control B 设备。您可以将其作为遥控器与 actionBox 或 Simon GO Control 中枢配对使用。详情请参阅",(0,r.jsx)(i.a,{href:"#remotes-with-an-actionbox-or-simon-go-control-hub",children:"配有 actionBox 或 Simon GO Control 中枢的遥控器"}),"。"]}),`
`,(0,r.jsxs)(i.h2,{id:"blebox-inside---simon-55-go",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#blebox-inside---simon-55-go",children:"#"}),'"BleBox inside" - Simon 55 GO']}),`
`,(0,r.jsxs)(i.p,{children:["Simon 55 GO 是一系列集成了 BleBox Wi-Fi 模块的墙壁开关和配件。完整产品系列可在 ",(0,r.jsx)(i.a,{href:"https://www.kontakt-simon.com.pl/pl/Katalog/1257/",rel:"noopener noreferrer",target:"_blank",children:"Simon 55 GO 目录"}),"中查看。"]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-55-go-shutter-tez1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-55-go-shutter-tez1w01",children:"#"}),"Simon 55 GO SHUTTER (TEZ1W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 55 GO 设备（"blebox inside"）作为卷帘（cover）实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"主要支持的功能-57",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要支持的功能-57",children:"#"}),"主要支持的功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"关闭"}),`
`,(0,r.jsx)(i.li,{children:"停止"}),`
`,(0,r.jsx)(i.li,{children:"位置"}),`
`,(0,r.jsx)(i.li,{children:"百叶调节（90 度和 180 度模式）"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-55-go-socket-tegz1w02",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-55-go-socket-tegz1w02",children:"#"}),"Simon 55 GO SOCKET (TEGZ1W.02)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 55 GO 设备（"blebox inside"）作为一个开关实体和 3 个传感器实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"有功功率测量"}),`
`,(0,r.jsx)(i.li,{children:"上一小时能耗测量"}),`
`,(0,r.jsx)(i.li,{children:"电压测量"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-55-go-switchshutt",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-55-go-switchshutt",children:"#"}),"Simon 55 GO SWITCHSHUTT"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 55 GO 设备（"blebox inside"）作为一个开关实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-1",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-1",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-55-go-switch-tew1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-55-go-switch-tew1w01",children:"#"}),"Simon 55 GO SWITCH (TEW1W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 55 GO 设备（"blebox inside"）作为一个开关实体和 2 个传感器实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-2",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-2",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"有功功率测量"}),`
`,(0,r.jsx)(i.li,{children:"上一小时能耗测量"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-55-go-switch-d-tew2w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-55-go-switch-d-tew2w01",children:"#"}),"Simon 55 GO SWITCH D (TEW2W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 55 GO 设备（"blebox inside"）作为一个开关实体和 2 个传感器实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-3",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-3",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"有功功率测量"}),`
`,(0,r.jsx)(i.li,{children:"上一小时能耗测量"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-55-go-switch-q-tew4w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-55-go-switch-q-tew4w01",children:"#"}),"Simon 55 GO SWITCH Q (TEW4W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 55 GO 设备（"blebox inside"）作为一个开关实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-4",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-4",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-55-go-dimmer-230v-tesl1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-55-go-dimmer-230v-tesl1w01",children:"#"}),"Simon 55 GO DIMMER 230V (TESL1W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 55 GO 设备（"blebox inside"）作为一个灯光实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-5",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-5",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-55-go-led-mono-tesw1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-55-go-led-mono-tesw1w01",children:"#"}),"Simon 55 GO LED MONO (TESW1W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 55 GO 设备（"blebox inside"）作为一个灯光实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-6",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-6",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-55-go-rgbw-tesrgb1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-55-go-rgbw-tesrgb1w01",children:"#"}),"Simon 55 GO RGBW (TESRGB1W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 55 GO 设备（"blebox inside"）添加到 Home Assistant，作为：'}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"多个 MONO 灯光实体，"}),`
`,(0,r.jsx)(i.li,{children:"1 或 2 个 CCT 灯光实体，"}),`
`,(0,r.jsx)(i.li,{children:"1 个 RGB 或 RGBW 灯光实体。"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-7",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-7",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`,(0,r.jsx)(i.li,{children:"颜色（仅 RGB、RGBW 模式）"}),`
`,(0,r.jsx)(i.li,{children:"白色色温控制（仅 CCT 模式）"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"附加功能-10",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能-10",children:"#"}),"附加功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中更改控制模式（线性 / 伽马校正）。"}),`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中更改颜色模式（MONO/CCT）。"}),`
`,(0,r.jsx)(i.li,{children:"您可以创建自己的效果。效果创建器可在 wBox 应用中使用。"}),`
`,(0,r.jsx)(i.li,{children:"设置更改后，需要重新加载设备。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-55-go-thermo-tetd2w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-55-go-thermo-tetd2w01",children:"#"}),"Simon 55 GO THERMO (TETD2W.01)"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Simon 55 GO 设备（"blebox inside"）作为一个气候实体和 2 个传感器实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-8",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-8",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"设置目标温度"}),`
`,(0,r.jsx)(i.li,{children:"读取当前温度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-55-go-control-tek1w01-和-simon-55-go-groupshutt",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-55-go-control-tek1w01-和-simon-55-go-groupshutt",children:"#"}),"Simon 55 GO CONTROL (TEK1W.01) 和 Simon 55 GO GROUPSHUTT"]}),`
`,(0,r.jsx)(i.p,{children:"本集成不直接支持 Simon 55 GO Control 和 Simon 55 GO groupShutt 设备。不过，可以通过 wBox 移动应用使用基于 webhook 的自动化（automation）来将这些设备集成到 Home Assistant。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"使用 Simon 55 GO Control 及其 4 个按钮，您可以在 Home Assistant 中配置最多 8 个自动化（每个按钮支持短按和长按）。"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:"配置分为两个步骤："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#generating-the-compatible-webhook-in-home-assistant",children:"在 Home Assistant 中生成兼容的 webhook"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#configuring-the-device-in-the-wbox-app",children:"在 wBox 应用中配置设备"})}),`
`]}),`
`,(0,r.jsxs)(i.p,{children:[`Simon 55 GO Control 还可以作为遥控器的集线器（hub）使用，例如 μRemote 或 Simon GO Control B。
详情请参阅`,(0,r.jsx)(i.a,{href:"#remotes-with-an-actionbox-or-simon-go-control-hub",children:"带 actionBox 或 Simon GO Control 集线器的遥控器"}),"。"]}),`
`,(0,r.jsxs)(i.h3,{id:"simon-55-go-control-b-tenb1w01",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simon-55-go-control-b-tenb1w01",children:"#"}),"Simon 55 GO CONTROL B (TENB1W.01)"]}),`
`,(0,r.jsxs)(i.p,{children:[`本集成不直接支持 Simon 55 GO Control B 设备。
您可以将其作为遥控器与 actionBox 或 Simon GO Control 集线器配对使用。
详情请参阅`,(0,r.jsx)(i.a,{href:"#remotes-with-an-actionbox-or-simon-go-control-hub",children:"带 actionBox 或 Simon GO Control 集线器的遥控器"}),"。"]}),`
`,(0,r.jsxs)(i.h2,{id:"blebox-inside---其他制造商",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#blebox-inside---其他制造商",children:"#"}),'"BleBox inside" - 其他制造商']}),`
`,(0,r.jsx)(i.p,{children:"以下设备使用由其他制造商嵌入的 BleBox Wi-Fi 模块。每款设备均以自己的品牌销售。"}),`
`,(0,r.jsxs)(i.h3,{id:"fakro-ftp-vftu-v-wifi",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fakro-ftp-vftu-v-wifi",children:"#"}),"FAKRO FTP-V/FTU-V WiFi"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Fakro 设备（"blebox inside"）作为一个卷帘（cover）实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-9",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-9",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"关闭"}),`
`,(0,r.jsx)(i.li,{children:"位置"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"fakro-arfarp-wifi",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fakro-arfarp-wifi",children:"#"}),"FAKRO ARF/ARP WiFi"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Fakro 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-10",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-10",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"关闭"}),`
`,(0,r.jsx)(i.li,{children:"位置"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"fakro-arzamzvmz-wifi",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fakro-arzamzvmz-wifi",children:"#"}),"FAKRO ARZ/AMZ/VMZ WiFi"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Fakro 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-11",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-11",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"关闭"}),`
`,(0,r.jsx)(i.li,{children:"位置"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"sabaj-tv-k-smrt-4---wifi-rj-45",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sabaj-tv-k-smrt-4---wifi-rj-45",children:"#"}),"SABAJ TV K-SMRT-4 - WIFI RJ-45"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 SABAJ 设备（"blebox inside"）作为一个按钮实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-12",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-12",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"关闭"}),`
`,(0,r.jsx)(i.li,{children:"向上"}),`
`,(0,r.jsx)(i.li,{children:"向下"}),`
`,(0,r.jsx)(i.li,{children:"收藏（Fav）"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"wiśniowski-rico",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wiśniowski-rico",children:"#"}),"Wiśniowski RiCo"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Wiśniowski 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开（触发主输出）"}),`
`,(0,r.jsx)(i.li,{children:"关闭（触发主输出）"}),`
`,(0,r.jsx)(i.li,{children:"停止（触发次输出）"}),`
`,(0,r.jsx)(i.li,{children:"门状态（打开、关闭、未知）- 仅 Pro 版本"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"附加功能-11",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能-11",children:"#"}),"附加功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:'"停止"需要将设备的次触发设置为停止（通过网站或手机应用）'}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"polfendo-smartgatecontrol",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#polfendo-smartgatecontrol",children:"#"}),"Polfendo smartGateControl"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Polfendo 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-13",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-13",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"关闭"}),`
`,(0,r.jsx)(i.li,{children:"位置"}),`
`,(0,r.jsx)(i.li,{children:"停止"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"plast-met-smart-light-bosspio",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#plast-met-smart-light-bosspio",children:"#"}),"Plast-met SMART LIGHT BOSSPIO"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Plast-met 设备（"blebox inside"）作为一个灯光实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-14",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-14",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"plast-met-smart-light-simpio",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#plast-met-smart-light-simpio",children:"#"}),"Plast-met SMART LIGHT SIMPIO"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Plast-met 设备（"blebox inside"）作为一个灯光实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-15",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-15",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"tedee-relay-module",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tedee-relay-module",children:"#"}),"Tedee relay module"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Tedee 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-16",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-16",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"门状态（打开、关闭、未知）"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"darco-ero-32ws-0",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#darco-ero-32ws-0",children:"#"}),"DARCO ERO-32WS-0"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 DARCO 设备（"blebox inside"）作为一个灯光实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-17",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-17",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"开"}),`
`,(0,r.jsx)(i.li,{children:"关"}),`
`,(0,r.jsx)(i.li,{children:"效果"}),`
`,(0,r.jsx)(i.li,{children:"亮度"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"selt-pergola-dc",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#selt-pergola-dc",children:"#"}),"SELT pergola DC"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 SELT 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-18",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-18",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"关闭"}),`
`,(0,r.jsx)(i.li,{children:"位置"}),`
`,(0,r.jsx)(i.li,{children:"倾斜角度调节"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"selt-smartscreen",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#selt-smartscreen",children:"#"}),"SELT smartScreen"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 SELT 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-19",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-19",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"关闭"}),`
`,(0,r.jsx)(i.li,{children:"位置"}),`
`,(0,r.jsx)(i.li,{children:"倾斜角度调节"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"wikęd-doorunit",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wikęd-doorunit",children:"#"}),"Wikęd doorUnit"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Wikęd 设备（"blebox inside"）作为一个卷帘实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-20",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-20",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"打开"}),`
`,(0,r.jsx)(i.li,{children:"门状态（打开、关闭、未知）"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"pstryk-smartenergymeter",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pstryk-smartenergymeter",children:"#"}),"Pstryk smartEnergyMeter"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Pstryk 设备（"blebox inside"）作为多个传感器实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-21",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-21",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"周期性读取能耗（有功和无功，正向和反向）"}),`
`,(0,r.jsx)(i.li,{children:"周期性读取功率（有功、无功和视在）"}),`
`,(0,r.jsx)(i.li,{children:"周期性读取电压、电流和频率"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"附加功能-12",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能-12",children:"#"}),"附加功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中配置相数（1 或 3）。"}),`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中启用/禁用反向电能测量。"}),`
`,(0,r.jsx)(i.li,{children:"设置更改后，需要重新加载设备。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"drutex-smartwindow",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#drutex-smartwindow",children:"#"}),"Drutex SmartWindow"]}),`
`,(0,r.jsx)(i.p,{children:'本集成将 Drutex 设备（"blebox inside"）作为一个传感器实体和一个二进制传感器实体添加到 Home Assistant。'}),`
`,(0,r.jsxs)(i.h4,{id:"支持的主要功能-22",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的主要功能-22",children:"#"}),"支持的主要功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"周期性读取打开状态（根据配置为 2 到 5 种状态）"}),`
`,(0,r.jsx)(i.li,{children:"周期性读取打开/关闭状态（二进制传感器）"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"附加功能-13",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加功能-13",children:"#"}),"附加功能"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"可在 wBox 应用中更改检测模式。"}),`
`,(0,r.jsx)(i.li,{children:"更改设置后，需要重新加载设备。"}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"示例",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,r.jsxs)(i.h3,{id:"日落时关闭卷帘",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日落时关闭卷帘",children:"#"}),"日落时关闭卷帘"]}),`
`,(0,r.jsx)(i.p,{children:"天黑后卷帘保持打开会影响您的隐私和家居安全。您可以使用此蓝图（blueprint）在每天日落时自动关闭您的 shutterBox 百叶窗。"}),`
`,(0,r.jsxs)(i.h3,{id:"离家时关闭大门",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#离家时关闭大门",children:"#"}),"离家时关闭大门"]}),`
`,(0,r.jsx)(i.p,{children:"匆忙出门时很容易忘记关闭大门。您可以使用此蓝图在最后一个人离开家时自动关闭您的 gateBox 或 rollerGate。"}),`
`,(0,r.jsxs)(i.h3,{id:"风速过高时关闭卷帘",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风速过高时关闭卷帘",children:"#"}),"风速过高时关闭卷帘"]}),`
`,(0,r.jsx)(i.p,{children:"强风可能会损坏留在室外打开的百叶窗和遮阳篷。您可以使用此蓝图在 windSensor PRO 检测到风速超过安全阈值时自动关闭您的卷帘。"}),`
`,(0,r.jsxs)(i.h2,{id:"故障排除",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(i.h3,{id:"设备未被自动发现",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备未被自动发现",children:"#"}),"设备未被自动发现"]}),`
`,(0,r.jsxs)(i.h4,{id:"症状",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状",children:"#"}),"症状"]}),`
`,(0,r.jsx)(i.p,{children:"设备连接到网络后未出现在 Home Assistant 中。"}),`
`,(0,r.jsxs)(i.h4,{id:"描述",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(i.p,{children:"Home Assistant 只能发现位于同一网段的 BleBox 设备。"}),`
`,(0,r.jsxs)(i.h4,{id:"解决方法",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsx)(i.li,{children:"使用 wBox 应用确认设备已连接到您的 Wi-Fi 网络。"}),`
`,(0,r.jsxs)(i.li,{children:["确认设备与您的 Home Assistant 实例位于同一网段。如果设备位于不同的子网，请前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,r.jsx)(i.strong,{children:"Add integration"}),"，搜索 ",(0,r.jsx)(i.strong,{children:"BleBox"}),"，并输入设备的 IP 地址来手动添加。"]}),`
`,(0,r.jsx)(i.li,{children:"如果设备位于同一网段但仍未被发现，请重启 Home Assistant。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"集成显示为不可用",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成显示为不可用",children:"#"}),"集成显示为不可用"]}),`
`,(0,r.jsxs)(i.h4,{id:"症状-1",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-1",children:"#"}),"症状"]}),`
`,(0,r.jsx)(i.p,{children:"之前正常工作的设备在 Home Assistant 中显示为不可用。"}),`
`,(0,r.jsxs)(i.h4,{id:"描述-1",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsx)(i.p,{children:"设备的 IP 地址可能因 DHCP 租约续期而发生了变化。"}),`
`,(0,r.jsxs)(i.h4,{id:"解决方法-1",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsx)(i.li,{children:"在路由器的 DHCP 客户端列表或 wBox 应用中查看设备当前的 IP 地址。"}),`
`,(0,r.jsx)(i.li,{children:"为防止再次发生，请在路由器设置中为设备分配静态 IP 地址或 DHCP 保留地址。"}),`
`,(0,r.jsx)(i.li,{children:"如果 IP 地址已更改，请删除现有的集成条目，并使用新的 IP 地址重新添加。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"tanksensor-探头未配置",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tanksensor-探头未配置",children:"#"}),"tankSensor 探头未配置"]}),`
`,(0,r.jsxs)(i.h4,{id:"症状-2",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-2",children:"#"}),"症状"]}),`
`,(0,r.jsxs)(i.p,{children:["一个 tankSensor 实体显示为不可用，并且 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 中出现名为 ",(0,r.jsxs)(i.strong,{children:[(0,r.jsx)(i.em,{children:"Device"}),": ",(0,r.jsx)(i.em,{children:"Sensor"})," probe not configured"]})," 的修复项。"]}),`
`,(0,r.jsxs)(i.h4,{id:"描述-2",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,r.jsx)(i.p,{children:"设备报告该传感器的探头未配置，因此无法提供读数。Home Assistant 会为每个受影响的传感器生成一个修复项。"}),`
`,(0,r.jsxs)(i.h4,{id:"解决方法-2",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsx)(i.li,{children:"打开 wBox 应用并进入您的 tankSensor 设置。"}),`
`,(0,r.jsx)(i.li,{children:"配置探头。"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:"探头配置完成后，传感器将重新开始报告读数，修复项会自动消失。您无需在 Home Assistant 中进行任何更改。"}),`
`,(0,r.jsxs)(i.h2,{id:"已知限制",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["某些设备设置只能通过 wBox 应用更改。更改这些设置后，请前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择相应设备并选择 ",(0,r.jsx)(i.strong,{children:"Reload"})," 来重新加载受影响的设备。"]}),`
`,(0,r.jsxs)(i.li,{children:["某些设备不能直接作为 Home Assistant 实体支持，可以改用 ",(0,r.jsx)(i.a,{href:"#generating-the-compatible-webhook-in-home-assistant",children:"webhook 自动化"}),"进行集成。"]}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"移除集成",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(i.p,{children:"此集成遵循标准的集成移除流程。在 Home Assistant 或您的 BleBox 设备上无需执行任何额外步骤。"}),`
`,(0,r.jsxs)(i.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:["前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(i.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(i.strong,{children:"删除"}),`。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.strong,{children:"设备"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.strong,{children:"集线器"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.strong,{children:"服务"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["要确认，请选择",(0,r.jsx)(i.strong,{children:"删除"}),`。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(i.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(i.strong,{children:"移除"}),"或",(0,r.jsx)(i.strong,{children:"保留"}),`。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(i.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(i.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...n.R(),...e.components};return i?(0,r.jsx)(i,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fblebox.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"blebox-控制器",text:"BleBox 控制器",depth:2},{id:"rollergate",text:"rollerGate",depth:3},{id:"主要支持的功能",text:"主要支持的功能",depth:4},{id:"gatebox",text:"gateBox",depth:3},{id:"主要支持的功能-1",text:"主要支持的功能",depth:4},{id:"附加功能",text:"附加功能",depth:4},{id:"gatebox-pro",text:"gateBox Pro",depth:3},{id:"主要支持的功能-2",text:"主要支持的功能",depth:4},{id:"附加功能-1",text:"附加功能",depth:4},{id:"doorbox",text:"doorBox",depth:3},{id:"主要支持的功能-3",text:"主要支持的功能",depth:4},{id:"doorbox-pro",text:"doorBox PRO",depth:3},{id:"主要支持的功能-4",text:"主要支持的功能",depth:4},{id:"saunabox",text:"saunaBox",depth:3},{id:"主要支持的功能-5",text:"主要支持的功能",depth:4},{id:"thermobox",text:"thermoBox",depth:3},{id:"主要支持的功能-6",text:"主要支持的功能",depth:4},{id:"附加功能-2",text:"附加功能",depth:4},{id:"shutterbox",text:"shutterBox",depth:3},{id:"主要支持的功能-7",text:"主要支持的功能",depth:4},{id:"shutterboxdc",text:"shutterBoxDC",depth:3},{id:"主要支持的功能-8",text:"主要支持的功能",depth:4},{id:"shutterbox-din",text:"shutterBox DIN",depth:3},{id:"主要支持的功能-9",text:"主要支持的功能",depth:4},{id:"switchbox",text:"switchBox",depth:3},{id:"主要支持的功能-10",text:"主要支持的功能",depth:4},{id:"switchbox-din",text:"switchBox DIN",depth:3},{id:"主要支持的功能-11",text:"主要支持的功能",depth:4},{id:"switchboxd",text:"switchBoxD",depth:3},{id:"主要支持的功能-12",text:"主要支持的功能",depth:4},{id:"switchboxd-din",text:"switchBoxD DIN",depth:3},{id:"主要支持的功能-13",text:"主要支持的功能",depth:4},{id:"switchboxdc",text:"switchBoxDC",depth:3},{id:"主要支持的功能-14",text:"主要支持的功能",depth:4},{id:"switchboxd-dc-din",text:"switchBoxD DC DIN",depth:3},{id:"主要支持的功能-15",text:"主要支持的功能",depth:4},{id:"switchbox-light",text:"switchBox LIGHT",depth:3},{id:"主要支持的功能-16",text:"主要支持的功能",depth:4},{id:"switchboxt-pro",text:"switchBoxT PRO",depth:3},{id:"主要支持的功能-17",text:"主要支持的功能",depth:4},{id:"dimmerbox",text:"dimmerBox",depth:3},{id:"主要支持的功能-18",text:"主要支持的功能",depth:4},{id:"wlightbox",text:"wLightBox",depth:3},{id:"主要支持的功能-19",text:"主要支持的功能",depth:4},{id:"附加功能-3",text:"附加功能",depth:4},{id:"wlightbox-pro",text:"wLightBox PRO",depth:3},{id:"主要支持的功能-20",text:"主要支持的功能",depth:4},{id:"附加功能-4",text:"附加功能",depth:4},{id:"wlightboxs",text:"wLightBoxS",depth:3},{id:"主要支持的功能-21",text:"主要支持的功能",depth:4},{id:"dacboxd-dc",text:"dacBoxD DC",depth:3},{id:"主要支持的功能-22",text:"主要支持的功能",depth:4},{id:"附加功能-5",text:"附加功能",depth:4},{id:"wlightboxs-pro",text:"wLightBoxS PRO",depth:3},{id:"主要支持的功能-23",text:"主要支持的功能",depth:4},{id:"pixelbox",text:"pixelBox",depth:3},{id:"主要支持的功能-24",text:"主要支持的功能",depth:4},{id:"tempsensor",text:"tempSensor",depth:3},{id:"主要支持的功能-25",text:"主要支持的功能",depth:4},{id:"tempsensorac",text:"tempSensorAC",depth:3},{id:"主要支持的功能-26",text:"主要支持的功能",depth:4},{id:"tempsensor-pro",text:"tempSensor PRO",depth:3},{id:"主要支持的功能-27",text:"主要支持的功能",depth:4},{id:"tempsensor-din",text:"tempSensor DIN",depth:3},{id:"主要支持的功能-28",text:"主要支持的功能",depth:4},{id:"floodsensor",text:"floodSensor",depth:3},{id:"主要支持的功能-29",text:"主要支持的功能",depth:4},{id:"humiditysensor",text:"humiditySensor",depth:3},{id:"主要支持的功能-30",text:"主要支持的功能",depth:4},{id:"rainsensor",text:"rainSensor",depth:3},{id:"主要支持的功能-31",text:"主要支持的功能",depth:4},{id:"inputsensord",text:"inputSensorD",depth:3},{id:"主要支持的功能-32",text:"主要支持的功能",depth:4},{id:"inputsensorq",text:"inputSensorQ",depth:3},{id:"主要支持的功能-33",text:"主要支持的功能",depth:4},{id:"airsensor",text:"airSensor",depth:3},{id:"主要支持的功能-34",text:"主要支持的功能",depth:4},{id:"co2sensor",text:"co2Sensor",depth:3},{id:"主要支持的功能-35",text:"主要支持的功能",depth:4},{id:"windsensor-pro",text:"windSensor PRO",depth:3},{id:"主要支持的功能-36",text:"主要支持的功能",depth:4},{id:"luxsensor",text:"luxSensor",depth:3},{id:"主要支持的功能-37",text:"主要支持的功能",depth:4},{id:"opensensor",text:"openSensor",depth:3},{id:"主要支持的功能-38",text:"主要支持的功能",depth:4},{id:"附加功能-6",text:"附加功能",depth:4},{id:"tanksensor-pro",text:"tankSensor PRO",depth:3},{id:"主要支持的功能-39",text:"主要支持的功能",depth:4},{id:"energymeter-din",text:"energyMeter DIN",depth:3},{id:"主要支持的功能-40",text:"主要支持的功能",depth:4},{id:"附加功能-7",text:"附加功能",depth:4},{id:"actionboxactionboxs-和-proxibox",text:"actionBox、actionBoxS 和 proxiBox",depth:3},{id:"在-home-assistant-中生成兼容的-webhook",text:"在 Home Assistant 中生成兼容的 webhook",depth:4},{id:"在-wbox-应用中配置设备",text:"在 wBox 应用中配置设备",depth:4},{id:"配有-actionbox-或-simon-go-control-中枢的遥控器",text:"配有 actionBox 或 Simon GO Control 中枢的遥控器",depth:3},{id:"在-wbox-应用中配置遥控器",text:"在 wBox 应用中配置遥控器",depth:4},{id:"blebox-inside---simon-24-go",text:'"BleBox inside" - Simon 24 GO',depth:2},{id:"simon-24-go-shutter-nez1w01",text:"Simon 24 GO SHUTTER (NEZ1W.01)",depth:3},{id:"主要支持的功能-41",text:"主要支持的功能",depth:4},{id:"simon-24-go-switchshutt",text:"Simon 24 GO SWITCHSHUTT",depth:3},{id:"主要支持的功能-42",text:"主要支持的功能",depth:4},{id:"simon-24-go-switch-new1w01",text:"Simon 24 GO SWITCH (NEW1W.01)",depth:3},{id:"主要支持的功能-43",text:"主要支持的功能",depth:4},{id:"simon-24-go-switch-d-new2w01",text:"Simon 24 GO SWITCH D (NEW2W.01)",depth:3},{id:"主要支持的功能-44",text:"主要支持的功能",depth:4},{id:"simon-24-go-switch-q-new4w01",text:"Simon 24 GO SWITCH Q (NEW4W.01)",depth:3},{id:"主要支持的功能-45",text:"主要支持的功能",depth:4},{id:"simon-24-go-dimmer-230v-nesl1w01",text:"Simon 24 GO DIMMER 230V (NESL1W.01)",depth:3},{id:"主要支持的功能-46",text:"主要支持的功能",depth:4},{id:"simon-24-go-led-mono",text:"Simon 24 GO LED MONO",depth:3},{id:"主要支持的功能-47",text:"主要支持的功能",depth:4},{id:"simon-24-go-rgbw-nesrgb1w01",text:"Simon 24 GO RGBW (NESRGB1W.01)",depth:3},{id:"主要支持的功能-48",text:"主要支持的功能",depth:4},{id:"附加功能-8",text:"附加功能",depth:4},{id:"simon-24-go-control-nek1w01-和-simon-24-go-groupshutt",text:"Simon 24 GO CONTROL (NEK1W.01) 和 Simon 24 GO GROUPSHUTT",depth:3},{id:"simon-24-go-control-b-nenb1w01",text:"Simon 24 GO CONTROL B (NENB1W.01)",depth:3},{id:"blebox-inside---simon-54-go",text:'"BleBox inside" - Simon 54 GO',depth:2},{id:"simon-54-go-shutter-dez1w01",text:"Simon 54 GO SHUTTER (DEZ1W.01)",depth:3},{id:"主要支持的功能-49",text:"主要支持的功能",depth:4},{id:"simon-54-go-switchshutt",text:"Simon 54 GO SWITCHSHUTT",depth:3},{id:"主要支持的功能-50",text:"主要支持的功能",depth:4},{id:"simon-54-go-switch-dew1wa01",text:"Simon 54 GO SWITCH (DEW1WA.01)",depth:3},{id:"主要支持的功能-51",text:"主要支持的功能",depth:4},{id:"simon-54-go-switch-d-dew2w01",text:"Simon 54 GO SWITCH D (DEW2W.01)",depth:3},{id:"主要支持的功能-52",text:"主要支持的功能",depth:4},{id:"simon-54-go-switch-q-dew4w01",text:"Simon 54 GO SWITCH Q (DEW4W.01)",depth:3},{id:"主要支持的功能-53",text:"主要支持的功能",depth:4},{id:"simon-54-go-dimmer-230v-desl1w01",text:"Simon 54 GO DIMMER 230V (DESL1W.01)",depth:3},{id:"主要支持的功能-54",text:"主要支持的功能",depth:4},{id:"simon-54-go-led-mono-desw1w01",text:"Simon 54 GO LED MONO (DESW1W.01)",depth:3},{id:"主要支持的功能-55",text:"主要支持的功能",depth:4},{id:"simon-54-go-rgbw-desrgb1w01",text:"Simon 54 GO RGBW (DESRGB1W.01)",depth:3},{id:"主要支持的功能-56",text:"主要支持的功能",depth:4},{id:"附加功能-9",text:"附加功能",depth:4},{id:"simon-54-go-control-dek1w01-和-simon-54-go-groupshutt",text:"Simon 54 GO CONTROL (DEK1W.01) 和 Simon 54 GO GROUPSHUTT",depth:3},{id:"simon-54-go-control-b-denb1w01",text:"Simon 54 GO CONTROL B (DENB1W.01)",depth:3},{id:"blebox-inside---simon-55-go",text:'"BleBox inside" - Simon 55 GO',depth:2},{id:"simon-55-go-shutter-tez1w01",text:"Simon 55 GO SHUTTER (TEZ1W.01)",depth:3},{id:"主要支持的功能-57",text:"主要支持的功能",depth:4},{id:"simon-55-go-socket-tegz1w02",text:"Simon 55 GO SOCKET (TEGZ1W.02)",depth:3},{id:"支持的主要功能",text:"支持的主要功能",depth:4},{id:"simon-55-go-switchshutt",text:"Simon 55 GO SWITCHSHUTT",depth:3},{id:"支持的主要功能-1",text:"支持的主要功能",depth:4},{id:"simon-55-go-switch-tew1w01",text:"Simon 55 GO SWITCH (TEW1W.01)",depth:3},{id:"支持的主要功能-2",text:"支持的主要功能",depth:4},{id:"simon-55-go-switch-d-tew2w01",text:"Simon 55 GO SWITCH D (TEW2W.01)",depth:3},{id:"支持的主要功能-3",text:"支持的主要功能",depth:4},{id:"simon-55-go-switch-q-tew4w01",text:"Simon 55 GO SWITCH Q (TEW4W.01)",depth:3},{id:"支持的主要功能-4",text:"支持的主要功能",depth:4},{id:"simon-55-go-dimmer-230v-tesl1w01",text:"Simon 55 GO DIMMER 230V (TESL1W.01)",depth:3},{id:"支持的主要功能-5",text:"支持的主要功能",depth:4},{id:"simon-55-go-led-mono-tesw1w01",text:"Simon 55 GO LED MONO (TESW1W.01)",depth:3},{id:"支持的主要功能-6",text:"支持的主要功能",depth:4},{id:"simon-55-go-rgbw-tesrgb1w01",text:"Simon 55 GO RGBW (TESRGB1W.01)",depth:3},{id:"支持的主要功能-7",text:"支持的主要功能",depth:4},{id:"附加功能-10",text:"附加功能",depth:4},{id:"simon-55-go-thermo-tetd2w01",text:"Simon 55 GO THERMO (TETD2W.01)",depth:3},{id:"支持的主要功能-8",text:"支持的主要功能",depth:4},{id:"simon-55-go-control-tek1w01-和-simon-55-go-groupshutt",text:"Simon 55 GO CONTROL (TEK1W.01) 和 Simon 55 GO GROUPSHUTT",depth:3},{id:"simon-55-go-control-b-tenb1w01",text:"Simon 55 GO CONTROL B (TENB1W.01)",depth:3},{id:"blebox-inside---其他制造商",text:'"BleBox inside" - 其他制造商',depth:2},{id:"fakro-ftp-vftu-v-wifi",text:"FAKRO FTP-V/FTU-V WiFi",depth:3},{id:"支持的主要功能-9",text:"支持的主要功能",depth:4},{id:"fakro-arfarp-wifi",text:"FAKRO ARF/ARP WiFi",depth:3},{id:"支持的主要功能-10",text:"支持的主要功能",depth:4},{id:"fakro-arzamzvmz-wifi",text:"FAKRO ARZ/AMZ/VMZ WiFi",depth:3},{id:"支持的主要功能-11",text:"支持的主要功能",depth:4},{id:"sabaj-tv-k-smrt-4---wifi-rj-45",text:"SABAJ TV K-SMRT-4 - WIFI RJ-45",depth:3},{id:"支持的主要功能-12",text:"支持的主要功能",depth:4},{id:"wiśniowski-rico",text:"Wiśniowski RiCo",depth:3},{id:"附加功能-11",text:"附加功能",depth:4},{id:"polfendo-smartgatecontrol",text:"Polfendo smartGateControl",depth:3},{id:"支持的主要功能-13",text:"支持的主要功能",depth:4},{id:"plast-met-smart-light-bosspio",text:"Plast-met SMART LIGHT BOSSPIO",depth:3},{id:"支持的主要功能-14",text:"支持的主要功能",depth:4},{id:"plast-met-smart-light-simpio",text:"Plast-met SMART LIGHT SIMPIO",depth:3},{id:"支持的主要功能-15",text:"支持的主要功能",depth:4},{id:"tedee-relay-module",text:"Tedee relay module",depth:3},{id:"支持的主要功能-16",text:"支持的主要功能",depth:4},{id:"darco-ero-32ws-0",text:"DARCO ERO-32WS-0",depth:3},{id:"支持的主要功能-17",text:"支持的主要功能",depth:4},{id:"selt-pergola-dc",text:"SELT pergola DC",depth:3},{id:"支持的主要功能-18",text:"支持的主要功能",depth:4},{id:"selt-smartscreen",text:"SELT smartScreen",depth:3},{id:"支持的主要功能-19",text:"支持的主要功能",depth:4},{id:"wikęd-doorunit",text:"Wikęd doorUnit",depth:3},{id:"支持的主要功能-20",text:"支持的主要功能",depth:4},{id:"pstryk-smartenergymeter",text:"Pstryk smartEnergyMeter",depth:3},{id:"支持的主要功能-21",text:"支持的主要功能",depth:4},{id:"附加功能-12",text:"附加功能",depth:4},{id:"drutex-smartwindow",text:"Drutex SmartWindow",depth:3},{id:"支持的主要功能-22",text:"支持的主要功能",depth:4},{id:"附加功能-13",text:"附加功能",depth:4},{id:"示例",text:"示例",depth:2},{id:"日落时关闭卷帘",text:"日落时关闭卷帘",depth:3},{id:"离家时关闭大门",text:"离家时关闭大门",depth:3},{id:"风速过高时关闭卷帘",text:"风速过高时关闭卷帘",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"设备未被自动发现",text:"设备未被自动发现",depth:3},{id:"症状",text:"症状",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"集成显示为不可用",text:"集成显示为不可用",depth:3},{id:"症状-1",text:"症状",depth:4},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"tanksensor-探头未配置",text:"tankSensor 探头未配置",depth:3},{id:"症状-2",text:"症状",depth:4},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"BleBox devices",headingTitle:"BleBox devices",frontmatter:{title:"BleBox devices",ha_release:.11,ha_domain:"blebox",ha_integration_type:"device",ha_category:["Plugs & switches","Blinds & curtains","LED strips & controllers"],ha_iot_class:"Local Polling",ha_quality_scale:"gold",ha_config_flow:!0,ha_codeowners:["@bbx-a","@swistakm","@bkobus-bbx"],ha_platforms:["binary_sensor","button","climate","cover","diagnostics","light","sensor","switch","update"],description:"如何将 BleBox 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 BleBox 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(i,{},{default:a})}}]);