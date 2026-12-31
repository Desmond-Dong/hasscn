"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0es"],{F0X(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"landisgyr-heat-meter",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#landisgyr-heat-meter",children:"#"}),"Landis+Gyr Heat Meter"]}),`
`,(0,i.jsxs)(e.p,{children:["Home Assistant 的 ",(0,i.jsx)(e.strong,{children:"Landis+Gyr 热量表"}),"集成（集成，integration）允许您读取 Landis & Gyr Ultraheat 设备的表计数值。这些设备通常用于区域供热。该集成已在 Landis & Gyr Ultraheat 50、UH50（型号 LUGCUH50）和 T550（型号 LGUHT550）上测试通过。其他型号也可能可以使用。T330 尚不受支持。"]}),`
`,(0,i.jsx)(e.p,{children:"该设备通过光学接口读取。您需要一个连接到 Home Assistant 的红外（IR）读取头。您可以使用 USB 红外读写头（IEC 62056-21），也可以使用连接到 ESPHome 设备的 TTL 红外读写头。"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/landisgyr_heat_meter/usb_ir_reader.png",alt:"USB 红外读取头"})}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Landis+Gyr Heat Meter device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=landisgyr_heat_meter",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=landisgyr_heat_meter",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Landis+Gyr Heat Meter"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(e.p,{children:"该集成将创建以下传感器："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"热量用量（GJ 或 MWh）"}),`
`,(0,i.jsx)(e.li,{children:"体积用量（m3）"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"热量用量以 GJ（UH50）或 MWh（T550）报告。（注意：1 GJ = 0.277778 MWh。）"}),`
`,(0,i.jsx)(e.p,{children:"从设备读取的其他数据将作为诊断实体添加："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"所有权编号"}),`
`,(0,i.jsx)(e.li,{children:"去年体积（m3）"}),`
`,(0,i.jsx)(e.li,{children:"去年热量（GJ 或 MWh）"}),`
`,(0,i.jsx)(e.li,{children:"错误编号"}),`
`,(0,i.jsx)(e.li,{children:"设备编号"}),`
`,(0,i.jsx)(e.li,{children:"测量周期分钟数"}),`
`,(0,i.jsx)(e.li,{children:"最大功率（kW）"}),`
`,(0,i.jsx)(e.li,{children:"去年最大功率（kW）"}),`
`,(0,i.jsx)(e.li,{children:"最大流量（m3ph）"}),`
`,(0,i.jsx)(e.li,{children:"去年最大流量（m3ph）"}),`
`,(0,i.jsx)(e.li,{children:"最高供水温度（°C）"}),`
`,(0,i.jsx)(e.li,{children:"最高回水温度（°C）"}),`
`,(0,i.jsx)(e.li,{children:"去年最高供水温度（°C）"}),`
`,(0,i.jsx)(e.li,{children:"去年最高回水温度（°C）"}),`
`,(0,i.jsx)(e.li,{children:"运行小时数"}),`
`,(0,i.jsx)(e.li,{children:"故障小时数"}),`
`,(0,i.jsx)(e.li,{children:"去年故障小时数"}),`
`,(0,i.jsx)(e.li,{children:"年度设定日"}),`
`,(0,i.jsx)(e.li,{children:"月度设定日"}),`
`,(0,i.jsx)(e.li,{children:"表计日期时间"}),`
`,(0,i.jsx)(e.li,{children:"量程（m3ph）"}),`
`,(0,i.jsx)(e.li,{children:"设置与固件"}),`
`,(0,i.jsx)(e.li,{children:"供水小时数"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"能源仪表盘",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘",children:"#"}),"能源仪表盘"]}),`
`,(0,i.jsx)(e.p,{children:"热量用量或体积用量均可在能源仪表盘上用作“燃气”。如果您的设备以 GJ 报告，请输入每 GJ 的价格。如果您的设备以 MWh 报告，请输入每 MWh 的价格。在这两种情况下，能源仪表盘都会将用量转换为 kWh。"}),`
`,(0,i.jsxs)(e.h2,{id:"轮询设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#轮询设备",children:"#"}),"轮询设备"]}),`
`,(0,i.jsx)(e.p,{children:"默认情况下，轮询每天仅进行一次（以及在添加集成后立即进行一次）。一些资料声称，每次读取热量表数值会使电池寿命减少约 30 分钟，但这尚未得到证实。"}),`
`,(0,i.jsxs)(e.h3,{id:"手动轮询可选",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#手动轮询可选",children:"#"}),"手动轮询（可选）"]}),`
`,(0,i.jsx)(e.p,{children:"如需详细控制设备轮询的时间，请禁用该集成的默认轮询，并创建一个自动化来更新其中一个实体（其他实体也会随之更新）。"}),`
`,(0,i.jsx)(e.p,{children:"如果您熟悉 YAML，可以使用以下代码："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Heat Meter update"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"minutes"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/10"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.heat_meter_heat_usage_gj"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  # If your device reports MWh this will be heat_meter_heat_usage_mwh"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant.update_entity"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]})]})})}),`
`,(0,i.jsx)(e.p,{children:"有关如何定义自定义轮询间隔的更详细步骤，请按照以下流程操作。"}),`
`,(0,i.jsxs)(e.h4,{id:"定义自定义轮询间隔",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定义自定义轮询间隔",children:"#"}),"定义自定义轮询间隔"]}),`
`,(0,i.jsx)(e.p,{children:"如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。"}),`
`,(0,i.jsx)(e.p,{children:"要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择您的集成。"]}),`
`,(0,i.jsxs)(e.li,{children:["在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,i.jsx)(e.strong,{children:"系统选项"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["关闭",(0,i.jsx)(e.strong,{children:"启用变更轮询"}),"，然后选择",(0,i.jsx)(e.strong,{children:"更新"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果 Home Assistant 要求您重启，请重启它。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，并选择",(0,i.jsx)(e.strong,{children:"创建自动化"})," > ",(0,i.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"添加您希望轮询数据时的触发器和条件。"}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"添加动作"}),"，选择",(0,i.jsx)(e.strong,{children:"按类型"}),"，选择",(0,i.jsx)(e.strong,{children:"执行动作"}),"，然后选择",(0,i.jsx)(e.strong,{children:"执行动作"}),"旁边的 ",(0,i.jsx)(e.strong,{children:"+"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"动作"}),"下，搜索并选择",(0,i.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:(0,i.jsx)(e.strong,{children:"更新实体"})}),"动作。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"要更新的实体"}),`下，选择您想要轮询的实体。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"您只能选择实体。不支持区域、设备和标签。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。"}),`
`,(0,i.jsxs)(e.h2,{id:"使用-usb-线缆或-esphome-线缆",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-usb-线缆或-esphome-线缆",children:"#"}),"使用 USB 线缆或 ESPHome 线缆"]}),`
`,(0,i.jsx)(e.p,{children:"热量表通过一个夹在表计光学端口上的小型红外（IR）读写头读取。您可以通过两种方式连接该读取头："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"USB 红外读取头"}),"：直接插入运行 Home Assistant 的机器，无需任何额外设置即可工作。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"TTL 红外读取头"}),"：连接到 ESP 设备（例如 ESP32），并通过 ESPHome 经由您的网络以无线方式连接到 Home Assistant。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"如果您想要无线设置，请将 TTL 红外读取头与 ESP 设备配合使用。USB 红外读取头无法以这种方式使用，因为 ESPHome 尚不支持 USB 红外读取头。"}),`
`,(0,i.jsx)(e.p,{children:"将以下内容添加到您的 ESPHome 配置中："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"uart"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" meter_uart"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    tx_pin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_BOARD_TX_PIN"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # For example GPIO17"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    rx_pin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_BOARD_RX_PIN"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # For example GPIO18"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    baud_rate"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 300"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data_bits"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 7"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    parity"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" EVEN"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    stop_bits"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"serial_proxy"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" meter_serial_proxy"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    uart_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" meter_uart"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    # Name shown in Home Assistant."})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Heat meter IR cable"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    port_type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" TTL"})]})]})})})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flandisgyr_heat_meter.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"能源仪表盘",text:"能源仪表盘",depth:2},{id:"轮询设备",text:"轮询设备",depth:2},{id:"手动轮询可选",text:"手动轮询（可选）",depth:3},{id:"定义自定义轮询间隔",text:"定义自定义轮询间隔",depth:4},{id:"使用-usb-线缆或-esphome-线缆",text:"使用 USB 线缆或 ESPHome 线缆",depth:2}],title:"Landis+Gyr Heat Meter",headingTitle:"Landis+Gyr Heat Meter",frontmatter:{title:"Landis+Gyr Heat Meter",ha_release:2022.9,ha_domain:"landisgyr_heat_meter",ha_integration_type:"device",ha_category:["Meters & monitoring"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@vpathuis"],ha_platforms:["sensor"],description:"关于如何将 Landis+Gyr 热量表设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 Landis+Gyr 热量表设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);