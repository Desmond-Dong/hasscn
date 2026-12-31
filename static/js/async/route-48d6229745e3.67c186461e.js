"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rxu"],{s38(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),t=r.r("A");function h(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"engie-比利时",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#engie-比利时",children:"#"}),"ENGIE 比利时"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"ENGIE Belgium"})," 集成 将 ",(0,i.jsx)(s.a,{href:"https://www.engie.be",rel:"noopener noreferrer",target:"_blank",children:"ENGIE Belgium"})," API 与 Home Assistant 集成。"]}),`
`,(0,i.jsx)(s.p,{children:"该集成可以从你的 ENGIE Belgium 合同中获取电力和天然气价格，帮助你了解自己的费率并据此调整用电用气。它会为账户上的每个地址（商业协议）创建一组价格传感器，并为每个地址创建容量费率峰值传感器。采用动态费率的地址会获得比利时 EPEX 日前批发价格的传感器。"}),`
`,(0,i.jsx)(s.p,{children:"使用场景：在仪表盘上跟踪每个表计的当前电力和天然气价格，并在费率调整时看到价格变化。在自动化中使用价格传感器来估算运行电器的成本。在动态费率下，在 EPEX 日前价格的廉价时段运行洗碗机或烘干机等可灵活安排的电器。比较取电价格和注入价格，判断何时自用太阳能发电比送回电网更划算。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"一个 ENGIE Belgium 账户（engie.be）。新账户默认启用双重认证。"}),`
`,(0,i.jsx)(s.li,{children:"能够访问接收验证码的手机号码或电子邮件地址，因为登录时需要输入一次性验证码。"}),`
`]}),`
`,(0,i.jsx)(t.P,{type:"important",title:"Important",children:(0,i.jsxs)(s.p,{children:[`
请为 Home Assistant 使用专用的 ENGIE 用户，而不要使用你的日常登录账户。从 engie.be 或 ENGIE Smart App 登录同一账户会使集成的会话失效，并导致其传感器停止更新。你可以在 `,(0,i.jsx)(s.a,{href:"https://www.engie.be/nl/energiedesk/usermanagement/manage-access/",rel:"noopener noreferrer",target:"_blank",children:"ENGIE 用户管理页面"})," 创建单独的用户。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 ENGIE 比利时 service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=engie_be",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=engie_be",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"ENGIE 比利时"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Email address"})}),"：你的专用 ENGIE Belgium 账户的电子邮件地址。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Password"})}),"：你的 ENGIE Belgium 账户的密码。它仅用于登录，绝不会被存储。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Two-factor authentication method"})}),"：你希望如何接收一次性验证码：通过短信或电子邮件。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Verification code"})}),"：ENGIE 在登录时发送给你的六位验证码。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"登录后，集成会找到账户上的所有有效商业协议（地址）。每个地址都会成为一个设备，该地址上的表计（EAN）会获得其价格传感器。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"ENGIE Belgium"})," 集成提供以下实体。"]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"集成会查看每个表计上的合同，并创建与之匹配的价格传感器。每个地址还会获得容量费率峰值传感器。"}),`
`,(0,i.jsxs)(s.h4,{id:"固定和可变费率价格",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#固定和可变费率价格",children:"#"}),"固定和可变费率价格"]}),`
`,(0,i.jsx)(s.p,{children:"价格单位为 EUR/kWh，显示六位小数。每立方米天然气价格单位为 EUR/m³。"}),`
`,(0,i.jsx)(s.p,{children:"这些传感器仅显示供应商能源价格。它们不包含网络和配电成本、能源税和附加费、绿色能源贡献或账单上的其他费用，因此你每千瓦时的总成本高于所显示的值。默认传感器包含增值税，每个传感器都有一个默认关闭的不含增值税版本。如果你需要税前价格，可以在实体设置中将其开启。"}),`
`,(0,i.jsxs)(s.p,{children:["实体 ID 派生自设备名称，即完整地址，因此位于 Main Street 1, 1000 Brussels 这样的地址上的表计会得到类似 ",(0,i.jsx)(s.code,{children:"sensor.main_street_1_1000_brussels_electricity_offtake_price"})," 的 ID。当一个地址有两个相同能源类型的表计时，会添加表计 EAN 的最后四位数字，以便区分两者。"]}),`
`,(0,i.jsx)(s.p,{children:"天然气始终按单一费率计费："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"天然气取用价格"}),"：每千瓦时天然气的能源价格"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"每立方米天然气取用价格"}),"：每立方米天然气的能源价格"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"集成使用 ENGIE 为你的表计列出的天然气转换系数来计算每立方米价格。仅当 ENGIE 提供该系数时，此传感器才会出现。"}),`
`,(0,i.jsx)(s.p,{children:"采用单一电力费率的表计会获得取电价格，并在合同支持时获得注入价格："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电力取电价格"}),"：你消耗的每千瓦时能源价格"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电力注入价格"}),"：你注入的每千瓦时补偿价格"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"在双费率合同上，该表计会以峰时和谷时传感器取代单一费率传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电力峰时取电价格"}),"：峰时时段的取电价格"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电力谷时取电价格"}),"：谷时时段的取电价格"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电力峰时注入价格"}),"：峰时时段的注入价格"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电力谷时注入价格"}),"：谷时时段的注入价格"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"三费率合同会在峰时和谷时传感器之外再增加一个超谷时传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电力超谷时取电价格"}),"：超谷时时段的取电价格"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电力超谷时注入价格"}),"：超谷时时段的注入价格"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"仅当你的合同包含注入时（例如你安装了太阳能电池板），注入传感器才会出现。"}),`
`,(0,i.jsxs)(s.h4,{id:"动态费率epex价格",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动态费率epex价格",children:"#"}),"动态费率（EPEX）价格"]}),`
`,(0,i.jsx)(s.p,{children:"动态费率没有固定或可变电力价格：EPEX 日前拍卖决定次日每个小时和每刻钟的价格。动态地址会获得以下传感器，而不是上面的价格传感器。采用固定或可变费率（如天然气）的表计则保留其价格传感器。"}),`
`,(0,i.jsx)(s.p,{children:"无论你的合同按什么时间间隔计费，集成始终会同时创建每小时和每刻钟传感器。它们位于同一地址设备上，并遵循相同的实体 ID 模式。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"EPEX 当前小时价格"}),"：你当前所在小时的价格"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"EPEX 下一小时价格"}),"：下一小时的价格"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"EPEX 今日最低小时价格"}),"：今天最便宜的小时"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"EPEX 今日最高小时价格"}),"：今天最昂贵的小时"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"EPEX 当前刻钟价格"}),"：你当前所在刻钟的价格"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"EPEX 下一刻钟价格"}),"：下一刻钟的价格"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"EPEX 今日最低刻钟价格"}),"：今天最便宜的刻钟"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"EPEX 今日最高刻钟价格"}),"：今天最昂贵的刻钟"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"所有 EPEX 价格单位均为 EUR/kWh，显示四位小数。它们是原始批发市场价格，不含增值税、税费和附加费以及网络成本，因此你每千瓦时支付的价格更高。批发价格可能为负：当供应超过需求时，原始价格会降至零以下。"}),`
`,(0,i.jsx)(s.p,{children:"次日的价格会在布鲁塞尔时间下午早些时候发布。在发布之前，如果下一小时或下一刻钟落在尚未发布的日期，则下一价格传感器没有值。"}),`
`,(0,i.jsxs)(s.p,{children:["要跟踪你的用电成本，请转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open Settings > Dashboards > Energy in your Home Assistant instance."})}),"，并使用 ",(0,i.jsx)(s.strong,{children:"Use an entity with current price"})," 选项设置电网用电量。如果你的合同按小时计费，请选择 ",(0,i.jsx)(s.strong,{children:"EPEX 当前小时价格"}),"；如果按刻钟计费，请选择 ",(0,i.jsx)(s.strong,{children:"EPEX 当前刻钟价格"}),"。能源仪表盘随后会显示仅基于批发价格的估算值，该值低于你实际的 ENGIE 账单。"]}),`
`,(0,i.jsxs)(s.h4,{id:"容量费率峰值传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#容量费率峰值传感器",children:"#"}),"容量费率峰值传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["在法兰德斯，部分电网成本按 ",(0,i.jsx)(s.a,{href:"https://www.fluvius.be/thema/factuur-en-tarieven/capaciteitstarief",rel:"noopener noreferrer",target:"_blank",children:"容量费率"})," 计费，该费率基于你的月度峰值。使用数字表计时，网络运营商每 15 分钟测量一次你的用电量，费率采用当月最高的 15 分钟平均值，单位为千瓦（kW）。除非你享有社会费率，否则你至少要支付最低费用，因此将电动汽车或热泵等大功率电器分散使用可降低你的费用。有关该费率的计算方式和当前费率，请参阅 ",(0,i.jsx)(s.a,{href:"https://www.vlaamsenutsregulator.be/elektriciteit-en-aardgas/nettarieven/capaciteitstarief",rel:"noopener noreferrer",target:"_blank",children:"Vlaamse Nutsregulator"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"每个地址都会获得以下峰值传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"容量费率月度功率峰值"}),"：当月最高的 15 分钟平均功率，单位为 kW"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"容量费率月度电量峰值"}),"：在该 15 分钟峰值窗口内消耗的电量，单位为 kWh"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"容量费率月度峰值开始时间"}),"：月度峰值窗口开始的时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"容量费率月度峰值结束时间"}),"：月度峰值窗口结束的时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"容量费率每日功率峰值"}),"：最近一次每日峰值的功率，单位为 kW"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"峰值开始和峰值结束传感器是诊断传感器。功率和电量值显示两位小数。"}),`
`,(0,i.jsx)(s.p,{children:"每月初，ENGIE 尚未发布当月峰值。此时月度传感器会改为显示上个月的峰值。当两个月都没有峰值时（例如在新地址上），月度传感器还没有值。"}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"容量费率每日功率峰值"})," 传感器不会回退到上个月，因此在当月第一个每日峰值发布之前，它没有值。"]}),`
`,(0,i.jsx)(s.p,{children:"ENGIE 是在事后发布峰值的，因此这些传感器是告诉你已经设定了一个峰值，而不是在峰值形成过程中发出警告。"}),`
`,(0,i.jsxs)(s.h3,{id:"二元传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二元传感器",children:"#"}),"二元传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["采用动态费率的地址会获得 ",(0,i.jsx)(s.strong,{children:"EPEX 次日价格可用"})," 二元传感器。一旦次日的小时价格和刻钟价格都已发布，它就会开启。"]}),`
`,(0,i.jsxs)(s.h2,{id:"多个家庭",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多个家庭",children:"#"}),"多个家庭"]}),`
`,(0,i.jsx)(s.p,{children:"一个 ENGIE 登录账户可以覆盖多个地址或表计。集成会将账户上的每个有效商业协议作为独立设备添加，以地址命名，并将该地址的价格传感器归入其下。即使某个地址有协议但没有带价格的表计，它仍会显示为设备，以便你确认它已被找到。"}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"集成每小时轮询一次 ENGIE API。合同价格仅在费率调整时才会变化，因此更频繁地轮询没有好处。它使用的登录令牌会自动刷新，因此无需你再次登录即可持续工作。天然气转换系数每天更新一次。"}),`
`,(0,i.jsx)(s.p,{children:"对于采用动态费率的地址，集成还会每小时获取一次 EPEX 日前价格。EPEX 传感器会在每个刻钟边界刷新，因此当前价格和下一价格会按时切换。如果启动期间无法获取价格，传感器将保持不可用，并在重试成功后恢复。"}),`
`,(0,i.jsx)(s.p,{children:"容量费率峰值传感器同样每小时轮询一次，因此它们会在下一次轮询时获取新发布的峰值。"}),`
`,(0,i.jsxs)(s.p,{children:["如果会话被撤销，集成将无法再访问 API，其传感器会变为不可用。常见原因是在其他地方登录了同一 ENGIE 账户，因此使用专用用户（参见",(0,i.jsx)(s.a,{href:"#prerequisites",children:"前提条件"}),"）可以避免此问题。Home Assistant 会要求你重新登录。"]}),`
`,(0,i.jsx)(s.p,{children:"你的密码仅用于登录，绝不会被存储。集成只保留 ENGIE 返回的令牌，并在需要时刷新它们。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"价格传感器仅在一个价格周期覆盖当天时出现。在合同周期之间的空档期，它们会变为不可用，直到新的价格周期开始。"}),`
`,(0,i.jsx)(s.li,{children:"如果 Home Assistant 恰好在登录令牌续期的那一刻重启，集成可能会丢失会话，其传感器会保持不可用，直到你再次登录。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器停止更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器停止更新",children:"#"}),"传感器停止更新"]}),`
`,(0,i.jsxs)(s.p,{children:["这几乎总是意味着 ENGIE 账户在集成与 engie.be 或 ENGIE Smart App 之间共享。在其他任何地方每次登录都会撤销集成的会话，因此其传感器会变为不可用。请设置专用的 ENGIE 用户（参见",(0,i.jsx)(s.a,{href:"#prerequisites",children:"前提条件"}),"）以避免此问题，然后在提示时重新登录。"]}),`
`,(0,i.jsxs)(s.h3,{id:"epex-价格传感器不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#epex-价格传感器不可用",children:"#"}),"EPEX 价格传感器不可用"]}),`
`,(0,i.jsxs)(s.p,{children:["集成无法获取 EPEX 日前价格，例如启动期间 ENGIE API 无法访问。它会自行重试，因此一旦获取成功，传感器就会恢复。若要立即重试，请对其中一个 EPEX 传感器调用 ",(0,i.jsx)(s.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:"Update entity"})," 动作。"]}),`
`,(0,i.jsxs)(s.h3,{id:"epex-价格传感器没有出现",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#epex-价格传感器没有出现",children:"#"}),"EPEX 价格传感器没有出现"]}),`
`,(0,i.jsx)(s.p,{children:"集成在启动时无法查询你的费率，例如因为 ENGIE API 无法访问。它会在后台重试查询，因此动态地址的传感器会在查询成功后出现。"}),`
`,(0,i.jsxs)(s.h3,{id:"容量费率峰值传感器显示旧峰值",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#容量费率峰值传感器显示旧峰值",children:"#"}),"容量费率峰值传感器显示旧峰值"]}),`
`,(0,i.jsxs)(s.p,{children:["每月初，ENGIE 尚未发布当月峰值，因此月度传感器会显示上个月的峰值，直到新峰值发布。要检查你看到的是哪个峰值，请查看 ",(0,i.jsx)(s.strong,{children:"容量费率月度峰值开始时间"})," 传感器，它显示该峰值开始的时间。"]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除步骤。"}),`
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
`,(0,i.jsx)(s.p,{children:"如果你不再需要该专用用户，可以在 ENGIE 用户管理页面将其移除。"})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(h,{...e})}):h(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fengie_be.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"固定和可变费率价格",text:"固定和可变费率价格",depth:4},{id:"动态费率epex价格",text:"动态费率（EPEX）价格",depth:4},{id:"容量费率峰值传感器",text:"容量费率峰值传感器",depth:4},{id:"二元传感器",text:"二元传感器",depth:3},{id:"多个家庭",text:"多个家庭",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"传感器停止更新",text:"传感器停止更新",depth:3},{id:"epex-价格传感器不可用",text:"EPEX 价格传感器不可用",depth:3},{id:"epex-价格传感器没有出现",text:"EPEX 价格传感器没有出现",depth:3},{id:"容量费率峰值传感器显示旧峰值",text:"容量费率峰值传感器显示旧峰值",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"ENGIE 比利时",headingTitle:"ENGIE 比利时",frontmatter:{title:"ENGIE 比利时",ha_release:2026.11,ha_domain:"engie_be",ha_integration_type:"service",ha_category:["Energy prices"],ha_iot_class:"Cloud Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@DaanVervacke"],ha_platforms:["binary_sensor","diagnostics","sensor"],description:"如何将 ENGIE Belgium 的能源价格和容量费率峰值集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 ENGIE Belgium 的能源价格和容量费率峰值集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);