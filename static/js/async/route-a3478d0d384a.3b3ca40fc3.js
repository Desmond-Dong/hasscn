"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rbs"],{sT(e,s,r){r.N(s);var i=r.r("X1"),d=r.r("l");function n(e){let s={a:"a",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"由您的反馈塑造的-home-assistant-命名方式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#由您的反馈塑造的-home-assistant-命名方式",children:"#"}),"由您的反馈塑造的 Home Assistant 命名方式"]}),`
`,(0,i.jsx)(s.img,{src:"/home-assistant/images/blog/2026-11-naming-things-in-home-assistant/art.webp",alt:"Naming things in Home Assistant, shaped by your feedback",style:{border:"0",boxShadow:"none"}}),`
`,(0,i.jsxs)(s.p,{children:["就在 ",(0,i.jsx)(s.a,{href:"/home-assistant/blog/2026-04-01-release-20264/index.html",children:"2026.4 版本"}),"发布前夕，我们撤回了一项关于 Home Assistant 实体命名的改动。你们在 beta 版中测试过它，告诉我们不喜欢的地方，我们听取了意见。虽然多花了几个月，但我们相信现在它处于一个更好的状态。"]}),`
`,(0,i.jsx)(s.p,{children:"我们已经填补了你们发现的空白，包括那些没有显示足够上下文的界面。我们还添加了子设备，让设备的每个部分——比如插线板上的插座——都拥有自己的名称和区域。"}),`
`,(0,i.jsx)(s.p,{children:"至关重要的是，你的实体 ID、自动化、脚本、场景和仪表盘都将继续正常工作。"}),`
`,`
`,(0,i.jsxs)(s.p,{children:["从明天的 2026.11 版本开始，",(0,i.jsx)(s.em,{children:"真正"}),"变化的是 Home Assistant 中的命名将变得更简单：你只需按照事物的实际用途为每个设备和实体命名，Home Assistant 会自动在周围添加上下文。"]}),`
`,(0,i.jsx)(s.p,{children:"你最可能首先注意到这一点的地方是仪表盘和其他界面。它们会根据各个部分（例如区域、设备和实体名称）来构建每个名称，这意味着有些名称会比以前包含更多上下文。"}),`
`,(0,i.jsx)(s.p,{children:"我们知道你们中许多人花费数小时把名称调整得恰到好处。大多数名称会按你预期的方式保留下来。有些看起来会不一样：尤其是那些目前不以设备名称开头的实体名称。下文我们会解释原因，以及如何快速整理它们。"}),`
`,(0,i.jsx)(s.p,{children:"但在继续之前，有一点：在 beta 测试期间我们经常听到，命名术语令人困惑。设备名称、实体名称、友好名称、实体 ID：它们有什么区别？这里有一份快速指南。"}),`
`,(0,i.jsxs)(s.h2,{id:"名称里有什么",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#名称里有什么",children:"#"}),"名称里有什么？"]}),`
`,(0,i.jsx)(s.p,{children:"假设一个智能插座为你的咖啡机供电，并放在厨房里。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"区域："}),"智能插座所在的房间/空间。",(0,i.jsx)(s.em,{children:"厨房。"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"设备："}),"物理对象。",(0,i.jsx)(s.em,{children:"智能插座 3"}),"，或者你给它起的名字，比如",(0,i.jsx)(s.em,{children:"咖啡机。"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体："}),"设备能做或能测量的东西。这个智能插座有三个实体：一个",(0,i.jsx)(s.em,{children:"开关"}),"、一个",(0,i.jsx)(s.em,{children:"功率传感器"}),"和一个",(0,i.jsx)(s.em,{children:"能耗传感器"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"每个实体都有自己的名称、ID 和友好名称。以智能插座的功率传感器为例："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体名称："}),"那一个东西的名称。",(0,i.jsx)(s.em,{children:"功率。"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体 ID："}),"你的自动化所使用的固定 ID。",(0,i.jsx)(s.em,{children:"sensor.kitchen_smart_plug_3_power。"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"友好名称："}),"一个由设备名称和实体名称组合而成的状态属性。旧版卡片和模板仍在使用它，但我们正在逐步弃用。",(0,i.jsx)(s.em,{children:"智能插座 3 功率。"})]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"命名从何而来",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命名从何而来",children:"#"}),"命名从何而来"]}),`
`,(0,i.jsx)(s.p,{children:"我们怎么会有这么多名称？一切开始时其实很简单……"}),`
`,(0,i.jsx)(s.p,{children:'在早期，Home Assistant 只认识实体。那时没有设备、区域或楼层，所以实体的名称必须承载它的全部上下文。为了区分不同的功率传感器，你会把其中一个命名为"厨房咖啡机功率"。社区甚至编写了完整的命名策略指南来保持一致性。'}),`
`,(0,i.jsx)(s.p,{children:"从 2018 年起，Home Assistant 开始在实体周围添加结构。属于同一物理对象的实体被归组为一个设备。区域、楼层和标签被添加进来，用于描述你家的布局。但这种结构也引入了重复：如果你把咖啡机搬到另一个房间，它的每个实体名称就都错了。"}),`
`,(0,i.jsx)(s.p,{children:'为了解决这个问题，集成开始单独命名每个实体，不带设备名称。集成按实体的实际用途命名，比如"功率"，然后 Home Assistant 在前面加上设备名称，显示为"智能插座 3 功率"。'}),`
`,(0,i.jsx)(s.p,{children:'还剩一个空白：重命名实体会去掉它的设备名称。如果你把智能插座的开关重命名为"咖啡机"，设备的其他实体可能仍显示为"智能插座 3 功率"和"智能插座 3 能耗"。结果，你们中许多人不得不手动重命名每个实体以保持一致。'}),`
`,(0,i.jsxs)(s.h3,{id:"一览",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#一览",children:"#"}),"一览："]}),`








































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"年份"}),(0,i.jsx)(s.th,{children:"新增内容"}),(0,i.jsx)(s.th,{children:"对名称的影响"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"2013"}),(0,i.jsx)(s.td,{children:"在 YAML 中配置的实体"}),(0,i.jsx)(s.td,{children:"每个实体一个名称，承载全部上下文"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"2018"}),(0,i.jsx)(s.td,{children:"实体注册表和设备"}),(0,i.jsx)(s.td,{children:"可在 UI 中重命名实体；设备对实体进行分组"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"2019"}),(0,i.jsx)(s.td,{children:"区域"}),(0,i.jsx)(s.td,{children:"区域已知，但仍常被手动输入到名称中"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"2022"}),(0,i.jsx)(s.td,{children:"集成的实体命名"}),(0,i.jsx)(s.td,{children:"集成独立命名实体；设备名称被添加在前面"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"2024"}),(0,i.jsx)(s.td,{children:"楼层和标签"}),(0,i.jsx)(s.td,{children:"更多上下文可用，但仍会在名称中重复"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"2026"}),(0,i.jsx)(s.td,{children:"子设备和本次迁移"}),(0,i.jsx)(s.td,{children:"每个名称都独立成立，无论是否重命名"})]})]})]}),`
`,(0,i.jsx)(s.p,{children:"每一步在当时都是合理的，但合在一起，它们留下了一些彼此不一致的规则。我们已经花了好几年理清它们，这个版本就是下一步。"}),`
`,(0,i.jsxs)(s.h2,{id:"我们的方向",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我们的方向",children:"#"}),"我们的方向"]}),`
`,(0,i.jsx)(s.p,{children:'从现在开始，一套一致的规则将应用于 Home Assistant 的所有地方，从仪表盘到设置页面。你只需为每样东西命名一次，按它的实际用途：你的楼层是"一楼"，你的区域是"厨房"，你的设备是"咖啡机"，它的实体是"功率"和"能耗"。没有任何名称会重复另一个。'}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 会按需显示上下文："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:'在厨房的区域页面上，区域已经明确，所以设备只显示为"咖啡机"，而不是"厨房咖啡机"。'}),`
`,(0,i.jsx)(s.li,{children:'在咖啡机的设备页面上，页眉已经标明了设备及其区域，所以实体只显示为"功率"和"能耗"。'}),`
`,(0,i.jsx)(s.li,{children:"在列出家中所有功率传感器的实体选择器中，每一行还会显示设备和区域，方便你区分它们。"}),`
`,(0,i.jsx)(s.li,{children:"在仪表盘卡片上，你可以选择显示哪些部分：实体、设备、父设备、区域或楼层，顺序由你决定。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:'有些实体不需要自己的名称。插座的开关就是用来开关咖啡机的，所以它将仅以设备名称显示："咖啡机"。我们称之为设备的主实体，你可以在任何实体的设置中通过"设备的主实体"开关来启用它。这就是为什么重命名设备（而不是开关）对大多数人来说能得到想要的结果。'}),`
`,(0,i.jsx)(s.p,{children:'由多个部分组成的设备现在会为每个部分获得一个单独的子设备。例如，一个有四个插座的插线板会变成一个设备，带有四个子设备，每个插座一个。每个插座可以有自己的名称，比如"水壶"，以及自己的区域，而不是叫"插座 3"之类的实体。把一个插座放到另一个区域，比如餐厅里的一盏灯，它在那里就只会显示为"灯"，不带插线板的名称。'}),`
`,(0,i.jsx)(s.p,{children:'我们的目标是让你不再需要命名方案来保持整洁。默认值应该是正确的，如果你确实想重命名某些东西，你只需要做一次，在一个地方，因为没有任何名称包含另一个名称的副本。你仍然可以随意命名。如果区域不够具体，比如一个厨房里有两个射灯，你可以把细节保留在设备名称中："橱柜射灯"和"台面射灯"。'}),`
`,(0,i.jsx)(s.p,{children:'新的实体 ID 也由这些部分构成：自 2026.8 起，它们包含区域，而且如果你真的愿意，可以选择哪些部分进入 ID。这样，不同房间里的两个"电视"设备就能得到清晰的 ID，而不用 _2。'}),`
`,(0,i.jsxs)(s.h2,{id:"这对你意味着什么",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#这对你意味着什么",children:"#"}),"这对你意味着什么"]}),`
`,(0,i.jsx)(s.p,{children:"从 2026.11 版本开始，这一变化将主要体现在四个方面。"}),`
`,(0,i.jsxs)(s.h3,{id:"仪表盘显示新名称",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仪表盘显示新名称",children:"#"}),"仪表盘显示新名称"]}),`
`,(0,i.jsx)(s.p,{children:"没有手动设置名称的卡片、徽章和行将显示新的默认实体名称及其上下文，而不是友好名称。当你在卡片上设置名称时，名称选择器让你挑选想要的部分。你随时可以一键恢复默认。你已经在卡片上设置的名称将保持原样。Home Assistant 的其余部分遵循相同的规则：设置页面、活动日志、自动化描述、语音助手设置、工具页面和地图——以及 Android 和 iOS 的 Home Assistant 应用。"}),`
`,(0,i.jsxs)(s.h3,{id:"重命名实体只命名实体本身",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重命名实体只命名实体本身",children:"#"}),"重命名实体只命名实体本身"]}),`
`,(0,i.jsx)(s.p,{children:'当你重命名一个实体时，你只需要为实体部分提供一个名称，比如"用电量"，其他什么都不用。Home Assistant 会保留你输入的名称，并在需要的地方添加上下文，比如设备或区域名称。如果你真正想改的是设备名称，你需要重命名设备。'}),`
`,(0,i.jsxs)(s.h3,{id:"复杂设备被拆分为子设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#复杂设备被拆分为子设备",children:"#"}),"复杂设备被拆分为子设备"]}),`
`,(0,i.jsx)(s.p,{children:"从这个版本开始，Z-Wave、MQTT 和 ESPHome 将支持上述子设备，一些 Tuya 设备和其他一些集成也将支持。对 Matter 和 ZHA 的支持正在进行中，后续会有更多集成跟进。因此，原始的父设备将保留，但其结构性元素——比如插线板上的多个插座——将被拆分为彼此独立组织的子设备。"}),`
`,(0,i.jsxs)(s.h3,{id:"友好名称即将退出",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#友好名称即将退出",children:"#"}),"友好名称即将退出"]}),`
`,(0,i.jsx)(s.p,{children:"许多自定义卡片和模板仍在使用友好名称。为了向后兼容，我们暂时会保留它，但计划弃用友好名称并最终将其移除。我们会在移除前提前公告，以便卡片作者和模板用户先行更新。"}),`
`,(0,i.jsxs)(s.h2,{id:"更新后需要检查的事项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新后需要检查的事项",children:"#"}),"更新后需要检查的事项"]}),`
`,(0,i.jsx)(s.p,{children:"更新后可以期待什么，以及一些你可能需要留意的地方。"}),`
`,(0,i.jsxs)(s.h3,{id:"实体-id自动化和仪表盘将继续正常工作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体-id自动化和仪表盘将继续正常工作",children:"#"}),"实体 ID、自动化和仪表盘将继续正常工作"]}),`
`,(0,i.jsx)(s.p,{children:"现有的实体 ID 不会改变。自动化、脚本、场景和仪表盘通过 ID 引用实体，所以它们会继续找到正确的实体。只有你看到的名称可能会改变，如下所述。"}),`
`,(0,i.jsxs)(s.h3,{id:"你现有的名称将被迁移",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#你现有的名称将被迁移",children:"#"}),"你现有的名称将被迁移"]}),`
`,(0,i.jsx)(s.p,{children:"更新时，Home Assistant 会迁移你过去重命名过的实体名称。正如我们在开头提到的，大多数应该会按你预期的方式迁移过来，但有些可能看起来不同。这取决于名称的开头："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:'如果实体名称已经以其设备名称开头，比如咖啡机上的"咖啡机用电量"，设备部分将被移除——所以该实体现在将命名为"用电量"，并显示为"咖啡机 用电量"，与之前基本一致。'}),`
`,(0,i.jsx)(s.li,{children:'如果它不以设备名称开头，除了 Home Assistant 会在需要的地方添加正确的上下文之外，不会有任何变化——所以你在设备"智能插座 3"上重命名为"咖啡机"的开关将显示为"智能插座 3 咖啡机"。'}),`
`]}),`
`,(0,i.jsx)(s.p,{children:'如果第二种情况看起来很奇怪，修复起来很快。把设备（在这个例子中是智能插座）重命名为"咖啡机"，并为该开关打开"设备的主实体"。然后它在所有地方都只会显示为"咖啡机"。如果你有时间，现在也是把区域名称从你的实体和设备名称中移除的好时机。Home Assistant 会在需要的地方显示正确的内容。'}),`
`,(0,i.jsxs)(s.p,{children:["对于你暴露给 ",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/index.html",children:"Assist"}),"、Alexa 或 Google Assistant 的实体，旧名称也会被添加为别名，因此语音命令将继续有效。"]}),`
`,(0,i.jsxs)(s.p,{children:["我们的",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#recommendations-on-entity-naming-and-related-elements",children:"命名文档"}),"更详细地解释了命名的工作方式，以及你可能想要重命名的内容。"]}),`
`,(0,i.jsxs)(s.h3,{id:"一些自定义卡片可能显示不同的名称",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#一些自定义卡片可能显示不同的名称",children:"#"}),"一些自定义卡片可能显示不同的名称"]}),`
`,(0,i.jsx)(s.p,{children:"内置卡片允许你用各个部分组合名称：将实体、设备、父设备、区域和楼层拖动到你想要的顺序，或者输入你自己的自定义名称。一些自定义卡片可能仍在读取友好名称，因此可能显示与内置卡片不同的名称，而且一旦你重命名实体或其设备，该名称就会改变。在卡片上设置名称即可解决，或者等卡片作者支持新命名后更新卡片。"}),`
`,(0,i.jsxs)(s.h3,{id:"使用友好名称的模板可能需要修改",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用友好名称的模板可能需要修改",children:"#"}),"使用友好名称的模板可能需要修改"]}),`
`,(0,i.jsx)(s.p,{children:"如果你的模板仍在使用友好名称，例如在通知中显示实体名称，这些名称可能与 Home Assistant 显示的不同，并且一旦你重命名实体或其设备就会改变。要只选取你需要的部分，请改用 entity_name()、device_name() 和 area_name()。"}),`
`,(0,i.jsxs)(s.h2,{id:"接下来呢",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接下来呢",children:"#"}),"接下来呢？"]}),`
`,(0,i.jsx)(s.p,{children:"我们知道命名是很个人化的事情，而这一变化涉及每一个安装——即使对许多用户来说它并不显眼。它不会对每种配置都完美，但我们相信这是一个向好的改变。在接下来的几个版本中，我们会继续让更多集成迁移到子设备，并帮助自定义卡片作者采用新命名。"}),`
`,(0,i.jsx)(s.p,{children:"感谢所有测试了 2026.4 beta、报告问题并坦诚告诉我们想法的人：谢谢你们。是你们让这个变化变得更好。"}),`
`,(0,i.jsxs)(s.p,{children:["再提一个请求：如果更新后有什么看起来不对劲，请告诉我们。一如既往，你可以在 ",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",target:"_blank",rel:"noopener noreferrer",children:"community forums"})," 或 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",target:"_blank",rel:"noopener noreferrer",children:"Discord"})," 上找到我们。"]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...d.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(n,{...e})}):n(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2026-11-03-naming-things-in-home-assistant.md"]={toc:[{id:"名称里有什么",text:"名称里有什么？",depth:2},{id:"命名从何而来",text:"命名从何而来",depth:2},{id:"一览",text:"一览：",depth:3},{id:"我们的方向",text:"我们的方向",depth:2},{id:"这对你意味着什么",text:"这对你意味着什么",depth:2},{id:"仪表盘显示新名称",text:"仪表盘显示新名称",depth:3},{id:"重命名实体只命名实体本身",text:"重命名实体只命名实体本身",depth:3},{id:"复杂设备被拆分为子设备",text:"复杂设备被拆分为子设备",depth:3},{id:"友好名称即将退出",text:"友好名称即将退出",depth:3},{id:"更新后需要检查的事项",text:"更新后需要检查的事项",depth:2},{id:"实体-id自动化和仪表盘将继续正常工作",text:"实体 ID、自动化和仪表盘将继续正常工作",depth:3},{id:"你现有的名称将被迁移",text:"你现有的名称将被迁移",depth:3},{id:"一些自定义卡片可能显示不同的名称",text:"一些自定义卡片可能显示不同的名称",depth:3},{id:"使用友好名称的模板可能需要修改",text:"使用友好名称的模板可能需要修改",depth:3},{id:"接下来呢",text:"接下来呢？",depth:2}],title:"由您的反馈塑造的 Home Assistant 命名方式",headingTitle:"由您的反馈塑造的 Home Assistant 命名方式",frontmatter:{title:"由您的反馈塑造的 Home Assistant 命名方式",description:"我们正在简化 Home Assistant 的命名。您的实体 ID 和自动化将继续正常工作——了解有哪些变化、原因以及需要检查的内容。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"我们正在简化 Home Assistant 的命名。您的实体 ID 和自动化将继续正常工作——了解有哪些变化、原因以及需要检查的内容。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(s,{},{default:h})}}]);