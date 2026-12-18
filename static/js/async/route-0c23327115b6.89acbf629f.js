"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tck"],{mF(e,r,s){s.N(r);var n=s.r("X1"),i=s.r("l"),h=s.r("A");function d(e){let r={a:"a",br:"br",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"OpenTherm Gateway"})," 集成 集成用于从 Home Assistant 控制 ",(0,n.jsx)(r.a,{href:"https://otgw.tclcode.com/",rel:"noopener noreferrer",target:"_blank",children:"OpenTherm Gateway"}),"。"]}),`
`,(0,n.jsxs)(r.p,{children:["此集成会为每个已配置的网关向 Home Assistant 添加三个设备。该集成的主要控制是一个单独的 ",(0,n.jsx)(r.code,{children:"climate"})," 实体，可以在添加的 ",(0,n.jsx)(r.code,{children:"OpenTherm Thermostat"})," 设备上找到。所有添加的设备都有一组 ",(0,n.jsx)(r.code,{children:"sensor"})," 和 ",(0,n.jsx)(r.code,{children:"binary_sensor"})," 实体，默认情况下处于禁用状态。要启用它们，请按照",(0,n.jsx)(r.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用实体"}),"中的步骤操作。"]}),`
`,(0,n.jsx)(h.P,{type:"note",title:"Note",children:(0,n.jsx)(r.p,{children:`
OpenTherm 协议基于轮询。恒温器会以特定间隔向锅炉发送请求。因此，更改在 Home Assistant 和恒温器之间传播可能需要一些时间。`})}),`
`,(0,n.jsxs)(r.h2,{id:"配置",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(r.p,{children:"要将 OpenTherm Gateway device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=opentherm_gw",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(r.details,{children:[`
`,(0,n.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["转到 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`在右下角，选择
`,(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=opentherm_gw",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["搜索 ",(0,n.jsx)(r.strong,{children:"OpenTherm Gateway"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"以下配置选项可用："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"path or url"})}),"：OpenTherm Gateway 设备的路径，需符合 ",(0,n.jsx)(r.a,{href:"https://pythonhosted.org/pyserial/url_handlers.html",rel:"noopener noreferrer",target:"_blank",children:"PySerial"})," 支持的格式。如果网关通过串口或 USB 连接，这通常是 ",(0,n.jsx)(r.code,{children:"/dev/"})," 中串口设备的路径；如果通过网络连接，则是 ",(0,n.jsx)(r.code,{children:"socket://[IP address]:[port]"})," 形式的 URL。",(0,n.jsx)(r.br,{}),"示例：",(0,n.jsx)(r.code,{children:"/dev/ttyUSB0"}),"、",(0,n.jsx)(r.code,{children:"socket://192.168.0.250:25238"})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"id"})}),"：此 OpenTherm Gateway 的 ",(0,n.jsx)(r.code,{children:"gateway_id"}),"。它用于在动作中标识此特定网关，并生成与此网关相关实体的实体 ID。输入的值将被 slug 化，即所有空格和特殊字符都将转换为下划线，并且字符上的重音符号将被移除。",(0,n.jsx)(r.br,{}),"示例：",(0,n.jsx)(r.code,{children:"thermostat"}),"、",(0,n.jsx)(r.code,{children:"living_room"})]}),`
`]}),`
`,(0,n.jsx)(h.P,{type:"important",title:"Important",children:(0,n.jsx)(r.p,{children:`
请确保在 Home Assistant 连接 OpenTherm Gateway 的同时，没有其他设备或应用程序也连接到该网关。这不是受支持的场景，可能会导致意外结果。`})}),`
`,(0,n.jsx)(h.P,{type:"note",title:"Note",children:(0,n.jsxs)(r.p,{children:[`
在将 `,(0,n.jsx)(r.code,{children:"configuration.yaml"})," 条目导入集成面板时，configuration.yaml 条目中曾支持的 precision 和 floor_temperature 设置已丢失。您现在可以按照下面的“选项”段落中的说明进行配置。"]})}),`
`,(0,n.jsxs)(r.h1,{id:"选项",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsx)(r.p,{children:"可以通过网页界面中的集成设置进一步配置 OpenTherm Gateway。"}),`
`,(0,n.jsx)(r.p,{children:"以下选项可用："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Read Precision"})}),"：此设备所需的读取精度。用于在 climate 实体上显示当前温度。可用于匹配您实际恒温器的精度。设置为 ",(0,n.jsx)(r.code,{children:"0"})," 以使用您单位偏好的默认值。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Set Precision"})}),"：此设备所需的设置精度。用作从 climate 实体设置温度设定点的步长。可用于匹配您实际恒温器的精度。设置为 ",(0,n.jsx)(r.code,{children:"0"})," 以使用您单位偏好的默认值。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Temporary Setpoint Override Mode"})}),"：所需的设定点覆盖模式。当“临时设定点覆盖模式”设置为开启时，恒温器将能够在程序更改后取消设定点覆盖。当该选项设置为关闭时，设定点覆盖模式将为“恒定”，需要在恒温器上手动调整温度才能取消设定点覆盖。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Floor Temperature"})}),"：某些恒温器会根据其精度将所有温度向下舍入到较低的值。Home Assistant 的默认行为是将温度舍入到最接近的值。启用此设置可覆盖此行为，并根据配置的精度向下舍入到较低的值。"]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"实体",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,n.jsxs)(r.h3,{id:"按钮",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsx)(r.p,{children:"该集成会向您的 Home Assistant 实例添加以下按钮："}),`
`,(0,n.jsxs)(r.h4,{id:"取消房间设定点覆盖",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#取消房间设定点覆盖",children:"#"}),"取消房间设定点覆盖"]}),`
`,(0,n.jsxs)(r.p,{children:["按下此按钮（可在 ",(0,n.jsx)(r.code,{children:"OpenTherm Thermostat"})," 设备上找到）将取消活动的房间设定点覆盖。请注意，它不会更改目标温度，只是将控制权交还给恒温器。"]}),`
`,(0,n.jsxs)(r.h4,{id:"单次加热热水",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#单次加热热水",children:"#"}),"单次加热热水"]}),`
`,(0,n.jsxs)(r.p,{children:["按下此按钮（可在 ",(0,n.jsx)(r.code,{children:"OpenTherm Boiler"})," 设备上找到）将触发一次热水 ",(0,n.jsx)(r.code,{children:"push"}),"（如果您的设备支持此功能，仅限 PIC16F1847 固件）。锅炉将对其热水供应进行一次加热。"]}),`
`,(0,n.jsxs)(r.h4,{id:"重启",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启",children:"#"}),"重启"]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:"OpenTherm Gateway"})," 设备上的重启按钮可用于重启 OpenTherm Gateway。"]}),`
`,(0,n.jsxs)(r.h3,{id:"数字",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,n.jsxs)(r.h4,{id:"控制设定点-1-覆盖---控制设定点-2-覆盖",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制设定点-1-覆盖---控制设定点-2-覆盖",children:"#"}),"控制设定点 1 覆盖 - 控制设定点 2 覆盖"]}),`
`,(0,n.jsx)(r.p,{children:`:::warning
使用这些实体存在一定风险，不推荐使用。使用这些实体可能造成的后果包括：锅炉不受控地加热、家庭供暖效率低下且不准确，以及干扰恒温器的内部供暖算法。即使您停止使用这些实体，这也可能产生长期影响。`}),`
`,(0,n.jsxs)(r.p,{children:["在考虑使用这些实体之前，请阅读 OpenTherm Gateway 设计者提供的",(0,n.jsx)(r.a,{href:"https://otgw.tclcode.com/standalone.html",rel:"noopener noreferrer",target:"_blank",children:"独立运行说明"}),"。"]}),`
`,(0,n.jsx)(r.p,{children:"为了尽可能降低相关风险，请遵循以下准则："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"将您的 OpenTherm Gateway 更新到固件版本 5.8/6.5 或更高版本。"}),`
`,(0,n.jsx)(r.li,{children:"只要有供暖需求，就以最多 1 分钟的间隔发送 8 °C（46.4 °F）或更高的值。"}),`
`,(0,n.jsx)(r.li,{children:`尽可能保持较低的值。
:::`}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["这些数字实体（可在 ",(0,n.jsx)(r.code,{children:"OpenTherm Gateway"}),` 设备上找到）允许您覆盖相应中央供暖回路的控制设定点。激活时，OpenTherm Gateway 会覆盖恒温器确定的控制设定点。将该实体设置为 0 \xb0C（32 \xb0F）可将控制权交还给恒温器。
这些实体默认处于禁用状态。`]}),`
`,(0,n.jsxs)(r.h3,{id:"选择",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,n.jsxs)(r.p,{children:["在 ",(0,n.jsx)(r.code,{children:"OpenTherm Gateway"})," 设备上可以找到多个 ",(0,n.jsx)(r.code,{children:"select"})," 配置实体。这些实体可用于配置 OpenTherm Gateway 的 LED 和 GPIO 引脚。有关可用模式的更多信息，请参阅 ",(0,n.jsx)(r.a,{href:"#led-modes",children:"LED 模式"}),"和 ",(0,n.jsx)(r.a,{href:"#gpio-modes",children:"GPIO 模式"}),"部分，或 OpenTherm Gateway 的",(0,n.jsx)(r.a,{href:"https://otgw.tclcode.com/firmware.html#configuration",rel:"noopener noreferrer",target:"_blank",children:"命令文档"}),"。"]}),`
`,(0,n.jsxs)(r.h2,{id:"动作列表",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(r.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(r.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(r.h2,{id:"gpio-模式",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gpio-模式",children:"#"}),"GPIO 模式"]}),`
`,(0,n.jsx)(r.p,{children:"GPIO 引脚的可能模式及其含义如下所列："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"0. 输入 - 新刷写芯片上两个端口的默认值。"}),`
`,(0,n.jsx)(r.li,{children:"1. 接地 - 永久低电平输出（0V）。可用作电源 LED。"}),`
`,(0,n.jsx)(r.li,{children:"2. Vcc - 永久高电平输出（5V）。可用作其他 GPIO 端口使用的某些外部电路的防短路电源。"}),`
`,(0,n.jsx)(r.li,{children:"3. LED E - 如果您想呈现超过 4 个 LED 功能时的附加 LED。"}),`
`,(0,n.jsx)(r.li,{children:"4. LED F - 如果您想呈现超过 5 个 LED 功能时的附加 LED。"}),`
`,(0,n.jsx)(r.li,{children:"5. Home - 拉低时将恒温器设置为节能回退温度。"}),`
`,(0,n.jsx)(r.li,{children:"6. Away - 拉高时将恒温器设置为节能回退温度。"}),`
`,(0,n.jsx)(r.li,{children:"7. DS1820（仅 GPIO 端口 B）- 用于 DS18S20 或 DS18B20 温度传感器的数据线，用于测量室外温度。应在 GPIO 端口 B 和 Vcc 之间连接一个 4k7 电阻。"}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"led-模式",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#led-模式",children:"#"}),"LED 模式"]}),`
`,(0,n.jsx)(r.p,{children:"可能的 LED 模式及其含义如下所列："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"R. 正在从恒温器或锅炉接收 OpenTherm 消息。"}),`
`,(0,n.jsx)(r.li,{children:"X. 正在向恒温器或锅炉发送 OpenTherm 消息。"}),`
`,(0,n.jsx)(r.li,{children:"T. 在恒温器接口上发送或接收消息。"}),`
`,(0,n.jsx)(r.li,{children:"B. 在锅炉接口上发送或接收消息。"}),`
`,(0,n.jsx)(r.li,{children:"O. 远程设定点覆盖处于活动状态。"}),`
`,(0,n.jsx)(r.li,{children:"F. 火焰已点燃。"}),`
`,(0,n.jsx)(r.li,{children:"H. 中央供暖已开启。"}),`
`,(0,n.jsx)(r.li,{children:"W. 热水已开启。"}),`
`,(0,n.jsx)(r.li,{children:"C. 舒适模式（生活热水启用）已开启。"}),`
`,(0,n.jsx)(r.li,{children:"E. 检测到传输错误。"}),`
`,(0,n.jsx)(r.li,{children:"M. 锅炉需要维护。"}),`
`,(0,n.jsx)(r.li,{children:"P. 恒温器接口上的提升功率模式处于活动状态。"}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"禁用的配置实体",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#禁用的配置实体",children:"#"}),"禁用的配置实体"]}),`
`,(0,n.jsxs)(r.p,{children:[`:::warning
在考虑使用本节中的信息之前，请阅读 OpenTherm Gateway 设计者提供的`,(0,n.jsx)(r.a,{href:"http://otgw.tclcode.com/standalone.html",rel:"noopener noreferrer",target:"_blank",children:"此信息"}),`。
:::
要对您的供暖系统进行高级控制，可以在添加的 `,(0,n.jsx)(r.code,{children:"OpenTherm Gateway"})," 设备上找到一些 ",(0,n.jsx)(r.code,{children:"switch"}),` 配置实体。
这些实体默认处于禁用状态，因为如果使用不当，它们可能导致您的供暖系统持续运行和/或显著增加您的能耗。在大多数设置中，这些实体并非必需，应保持禁用状态。`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...i.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(d,{...e})}):d(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fopentherm_gw.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"实体",text:"实体",depth:2},{id:"按钮",text:"按钮",depth:3},{id:"取消房间设定点覆盖",text:"取消房间设定点覆盖",depth:4},{id:"单次加热热水",text:"单次加热热水",depth:4},{id:"重启",text:"重启",depth:4},{id:"数字",text:"数字",depth:3},{id:"控制设定点-1-覆盖---控制设定点-2-覆盖",text:"控制设定点 1 覆盖 - 控制设定点 2 覆盖",depth:4},{id:"选择",text:"选择",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"gpio-模式",text:"GPIO 模式",depth:2},{id:"led-模式",text:"LED 模式",depth:2},{id:"禁用的配置实体",text:"禁用的配置实体",depth:2}],title:"OpenTherm Gateway",headingTitle:"选项",frontmatter:{title:"OpenTherm Gateway",ha_release:.81,ha_domain:"opentherm_gw",ha_integration_type:"device",ha_category:["Thermostats & heating"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@mvn23"],ha_platforms:["binary_sensor","button","climate","number","select","sensor","switch"],description:"从 Home Assistant 控制您的 OpenTherm Gateway。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"从 Home Assistant 控制您的 OpenTherm Gateway。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:t})}}]);