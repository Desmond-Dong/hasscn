"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qov"],{Bj9(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"liebherr",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#liebherr",children:"#"}),"Liebherr"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Liebherr"})," 集成 集成允许您通过基于云的 ",(0,i.jsx)(s.a,{href:"https://developer.liebherr.com/apis/smartdevice-homeapi/",rel:"noopener noreferrer",target:"_blank",children:"SmartDevice HomeAPI"})," 控制和监控 ",(0,i.jsx)(s.a,{href:"https://home.liebherr.com/",rel:"noopener noreferrer",target:"_blank",children:"Liebherr"})," SmartDevice 冰箱和冷冻柜。通过此集成，您可以监控温度、调整制冷设置，并创建自动化，在温度超过安全食品储存阈值时向您发出警报。"]}),`
`,(0,i.jsx)(s.p,{children:"使用场景：监控食品储存温度、在超过阈值时发送警报、优化能耗，以及在外出时自动调整制冷设置。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"此集成支持以下家电："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"具备 Wi-Fi 连接功能的 Liebherr SmartDevice 冰箱和冷冻柜"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"在设置此集成之前，您需要从 Liebherr SmartDevice 应用获取 API 密钥："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["连接您的家电：下载 ",(0,i.jsx)(s.a,{href:"https://smartdevice.onelink.me/OrY5/8neax8lp",rel:"noopener noreferrer",target:"_blank",children:"SmartDevice 应用"}),"，并将您的 Liebherr 家电连接到家庭 WiFi 网络。按照",(0,i.jsx)(s.a,{href:"https://go.liebherr.com/cb2ct1",rel:"noopener noreferrer",target:"_blank",children:"设置说明"}),"完成初始配置。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"获取您的 API 密钥："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开 SmartDevice 应用。"}),`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.strong,{children:"Settings"}),"（设置）。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Become a beta tester"}),"（成为 Beta 测试员）。"]}),`
`,(0,i.jsxs)(s.li,{children:["激活 ",(0,i.jsx)(s.strong,{children:"Beta testing HomeAPI"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Generate new key"}),"（生成新密钥）。"]}),`
`,(0,i.jsx)(s.li,{children:"复制 API 密钥。API 密钥只能从应用中复制一次。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"验证连接：只有通过 SmartDevice 应用连接到互联网的家电才能通过 HomeAPI 访问。仅注册但未主动连接的家电不会出现在 Home Assistant 中。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Liebherr hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=liebherr",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=liebherr",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Liebherr"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"当您的家电处于同一网络时，可以自动发现此集成。如果自动发现不起作用，您可以手动添加该集成。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"API key"})}),"：来自 Liebherr SmartDevice 应用的 API 密钥（",(0,i.jsx)(s.strong,{children:"Settings"})," > ",(0,i.jsx)(s.strong,{children:"Become a beta tester"}),"）。注意：API 密钥只能从应用中复制一次。"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"更改温度单位"}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 中显示的温度单位由您的 Home Assistant 系统设置控制，而不是由集成或家电设置控制。"}),`
`,(0,i.jsx)(s.p,{children:"要在摄氏度和华氏度之间切换："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open Settings > System > General in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Unit system"}),`（单位系统）下，选择以下之一：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Metric"}),"（公制）对应摄氏度（°C）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Imperial"}),"（英制）对应华氏度（°F）"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"温度实体将自动更新为您选择的单位显示。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"Liebherr 家电根据设备本身选择的温度单位运行。Home Assistant 以您在 Home Assistant 设置中配置的单位系统显示温度，并根据需要自动在摄氏度和华氏度之间转换。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Liebherr"})," 集成为 SmartDevice 家电中的冰箱和冷冻柜区域提供温度监控、设定点控制、门控制（AutoDoor）、展示照明以及特殊功能管理。"]}),`
`,(0,i.jsxs)(s.h3,{id:"遮罩cover",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遮罩cover",children:"#"}),"遮罩（Cover）"]}),`
`,(0,i.jsx)(s.p,{children:"此集成为配备 AutoDoor 功能的家电创建遮罩实体。AutoDoor 允许您远程打开和关闭家电门。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"AutoDoor"}),"：控制自动门。支持打开和关闭门。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"对于具有多个制冷区域的家电，每个具有 AutoDoor 的区域都会创建一个单独的遮罩实体："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"顶部区域 AutoDoor"}),"：控制最上层隔间的自动门。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"中部区域 AutoDoor"}),"：控制中间隔间的自动门（如存在）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"底部区域 AutoDoor"}),"：控制最下层隔间的自动门（如存在）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"灯light",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯light",children:"#"}),"灯（Light）"]}),`
`,(0,i.jsx)(s.p,{children:"此集成创建灯实体，用于控制家电的内部照明。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"展示灯（Presentation light）"}),"：控制家电内部的展示灯，具有 5 个亮度级别。该灯可以打开、关闭或调暗到任何可用的亮度级别。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"数字number",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（Number）"]}),`
`,(0,i.jsx)(s.p,{children:"此集成创建数字实体，用于控制每个制冷区域的设定点温度。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"设定点（Setpoint）"}),"：制冷区域的目标温度。调整此值以更改所需温度。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"温度范围和单位取决于您家电的功能和设置。"}),`
`,(0,i.jsx)(s.p,{children:"对于具有多个制冷区域的家电（如冰箱冷冻柜组合），每个区域都会创建一个单独的数字实体："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"顶部区域设定点"}),"：最上层隔间的目标温度"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"中部区域设定点"}),"：中间隔间的目标温度（如存在）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"底部区域设定点"}),"：最下层隔间的目标温度（如存在）"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器sensor",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器sensor",children:"#"}),"传感器（Sensor）"]}),`
`,(0,i.jsx)(s.p,{children:"此集成为家电中的每个制冷区域创建温度传感器。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"区域温度"}),"：制冷区域内部测得的当前温度。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"对于具有多个制冷区域的家电（如冰箱冷冻柜组合），每个区域都会创建一个单独的传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"顶部区域"}),"：最上层的制冷隔间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"中部区域"}),"：中间隔间（如存在）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"底部区域"}),"：最下层的制冷隔间（如存在）"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"选择select",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select",children:"#"}),"选择（Select）"]}),`
`,(0,i.jsx)(s.p,{children:"此集成为家电上可用的特殊功能创建选择实体。并非所有选择项都可用，具体取决于您的家电型号及其功能。对于具有多个制冷区域的家电，每个区域都会创建一个单独的选择实体。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"IceMaker"}),"：控制自动制冰机。选项为 Off（关闭）、On（开启）和 MaxIce（如果家电支持）。MaxIce 可在您需要更多冰块时临时增加产冰量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"HydroBreeze"}),"：控制 HydroBreeze 喷雾系统，通过定期喷洒细雾保持水果和蔬菜新鲜。选项为 Off（关闭）、Low（低）、Medium（中）和 High（高）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"BioFresh-Plus"}),"：控制 BioFresh-Plus 隔间的温度设置。选项代表两个 BioFresh-Plus 抽屉的温度组合（例如 0|0、0|-2、-2|-2、-2|0），让您可以为不同类型的新鲜食品优化储存条件。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"开关switch",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switch",children:"#"}),"开关（Switch）"]}),`
`,(0,i.jsx)(s.p,{children:"此集成为家电上可用的特殊运行模式创建开关实体。并非所有开关都可用，具体取决于您的家电型号及其功能。"}),`
`,(0,i.jsxs)(s.h4,{id:"基于区域的开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基于区域的开关",children:"#"}),"基于区域的开关"]}),`
`,(0,i.jsx)(s.p,{children:"这些开关适用于单个制冷区域。对于具有多个区域的家电，每个区域都会创建一个单独的开关："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"SuperCool"}),"：将冷藏室温度快速降至 +2°C，持续长达 12 小时。旨在快速冷却大量新存放的食品或饮料，防止内部温度升高，确保食品的最佳保存。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"SuperFrost"}),"：将冷冻室温度快速降至 -32°C（-26°F），为保留维生素的冷冻创建冷储备。该功能会在冷冻过程完成后自动恢复正常模式，最多 65 小时，有助于节省电力。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"设备级开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备级开关",children:"#"}),"设备级开关"]}),`
`,(0,i.jsx)(s.p,{children:"这些开关适用于整个家电："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PartyMode"}),"：一项 24 小时的便捷设置，通过最大化制冷性能为聚会做准备。它会自动激活 SuperCool 以快速冷却饮料，激活 SuperFrost 以冷冻食品，并在可用时提高产冰量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"NightMode"}),"：通过静音所有家电声音、停止制冰机并将内部 LED 照明调暗至柔和的光线，优化厨房的安静环境。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"自动化",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,i.jsx)(s.p,{children:"使用 Liebherr 集成可以创建的自动化示例。"}),`
`,(0,i.jsxs)(s.h3,{id:"夜间模式计划",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#夜间模式计划",children:"#"}),"夜间模式计划"]}),`
`,(0,i.jsx)(s.p,{children:"为您的 Liebherr 家电设置计划，在就寝时自动启用夜间模式，并在早晨禁用，以实现更安静的夜间运行。"}),`
`,`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/blueprint_import/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/blueprint_import.svg",alt:"Open Import blueprint in your Home Assistant instance."})})}),`
`,`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"YAML 配置示例"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Liebherr Night Mode Schedule"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Automatically enable night mode at bedtime and disable it in the morning for"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  quieter overnight operation."})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    at"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22:00:00"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" night_mode_on"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    at"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "07:00:00"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" night_mode_off"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"choose"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" trigger"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" night_mode_on"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        sequence"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.turn_on"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.my_fridge_night_mode"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" trigger"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" night_mode_off"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        sequence"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.turn_off"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.my_fridge_night_mode"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Liebherr"})," 集成每 5 分钟刷新一次家电列表，以发现新增或移除的家电。家电状态更新（如温度和运行模式）由 SmartDevice HomeAPI 云服务实时独立推送。"]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"云依赖：此集成需要互联网连接才能与 Liebherr SmartDevice HomeAPI 云服务通信。如果您的互联网连接中断，您将无法通过 Home Assistant 控制您的家电。"}),`
`,(0,i.jsx)(s.li,{children:"Beta API：SmartDevice HomeAPI 目前处于 Beta 阶段。随着 Liebherr 持续开发该 API，功能可能会发生变化。"}),`
`,(0,i.jsx)(s.li,{children:"API 密钥限制：API 密钥只能从 SmartDevice 应用中复制一次。如果丢失，您需要生成一个新的密钥。"}),`
`,(0,i.jsx)(s.li,{children:"仅限已连接的设备：只有通过 Wi-Fi 主动连接到互联网的家电才会出现在 Home Assistant 中。已注册但未连接的家电无法访问。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"设置期间出现连接错误"}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"症状："})," 配置流程显示连接错误"]}),`
`,(0,i.jsx)(s.p,{children:"在尝试设置集成时，Home Assistant 无法建立与 Liebherr SmartDevice HomeAPI 云服务的连接。"}),`
`,(0,i.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"检查互联网连接："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"确保您的 Home Assistant 实例具有有效的互联网连接。"}),`
`,(0,i.jsxs)(s.li,{children:["验证您可以从您的网络访问 ",(0,i.jsx)(s.code,{children:"https://home-api.smartdevice.liebherr.com"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"验证 API 密钥："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"仔细检查您是否从 SmartDevice 应用复制了完整的 API 密钥。"}),`
`,(0,i.jsx)(s.li,{children:"确保没有多余的空格或字符。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"检查 API 状态："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"SmartDevice HomeAPI 是一项 Beta 服务，偶尔可能不可用。"}),`
`,(0,i.jsx)(s.li,{children:"等待几分钟后再试。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"重新生成 API 密钥（如有需要）："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果您怀疑 API 密钥无效，请在 SmartDevice 应用中生成一个新密钥（",(0,i.jsx)(s.strong,{children:"Settings"})," > ",(0,i.jsx)(s.strong,{children:"Become a beta tester"})," > ",(0,i.jsx)(s.strong,{children:"Generate new key"}),"）。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"API 密钥无效或已过期"}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"症状："})," 设置期间出现“身份验证无效”错误，或集成显示“需要重新配置”状态"]}),`
`,(0,i.jsx)(s.p,{children:"API 密钥不正确、已过期，或已在 SmartDevice 应用中重新生成。如果服务端发生更改导致您的凭据失效，也可能出现这种情况。"}),`
`,(0,i.jsx)(s.p,{children:"要解决此问题，请生成新的 API 密钥并更新集成："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 SmartDevice 应用中，前往 ",(0,i.jsx)(s.strong,{children:"Settings"})," > ",(0,i.jsx)(s.strong,{children:"Become a beta tester"})," > ",(0,i.jsx)(s.strong,{children:"Generate new key"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"立即复制新的 API 密钥（只能复制一次）。"}),`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["找到 ",(0,i.jsx)(s.strong,{children:"Liebherr"})," 集成并选择 ",(0,i.jsx)(s.strong,{children:"Reconfigure"}),"（重新配置）。"]}),`
`,(0,i.jsxs)(s.li,{children:["输入新的 API 密钥并选择 ",(0,i.jsx)(s.strong,{children:"Submit"}),"（提交）。"]}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsx)(s.p,{children:`
在 SmartDevice 应用中生成新的 API 密钥将使您之前的密钥失效。生成新密钥后，请立即更新 Home Assistant。`})}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"设置后未找到设备"}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"症状："})," 设置完成但未出现任何设备"]}),`
`,(0,i.jsx)(s.p,{children:"API 密钥有效，但目前没有家电连接到 Liebherr SmartDevice 云服务。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"检查家电连接："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开 SmartDevice 应用，验证您的家电显示为已连接（而不仅仅是已注册）。"}),`
`,(0,i.jsx)(s.li,{children:"确保您的家电具有有效的 WiFi 连接。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"重新连接家电："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果您的家电在应用中显示为已断开连接，请将其重新连接到您的 WiFi 网络。"}),`
`,(0,i.jsxs)(s.li,{children:["按照",(0,i.jsx)(s.a,{href:"https://go.liebherr.com/cb2ct1",rel:"noopener noreferrer",target:"_blank",children:"设置说明"}),"重新连接。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"等待同步："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"重新连接家电后，等待几分钟让其与云服务同步。"}),`
`,(0,i.jsx)(s.li,{children:"再次尝试设置集成。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"家电变为不可用"}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"症状："})," 实体显示为不可用"]}),`
`,(0,i.jsx)(s.p,{children:"集成与 Liebherr 云服务的连接丢失。这可能是由于互联网连接问题、API 服务中断或家电离线状态导致的。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"检查 API 速率限制："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果您在短时间内执行了大量操作，API 可能会临时对您的请求进行速率限制。"}),`
`,(0,i.jsx)(s.li,{children:"等待几分钟让速率限制重置，家电应会重新变为可用。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"检查互联网连接："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"确保您的 Home Assistant 实例具有稳定的互联网连接。"}),`
`,(0,i.jsx)(s.li,{children:"验证您的家电已连接到 Wi-Fi，并在 SmartDevice 应用中显示为在线。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"检查 API 服务状态："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"SmartDevice HomeAPI 是一项 Beta 服务，偶尔可能不可用。"}),`
`,(0,i.jsx)(s.li,{children:"等待几分钟让服务恢复。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"重启集成："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Liebherr"})," 集成。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择三点菜单 [mdi:dots-vertical] 并选择 ",(0,i.jsx)(s.strong,{children:"Reload"}),"（重新加载）。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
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
`]}),`
`,(0,i.jsx)(s.p,{children:"移除集成后，您的 API 密钥在 SmartDevice 应用中仍然有效。要撤销访问权限，请在应用中生成一个新的 API 密钥，这将使旧密钥失效。"})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fliebherr.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"遮罩cover",text:"遮罩（Cover）",depth:3},{id:"灯light",text:"灯（Light）",depth:3},{id:"数字number",text:"数字（Number）",depth:3},{id:"传感器sensor",text:"传感器（Sensor）",depth:3},{id:"选择select",text:"选择（Select）",depth:3},{id:"开关switch",text:"开关（Switch）",depth:3},{id:"基于区域的开关",text:"基于区域的开关",depth:4},{id:"设备级开关",text:"设备级开关",depth:4},{id:"自动化",text:"自动化",depth:2},{id:"夜间模式计划",text:"夜间模式计划",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Liebherr",headingTitle:"Liebherr",frontmatter:{title:"Liebherr",ha_release:2026.3,ha_domain:"liebherr",related:[{url:"https://home.liebherr.com/"},{title:"Liebherr"},{url:"https://www.liebherr.com/en-us/refrigerators-freezers/smartdevice-3033395"},{title:"Liebherr SmartDevice 家电"},{url:"https://developer.liebherr.com/apis/smartdevice-homeapi/"},{title:"Liebherr SmartDevice HomeAPI"}],ha_integration_type:"hub",ha_category:["Cooking"],ha_iot_class:"Cloud Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@mettolen"],ha_platforms:["cover","diagnostics","light","number","select","sensor","switch"],description:"将 Liebherr SmartDevice 家电集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Liebherr SmartDevice 家电集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);