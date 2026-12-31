"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["mx"],{Ph7(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"ecowitt",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ecowitt",children:"#"}),"Ecowitt"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Ecowitt"})," 集成 允许您将 ",(0,r.jsx)(e.a,{href:"https://www.ecowitt.com/",rel:"noopener noreferrer",target:"_blank",children:"Ecowitt"})," 设备集成到 Home Assistant 中。"]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsxs)(e.p,{children:["以下设备已被报告可与 ",(0,r.jsx)(e.strong,{children:"Ecowitt"})," 集成 配合使用："]}),`
`,(0,r.jsxs)(e.h3,{id:"网关集线器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网关集线器",children:"#"}),"网关/集线器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"GW1200 Wi-Fi 网关"}),`
`,(0,r.jsx)(e.li,{children:"GW2000 以太网和 Wi-Fi 网关"}),`
`,(0,r.jsx)(e.li,{children:"GW3000 带数据存储功能的以太网和 Wi-Fi 网关"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"WH51 无线土壤湿度传感器"}),`
`,(0,r.jsx)(e.li,{children:"WH40 无线自排水雨量计传感器"}),`
`,(0,r.jsx)(e.li,{children:"WH57 室外无线雷电检测传感器"}),`
`,(0,r.jsx)(e.li,{children:"WS90 无线七合一气象传感器"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"您的气象站已设置完毕，传感器已连接并正常工作。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"您的网关已通过 Wi-Fi 或以太网连接到本地网络。您可以使用以下方法之一配置网络连接："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Ecowitt 移动应用"}),"（需要创建 Ecowitt 账户）"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"内嵌 Web 界面"}),"，连接到设备的 Wi-Fi 热点并在浏览器中打开 ",(0,r.jsx)(e.code,{children:"192.168.4.1"}),"（无需账户）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["您的 Home Assistant 实例可通过 HTTP 访问。Ecowitt 设备不支持 HTTPS 连接。如果您的实例仅接受 HTTPS，请参阅 ",(0,r.jsx)(e.a,{href:"#tlsssl-limitations",children:"TLS/SSL 限制"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Ecowitt device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ecowitt",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ecowitt",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Ecowitt"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"ecowitt-气象站配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ecowitt-气象站配置",children:"#"}),"Ecowitt 气象站配置"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Ecowitt"})," 集成 的工作方式是：首先在您的 Home Assistant 实例上创建一个回调端点，然后将此配置添加到 Ecowitt 控制台，使其开始发送数据。"]}),`
`,(0,r.jsx)(e.p,{children:"该集成将显示服务器 IP / 主机名、路径和端口。您可以通过以下两种方式之一将其输入到 Ecowitt 配置中："}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"选项 1"}),"：使用 Ecowitt 应用（在手机上）："]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["在左上角，选择菜单图标（[mdi:menu]）并选择 ",(0,r.jsx)(e.strong,{children:"Devices"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"My Devices"})," 下，选择您的 Ecowitt 气象站。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`在右上角，选择省略号图标（[mdi:dots-horizontal]）。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["从列表中选择 ",(0,r.jsx)(e.strong,{children:"Device Setting"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在屏幕底部选择 ",(0,r.jsx)(e.strong,{children:"Others"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"DIY Upload Servers"})," 按钮，然后从 ",(0,r.jsx)(e.strong,{children:"Supported Servers List"})," 中选择 ",(0,r.jsx)(e.strong,{children:"Customized"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["从 ",(0,r.jsx)(e.strong,{children:"Protocol Type Same As"})," 列表中，选择 ",(0,r.jsx)(e.strong,{children:"Ecowitt"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[`输入集成中显示的服务器 IP / 主机名、路径和端口。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"路径必须匹配！请移除路径开头的斜杠，因为应用会自动添加一个。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"保存您的设置。"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"选项 2"}),"：在浏览器中通过气象站的 IP 地址访问 Ecowitt Web 界面："]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Weather Services"}),"，然后向下滚动到 ",(0,r.jsx)(e.strong,{children:"Customized"})," 部分。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Customized"})," 下，选择 🔘 Enable 和 ",(0,r.jsx)(e.strong,{children:"Protocol Type Same As"})," 🔘 Ecowitt。"]}),`
`,(0,r.jsx)(e.li,{children:"输入集成中显示的服务器 IP / 主机名、路径和端口。"}),`
`,(0,r.jsx)(e.li,{children:"保存您的设置。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Ecowitt"})," 集成 提供以下 实体。可用的实体取决于连接到您气象站的传感器。"]}),`
`,(0,r.jsxs)(e.h3,{id:"二进制传感器binary-sensor",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器binary-sensor",children:"#"}),"二进制传感器（binary sensor）"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"电池状态"}),"：指示无线传感器的低电量状态。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"漏水传感器"}),"：使用兼容的漏水检测传感器时检测漏水情况。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"降雨状态"}),"：指示当前是否正在下雨。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"传感器sensor",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器sensor",children:"#"}),"传感器（sensor）"]}),`
`,(0,r.jsxs)(e.h4,{id:"空气质量",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空气质量",children:"#"}),"空气质量"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"CO2"}),"：二氧化碳浓度（ppm）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"PM1"}),"：超细颗粒物 1.0 浓度（µg/m³）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"PM2.5"}),"：细颗粒物 2.5 浓度（µg/m³）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"PM4"}),"：颗粒物 4.0 浓度（µg/m³）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"PM10"}),"：粗颗粒物 10 浓度（µg/m³）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"雷电检测",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#雷电检测",children:"#"}),"雷电检测"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"雷电计数"}),"：检测到的雷电击打总次数。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"雷电距离"}),"：与最近一次检测到的雷电击打的距离（km 或 mi）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"电源与诊断",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电源与诊断",children:"#"}),"电源与诊断"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"电池电量"}),"：无线传感器的电池百分比。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"电池电压"}),"：已连接传感器的电池电压，单位为伏特（V）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"信号强度"}),"：无线传感器的信号质量指标，以百分比表示。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"降水",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#降水",children:"#"}),"降水"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"降雨速率"}),"：当前降雨强度（mm/h 或 in/h）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"降雨量"}),"：累计总降雨量（mm 或 in）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"日降雨量"}),"：当天的降雨量（mm 或 in）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"周降雨量"}),"：本周的降雨量（mm 或 in）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"月降雨量"}),"：当月的降雨量（mm 或 in）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"年降雨量"}),"：当年的降雨量（mm 或 in）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"土壤",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#土壤",children:"#"}),"土壤"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"土壤湿度"}),"：已连接土壤湿度传感器的土壤湿度百分比。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"土壤温度"}),"：来自土壤温度传感器的温度读数（°C 或 °F）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"太阳能与紫外线",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#太阳能与紫外线",children:"#"}),"太阳能与紫外线"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"光照强度"}),"：照度测量值（lx）。勒克斯（Lux）衡量照射在表面上的光量。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"太阳辐射"}),"：太阳辐照度（W/m²）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"紫外线指数"}),`：当前紫外线指数值。紫外线指数是对太阳紫外线辐射强度的标准化测量。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"数值范围为 0-2（低风险）、3-5（中等）、6-7（高）、8-10（非常高）到 11+（极高）。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"天气",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#天气",children:"#"}),"天气"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"气压"}),"：大气压力（hPa 或 inHg）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"露点"}),"：计算得出的露点温度（°C 或 °F）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"湿度"}),"：室内和室外湿度百分比。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"温度"}),"：室内和室外温度测量值（°C 或 °F）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"风",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风",children:"#"}),"风"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"风向"}),"：风向（度）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"阵风"}),"：最大阵风速度（km/h 或 mph）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"风速"}),"：当前风速（km/h 或 mph）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"tlsssl-限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tlsssl-限制",children:"#"}),"TLS/SSL 限制"]}),`
`,(0,r.jsx)(e.p,{children:"Ecowitt 设备不支持 TLS/SSL 连接（HTTPS）。如果您的 Home Assistant 实例配置为仅使用 HTTPS，Ecowitt 集成将无法正常工作。您必须确保 Home Assistant 实例可通过 HTTP（非安全）访问，以便 Ecowitt 设备成功发送数据。"}),`
`,(0,r.jsx)(e.p,{children:"如果您的 Home Assistant 实例使用了 SSL/TLS，您需要配置您的设置以同时接受安全（HTTPS）和非安全（HTTP）连接。这通常可以通过调整反向代理配置，或使用能够同时处理 HTTP 和 HTTPS 流量的 Home Assistant NGINX 应用来实现。"}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fecowitt.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"网关集线器",text:"网关/集线器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"ecowitt-气象站配置",text:"Ecowitt 气象站配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器binary-sensor",text:"二进制传感器（binary sensor）",depth:3},{id:"传感器sensor",text:"传感器（sensor）",depth:3},{id:"空气质量",text:"空气质量",depth:4},{id:"雷电检测",text:"雷电检测",depth:4},{id:"电源与诊断",text:"电源与诊断",depth:4},{id:"降水",text:"降水",depth:4},{id:"土壤",text:"土壤",depth:4},{id:"太阳能与紫外线",text:"太阳能与紫外线",depth:4},{id:"天气",text:"天气",depth:4},{id:"风",text:"风",depth:4},{id:"tlsssl-限制",text:"TLS/SSL 限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Ecowitt",headingTitle:"Ecowitt",frontmatter:{title:"Ecowitt",ha_release:2022.9,ha_domain:"ecowitt",ha_integration_type:"device",ha_category:["Sensors","Weather & alerts"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@pvizeli"],ha_platforms:["binary_sensor","diagnostics","sensor"],description:"有关如何在 Home Assistant 中集成 Ecowitt 气象站的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 Ecowitt 气象站的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:h})}}]);