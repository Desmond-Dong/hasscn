"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zd2"],{nyo(i,s,e){e.N(s);var t=e.r("X1"),n=e.r("l");function r(i){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...i.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"wilight",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wilight",children:"#"}),"WiLight"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"WiLight"})," 集成 用于将 ",(0,t.jsx)(s.a,{href:"http://www.wilight.com.br",rel:"noopener noreferrer",target:"_blank",children:"WiLight"})," 设备与 Home Assistant 集成。"]}),`
`,(0,t.jsx)(s.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"窗帘（Cover）（WiLight 型号 C-103）。"}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.a,{href:"#fan",children:"风扇"}),"（WiLight 型号 V-104）。"]}),`
`,(0,t.jsx)(s.li,{children:"灯（Light）（WiLight 型号 I-100、I-102、I-107、I-110 和 I-112）。"}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.a,{href:"#irrigation",children:"灌溉"}),"/开关（Switch）（WiLight 型号 R-105）。"]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"配置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(s.p,{children:"要将 WiLight hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=wilight",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(s.details,{children:[`
`,(0,t.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["转到 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[`在右下角，选择
`,(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=wilight",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["搜索 ",(0,t.jsx)(s.strong,{children:"WiLight"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"风扇",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇",children:"#"}),"风扇"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"WiLight"})," 集成 允许您在 Home Assistant 中控制您的风扇。"]}),`
`,(0,t.jsxs)(s.p,{children:["该风扇使用标准的",(0,t.jsx)(s.a,{href:"/home-assistant/integrations/fan/index.html#actions",children:"风扇动作"}),"。您可以设置风速百分比、设置方向、切换风扇状态、关闭或打开风扇。WiLight 风扇有三个风速级别：33%、66% 和 100%。如果您设置了一个中间的百分比，Home Assistant 会使用下一个更高的 WiLight 风速级别。将速度设置为 0% 会关闭风扇。"]}),`
`,(0,t.jsxs)(s.h2,{id:"灌溉",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灌溉",children:"#"}),"灌溉"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"WiLight"}),` 集成 允许您在 Home Assistant 中控制您的灌溉设备。它通过 Home Assistant 中的开关（switch）呈现。
灌溉有两种开关类型：`,(0,t.jsx)(s.code,{children:"watering switch"}),"（浇水开关）和 ",(0,t.jsx)(s.code,{children:"pause switch"}),`（暂停开关）。
`,(0,t.jsx)(s.code,{children:"watering switch"})," 可以打开和关闭灌溉阀门，而 ",(0,t.jsx)(s.code,{children:"pause switch"})," 可以禁用/启用 ",(0,t.jsx)(s.code,{children:"watering switch"}),` 的动作。
`,(0,t.jsx)(s.code,{children:"Triggers"}),"（触发器）会在设定的时间激活（打开）",(0,t.jsx)(s.code,{children:"watering switch"}),"（灌溉阀门）。触发器可以设置为在一周的某一天运行，或仅运行一次（今天）。"]}),`
`,(0,t.jsxs)(s.h2,{id:"动作列表",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,t.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,t.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,t.jsxs)(s.p,{children:["浇水开关和暂停开关也使用标准的",(0,t.jsx)(s.a,{href:"/home-assistant/integrations/switch/index.html#actions",children:"开关动作"}),"。"]}),`
`,(0,t.jsx)(s.p,{children:"触发器规则："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:'由 8 个十进制字符（"0" 到 "9"）组成的字符串。'}),`
`,(0,t.jsx)(s.li,{children:"前三个字符（String[0,3]）表示一个 0 到 127 之间的整数，对应以下位域（Bitfield）：1 - 星期日，2 - 星期一，4 - 星期二，8 - 星期三，16 - 星期四，32 - 星期五，64 - 星期六。设置为零时，触发器仅对今天有效。"}),`
`,(0,t.jsx)(s.li,{children:"String[3,5] 表示触发器的小时，从 0 到 23。"}),`
`,(0,t.jsx)(s.li,{children:"String[5,7] 表示触发器的分钟，从 0 到 59。"}),`
`,(0,t.jsx)(s.li,{children:"String[7,8] 表示触发器的启用状态，0 - 禁用，1 - 启用。"}),`
`]})]})}function h(){let i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...i.components};return s?(0,t.jsx)(s,{...i,children:(0,t.jsx)(r,{...i})}):r(i)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fwilight.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"风扇",text:"风扇",depth:2},{id:"灌溉",text:"灌溉",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"WiLight",headingTitle:"WiLight",frontmatter:{title:"WiLight",ha_release:.115,ha_domain:"wilight",ha_integration_type:"hub",ha_category:["Plugs & switches","Lighting","Blinds & curtains"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@leofig-rj"],ha_platforms:["cover","fan","light","switch"],description:"将 WiLight 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 WiLight 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},e.d(s,{},{default:h})}}]);