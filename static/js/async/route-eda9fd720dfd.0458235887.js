"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ody"],{Dh(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function a(e){let s={a:"a",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"tolo-sauna",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tolo-sauna",children:"#"}),"TOLO Sauna"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"TOLO Sauna"})," 集成 集成允许您通过 Home Assistant 控制 ",(0,i.jsx)(s.a,{href:"https://www.tolosauna.com/",rel:"noopener noreferrer",target:"_blank",children:"Steamtec TOLO"})," 设备。"]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:`要通过 Home Assistant 连接到您的 TOLO 系统，您需要拥有 TOLO App Control Box，这也是使用手机控制 TOLO 系统所必需的。
请将 TOLO App Control Box 连接到您的网络。
若要自动检测，您的 Home Assistant 实例需要与 TOLO App Control Box 处于同一网络广播域中（对于普通家庭网络通常都是如此）。
不过，您也可以手动定义 Home Assistant TOLO 集成应连接的 IP 地址。
请使用您的路由器查找 TOLO App Control Box 的 IP 地址。`}),`
`,(0,i.jsxs)(s.h2,{id:"功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能",children:"#"}),"功能"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"总体说明："}),`
TOLO 系统可以配备许多可选配件，例如`,(0,i.jsx)(s.a,{href:"#light-control",children:"灯"}),"、",(0,i.jsx)(s.a,{href:"#fan-control",children:"风扇"}),"、",(0,i.jsx)(s.a,{href:"#aroma-therapy",children:"香薰油注入器"}),"、",(0,i.jsx)(s.a,{href:"#salt-bath",children:"盐雾雾化器"}),"和",(0,i.jsx)(s.a,{href:"#sweeping-and-descaling",children:"除垢泵"}),`。
TOLO 系统不会反馈连接了哪些可选配件。因此，TOLO 集成始终会提供所有可能的实体（entity），即使由于缺少可选配件而导致某些功能不可用。`]}),`
`,(0,i.jsxs)(s.h3,{id:"桑拿运行模式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#桑拿运行模式",children:"#"}),"桑拿运行模式"]}),`
`,(0,i.jsxs)(s.p,{children:[`TOLO 集成提供了一个气候（climate）实体，用于控制 TOLO 系统的总体运行模式。
该模式可以是 `,(0,i.jsx)(s.em,{children:"Off"}),"（关闭）、",(0,i.jsx)(s.em,{children:"Heat"}),"（加热）或 ",(0,i.jsx)(s.em,{children:"Dry"}),"（干燥）。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"Off"}),"：能源被切断，水锅炉为空（或即将排空，参见",(0,i.jsx)(s.a,{href:"#sweeping-and-descaling",children:"清扫与除垢"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"Heat"}),`：这是享受桑拿或蒸汽浴的正常运行模式。
如果 `,(0,i.jsx)(s.em,{children:"Power timer"})," 设置为大于零的值，TOLO 系统将在 ",(0,i.jsx)(s.em,{children:"Power timer"}),` 设置中配置的分钟数后自动关闭。
如果 `,(0,i.jsx)(s.em,{children:"Power timer"})," 设置为零，TOLO 系统将无限期运行，直到手动关闭。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"Dry"}),`：在此模式下，除风扇外所有设备均关闭。
此模式可在关闭 TOLO 系统时使用，以降低房间湿度。
在 `,(0,i.jsx)(s.em,{children:"Fan timer"}),"（参见",(0,i.jsx)(s.a,{href:"#fan-control",children:"风扇控制"}),"）中配置的时间过后，风扇和 TOLO 系统将自动转为 ",(0,i.jsx)(s.em,{children:"Off"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"温度与湿度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温度与湿度",children:"#"}),"温度与湿度"]}),`
`,(0,i.jsx)(s.p,{children:`TOLO 系统允许设置 35\xb0C 至 60\xb0C 之间的目标温度。
TOLO 系统将持续加热并产生蒸汽，直到室温传感器达到配置的目标温度。`}),`
`,(0,i.jsx)(s.p,{children:`目标湿度可设置在 60% 至 99% 之间。
一旦达到配置的湿度，蒸汽发生器将停止产生蒸汽。
如果之后湿度低于 6%（该值由 TOLO 系统硬编码，无法通过 TOLO 集成更改），TOLO 系统将再次开始产生蒸汽。
仅当 TOLO 系统配备湿度传感器（不属于默认配置）时，此设置才会生效。
如果没有湿度传感器，蒸汽的产生将仅取决于温度。`}),`
`,(0,i.jsxs)(s.h3,{id:"灯光控制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光控制",children:"#"}),"灯光控制"]}),`
`,(0,i.jsxs)(s.p,{children:[`TOLO 系统允许您连接 RGB LED，并可通过 TOLO 集成进行控制。
TOLO 系统提供两种 LED 工作模式：`,(0,i.jsx)(s.em,{children:"manual"}),"（手动）和 ",(0,i.jsx)(s.em,{children:"automatic"}),"（自动）。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"Manual"}),"：开启后，RGB LED 将保持同一颜色，直到通过按下 ",(0,i.jsx)(s.em,{children:"Next color"})," 按钮手动更改。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"Automatic"}),"：开启后，RGB LED 将缓慢地从一种颜色渐变到另一种颜色。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"风扇控制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇控制",children:"#"}),"风扇控制"]}),`
`,(0,i.jsxs)(s.p,{children:[`TOLO 系统允许您连接一个风扇，用于在蒸汽产生关闭后降低湿度。
一旦激活，风扇将在 1 到 60 分钟之间自动关闭，具体取决于 `,(0,i.jsx)(s.em,{children:"Fan timer"})," 设置。"]}),`
`,(0,i.jsxs)(s.h3,{id:"香薰疗法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#香薰疗法",children:"#"}),"香薰疗法"]}),`
`,(0,i.jsxs)(s.p,{children:[`TOLO 系统允许您连接一个香薰油注入器，其插槽可容纳一种或两种香薰香料。
启用后，香薰泵将每 5 分钟工作一次，每次 5 秒。
遗憾的是，TOLO 系统不允许更改这些间隔。
如需更短的泵激活间隔，TOLO 手册建议手动禁用并重新启用 `,(0,i.jsx)(s.em,{children:"Aroma therapy"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"盐浴",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#盐浴",children:"#"}),"盐浴"]}),`
`,(0,i.jsxs)(s.p,{children:[`TOLO 系统允许您连接一个盐雾雾化器，用于向桑拿房或蒸汽浴室中喷入盐雾，以进行盐浴。
使用 `,(0,i.jsx)(s.em,{children:"Salt bath timer"}),"，可以将盐浴功能配置为无限期运行（将 ",(0,i.jsx)(s.em,{children:"Salt bath timer"})," 设置为 0）或在 1 到 60 分钟之间的预定义时间内运行。"]}),`
`,(0,i.jsxs)(s.h3,{id:"清扫与除垢",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#清扫与除垢",children:"#"}),"清扫与除垢"]}),`
`,(0,i.jsx)(s.p,{children:`TOLO 系统内置了清扫和除垢功能。
TOLO 集成目前不支持此功能，将在即将发布的版本中添加。`}),`
`,(0,i.jsxs)(s.h3,{id:"诊断信息",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断信息",children:"#"}),"诊断信息"]}),`
`,(0,i.jsx)(s.p,{children:"除上述控制功能外，TOLO 集成还提供以下诊断信息："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"Power timer"}),`：
TOLO 系统开启后将继续产生蒸汽的剩余时间。`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"Fan timer"}),`：
风扇开启后将继续运行的剩余时间。`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"Salt bath timer"}),`：
盐浴开启后将继续保持激活的剩余时间。`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"Tank temperature"}),`：
水箱中水的当前温度。
在 `,(0,i.jsx)(s.em,{children:"Heat"})," 模式下应接近 100°C。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"Water level"}),`：
水箱中的当前水位。
关闭时应为 0%，在 `,(0,i.jsx)(s.em,{children:"Heat"})," 模式下应为 100%。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"Water in/out valves"}),`：
指示 TOLO 系统当前是否正在进水或排水。
启动时，`,(0,i.jsx)(s.em,{children:"Water in valve"})," 应为打开状态，而 ",(0,i.jsx)(s.em,{children:"Water out valve"}),` 应为关闭状态。
在 `,(0,i.jsx)(s.em,{children:"Heat"}),` 运行期间，两个阀门通常都应处于关闭状态，只有在需要补充已消耗的水时才会短暂打开。
关闭时，`,(0,i.jsx)(s.em,{children:"Water out valve"})," 应保持打开状态。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 TOLO Sauna device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tolo",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tolo",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"TOLO Sauna"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftolo.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"功能",text:"功能",depth:2},{id:"桑拿运行模式",text:"桑拿运行模式",depth:3},{id:"温度与湿度",text:"温度与湿度",depth:3},{id:"灯光控制",text:"灯光控制",depth:3},{id:"风扇控制",text:"风扇控制",depth:3},{id:"香薰疗法",text:"香薰疗法",depth:3},{id:"盐浴",text:"盐浴",depth:3},{id:"清扫与除垢",text:"清扫与除垢",depth:3},{id:"诊断信息",text:"诊断信息",depth:3},{id:"配置",text:"配置",depth:2}],title:"TOLO Sauna",headingTitle:"TOLO Sauna",frontmatter:{title:"TOLO Sauna",ha_release:2021.12,ha_domain:"tolo",ha_integration_type:"device",ha_category:["Pools & spas"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@MatthiasLohr"],ha_platforms:["binary_sensor","button","climate","fan","light","number","select","sensor","switch"],description:"使用 Home Assistant 控制您的 TOLO 桑拿房和蒸汽浴室。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"使用 Home Assistant 控制您的 TOLO 桑拿房和蒸汽浴室。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);