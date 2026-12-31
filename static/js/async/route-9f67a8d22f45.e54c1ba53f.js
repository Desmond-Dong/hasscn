"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["q8y"],{J7(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),t=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"bluetti-modbus",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bluetti-modbus",children:"#"}),"BLUETTI Modbus"]}),`
`,(0,i.jsxs)(s.h2,{id:"----source----",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#----source----",children:"#"}),"--- SOURCE ---"]}),`
`,(0,i.jsxs)(s.h2,{id:"description-有关如何通过-modbus-tcp-将-bluetti-储能电源集成到-home-assistant-的说明ha_release-202611ha_domain-bluetti_modbus",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-有关如何通过-modbus-tcp-将-bluetti-储能电源集成到-home-assistant-的说明ha_release-202611ha_domain-bluetti_modbus",children:"#"}),`description: 有关如何通过 Modbus TCP 将 BLUETTI 储能电源集成到 Home Assistant 的说明。
ha_release: 2026.11
ha_domain: bluetti_modbus`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"BLUETTI Modbus"})," 集成使用设备内置的 Modbus TCP 接口，通过你自己的网络将 Home Assistant 连接到你的 ",(0,i.jsx)(s.a,{href:"https://www.bluettipower.com/",rel:"noopener noreferrer",target:"_blank",children:"BLUETTI"})," 储能电源。无需账户、无需 API 密钥，也不涉及云服务，因此即使你的网络连接或 BLUETTI 云服务中断，你的读数仍会持续传到 Home Assistant。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"此集成已在以下储能电源上经过测试，或据报告可在其上运行："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Balco 260"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"在设置过程中，集成会检查设备报告的型号，并拒绝任何其他型号。"}),`
`,(0,i.jsx)(s.p,{children:"Modbus TCP 仅在具备网络连接的设备上可用。如果你在设备上找不到该设置，更新其固件通常就会添加它。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"Modbus TCP 默认处于关闭状态，因此你需要先通过设备内置的本地 Web 服务器在设备本身上将其启用。根据设备的固件和本地网络安全要求，你可能需要先激活 Web 服务器。"}),`
`,(0,i.jsx)(t.P,{type:"important",title:"Important",children:(0,i.jsx)(s.p,{children:`
Modbus TCP 支持仅在部分设备型号和固件版本上可用。如果你找不到这些设置，说明你的设备尚不支持。`})}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确保你使用的计算机与设备处于同一网络。"}),`
`,(0,i.jsx)(s.li,{children:"在 BLUETTI 应用的网络配置页面找到设备的 IP 地址。"}),`
`,(0,i.jsx)(s.li,{children:"在浏览器中打开该 IP 地址，以访问设备的本地网页。"}),`
`,(0,i.jsxs)(s.li,{children:["登录。用户名为 ",(0,i.jsx)(s.code,{children:"admin"}),"；密码是在 BLUETTI 应用中设置的设备蓝牙密码，如果你从未设置过则为空。它不是你的 BLUETTI 账户密码。"]}),`
`,(0,i.jsxs)(s.li,{children:["转到 ",(0,i.jsx)(s.strong,{children:"Settings"})," > ",(0,i.jsx)(s.strong,{children:"Modbus TCP"}),"，打开 ",(0,i.jsx)(s.strong,{children:"Enable"}),"，将 ",(0,i.jsx)(s.strong,{children:"Port"})," 设为 ",(0,i.jsx)(s.code,{children:"502"}),"，然后选择 ",(0,i.jsx)(s.strong,{children:"Settings"})," 保存。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"你还需要设备在你网络上的主机名或 IP 地址。在路由器中为设备分配固定地址，可确保 Home Assistant 始终指向正确的地址。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 BLUETTI Modbus device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=bluetti_modbus",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=bluetti_modbus",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"BLUETTI Modbus"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["启用 Modbus TCP 后，你网络上的 Balco 260 会被自动发现，并在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下显示为已发现。被发现到的储能电源会使用端口 ",(0,i.jsx)(s.code,{children:"502"})," 和设备 ID ",(0,i.jsx)(s.code,{children:"1"}),"（BLUETTI 的默认值）进行访问。如果你的设备使用其他设置，请使用下面的字段手动添加。当你以端口 ",(0,i.jsx)(s.code,{children:"502"})," 和设备 ID ",(0,i.jsx)(s.code,{children:"1"})," 添加的储能电源在新的 IP 地址上宣告自身并在那里响应时，Home Assistant 会更新其条目。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Host"})}),"：你的 BLUETTI 储能电源的主机名或 IP 地址。例如 ",(0,i.jsx)(s.code,{children:"192.168.1.100"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Port"})}),"：设备监听 Modbus 请求的端口。BLUETTI 的默认值为 ",(0,i.jsx)(s.code,{children:"502"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Device ID"})}),"：储能电源的 Modbus 设备 ID。BLUETTI 的默认值为 ",(0,i.jsx)(s.code,{children:"1"}),"，并且设备的网页上没有更改它的设置。除非你确定你的设备使用其他 ID，否则请保持为 ",(0,i.jsx)(s.code,{children:"1"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["你可以在之后更改主机、端口或设备 ID，例如在你的储能电源获得新的 IP 地址之后。转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。在列出的集成中，选择 ",(0,i.jsx)(s.strong,{children:"BLUETTI Modbus"}),"，选择 ",(0,i.jsx)(s.strong,{children:"Menu"})," [mdi:dots-vertical]，然后选择 ",(0,i.jsx)(s.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:["你的储能电源会作为一个设备添加，其内置电池作为名为 ",(0,i.jsx)(s.strong,{children:"Built-in battery"})," 的子设备。内置电池是储能电源的一部分，因此其设备页面不显示序列号或固件版本。当你在自动化中以储能电源为目标时，其内置电池也会被包含在内。"]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["在 ",(0,i.jsx)(s.strong,{children:"Built-in battery"})," 设备上："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Voltage"}),"：电池的电压。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Current"}),"：电池的电流。设备仅报告其大小，因此无论电池是在充电还是放电，读数都相同。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"SoC"}),"：电池当前的充电水平。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Total charged energy"}),"、",(0,i.jsx)(s.strong,{children:"Total discharged energy"}),"：电池生命周期内的能量计数器，单位为 Wh。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["以下内容作为诊断实体添加到 ",(0,i.jsx)(s.strong,{children:"Built-in battery"})," 设备上：",(0,i.jsx)(s.strong,{children:"SoH"}),"、",(0,i.jsx)(s.strong,{children:"Cycle count"}),"、",(0,i.jsx)(s.strong,{children:"Cell count"}),"、",(0,i.jsx)(s.strong,{children:"Temperature sensor count"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"在储能电源上："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"AC output power"}),"、",(0,i.jsx)(s.strong,{children:"AC output voltage"}),"、",(0,i.jsx)(s.strong,{children:"AC output current"}),"、",(0,i.jsx)(s.strong,{children:"Total AC output energy"}),"：设备向交流负载输出的电量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PV 1 input voltage"}),"、",(0,i.jsx)(s.strong,{children:"PV 1 input current"}),"、",(0,i.jsx)(s.strong,{children:"PV 1 input power"}),"，以及 ",(0,i.jsx)(s.strong,{children:"PV 2"})," 至 ",(0,i.jsx)(s.strong,{children:"PV 4"})," 的相同项目：四个太阳能输入（MPPT 跟踪器）中的每一个。未连接面板的输入读数为 0。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PV AC power"}),"、",(0,i.jsx)(s.strong,{children:"PV AC energy"}),"、",(0,i.jsx)(s.strong,{children:"Total PV input power"}),"、",(0,i.jsx)(s.strong,{children:"Total PV input energy"}),"：太阳能发电总量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Grid frequency"}),"、",(0,i.jsx)(s.strong,{children:"Grid voltage"}),"、",(0,i.jsx)(s.strong,{children:"Grid current"}),"、",(0,i.jsx)(s.strong,{children:"Grid input power"}),"：设备从电网读取的数据。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Total grid import energy"}),"、",(0,i.jsx)(s.strong,{children:"Total grid export energy"}),"：生命周期内的电网能量计数器，前提是设备报告这些数据。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Inverter status"}),"：逆变器的当前状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Inverter voltage"}),"、",(0,i.jsx)(s.strong,{children:"Inverter current"}),"、",(0,i.jsx)(s.strong,{children:"Total inverter power"}),"：逆变器的输出。逆变器为电池充电时，功率为负值。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["以下内容作为诊断实体添加到储能电源上：",(0,i.jsx)(s.strong,{children:"Inverter count"}),"、",(0,i.jsx)(s.strong,{children:"PV 1 input type"})," 至 ",(0,i.jsx)(s.strong,{children:"PV 4 input type"}),"、",(0,i.jsx)(s.strong,{children:"DC PV input count"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["设备页面链接到储能电源自身的 Web 界面。序列号也会出现在设备的信息页面上，同时还有 ARM、DSP 和 IoT 模块的固件版本，以及设备报告时内置电池的 BMS 固件版本（",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择集成条目，然后选择设备）——二者都不是传感器。"]}),`
`,(0,i.jsxs)(s.h3,{id:"控制项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项",children:"#"}),"控制项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Charge limit"}),"、",(0,i.jsx)(s.strong,{children:"Discharge limit"}),"：储能电源停止充电和停止放电时的电池电量水平。两者均接受 5 到 100 %。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"这两个限制是配置实体。它们每 60 秒读取一次，因此在 BLUETTI 应用中所做的更改会在一分钟内显示出来。当无法读取储能电源时，它们不可用。"}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"BLUETTI Modbus"})," 集成每 15 秒 轮询 一次设备。已发现该设备的 Modbus TCP 接口在更频繁轮询时会变得无响应，因此该间隔不可配置。"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 为每个地址保留一个 Modbus 连接，并在使用该连接的各个集成之间共享。如果设备未响应轮询，其 实体 将变为不可用。Home Assistant 不会继续显示最后已知的读数，仿佛它是当前值。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.h3,{id:"控制项与传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项与传感器",children:"#"}),"控制项与传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"故障位和警告位目前尚不能作为二进制传感器使用。"}),`
`,(0,i.jsx)(s.li,{children:"目前尚无法从 Home Assistant 切换交流输出。"}),`
`,(0,i.jsx)(s.li,{children:"电网充电和电网馈入目前尚不可用。储能电源的工作模式可能会撤销在 BLUETTI 应用之外所做的更改。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"电池包",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池包",children:"#"}),"电池包"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"电池包摘要（所有电池包的电量和健康状态、电池包数量、电池状态，以及充满或放空所需的时间）目前尚不可用，BC260 扩展电池包也不可用。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"相位测量",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相位测量",children:"#"}),"相位测量"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"电网、交流输出和逆变器的电压及电流仅提供第一相的数据。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"连接管理",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接管理",children:"#"}),"连接管理"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 通过序列号识别设备：如果该地址最终被重新分配给不同的物理单元，实体将变为不可用，而不是悄悄显示错误设备的数据，并且 Home Assistant 日志会说明原因。"}),`
`,(0,i.jsx)(s.li,{children:"设备同时接受的 Modbus TCP 连接数量有限。如果你网络上的另一个系统已在轮询该设备，Home Assistant 可能无法连接。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排查",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排查",children:"#"}),"故障排查"]}),`
`,(0,i.jsxs)(s.h3,{id:"无法访问设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法访问设备",children:"#"}),"无法访问设备"]}),`
`,(0,i.jsx)(s.p,{children:"如果设置或之后的轮询无法访问设备，请按以下步骤排查："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确保设备已开机并可在你的网络上访问，例如在路由器中查找它。"}),`
`,(0,i.jsx)(s.li,{children:"检查设备上的 Modbus TCP 是否仍处于启用状态。"}),`
`,(0,i.jsxs)(s.li,{children:["检查端口。BLUETTI 默认使用 ",(0,i.jsx)(s.code,{children:"502"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"检查是否有另一个系统已在轮询该设备，并在测试时停止它。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"实体短时间内不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体短时间内不可用",children:"#"}),"实体短时间内不可用"]}),`
`,(0,i.jsx)(s.p,{children:"大约每小时一次，设备会断开其 Modbus 连接，或以损坏的回复响应请求。集成会立即重试，并在需要时重新连接。如果仍然失败，实体将显示为不可用，直到 15 秒后的下一次轮询。无需采取任何操作。"}),`
`,(0,i.jsxs)(s.h3,{id:"设备不是受支持的型号",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备不是受支持的型号",children:"#"}),"设备不是受支持的型号"]}),`
`,(0,i.jsxs)(s.p,{children:["当该地址上的设备未报告自身为 Balco 260 时，设置会以此错误停止。请检查地址和设备 ID，并参阅",(0,i.jsx)(s.a,{href:"#supported-devices",children:"支持的设备"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"设备未报告序列号",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备未报告序列号",children:"#"}),"设备未报告序列号"]}),`
`,(0,i.jsx)(s.p,{children:"当设备有响应但未报告序列号时，设置会以此错误停止，因为 Home Assistant 需要用它来将你的储能电源与任何其他设备区分开来。请重启储能电源后重试。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"无法读取内置电池的固件版本"}),`
`,(0,i.jsxs)(s.h3,{id:"症状无法从-bluetti-储能电源读取内置电池的固件版本",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状无法从-bluetti-储能电源读取内置电池的固件版本",children:"#"}),"症状：“无法从 BLUETTI 储能电源读取内置电池的固件版本。”"]}),`
`,(0,i.jsx)(s.p,{children:"集成条目会显示此错误，并持续重试设置。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"在设置过程中，Home Assistant 从储能电源读取内置电池的固件版本。储能电源未响应此请求。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 会自动重试设置。如果错误仍未消失，请按照",(0,i.jsx)(s.a,{href:"#the-device-cannot-be-reached",children:"无法访问设备"}),"中的步骤操作。"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"该地址上有另一台设备响应"}),`
`,(0,i.jsxs)(s.h3,{id:"症状实体不可用且日志提到另一台设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状实体不可用且日志提到另一台设备",children:"#"}),"症状：实体不可用，且日志提到另一台设备"]}),`
`,(0,i.jsx)(s.p,{children:"此条目的实体不可用，并且 Home Assistant 日志显示该地址上有另一台设备响应。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 通过序列号而非地址来识别你的储能电源。此条目所针对的储能电源已移动或被替换，现在其地址上有另一台设备响应。在储能电源再次于该地址响应之前，实体将保持不可用。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.p,{children:["如果储能电源是以端口 ",(0,i.jsx)(s.code,{children:"502"})," 和设备 ID ",(0,i.jsx)(s.code,{children:"1"})," 设置的，那么一旦储能电源在新地址上宣告自身，Home Assistant 就会更新地址。否则："]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"找到你储能电源的新地址，例如在路由器中查找它。"}),`
`,(0,i.jsxs)(s.li,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在列出的集成中，选择 ",(0,i.jsx)(s.strong,{children:"BLUETTI Modbus"}),"，选择 ",(0,i.jsx)(s.strong,{children:"Menu"})," [mdi:dots-vertical]，然后选择 ",(0,i.jsx)(s.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["输入新地址，然后选择 ",(0,i.jsx)(s.strong,{children:"Submit"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"重新配置时报告了不同的序列号"}),`
`,(0,i.jsxs)(s.h3,{id:"症状该地址上的储能电源的序列号与预期不同请确保你输入的是正确储能电源的地址",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状该地址上的储能电源的序列号与预期不同请确保你输入的是正确储能电源的地址",children:"#"}),"症状：“该地址上的储能电源的序列号与预期不同。请确保你输入的是正确储能电源的地址。”"]}),`
`,(0,i.jsx)(s.p,{children:"当你重新配置条目时，流程会以此错误停止。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 通过序列号而非地址来识别你的储能电源。在新地址上响应的储能电源并不是此条目所针对的那一台。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"检查你输入的地址和设备 ID 是否属于正确的储能电源。"}),`
`,(0,i.jsx)(s.li,{children:"若要添加另一台储能电源，请将其作为新条目进行设置。"}),`
`]}),`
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
`,(0,i.jsx)(s.p,{children:"设备上的 Modbus TCP 设置会保持启用状态。如果没有其他用途，你可以在设备自身的设置中将其关闭。"})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fbluetti_modbus.md"]={toc:[{id:"----source----",text:"--- SOURCE ---",depth:2},{id:"description-有关如何通过-modbus-tcp-将-bluetti-储能电源集成到-home-assistant-的说明ha_release-202611ha_domain-bluetti_modbus",text:`description: 有关如何通过 Modbus TCP 将 BLUETTI 储能电源集成到 Home Assistant 的说明。
ha_release: 2026.11
ha_domain: bluetti_modbus`,depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"控制项",text:"控制项",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"控制项与传感器",text:"控制项与传感器",depth:3},{id:"电池包",text:"电池包",depth:3},{id:"相位测量",text:"相位测量",depth:3},{id:"连接管理",text:"连接管理",depth:3},{id:"故障排查",text:"故障排查",depth:2},{id:"无法访问设备",text:"无法访问设备",depth:3},{id:"实体短时间内不可用",text:"实体短时间内不可用",depth:3},{id:"设备不是受支持的型号",text:"设备不是受支持的型号",depth:3},{id:"设备未报告序列号",text:"设备未报告序列号",depth:3},{id:"症状无法从-bluetti-储能电源读取内置电池的固件版本",text:"症状：“无法从 BLUETTI 储能电源读取内置电池的固件版本。”",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状实体不可用且日志提到另一台设备",text:"症状：实体不可用，且日志提到另一台设备",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状该地址上的储能电源的序列号与预期不同请确保你输入的是正确储能电源的地址",text:"症状：“该地址上的储能电源的序列号与预期不同。请确保你输入的是正确储能电源的地址。”",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"BLUETTI Modbus",headingTitle:"BLUETTI Modbus",frontmatter:{title:"BLUETTI Modbus",ha_integration_type:"device",ha_category:["Solar & batteries"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@chpego"],ha_platforms:["diagnostics","number","sensor"],ha_domain:"bluetti_modbus",description:"--- SOURCE --- --- description: 有关如何通过 Modbus TCP 将 BLUETTI 储能电源集成到 Home Assistant 的说明。 ha_release: 2026.11 ha_domain: b 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"--- SOURCE --- --- description: 有关如何通过 Modbus TCP 将 BLUETTI 储能电源集成到 Home Assistant 的说明。 ha_release: 2026.11 ha_domain: b 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);