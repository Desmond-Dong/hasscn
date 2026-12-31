"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["9y"],{ty(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function l(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"ironos",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ironos",children:"#"}),"IronOS"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"IronOS"})," 集成 可将 Home Assistant 与 PINE64 的 Pinecil V2 电烙铁无缝连接，实现远程监控和控制。该集成提供温度、功率以及各种其他设置和诊断信息的实时更新。"]}),`
`,(0,n.jsxs)(e.h2,{id:"关于-ironos",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-ironos",children:"#"}),"关于 IronOS"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"IronOS"})," 是一款用于智能电烙铁的开源固件，提供功率协商、电池保护和可自定义设置等高级功能。它最初为 TS100 开发，现在支持多种设备，包括首款支持 BLE 的 Pinecil V2。该固件功能完备，支持 31 种语言。"]}),`
`,(0,n.jsxs)(e.h2,{id:"如何使用此集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何使用此集成",children:"#"}),"如何使用此集成"]}),`
`,(0,n.jsx)(e.p,{children:"IronOS 集成让您可以从 Home Assistant 监控和控制智能电烙铁，并自动化相关任务。例如，当电烙铁进入焊接模式时自动打开排烟风扇，并在放下烙铁时将其关闭。您还可以在仪表盘上直接监控烙铁头和手柄的温度，以及功率消耗和输入电压。"}),`
`,(0,n.jsxs)(e.h2,{id:"最低要求",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最低要求",children:"#"}),"最低要求"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Pinecil V2"})," 需要 IronOS v2.21 或更高版本才能连接到 Home Assistant。请参阅 ",(0,n.jsx)(e.a,{href:"https://pine64.org/documentation/Pinecil/Firmware/",rel:"noopener noreferrer",target:"_blank",children:"Pinecil 文档"}),"了解更新说明。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.p,{children:["IronOS 集成要求您的设备位于 Home Assistant 的蓝牙范围内，Home Assistant 必须配备",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/bluetooth/index.html",children:"蓝牙适配器"}),"。如果设备超出范围，可以在范围内放置一个 ",(0,n.jsx)(e.a,{href:"https://esphome.io/projects/?type=bluetooth",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 蓝牙代理"}),"。在这种情况下，Home Assistant 上不需要蓝牙适配器。"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 会检测附近的 IronOS 设备。发现的设备将显示在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 的“已发现”部分。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 IronOS device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=iron_os",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=iron_os",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"IronOS"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"配置参数",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置参数",children:"#"}),"配置参数"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:'"Address"'})}),"：检测到的 IronOS 设备的蓝牙地址。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"数字控件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字控件",children:"#"}),"数字控件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设定温度："})," 允许您为电烙铁烙铁头设置所需的目标温度。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"二进制传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"烙铁头："})," 指示当前是否已将烙铁头连接到设备。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"烙铁头温度："})," 监控电烙铁烙铁头的当前温度。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"手柄温度："})," 显示电烙铁手柄的温度。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"估算功率："})," 显示电烙铁的估算功耗。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"直流输入电压："})," 报告提供给电烙铁的电压水平。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"最后移动时间："})," 指示电烙铁最后一次移动的时间（相对于设备的运行时间），可用于活动监控。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"工作模式："})," 指示电烙铁的当前工作状态，例如空闲、焊接、增压、休眠、设置或调试。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"烙铁头最高温度："})," 指示当前插入的电烙铁烙铁头支持的最高温度。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"功率级别："})," 显示脉宽调制（PWM）的占空比（以百分比表示），指示电烙铁的当前功率输出（例如，“50%”表示 50% 的占空比）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"电源来源："})," 识别电烙铁当前使用的电源，例如直流输入、USB Quick Charge、USB Power Delivery 或 USB Power Delivery VBUS。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"原始烙铁头电压："})," 测量电烙铁热电偶处的原始电压，随后进行偏移补偿并转换为烙铁头温度。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"烙铁头电阻："})," 指示当前插入的电烙铁烙铁头的电阻（例如，短烙铁头为“6.2 Ω”，普通烙铁头为“8 Ω”）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"运行时间："})," 跟踪电烙铁自上次开机以来的总运行时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"霍尔效应强度："}),"（可选）此功能需要设备",(0,n.jsx)(e.a,{href:"https://pine64.org/documentation/Pinecil/Modifications/Hall_effect_sensor/",rel:"noopener noreferrer",target:"_blank",children:"改装霍尔效应传感器"}),"。如果支架上装有钕磁铁，则可实现接近检测，并可用于根据烙铁与支架的接近程度校准其进入休眠模式的时机。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"固件："})," 更新实体指示固件是否为最新版本，或者您的设备是否有更新的 IronOS 版本可用。有关如何更新设备的更多信息，请参阅 ",(0,n.jsx)(e.a,{href:"https://ralim.github.io/IronOS/",rel:"noopener noreferrer",target:"_blank",children:"IronOS 文档"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"设备设置与配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备设置与配置",children:"#"}),"设备设置与配置"]}),`
`,(0,n.jsx)(e.p,{children:"以下控件允许您自定义焊接设备的设置和选项。某些控件默认处于停用状态，因为它们要么是高级设置，要么不太关键，或者通常无需调整。"}),`
`,(0,n.jsxs)(e.h3,{id:"基本设置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基本设置",children:"#"}),"基本设置"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"增压（Boost）："})," 启用或禁用增压功能。启用后，按住前面按钮会暂时将烙铁头提升到增压温度。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"增压温度："})," 定义按住前面按钮时激活的临时温度提升。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"休眠温度："})," 设备在指定的不活动时间（无移动或按钮按下）后降至的温度。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"休眠超时："})," 设备进入休眠模式并降至休眠温度之前所需的不活动持续时间。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"长按温度步进："})," 按住按钮时的温度调整增量。默认为 10°。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"短按温度步进："})," 短按按钮时的温度调整增量。默认为 1°。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"运动灵敏度："})," 控制设备对移动的敏感程度。数值越高灵敏度越高（例如，0 = 关闭运动检测）。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"霍尔效应灵敏度："})," 配置霍尔效应传感器（如果存在）检测磁铁以激活休眠模式的灵敏度。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"显示亮度："})," 调整电烙铁显示屏的亮度。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"按钮锁定模式："})," 配置是否可以锁定按钮以防止意外按压，选项包括禁用、完全锁定或仅增压。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"显示方向模式："})," 设置显示方向，选项包括左手、右手或自动调整。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"启动行为："})," 定义设备开机时进入的模式：禁用、休眠模式、空闲模式（移动前不加热）或焊接模式。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"烙铁头类型："})," 选择正在使用的烙铁头类型：TS100 长头/Hakko T12、Pinecil 短头或 PTS200 短头。自动检测选项可自动识别烙铁头类型。此功能需要 IronOS v2.23 或更高版本。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"霍尔效应休眠超时："})," 指定当霍尔效应传感器（如果存在）检测到与磁铁接近时，设备进入休眠模式前的不活动持续时间。此功能需要 IronOS v2.23 或更高版本。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"用户界面设置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面设置",children:"#"}),"用户界面设置"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"滚动速度："})," 调整菜单中描述文本的滚动速度，选项包括慢速或快速。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"温度显示单位："})," 设置温度显示单位为摄氏度（C°）或华氏度（F°）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动画速度："})," 调整菜单中图标动画的速度，选项包括关闭、慢速、中速或快速。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"开机画面持续时间："})," 设置开机画面的持续时间，选项包括关闭、1–5 秒或循环。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动画循环："})," 控制菜单动画是否应连续循环。此设置仅在动画速度启用时适用。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"详细空闲屏幕："})," 在空闲屏幕上启用更详细的视图，与默认的图标视图相比显示包含更多信息的文本。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"详细焊接屏幕："})," 在焊接屏幕上以文本格式启用更详细的视图，减少图形化视觉元素的使用。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"反色屏幕："})," 反转 OLED 屏幕的颜色。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"交换 +/- 按钮："})," 在调整屏幕上反转用于增加和减少温度的按钮分配。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"冷却屏幕闪烁："})," 使空闲屏幕在烙铁头温度超过 50°C 时闪烁烙铁头温度，作为烙铁头仍然很热的警告。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"电源管理",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电源管理",children:"#"}),"电源管理"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"保持唤醒脉冲持续时间："})," 指定保持连接的移动电源唤醒的功率脉冲持续时间。较短的持续时间可最大限度地减少功率浪费和不必要的发热。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"保持唤醒脉冲延迟："})," 调整功率脉冲之间的间隔。较长的延迟可减少不必要的发热，但必须足够短以防止移动电源关机。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"保持唤醒脉冲强度："})," 启用并设置功率脉冲的功率。功率脉冲会短暂激活加热元件以汲取足够的功率，防止连接的移动电源进入休眠模式。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"电源来源："})," 设置电源类型，选项包括外部电源或 3S 至 6S 电池配置。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"每节电池最低电压："})," 设置关机前每节电池的最低电压。此值将乘以电池节数（例如，3S：3–3.7V，4–6S：2.4–3.7V）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Power Delivery 超时："})," 定义固件在切换到 Quick Charge 之前尝试协商 USB-PD 的时长。建议使用较低的值以加快 PD 协商。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"功率限制："})," 为设备设置自定义功率上限，以将",(0,n.jsx)(e.strong,{children:"平均"}),"功率保持在此值以下。注意：无法控制峰值功率。使用 USB-PD 时，限制将是此设置与电源标称功率中的较低者。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Quick Charge 电压："})," 调整 Quick Charge 协商的最大电压。不影响 USB-PD。为确保安全，请确保该设置与电源的额定电流相符。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Power Delivery 3.1 EPR（扩展功率范围）："})," 启用 EPR 模式，允许使用",(0,n.jsx)(e.a,{href:"https://pine64.org/documentation/Pinecil/Power_supplies/Power_supplies/#epr-pd31-140w-chargers",rel:"noopener noreferrer",target:"_blank",children:"兼容的 USB-C 电源"}),"提供高达 28V 的输入电压。选项为 ",(0,n.jsx)(e.em,{children:"on"}),"、",(0,n.jsx)(e.em,{children:"off"})," 和 ",(0,n.jsx)(e.em,{children:"safe"}),"（不会动态请求更多功率）。",(0,n.jsx)(e.em,{children:"safe"})," 选项需要 IronOS v2.23 或更高版本。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"高级设置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#高级设置",children:"#"}),"高级设置"]}),`
`,(0,n.jsx)(e.p,{children:"这些设置面向有技术经验的用户，更改前需要仔细考虑。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"分压器："})," 微调测量的电压，以补偿不同设备之间电压检测电阻的差异。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"校准偏移："})," 调整热电偶测量的校准，热电偶测量决定了烙铁头显示的温度。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"校准 CJC（冷端补偿）："})," 在下次启动时启动热电偶校准，以提高温度精度。仅在温度读数持续不准确时才需要。校准前请确保设备处于室温。更多详情，请参阅",(0,n.jsx)(e.a,{href:"https://ralim.github.io/IronOS/Settings/#setting-calibrate-cjc-at-next-boot",rel:"noopener noreferrer",target:"_blank",children:"文档"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"保存与恢复",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#保存与恢复",children:"#"}),"保存与恢复"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"保存设置："})," 保存当前配置以使其永久生效。在进行更改后使用此功能，以确保更改在设备重启后仍然保留。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"恢复默认设置："})," 将所有配置选项重置为出厂默认值。注意：此操作无法撤销，所有自定义设置都将丢失。要保留自定义设置，请在恢复默认值之前创建一个 场景。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"自动化",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,n.jsx)(e.p,{children:"通过一个即用型蓝图开始使用这个 IronOS 自动化示例！"}),`
`,(0,n.jsxs)(e.h3,{id:"焊接排烟风扇自动化",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#焊接排烟风扇自动化",children:"#"}),"焊接排烟风扇自动化"]}),`
`,(0,n.jsx)(e.p,{children:"在开始焊接时自动激活排烟风扇，并在电烙铁空闲时将其停用。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/blueprint_import/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/blueprint_import.svg",alt:"Open Import blueprint in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"YAML 配置示例"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.pinecil_operating_mode"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" soldering"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" start soldering"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.pinecil_operating_mode"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" soldering"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" idle"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" stop soldering"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" trigger"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"start soldering"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    then"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.turn_on"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.fume_extractor"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" trigger"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"stop soldering"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    then"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.turn_off"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.fume_extractor"})]})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(e.p,{children:"此集成在设备通电期间保持活动的蓝牙连接，每 5 秒刷新一次数据。"}),`
`,(0,n.jsxs)(e.h3,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"IronOS 不支持通过蓝牙开机、从休眠中唤醒或从空闲模式唤醒。这些操作受到限制，以确保安全并防止设备的意外操作。"}),`
`,(0,n.jsx)(e.li,{children:"无法从 Home Assistant 更新设备，因为 IronOS 不支持无线（OTA）更新。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsxs)(e.strong,{children:["错误：",(0,n.jsx)(e.code,{children:"Characteristic f6d70xxx-5a10-4eba-aa55-33e27f9bc533 was not found!"})]}),"："]}),`
`,(0,n.jsx)(e.p,{children:"使用 ESPHome BLE 代理时，可能会出现此错误，因为缓存的 GATT 特征（characteristic）最大数量过小。IronOS 在 Pinecil V2 上公开了超过 60 个特征，超出了默认限制。要解决此问题，请使用以下设置重新编译 ESPHome 蓝牙代理的固件："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"esp32"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ${board}"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  framework"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" esp-idf"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    sdkconfig_options"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      CONFIG_BT_GATTC_MAX_CACHE_CHAR"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "100"'})]})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["无论如何，在报告问题时，请启用",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),"，重启集成，并在问题再次出现时立即停止调试日志（",(0,n.jsx)(e.em,{children:"调试日志文件将自动开始下载"}),"）。此外，如果仍然可行，请同时下载",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/diagnostics.html",children:"诊断"}),"数据。如果您已收集调试日志和诊断数据，请在问题报告中一并提供。"]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成可以通过以下步骤移除："}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"Home Assistant 将自动重新发现该设备。如果您不想看到它，请选择忽略。"}),`
`]}),`
`]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Firon_os.md"]={toc:[{id:"关于-ironos",text:"关于 IronOS",depth:2},{id:"如何使用此集成",text:"如何使用此集成",depth:2},{id:"最低要求",text:"最低要求",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置参数",text:"配置参数",depth:3},{id:"数字控件",text:"数字控件",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"更新",text:"更新",depth:2},{id:"设备设置与配置",text:"设备设置与配置",depth:2},{id:"基本设置",text:"基本设置",depth:3},{id:"用户界面设置",text:"用户界面设置",depth:3},{id:"电源管理",text:"电源管理",depth:3},{id:"高级设置",text:"高级设置",depth:3},{id:"保存与恢复",text:"保存与恢复",depth:3},{id:"自动化",text:"自动化",depth:2},{id:"焊接排烟风扇自动化",text:"焊接排烟风扇自动化",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:3},{id:"故障排除",text:"故障排除",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"IronOS",headingTitle:"IronOS",frontmatter:{title:"IronOS",ha_release:2024.8,ha_domain:"iron_os",ha_integration_type:"device",ha_category:["Boards & hardware interfaces"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@tr4nt0r"],ha_platforms:["binary_sensor","button","diagnostics","number","select","sensor","switch","update"],description:"将基于 IronOS 的 Pinecil V2 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将基于 IronOS 的 Pinecil V2 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:o})}}]);