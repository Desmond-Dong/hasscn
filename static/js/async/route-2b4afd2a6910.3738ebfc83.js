"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2f"],{bB(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function l(s){let e={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"airobot",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#airobot",children:"#"}),"Airobot"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Airobot"})," 集成 让您可以通过本地 REST API 控制和监控用于智能地暖控制的 ",(0,r.jsx)(e.a,{href:"https://airobothome.com/",rel:"noopener noreferrer",target:"_blank",children:"Airobot"})," 智能温控器。该温控器采用带有 ",(0,r.jsx)(e.abbr,{title:"Time Proportional Integral",children:"TPI"})," 算法的自适应学习来维持稳定的温度并优化能效。可选的內置二氧化碳和湿度传感器可监测室内空气质量，营造更健康的居住环境。"]}),`
`,(0,r.jsx)(e.p,{children:"使用场景：创建基于在家状态的供暖自动化，使用 BOOST 在到家前快速暖房，监测空气质量以触发通风提醒，并跟踪供暖运行模式以优化能源。"}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"该集成支持以下设备："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"固件版本为 1.8 或更高版本的 Airobot 智能温控器 TE1"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"在设置集成之前，请确保您的 Airobot 温控器已正确配置："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"验证您的温控器固件版本为 1.8 或更高版本。您可以在温控器设置菜单中查看固件版本。"}),`
`,(0,r.jsx)(e.li,{children:"将温控器连接到您的本地 Wi-Fi 或以太网网络。"}),`
`,(0,r.jsx)(e.li,{children:"至少连接一次互联网，以向 Airobot 服务器注册。在此初始连接期间，温控器会获得其设备 ID（用户名）和密码。"}),`
`,(0,r.jsxs)(e.li,{children:["在温控器设置菜单中，前往 ",(0,r.jsx)(e.strong,{children:"Connectivity"})," > ",(0,r.jsx)(e.strong,{children:"Local API"})," > ",(0,r.jsx)(e.strong,{children:"Enable"})," 以启用本地 REST API（默认禁用）。"]}),`
`,(0,r.jsxs)(e.li,{children:["在温控器菜单的 ",(0,r.jsx)(e.strong,{children:"Connectivity"})," > ",(0,r.jsx)(e.strong,{children:"Mobile app"})," 屏幕中记下您的设备 ID 和密码。您在设置过程中将需要这些信息。这与用于配对移动应用的凭据相同。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"初始设置后，温控器与 Home Assistant 配合工作无需互联网连接。"}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Airobot device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airobot",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airobot",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Airobot"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"当温控器位于同一网络时，该集成可以通过 DHCP 自动发现。如果自动发现不起作用，您可以手动添加集成。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Host"})}),"：您的 Airobot 温控器的主机名或 IP 地址。您可以在路由器设置中找到它，或使用主机名格式 ",(0,r.jsx)(e.code,{children:"airobot-thermostat-t01xxxxxx"}),"（将 ",(0,r.jsx)(e.code,{children:"t01xxxxxx"})," 替换为您的小写设备 ID）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Device ID"})}),"：温控器设备 ID（例如 T01XXXXXX）。您可以在温控器菜单的 ",(0,r.jsx)(e.strong,{children:"Connectivity"})," > ",(0,r.jsx)(e.strong,{children:"Mobile app"})," 屏幕中找到它。这与用于配对移动应用的凭据相同。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Password"})}),"：温控器密码。您可以在温控器菜单的 ",(0,r.jsx)(e.strong,{children:"Connectivity"})," > ",(0,r.jsx)(e.strong,{children:"Mobile app"})," 屏幕中找到它。这与用于配对移动应用的凭据相同。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"重新配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,r.jsx)(e.p,{children:"如果您需要更新温控器的连接设置（例如更改 IP 地址、设备 ID 或密码），您可以重新配置集成，而无需删除并重新添加它："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Airobot"})," 集成上，选择三点菜单并选择 ",(0,r.jsx)(e.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"根据需要更新连接设置。"}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Submit"})," 以保存新设置。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"这在以下情况下很有用："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您温控器的 IP 地址已更改（例如，路由器重启或 DHCP 租约续期后）。"}),`
`,(0,r.jsx)(e.li,{children:"您需要更新设备 ID 或密码。"}),`
`,(0,r.jsx)(e.li,{children:"您想在 IP 地址和主机名之间切换。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Airobot"})," 集成提供以下实体。"]}),`
`,(0,r.jsxs)(e.h3,{id:"气候",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候",children:"#"}),"气候"]}),`
`,(0,r.jsx)(e.p,{children:"温控器表示为一个气候 实体，具有以下能力。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"当前温度"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Description"}),"：显示房间内测得的温度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Remarks"}),"：如果连接了地板温度传感器，则显示地板温度（用于地暖控制）。否则，显示空气温度。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"当前湿度"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Description"}),"：显示房间内测得的相对湿度。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"目标温度"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Description"}),"：显示并允许您设置所需温度（范围 5°C 至 35°C）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Remarks"}),"：在 HOME 模式下，控制 HOME 温度设定值。在 AWAY 模式下，控制 AWAY 温度设定值。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"HVAC 模式"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Description"}),"：对于此仅供暖温控器，始终设置为 Heat。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"HVAC 动作"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Description"}),"：显示温控器是在主动供暖还是空闲。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"预设模式"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Description"}),"：选择温控器的工作模式。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Options"}),"：Home（使用 HOME 温度设定值）、Away（使用 AWAY 温度设定值，通常较低以节省能源）、Boost（临时提升供暖 1 小时，然后返回之前的模式）。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(e.p,{children:"该集成提供以下传感器实体，用于监测您的温控器和环境。"}),`
`,(0,r.jsxs)(e.h4,{id:"环境传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#环境传感器",children:"#"}),"环境传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"空气温度"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Description"}),"：房间内测得的空气温度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Unit"}),"：°C"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"地板温度"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Description"}),"：测得的地板温度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Unit"}),"：°C"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Remarks"}),"：仅在温控器连接了地板温度传感器时可用。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"湿度"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Description"}),"：房间内测得的相对湿度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Unit"}),"：%"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"二氧化碳"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Description"}),"：房间内测得的二氧化碳浓度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Unit"}),"：ppm"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Remarks"}),"：仅在温控器具有可选二氧化碳传感器时可用。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"空气质量指数"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Description"}),"：基于二氧化碳水平计算出的空气质量指数。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Remarks"}),"：仅在温控器具有可选二氧化碳传感器时可用。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"诊断传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断传感器",children:"#"}),"诊断传感器"]}),`
`,(0,r.jsxs)(e.p,{children:["以下诊断传感器",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。如有需要，您可以在实体设置中启用它们。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"设备运行时间"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Description"}),"：温控器上次重启的时间戳。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"供暖运行时间"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Description"}),"：自温控器上次重启以来供暖处于活动状态的累计时间。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Unit"}),"：小时"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"系统传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#系统传感器",children:"#"}),"系统传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"错误"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Description"}),"：温控器当前的错误计数。值为 0 表示正常运行。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"数字",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,r.jsx)(e.p,{children:"该集成提供一个配置实体，用于调整温控器的高级设置："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"迟滞带"}),"：配置供暖控制的温度迟滞（死区）（范围 0.0-0.5°C）。此设置决定温度必须低于设定值多少才会启动供暖。较小的值提供更严格的温度控制，但可能导致更频繁的供暖循环。较大的值减少供暖循环，但允许更大的温度波动。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"按钮",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsx)(e.p,{children:"该集成提供用于设备管理的按钮实体："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"重启"}),"：重启温控器设备。这会执行温控器的软重启，可用于排查连接问题或应用配置更改。重启过程中温控器将暂时不可用（通常 5-10 秒）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"重新校准 CO₂"}),"：通过将当前空气设为新的 400 ppm 参考值来启动手动二氧化碳传感器校准。仅在温控器具有可选二氧化碳传感器时可用。不建议在典型使用中启用，因为二氧化碳传感器默认启用了自动校准算法。仅当空气清洁（新鲜室外空气）且需要手动覆盖自动校准时才启用此功能。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"开关",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsx)(e.p,{children:"该集成提供用于控制温控器功能的开关实体："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"童锁"}),"：启用或禁用温控器上的童锁功能。启用后，温控器上的物理按钮将被锁定，以防止意外或未经授权的设置更改。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"禁用执行器 Exercising"}),"：启用或禁用执行器 exercise 功能。为防止阀门卡滞，执行器 exercise 至少每 96 小时会定期关闭阀门 8 分钟。此实体默认禁用。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,r.jsx)(e.p,{children:"您可以使用 Airobot 集成创建的自动化示例。"}),`
`,(0,r.jsxs)(e.h3,{id:"空气质量警报",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空气质量警报",children:"#"}),"空气质量警报"]}),`
`,(0,r.jsx)(e.p,{children:"当空气质量超过指定阈值时发送通知。"}),`
`,`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/blueprint_import/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/blueprint_import.svg",alt:"Open Import blueprint in your Home Assistant instance."})})}),`
`,`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Airobot Air Quality Alert"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Sends a notification when the Airobot air quality sensor exceeds"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  a threshold."})}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.airobot_air_quality"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    above"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1000"})]}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">-"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      trigger.from_state.state | float(0)"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      < trigger.to_state.state | float(0)"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    }}"})}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Poor Air Quality"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        Air quality in {{ area_name(trigger.entity_id) }} is"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {{ trigger.to_state.state }} (threshold: {{ trigger.above | int }})"})}),`
`,(0,r.jsx)(e.span,{className:"line"})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Airobot"})," 集成每 30 秒从温控器轮询数据。此间隔与温控器的内部测量周期相匹配，确保高效的数据同步而不会使设备过载。"]}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"仅本地 API"}),"：该集成仅支持本地 REST API。不支持通过 Airobot 云服务进行基于云的控制。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"手动启用 API"}),"：必须先手动在温控器上启用本地 REST API，集成才能连接。出于安全原因，它默认禁用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"固件要求"}),"：仅支持固件版本 1.8 或更高版本。较旧的固件版本不提供本地 REST API。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"仅供暖"}),"：该温控器仅设计用于地暖控制，不支持制冷模式。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"可选传感器"}),"：二氧化碳和地板温度传感器仅在您的温控器型号安装了相应硬件时可用。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"无法连接到温控器"}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Symptom："})," 无法连接到您的 Airobot 温控器"]}),`
`,(0,r.jsx)(e.p,{children:'尝试设置集成时，配置流程显示错误"Cannot connect to your Airobot thermostat"。'}),`
`,(0,r.jsx)(e.p,{children:"此错误表明 Home Assistant 无法建立与温控器本地 REST API 的连接。这可能由网络设置不正确、本地 API 被禁用或网络连接问题引起。"}),`
`,(0,r.jsx)(e.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"验证 IP 地址或主机名"}),"："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"确保您输入了正确的 IP 地址或主机名。"}),`
`,(0,r.jsx)(e.li,{children:"您可以在路由器设置中找到 IP 地址。"}),`
`,(0,r.jsxs)(e.li,{children:["主机名格式为 ",(0,r.jsx)(e.code,{children:"airobot-thermostat-t01xxxxxx"}),"（将 ",(0,r.jsx)(e.code,{children:"t01xxxxxx"})," 替换为您的小写设备 ID）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"检查网络连接"}),"："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"确保温控器已通电并连接到您的网络。"}),`
`,(0,r.jsx)(e.li,{children:"验证 Home Assistant 和温控器位于同一网络或可以相互通信。"}),`
`,(0,r.jsxs)(e.li,{children:["尝试从 Home Assistant 主机 ping 温控器：",(0,r.jsx)(e.code,{children:"ping <thermostat-ip>"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"启用本地 API"}),"："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在温控器上，前往 ",(0,r.jsx)(e.strong,{children:"Connectivity"})," > ",(0,r.jsx)(e.strong,{children:"Local API"})," > ",(0,r.jsx)(e.strong,{children:"Enable"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"等待几秒钟，让 API 变为活动状态。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"重启温控器"}),"（如需要）："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果本地 API 刚刚启用，请尝试重启温控器以确保 API 服务正常启动。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"身份验证失败"}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Symptom："}),'"Invalid authentication"']}),`
`,(0,r.jsx)(e.p,{children:'输入凭据时，配置流程显示"Invalid authentication"错误。'}),`
`,(0,r.jsx)(e.p,{children:"提供的设备 ID（用户名）或密码不正确，或与温控器的凭据不匹配。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"验证凭据"}),"："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在温控器上，前往设置菜单中的 ",(0,r.jsx)(e.strong,{children:"Connectivity"})," > ",(0,r.jsx)(e.strong,{children:"Mobile app"})," 屏幕。"]}),`
`,(0,r.jsx)(e.li,{children:"检查设备 ID（例如 T01XXXXXX）是否与您输入的完全一致（区分大小写）。"}),`
`,(0,r.jsx)(e.li,{children:"检查密码是否与您输入的完全一致（区分大小写）。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"重新输入凭据"}),"："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"仔细检查是否有输入错误。"}),`
`,(0,r.jsx)(e.li,{children:'设备 ID 应以"T"开头，后跟数字。'}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"确保初始注册"}),"："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"温控器必须至少连接过一次互联网以注册并获取凭据。"}),`
`,(0,r.jsx)(e.li,{children:"如果您从未将温控器连接到互联网，请先连接，然后再次检查凭据。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"温控器变为不可用"}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Symptom："})," 一段时间后温控器实体变为不可用"]}),`
`,(0,r.jsx)(e.p,{children:"集成与温控器失去连接，导致实体变为不可用。这可能由网络问题、温控器断电或设备进入睡眠模式引起。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"检查电源和网络"}),"："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"确保温控器已通电并连接到网络。"}),`
`,(0,r.jsx)(e.li,{children:"检查您是否可以在浏览器中直接访问温控器的 Web 界面。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"验证网络稳定性"}),"："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果使用无线连接，请检查是否存在 Wi-Fi 信号强度问题。"}),`
`,(0,r.jsx)(e.li,{children:"考虑使用有线以太网连接以获得更可靠的连接。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"检查本地 API 状态"}),"："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"确保温控器上的本地 API 仍处于启用状态。"}),`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.strong,{children:"Connectivity"})," > ",(0,r.jsx)(e.strong,{children:"Local API"})," 并验证其已启用。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"重置 Wi-Fi 设置"}),"："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在温控器上，前往 ",(0,r.jsx)(e.strong,{children:"Connectivity"})," > ",(0,r.jsx)(e.strong,{children:"WiFi"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"重置 Wi-Fi 设置并重新连接到您的本地网络。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"该集成遵循标准的集成移除流程。无需额外步骤。"}),`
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
`]}),`
`,(0,r.jsxs)(e.p,{children:["移除集成后，您可以选择通过前往 ",(0,r.jsx)(e.strong,{children:"Connectivity"})," > ",(0,r.jsx)(e.strong,{children:"Local API"})," > ",(0,r.jsx)(e.strong,{children:"Disable"})," 在温控器上禁用本地 API。"]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fairobot.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"气候",text:"气候",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"环境传感器",text:"环境传感器",depth:4},{id:"诊断传感器",text:"诊断传感器",depth:4},{id:"系统传感器",text:"系统传感器",depth:4},{id:"数字",text:"数字",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"开关",text:"开关",depth:3},{id:"示例",text:"示例",depth:2},{id:"空气质量警报",text:"空气质量警报",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Airobot",headingTitle:"Airobot",frontmatter:{title:"Airobot",ha_release:2025.12,ha_domain:"airobot",related:[{url:"https://airobothome.com/"},{title:"Airobot"},{url:"https://airobothome.com/heat-control-products/"},{title:"Airobot 热控产品"}],ha_integration_type:"device",ha_category:["Thermostats & heating"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@mettolen"],ha_platforms:["button","climate","diagnostics","number","sensor","switch"],description:"将用于智能地暖控制的 Airobot 智能温控器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将用于智能地暖控制的 Airobot 智能温控器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);