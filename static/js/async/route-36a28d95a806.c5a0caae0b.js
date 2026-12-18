"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["alf"],{Ob8(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function d(e){let s={a:"a",blockquote:"blockquote",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"duco",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#duco",children:"#"}),"Duco"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Duco"})," 集成 可让您从 Home Assistant 监控和控制 ",(0,i.jsx)(s.a,{href:"https://www.duco.eu/",rel:"noopener noreferrer",target:"_blank",children:"Duco"})," 按需控制通风（DCV）系统。Duco 生产用于住宅建筑的通风箱，可根据 CO₂ 和湿度传感器调节空气质量。此集成通过您的家庭网络与 Duco 箱进行本地通信，无需云连接。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成通过 Wi-Fi 或以太网，使用 ",(0,i.jsx)(s.strong,{children:"DUCO Connectivity Board"}),"（货号 0000-4810）的本地 REST API 与其通信。"]}),`
`,(0,i.jsx)(s.p,{children:"要设置此集成，您的 Duco 系统必须提供公共 API 版本 2.1 或更高版本的 DUCO Connectivity Board API。"}),`
`,(0,i.jsx)(s.p,{children:"硬件版本："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"DUCO Connectivity Board 1.0"}),"：支持"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"DUCO Connectivity Board 2.0"}),"：支持"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"已验证的 DucoBox 型号："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"DucoBox Silent"}),`
`,(0,i.jsx)(s.li,{children:"DucoBox Focus"}),`
`,(0,i.jsx)(s.li,{children:"DucoBox Energy"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"使用 Communication Board V1 的旧版 Duco 系统不受支持，因为它们不提供所需的 API 接口。"}),`
`,(0,i.jsx)(s.p,{children:"其他提供公共 API 版本 2.1 或更高版本的 Duco 系统也可以设置。当前集成已在上述型号上验证了基本功能，但某些特定于型号的传感器仍未在 Home Assistant 中提供，尤其是在 DucoBox Energy 系统上。"}),`
`,(0,i.jsxs)(s.h3,{id:"支持的节点类型",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的节点类型",children:"#"}),"支持的节点类型"]}),`
`,(0,i.jsx)(s.p,{children:"支持以下节点类型："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"BOX"}),"：主通风箱；提供风扇控制、通风状态选择、通风状态、目标风量水平、状态结束时间、空气温度和 Wi-Fi 信号强度。具有滤网计时器的型号还提供滤网剩余时间传感器。具有旁通供气目标的型号会为系统报告的每个区域提供温度控制。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"BSCO2"}),"：直接连接到 DucoBox 电路板的 CO₂ 传感器模块；提供 CO₂ 浓度和 CO₂ 空气质量指数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"UCCO2"}),"：壁挂式 CO₂ 传感器单元；提供 CO₂ 浓度和 CO₂ 空气质量指数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"BSRH"}),"：安装在 DucoBox 管道入口处、通过线缆直接连接到电路板的湿度传感器模块；提供相对湿度和湿度空气质量指数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"UCRH"}),"：无线湿度传感器模块；提供相对湿度和湿度空气质量指数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"VLV"}),"、",(0,i.jsx)(s.strong,{children:"VLVRH"}),"、",(0,i.jsx)(s.strong,{children:"VLVVOC"}),"、",(0,i.jsx)(s.strong,{children:"VLVCO2"})," 和 ",(0,i.jsx)(s.strong,{children:"VLVCO2RH"}),"：阀门执行器系列。这些节点提供通风状态、目标风量水平、状态结束时间，并且在固件为该节点声明支持时，还提供通风状态选择。RH 和 CO₂ 变体还会提供其支持的传感器实体。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"EAV"}),"、",(0,i.jsx)(s.strong,{children:"EAVRH"}),"、",(0,i.jsx)(s.strong,{children:"EAVVOC"})," 和 ",(0,i.jsx)(s.strong,{children:"EAVCO2"}),"：排风阀系列。这些节点提供与受支持的阀门执行器系列相同的通风相关实体。RH 和 CO₂ 变体还会提供其支持的传感器实体。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"不支持的节点类型",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的节点类型",children:"#"}),"不支持的节点类型"]}),`
`,(0,i.jsx)(s.p,{children:"以下节点类型可以被发现，但目前不会作为实体呈现："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"UC"}),"：通用控制单元（不提供传感器数据）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"UCBAT"}),"：电池供电的传感器模块"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 会忽略不支持的节点类型，直到添加支持为止。所有受支持的节点都会继续正常工作。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"一台配备 DUCO Connectivity Board 并连接到本地网络的 Duco 通风箱。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Duco hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=duco",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=duco",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Duco"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Host"})}),"：您本地网络上 DUCO Connectivity Board 的 IP 地址或主机名，例如 ",(0,i.jsx)(s.code,{children:"192.168.1.10"}),"。仅在手动设置集成时需要。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(s.p,{children:"每个受支持的节点在 Home Assistant 中都会显示为连接到主通风箱的独立设备。以下各节介绍 Home Assistant 为这些受支持的节点类型创建哪些实体。"}),`
`,(0,i.jsxs)(s.h3,{id:"风扇",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇",children:"#"}),"风扇"]}),`
`,(0,i.jsx)(s.p,{children:"主通风箱上的风扇实体可让您控制通风速度。您可以将速度设置为百分比，或切换回自动模式。"}),`
`,(0,i.jsx)(s.p,{children:"当您希望使用 Home Assistant 基于百分比的风扇控制时，请使用风扇。如果您想改为选择特定的 Duco 通风状态代码，请使用提供该功能的节点上的通风状态选择。"}),`
`,(0,i.jsx)(s.p,{children:"风扇始终开启。不支持关闭风扇。"}),`
`,(0,i.jsx)(s.p,{children:"将速度百分比设置为 33%、66% 或 100% 会激活无时间限制的持续覆盖。将其设置为 0% 会清除覆盖并将控制权交还给 Duco："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"速度 0%"}),"：清除覆盖并返回自动模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"速度 33%"}),"：持续低速覆盖。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"速度 66%"}),"：持续中速覆盖。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"速度 100%"}),"：持续高速覆盖。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"自动预设"}),"：与速度 0% 相同。清除覆盖并返回自动模式。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"当连接的壁挂单元（例如 UCCO2）在 Duco 箱上触发定时速度覆盖时，Home Assistant 会将当前通风水平反映为百分比。这些定时状态无法从 Home Assistant 设置；写入速度始终使用永久手动模式（无时间限制的持续覆盖）。"}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
百分比 33%、66% 和 100% 是 Home Assistant 风扇界面中使用的抽象速度级别，并不匹配 Duco 固件中配置的实际风量百分比。要查看实际风量目标，请使用 `,(0,i.jsx)(s.strong,{children:"Target flow level"})," 传感器。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"选择",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,i.jsxs)(s.p,{children:["通风状态选择可用于主通风箱（BOX）以及受支持的阀门或排风节点（当该节点声明支持可选择的通风状态时）。它可让您选择系统提供的 Duco 通风状态代码，例如 ",(0,i.jsx)(s.code,{children:"AUTO"}),"、",(0,i.jsx)(s.code,{children:"CNT1"}),"、",(0,i.jsx)(s.code,{children:"CNT2"}),"、",(0,i.jsx)(s.code,{children:"CNT3"}),"、",(0,i.jsx)(s.code,{children:"MAN1"}),"、",(0,i.jsx)(s.code,{children:"MAN2"}),"、",(0,i.jsx)(s.code,{children:"MAN3"})," 或 ",(0,i.jsx)(s.code,{children:"EMPT"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 仅显示您的 Duco 系统针对该特定节点提供的选项，因此可用选项可能因型号、节点类型或固件而异。更改选项后，Home Assistant 会从箱刷新状态，并显示箱报告的状态。"}),`
`,(0,i.jsxs)(s.h3,{id:"数字",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,i.jsxs)(s.h4,{id:"旁通供气目标温度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#旁通供气目标温度",children:"#"}),"旁通供气目标温度"]}),`
`,(0,i.jsx)(s.p,{children:"某些 Duco 系统提供旁通供气目标温度。当可用时，Home Assistant 会为您的 Duco 系统报告的每个区域创建一个数字实体。您可以使用这些实体，以您配置的温度单位查看和设置目标温度。可用范围和增量来自您的 Duco 系统。"}),`
`,(0,i.jsx)(s.p,{children:"如果您的 Duco 系统未提供某个区域的目标值，Home Assistant 不会创建相关的数字实体。"}),`
`,(0,i.jsxs)(s.h3,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Identify"})," 开关可让您为特定 Duco 节点激活或停用识别功能。Home Assistant 仅对通过 Duco API 声明支持开/关识别操作的节点创建此开关。"]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"根据节点类型，会为每个节点创建以下传感器实体："}),`
`,(0,i.jsxs)(s.h4,{id:"空气温度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空气温度",children:"#"}),"空气温度"]}),`
`,(0,i.jsx)(s.p,{children:"当 Duco 系统提供这些值时，可用于主通风箱（BOX）。这些传感器以摄氏度显示以下温度："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"室外空气温度"}),"：从室外进入通风箱的空气。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"送风温度"}),"：从通风箱送入您家中的空气。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"排风温度"}),"：从您家中抽入通风箱的空气。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"废气温度"}),"：从通风箱排到室外的空气。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"目标风量水平",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#目标风量水平",children:"#"}),"目标风量水平"]}),`
`,(0,i.jsx)(s.p,{children:"可用于主通风箱（BOX）以及具有通风数据的受支持阀门或排风节点系列。以百分比（0–100%）显示 Duco 箱报告的实际风量目标。此值反映 Duco 固件中配置的实际风量。在主通风箱上，它可能与风扇实体中显示的抽象速度级别（33%、66% 或 100%）不同。例如，如果您的 Duco 系统配置的手动速度级别为 15%、30% 和 100%，此传感器会显示这些值。"}),`
`,(0,i.jsxs)(s.h4,{id:"通风状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通风状态",children:"#"}),"通风状态"]}),`
`,(0,i.jsx)(s.p,{children:"可用于主通风箱（BOX）以及具有通风数据的受支持阀门或排风节点系列。使用设备和应用显示的 Duco 状态代码显示通风状态，而不是具有固定含义的友好标签。"}),`
`,(0,i.jsx)(s.p,{children:"此传感器为只读。要从 Home Assistant 选择特定的 Duco 状态代码，请使用通风状态选择。"}),`
`,(0,i.jsx)(s.p,{children:"常见值包括："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"AUTO"}),"：自动模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"AUT1"}),"、",(0,i.jsx)(s.code,{children:"AUT2"}),"、",(0,i.jsx)(s.code,{children:"AUT3"}),"：自动模式下当前正以低、中或高风量运行。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"CNT1"}),"、",(0,i.jsx)(s.code,{children:"CNT2"}),"、",(0,i.jsx)(s.code,{children:"CNT3"}),"：持续低、中或高速覆盖。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"MAN1"}),"、",(0,i.jsx)(s.code,{children:"MAN2"}),"、",(0,i.jsx)(s.code,{children:"MAN3"}),"：定时手动低、中或高速覆盖。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"EMPT"}),"：空房模式。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"CNT"})," 状态为持续覆盖。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"MAN"})," 状态为定时覆盖，但定时器时长在 Duco 系统上配置，并不编码在原始状态值本身中。某些系统还可能针对定时手动模式报告类似 ",(0,i.jsx)(s.code,{children:"MAN1x2"})," 或 ",(0,i.jsx)(s.code,{children:"MAN1x3"})," 的兼容性值。"]}),`
`,(0,i.jsxs)(s.p,{children:["要查看定时状态何时结束，请使用 ",(0,i.jsx)(s.a,{href:"#state-end-time",children:"状态结束时间"})," 传感器。"]}),`
`,(0,i.jsxs)(s.h4,{id:"状态结束时间",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态结束时间",children:"#"}),"状态结束时间"]}),`
`,(0,i.jsx)(s.p,{children:"可用于主通风箱（BOX）以及具有通风数据的受支持阀门或排风节点系列。显示当前定时通风状态结束的时间。没有活动定时器时，此传感器不可用。"}),`
`,(0,i.jsxs)(s.h4,{id:"滤网剩余时间",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#滤网剩余时间",children:"#"}),"滤网剩余时间"]}),`
`,(0,i.jsx)(s.p,{children:"可用于通过本地 API 提供滤网计时器的 Duco 箱型号。以天为单位显示滤网剩余寿命。"}),`
`,(0,i.jsx)(s.p,{children:"在不提供滤网计时器的型号上，不会创建此传感器。"}),`
`,(0,i.jsxs)(s.h4,{id:"co-浓度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#co-浓度",children:"#"}),"CO₂ 浓度"]}),`
`,(0,i.jsx)(s.p,{children:"可用于 CO₂ 传感器模块和内置 CO₂ 传感器的阀门执行器。以百万分率（ppm）显示当前 CO₂ 浓度。"}),`
`,(0,i.jsxs)(s.h4,{id:"湿度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#湿度",children:"#"}),"湿度"]}),`
`,(0,i.jsxs)(s.p,{children:["可用于 ",(0,i.jsx)(s.a,{href:"#supported-node-types",children:"支持的节点类型"})," 中列出的、内置湿度传感器的受支持节点类型。以百分比显示当前相对湿度。"]}),`
`,(0,i.jsxs)(s.h4,{id:"co-空气质量指数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#co-空气质量指数",children:"#"}),"CO₂ 空气质量指数"]}),`
`,(0,i.jsxs)(s.p,{children:["可用于 CO₂ 传感器模块和内置 CO₂ 传感器的阀门执行器。以百分比（0–100%）显示 CO₂ 空气质量评分。此实体",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"CO₂ 的室内空气质量范围："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"90–100%：非常好"}),`
`,(0,i.jsx)(s.li,{children:"75–85%：良好"}),`
`,(0,i.jsx)(s.li,{children:"50–70%：暂时可接受"}),`
`,(0,i.jsx)(s.li,{children:"35–45%：差"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"湿度空气质量指数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#湿度空气质量指数",children:"#"}),"湿度空气质量指数"]}),`
`,(0,i.jsxs)(s.p,{children:["可用于 ",(0,i.jsx)(s.a,{href:"#supported-node-types",children:"支持的节点类型"})," 中列出的、内置湿度传感器的受支持节点类型。以百分比（0–100%）显示湿度空气质量评分。此实体默认禁用。"]}),`
`,(0,i.jsx)(s.p,{children:"湿度的室内空气质量范围："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"95–100%：非常好"}),`
`,(0,i.jsx)(s.li,{children:"65–90%：良好"}),`
`,(0,i.jsx)(s.li,{children:"35–50%：暂时可接受"}),`
`,(0,i.jsx)(s.li,{children:"5–20%：差"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"诊断实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断实体",children:"#"}),"诊断实体"]}),`
`,(0,i.jsx)(s.p,{children:"以下诊断实体可能可用于主通风箱（BOX），具体取决于您的型号和固件："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Ventilation"}),"：指示通风子系统是否报告问题。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Filter"}),"：指示滤网子系统是否报告问题。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Ventilation cooling"}),"：指示通风冷却子系统是否报告问题。此实体默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Sun control"}),"：指示阳光控制子系统是否报告问题。此实体默认禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Wi-Fi signal strength"}),"：以 dBm 显示 Wi-Fi 信号强度。此实体默认禁用。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["当 Duco 报告 ",(0,i.jsx)(s.code,{children:"Error"})," 或 ",(0,i.jsx)(s.code,{children:"Disable"})," 时，子系统问题实体会开启；当 Duco 报告 ",(0,i.jsx)(s.code,{children:"OK"})," 时，这些实体会保持关闭。"]}),`
`,(0,i.jsxs)(s.h2,{id:"使用场景",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"烹饪或淋浴时自动切换到高风量通风。"}),`
`,(0,i.jsx)(s.li,{children:"使用基于存在状态的自动化，在所有人离家时返回自动模式。"}),`
`,(0,i.jsx)(s.li,{children:"从自动化或脚本中选择特定的 Duco 通风状态。"}),`
`,(0,i.jsx)(s.li,{children:"通过日志簿监控一段时间内的通风活动。"}),`
`,(0,i.jsx)(s.li,{children:"根据连接的 Duco 模块报告的 CO₂ 水平或湿度触发自动化。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsx)(s.p,{children:"以下示例实体 ID 使用 Home Assistant 在全新安装时分配的默认命名。请将它们替换为您自己系统中的实体 ID。"}),`
`,(0,i.jsxs)(s.h3,{id:"烹饪时激活高风量通风",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#烹饪时激活高风量通风",children:"#"}),"烹饪时激活高风量通风"]}),`
`,(0,i.jsx)(s.p,{children:"此自动化在抽油烟机开启时将通风切换到高速，并在抽油烟机关闭五分钟后将其恢复为自动模式。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "High ventilation while cooking"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.kitchen_hood"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      to"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" fan.set_percentage"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" fan.node_1"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        percentage"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"})]}),`
`,(0,i.jsx)(s.span,{className:"line"}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Return to auto after cooking"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.kitchen_hood"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      to"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      for"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "00:05:00"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" fan.set_percentage"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" fan.node_1"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        percentage"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"无人在家时减少通风",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无人在家时减少通风",children:"#"}),"无人在家时减少通风"]}),`
`,(0,i.jsx)(s.p,{children:"当最后一个人离家时，通风将控制权交还给 Duco（自动模式）。当有人返回时，切换到中速。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Ventilation auto mode on leave"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" zone.home"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      below"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" fan.set_percentage"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" fan.node_1"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        percentage"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,i.jsx)(s.span,{className:"line"}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Ventilation medium speed on arrive"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" zone.home"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      above"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" fan.set_percentage"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" fan.node_1"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        percentage"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 66"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"基于-co-增强通风",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基于-co-增强通风",children:"#"}),"基于 CO₂ 增强通风"]}),`
`,(0,i.jsx)(s.p,{children:"当 CO₂ 升至选定阈值以上时增强 Duco 风扇，并在 CO₂ 降至较低阈值以下时将其恢复为自动模式。"}),`
`,(0,i.jsxs)(s.h3,{id:"基于湿度增强通风",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基于湿度增强通风",children:"#"}),"基于湿度增强通风"]}),`
`,(0,i.jsx)(s.p,{children:"当湿度升至选定阈值以上时增强 Duco 风扇，并在湿度降至较低阈值以下时将其恢复为自动模式。"}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"此集成每 10 秒 轮询 Duco 箱一次。如果您在集成已设置完成后向 Duco 系统添加新的传感器模块（例如 CO₂ 或湿度传感器），它将在集成下次轮询数据时自动出现在 Home Assistant 中。无需重启或重新配置。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"新设置需要提供公共 API 2.1 或更高版本的 DUCO Connectivity Board。使用 Communication Board V1 的旧版系统不受支持。此集成已在 DucoBox Silent、DucoBox Focus 和 DucoBox Energy 上验证。具有相同 API 接口的其他系统仍可设置，但在经过验证和实现之前，某些特定于型号的功能可能仍然受限。"}),`
`,(0,i.jsx)(s.li,{children:"Duco 箱强制执行每天 200 次写入请求的速率限制。达到限制时，集成会显示通知并停止发送写入请求，直到配额在午夜前后自动重置。"}),`
`,(0,i.jsx)(s.li,{children:"由连接的壁挂单元（例如 UCCO2）设置的定时速度覆盖无法从 Home Assistant 触发。它们是只读的：当前通风水平显示为百分比，但从 Home Assistant 设置速度始终使用永久手动模式（无时间限制的持续覆盖）。"}),`
`,(0,i.jsx)(s.li,{children:"某些特定于型号的传感器尚未在 Home Assistant 中提供。目前这会影响 DucoBox Energy 的部分传感器功能，并且支持 VOC 的节点系列目前仅提供通风相关实体。"}),`
`,(0,i.jsx)(s.li,{children:"当您通过 Duco 应用或固件注销传感器模块时，该节点会从 Duco API 中消失，Home Assistant 会在下次数据更新时自动移除它。但是，物理上从箱电路板断开（而非通过软件注销）的 BSRH 湿度传感器不会被固件视为已注销。其节点会无限期保留在 API 中，因此其实体会一直留在 Home Assistant 中，直到您通过 Duco 应用注销它。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"设备未被自动发现",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备未被自动发现",children:"#"}),"设备未被自动发现"]}),`
`,(0,i.jsx)(s.p,{children:"如果您的 Duco 通风箱未被自动发现："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"确保设备已通电并连接到与 Home Assistant 相同的网络。"}),`
`,(0,i.jsx)(s.li,{children:"检查 mDNS/Bonjour 流量是否被您的路由器或防火墙阻止。如果被阻止，集成仍可在设备下次续订 IP 地址租约时通过 DHCP 自动发现设备。"}),`
`,(0,i.jsx)(s.li,{children:'验证设备名称在路由器的设备列表或网络扫描器中显示为 "DUCO [MAC 地址]"。'}),`
`,(0,i.jsx)(s.li,{children:"如果发现持续失败，请使用设备的 IP 地址手动添加集成。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"无法连接到-duco-箱",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法连接到-duco-箱",children:"#"}),"无法连接到 Duco 箱"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状",children:"#"}),"症状"]}),`
`,(0,i.jsx)(s.p,{children:'集成设置失败并出现 "Cannot connect" 错误，或者在集成之前正常工作后所有实体都显示为不可用。'}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 无法在配置的地址访问 Duco 箱。这可能发生在初始设置期间，或在稍后运行期间，如果箱被重启、断电或其 IP 地址发生变化。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"检查 Duco 箱已通电并连接到您的本地网络。"}),`
`,(0,i.jsxs)(s.li,{children:["通过在本地网络的浏览器中打开 ",(0,i.jsx)(s.code,{children:"http://<host>"}),"，确认 IP 地址或主机名正确。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果箱可访问但实体仍不可用，请通过 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," > ",(0,i.jsx)(s.strong,{children:"Duco"})," > ",(0,i.jsx)(s.strong,{children:"Reload"})," 重新加载集成。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Duco 箱从路由器获得了新的 IP 地址，Home Assistant 会在下次通过 mDNS/Bonjour（zeroconf）发现该箱时自动更新地址。如果未发生这种情况，请参阅",(0,i.jsx)(s.a,{href:"#reconfiguring-the-integration",children:"重新配置集成"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"设置提示此-duco-系统不受支持",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置提示此-duco-系统不受支持",children:"#"}),"设置提示此 Duco 系统不受支持"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-1",children:"#"}),"症状"]}),`
`,(0,i.jsx)(s.p,{children:"手动设置停止并显示以下消息："}),`
`,(0,i.jsxs)(s.blockquote,{children:[`
`,(0,i.jsx)(s.p,{children:"This Duco system is not supported by this integration. The integration requires a Duco Connectivity Board running public API 2.1 or newer."}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"描述-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 可以访问 Duco 设备，但检测到的系统未提供设置所需的 API 接口。此集成需要公共 API 版本 2.1 或更高版本的 DUCO Connectivity Board。"}),`
`,(0,i.jsx)(s.p,{children:"当您的系统使用较旧的 Communication Board V1，或电路板固件未提供公共 API 2.1 或更高版本时，可能会发生这种情况。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确认您的系统使用 DUCO Connectivity Board。"}),`
`,(0,i.jsx)(s.li,{children:"检查电路板固件是否提供公共 API 2.1 或更高版本。"}),`
`,(0,i.jsx)(s.li,{children:"如果您的系统使用较旧的 Communication Board V1，Home Assistant 无法为该系统设置此集成。"}),`
`,(0,i.jsx)(s.li,{children:"如果您的系统不满足这些要求，Home Assistant 无法为该系统设置新集成。"}),`
`,(0,i.jsx)(s.li,{children:"如果您的系统应受支持，请收集诊断信息，并在 Home Assistant Core 中提交 issue，附上您的 Duco 型号、电路板详细信息和固件信息。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"控制-duco-设备失败速率限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制-duco-设备失败速率限制",children:"#"}),"控制 Duco 设备失败（速率限制）"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-2",children:"#"}),"症状"]}),`
`,(0,i.jsxs)(s.p,{children:["更改 Duco 控制项（例如风扇速度或 ",(0,i.jsx)(s.strong,{children:"Identify"})," 开关）失败，并在 Home Assistant 界面中显示通知："]}),`
`,(0,i.jsxs)(s.blockquote,{children:[`
`,(0,i.jsx)(s.p,{children:"The Duco device has reached its daily write limit. Try again tomorrow."}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"描述-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"Duco 箱强制执行每天 200 次写入请求的 API 写入限制。达到限制时，箱会拒绝进一步的写入请求，直到配额在午夜后不久重置。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`检查是否已达到每日写入限制。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Settings"})," > ",(0,i.jsx)(s.strong,{children:"System"})," > ",(0,i.jsx)(s.strong,{children:"Repairs"})," 下，打开右上角的 [mdi:dots-vertical] 菜单。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"System information"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"在 Duco 部分中，您应能看到是否已达到每日写入限制。"}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"如果已达到限制，请等到午夜后不久配额重置。"}),`
`,(0,i.jsx)(s.li,{children:"为避免再次触达限制，请降低向 Duco 系统发送命令的自动化频率。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"重新配置集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置集成",children:"#"}),"重新配置集成"]}),`
`,(0,i.jsx)(s.p,{children:"如果您的 Duco 通风箱获得新的 IP 地址，您可以在不移除并重新添加集成的情况下更新它。"}),`
`,(0,i.jsx)(s.p,{children:"当 zeroconf 发现可用时，Home Assistant 会自动更新地址。如果未发生这种情况，您可以手动更新："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["找到 ",(0,i.jsx)(s.strong,{children:"Duco"})," 集成并选择它。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择集成旁边的三点菜单 [mdi:dots-vertical]，然后选择 ",(0,i.jsx)(s.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["输入新的 IP 地址或主机名，然后选择 ",(0,i.jsx)(s.strong,{children:"Submit"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 会验证新地址属于同一个 Duco 箱。如果您输入其他设备的地址，重新配置将被中止。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fduco.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"支持的节点类型",text:"支持的节点类型",depth:3},{id:"不支持的节点类型",text:"不支持的节点类型",depth:3},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"风扇",text:"风扇",depth:3},{id:"选择",text:"选择",depth:3},{id:"数字",text:"数字",depth:3},{id:"旁通供气目标温度",text:"旁通供气目标温度",depth:4},{id:"开关",text:"开关",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"空气温度",text:"空气温度",depth:4},{id:"目标风量水平",text:"目标风量水平",depth:4},{id:"通风状态",text:"通风状态",depth:4},{id:"状态结束时间",text:"状态结束时间",depth:4},{id:"滤网剩余时间",text:"滤网剩余时间",depth:4},{id:"co-浓度",text:"CO₂ 浓度",depth:4},{id:"湿度",text:"湿度",depth:4},{id:"co-空气质量指数",text:"CO₂ 空气质量指数",depth:4},{id:"湿度空气质量指数",text:"湿度空气质量指数",depth:4},{id:"诊断实体",text:"诊断实体",depth:4},{id:"使用场景",text:"使用场景",depth:2},{id:"示例",text:"示例",depth:2},{id:"烹饪时激活高风量通风",text:"烹饪时激活高风量通风",depth:3},{id:"无人在家时减少通风",text:"无人在家时减少通风",depth:3},{id:"基于-co-增强通风",text:"基于 CO₂ 增强通风",depth:3},{id:"基于湿度增强通风",text:"基于湿度增强通风",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"设备未被自动发现",text:"设备未被自动发现",depth:3},{id:"无法连接到-duco-箱",text:"无法连接到 Duco 箱",depth:3},{id:"症状",text:"症状",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"设置提示此-duco-系统不受支持",text:"设置提示此 Duco 系统不受支持",depth:3},{id:"症状-1",text:"症状",depth:4},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"控制-duco-设备失败速率限制",text:"控制 Duco 设备失败（速率限制）",depth:3},{id:"症状-2",text:"症状",depth:4},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"重新配置集成",text:"重新配置集成",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Duco",headingTitle:"Duco",frontmatter:{title:"Duco",ha_release:2026.5,ha_domain:"duco",ha_integration_type:"hub",ha_category:["Fans & ventilation"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@ronaldvdmeer"],ha_platforms:["binary_sensor","diagnostics","fan","number","select","sensor","switch"],description:"关于如何将 Duco 通风系统集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 Duco 通风系统集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);