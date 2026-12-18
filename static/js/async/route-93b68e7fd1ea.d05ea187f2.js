"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["lpd"],{LM(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function t(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"intellifire",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#intellifire",children:"#"}),"IntelliFire"]}),`
`,(0,r.jsx)(s.p,{children:"IntelliFire Wi-Fi 壁炉模块为多种壁炉提供基于应用和 Alexa 的控制。这些模块会在网络上暴露一个未加密的 HTTP 端点，提供状态信息。本集成会读取该 URL，并创建一组显示壁炉当前状态的传感器。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 IntelliFire device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=intellifire",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=intellifire",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"IntelliFire"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,r.jsxs)(s.p,{children:["集成设置完成后，你可以配置它与壁炉的通信方式。前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择 ",(0,r.jsx)(s.strong,{children:"IntelliFire"})," 集成，然后选择 ",(0,r.jsx)(s.strong,{children:"配置"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"该集成提供以下配置选项："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Read data from"})}),"：选择是从本地网络还是从云端读取壁炉状态数据。本地（Local）直接从你网络中的壁炉读取，而云端（Cloud）则从 IntelliFire 的服务器读取。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Send commands to"})}),"：选择是通过本地网络还是通过云端发送控制命令。本地（Local）直接向你网络中的壁炉发送命令，而云端（Cloud）则通过 IntelliFire 的服务器转发命令。"]}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
有些人发现他们的壁炉硬件会优先使用云端通信，使用本地控制时可能会遇到超时。如果遇到连接问题，可以尝试将受影响的端点切换为云端（Cloud）。`})}),`
`,(0,r.jsxs)(s.h2,{id:"api-凭据",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#api-凭据",children:"#"}),"API 凭据"]}),`
`,(0,r.jsx)(s.p,{children:"要完整配置 IntelliFire 集成，你需要输入你的 IntelliFire 凭据，也就是你在移动应用中使用的凭据。"}),`
`,(0,r.jsxs)(s.h3,{id:"实体entity",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体entity",children:"#"}),"实体（entity）"]}),`
`,(0,r.jsx)(s.p,{children:"以下可控实体可用："}),`
`,(0,r.jsxs)(s.h3,{id:"开关switch",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switch",children:"#"}),"开关（Switch）"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Flame（火焰）"})," - 打开/关闭壁炉。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Pilot Light（长明火）"})," - 打开/关闭长明火。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"风扇fan",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇fan",children:"#"}),"风扇（Fan）"]}),`
`,(0,r.jsx)(s.p,{children:"如果你的设备配有风扇，则会出现此条目。有 5 种可能的风扇控制值："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"0%"})," - 关闭"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"25%"})," - 安静"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"50%"})," - 低速"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"75%"})," - 中速"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"100%"})," - 高速"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"气候climate",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候climate",children:"#"}),"气候（Climate）"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Thermostat（恒温器）"})," - 如果你的设备具有恒温控制功能，则会出现此实体。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"灯光light",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光light",children:"#"}),"灯光（Light）"]}),`
`,(0,r.jsx)(s.p,{children:"如果设备配有灯光，该集成会提供一个灯光实体。"}),`
`,(0,r.jsxs)(s.h3,{id:"数字number",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（Number）"]}),`
`,(0,r.jsxs)(s.p,{children:["该集成使用数字（Number）实体来控制火焰高度。有效的火焰高度值为 ",(0,r.jsx)(s.code,{children:"1-5"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"传感器类型",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器类型",children:"#"}),"传感器类型"]}),`
`,(0,r.jsxs)(s.p,{children:["以下传感器在处理开/关状态时以",(0,r.jsx)(s.strong,{children:"二进制传感器（binary sensor）"}),"形式提供。"]}),`
`,(0,r.jsxs)(s.h3,{id:"二进制传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Flame Sensor（火焰传感器）"}),"：火焰是否已点燃。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Pilot Light Sensor（长明火传感器）"}),"：长明火是否已打开。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Timer Sensor（定时器传感器）"}),"：睡眠定时器是否已开启。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Thermostat Sensor（恒温器传感器）"}),"：恒温器是否已开启。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"传感器sensor",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器sensor",children:"#"}),"传感器（Sensor）"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Flame Height（火焰高度）"}),"：火焰高度的数值指示，",(0,r.jsx)(s.code,{children:"1"})," 为最低档，",(0,r.jsx)(s.code,{children:"5"})," 为最高档。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Temperature（温度）"}),"：壁炉遥控器读取的当前环境温度。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Target Temperature（目标温度）"}),"：如果恒温器已启用，这是壁炉将尝试达到的目标温度，由遥控器测量。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Fan Speed（风扇速度）"}),"：风扇速度的数值指示。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Timer End Time（定时器结束时间）"}),"：如果睡眠定时器已启用，这是它将结束的时间。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"诊断传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断传感器",children:"#"}),"诊断传感器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Connection Quality（连接质量）"})," - 本地网络连接质量 ",(0,r.jsxs)(s.em,{children:["（",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"）"]}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Downtime（停机时间）"})," - 设备停机时间。如果当前没有停机，将显示 ",(0,r.jsx)(s.code,{children:"Unknown"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"ECM Latency（ECM 延迟）"})," - 电子控制模块（ECM）延迟值 ",(0,r.jsx)(s.em,{children:"（默认禁用）"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"IP"})," - 设备的 IP 地址。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Uptime（运行时间）"})," - 设备运行时间。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Errors（错误）"})," - 错误状态（见下文）"]}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"二进制错误传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制错误传感器",children:"#"}),"二进制错误传感器"]}),`
`,(0,r.jsx)(s.p,{children:"以下是各种诊断错误传感器及其含义的说明："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.em,{children:"以下内容详细介绍了 IntelliFire Android 应用中显示的各种错误状态及其相关描述。"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Accessory（配件）"})," - 你的设备检测到 AUX 端口或配件无法正常工作。请联系你的经销商并报告此问题。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Disabled（已禁用）"})," - 设备已安全禁用：你的设备已被禁用。请联系你的经销商并报告此问题。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"ECM Offline（ECM 离线）"})," - ECM 已离线。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Fan（风扇）"})," - 风扇错误。你的设备检测到某个配件无法正常工作。请联系你的经销商并报告此问题。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Fan Delay（风扇延迟）"})," - 风扇信息：风扇将在 3 分钟内启动。你的设备内置了延迟功能，可防止风扇在设备启动后的前 3 分钟内运行。这样可以让空气在循环前先被加热。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Flame（火焰）"})," - 长明火错误。你的设备已被安全禁用。请联系你的经销商并报告此问题。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Lights（灯光）"})," - 灯光错误。你的设备检测到某个配件无法正常工作。请联系你的经销商并报告此问题。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Maintenance（维护）"})," - 维护：你的设备需要进行例行维护检查。请联系你的经销商，以确保你的设备保持最佳运行状态。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Offline（离线）"})," - 你的设备当前处于离线状态。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Pilot Flame（长明火）"})," - 长明火错误：你的设备已被安全禁用。请联系你的经销商并报告此问题。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Soft Lock Out（软锁定）"})," - 抱歉，你的设备未能启动。请按下 Flame ON（火焰开启）重试。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsx)(s.p,{children:"IFT 模块可能会出现各种导致其无法运行的问题。其中一些已得到制造商确认，另一些则似乎是随机出现的。尝试重置模块时有两种方法："}),`
`,(0,r.jsxs)(s.h4,{id:"启用调试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用调试",children:"#"}),"启用调试"]}),`
`,(0,r.jsxs)(s.p,{children:["要开启调试日志，请修改 ",(0,r.jsx)(s.code,{children:"/config"})," 目录中的 ",(0,r.jsx)(s.code,{children:"configuration.yaml"})," 文件，并添加以下内容："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"   homeassistant.components.intellifire"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"   intellifire4py"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`,(0,r.jsxs)(s.h4,{id:"执行软重置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#执行软重置",children:"#"}),"执行软重置"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"http://iftapi.net/webaccess/login.html",rel:"noopener noreferrer",target:"_blank",children:"iftapi.net/webaccess"})," 提供了一个调试网页界面。在这里登录后，导航到你的单个壁炉设备，然后按如下方式执行 ",(0,r.jsx)(s.strong,{children:"Soft Reset（软重置）"}),"："]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/home-assistant/images/integrations/intellifire/soft_reset.png",alt:"soft_reset.png"})}),`
`,(0,r.jsx)(s.p,{children:"在某些情况下，这会恢复对壁炉的控制，但如果无效，最好尝试以下方法。"}),`
`,(0,r.jsxs)(s.h4,{id:"断电重启",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#断电重启",children:"#"}),"断电重启"]}),`
`,(0,r.jsx)(s.p,{children:"重置 IFT 模块最可靠的方法就是直接将其断电重启。这种方法几乎每次都有效。"})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fintellifire.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"api-凭据",text:"API 凭据",depth:2},{id:"实体entity",text:"实体（entity）",depth:3},{id:"开关switch",text:"开关（Switch）",depth:3},{id:"风扇fan",text:"风扇（Fan）",depth:3},{id:"气候climate",text:"气候（Climate）",depth:3},{id:"灯光light",text:"灯光（Light）",depth:3},{id:"数字number",text:"数字（Number）",depth:3},{id:"传感器类型",text:"传感器类型",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"传感器sensor",text:"传感器（Sensor）",depth:3},{id:"诊断传感器",text:"诊断传感器",depth:3},{id:"二进制错误传感器",text:"二进制错误传感器",depth:4},{id:"故障排除",text:"故障排除",depth:3},{id:"启用调试",text:"启用调试",depth:4},{id:"执行软重置",text:"执行软重置",depth:4},{id:"断电重启",text:"断电重启",depth:4}],title:"IntelliFire",headingTitle:"IntelliFire",frontmatter:{title:"IntelliFire",ha_release:2022.2,ha_domain:"intellifire",ha_integration_type:"device",ha_category:["Thermostats & heating"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@jeeftor"],ha_platforms:["binary_sensor","climate","fan","light","number","sensor","switch"],description:"Home Assistant 的 IntelliFire 壁炉集成使用说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Home Assistant 的 IntelliFire 壁炉集成使用说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);