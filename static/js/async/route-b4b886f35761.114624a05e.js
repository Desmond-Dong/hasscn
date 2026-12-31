"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bex"],{Aql(e,r,i){i.N(r);var s=i.r("X1"),n=i.r("l"),l=i.r("A");function h(e){let r={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"SwitchBot Bluetooth"})," 集成允许您控制 SwitchBot ",(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/",rel:"noopener noreferrer",target:"_blank",children:"设备"}),"，例如传感器、锁、窗帘、灯具、插头、扫地机器人和集线器。"]}),`
`,(0,s.jsxs)(r.h2,{id:"您可以用这个集成做什么",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#您可以用这个集成做什么",children:"#"}),"您可以用这个集成做什么"]}),`
`,(0,s.jsx)(r.p,{children:"SwitchBot 集成让您可以做很多事情，例如开关设备、更改设备模式、在 Home Assistant 仪表盘中监控传感器数据和能耗，以及手动或通过自动化控制设备配置。"}),`
`,(0,s.jsxs)(r.h2,{id:"前提条件",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,s.jsxs)(r.p,{children:["要使用此集成，需要在运行 Home Assistant 的设备上设置好可用的 ",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"}),"。此集成不需要 ",(0,s.jsx)(r.a,{href:"https://switch-bot.com/pages/switchbot-hub-mini",rel:"noopener noreferrer",target:"_blank",children:"SwitchBot Hub"}),"。"]}),`
`,(0,s.jsx)(r.p,{children:"如果您有多个相同类型的设备，则需要获取设备的 BTLE MAC 地址以区分它们。您可以通过以下步骤找到设备的地址："}),`
`,(0,s.jsxs)(r.ol,{children:[`
`,(0,s.jsx)(r.li,{children:"打开 SwitchBot 应用。"}),`
`,(0,s.jsx)(r.li,{children:"打开设备设置。"}),`
`,(0,s.jsx)(r.li,{children:"点击“设备信息”（Device Info）。"}),`
`,(0,s.jsx)(r.li,{children:"记下设备的 BTLE MAC 地址。"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"在 SwitchBot 应用中配置的设备名称不会传输到 Home Assistant。"}),`
`,(0,s.jsx)(r.p,{children:"某些 SwitchBot 设备在被 Home Assistant 控制之前需要先在应用中进行配置，例如校准窗帘的开/合限位，或将两个窗帘配对以同步移动。"}),`
`,(0,s.jsxs)(r.h3,{id:"添加模式",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加模式",children:"#"}),"添加模式"]}),`
`,(0,s.jsxs)(r.p,{children:["在通过 Bluetooth 添加 SwitchBot 设备之前，请在 Bluetooth 集成配置中确认您的 Bluetooth 适配器设置为",(0,s.jsx)(r.strong,{children:"主动（Active）"}),"还是",(0,s.jsx)(r.strong,{children:"被动（Passive）"}),"模式。"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:["要打开 Bluetooth 集成设置，请前往 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择",(0,s.jsx)(r.strong,{children:"集成"}),"，然后找到并打开 ",(0,s.jsx)(r.strong,{children:"Bluetooth"})," 集成以查看适配器模式。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"主动模式"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"设备通常会自动被发现。"}),`
`,(0,s.jsxs)(r.li,{children:[`如果设备未被自动发现：
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"对于带有物理按钮的设备，长按按钮进入配对模式。"}),`
`,(0,s.jsx)(r.li,{children:"对于没有按钮的设备，将设备断电重启以触发配对模式。"}),`
`,(0,s.jsxs)(r.li,{children:["如果仍然无法发现设备，请尝试从您的 SwitchBot 账户同步设备，方法是选择 ",(0,s.jsx)(r.strong,{children:"SwitchBot"})," 集成并登录。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"被动模式"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"设备无法通过本地 Bluetooth 扫描发现，必须通过您的 SwitchBot 账户同步。"}),`
`,(0,s.jsxs)(r.li,{children:["要从您的账户同步设备，请前往 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，打开",(0,s.jsx)(r.strong,{children:"集成"}),"，选择 ",(0,s.jsx)(r.strong,{children:"SwitchBot"}),"，选择该集成以打开登录窗口，然后登录。如果本地 Bluetooth 扫描检测到已链接到您的 SwitchBot 账户且在信号范围内的设备，您可以在登录后添加它们。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["登录时，请选择",(0,s.jsx)(r.strong,{children:"使用 SwitchBot OAuth 登录（推荐）"}),"。Home Assistant 会打开 SwitchBot 授权页面。在您授权访问后，Home Assistant 会下载设备信息以帮助发现受支持的 Bluetooth 设备。OAuth 令牌仅在设置过程中使用，不会被保存。"]}),`
`,(0,s.jsx)(r.p,{children:"如果您仍然无法添加设备，请确保设备已通电、在 Bluetooth 信号范围内，且未连接到其他应用。如有必要，请按照制造商的重置说明操作，或咨询 SwitchBot 支持。"}),`
`,(0,s.jsxs)(r.h3,{id:"添加加密的-switchbot-设备",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加加密的-switchbot-设备",children:"#"}),"添加加密的 SwitchBot 设备"]}),`
`,(0,s.jsx)(r.p,{children:"某些类型的 SwitchBot 设备为了提高安全性而进行了加密。未来将会有更多类型和型号作为加密设备加入。"}),`
`,(0,s.jsx)(r.p,{children:"加密的 SwitchBot 设备可以通过三种不同方式在 Home Assistant 中设置。您可以通过 SwitchBot OAuth 授权 Home Assistant，输入您的 SwitchBot 用户名和密码，或手动输入密钥 ID 和加密密钥。"}),`
`,(0,s.jsxs)(r.h4,{id:"switchbot-oauth推荐",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switchbot-oauth推荐",children:"#"}),"SwitchBot OAuth（推荐）"]}),`
`,(0,s.jsxs)(r.p,{children:["选择",(0,s.jsx)(r.strong,{children:"使用 SwitchBot OAuth 登录（推荐）"}),"以打开 SwitchBot 授权页面。在您授权访问后，Home Assistant 会导入设备的加密密钥。OAuth 令牌仅在设置过程中使用，不会被保存。"]}),`
`,(0,s.jsxs)(r.h4,{id:"switchbot-用户名和密码",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switchbot-用户名和密码",children:"#"}),"SwitchBot 用户名和密码"]}),`
`,(0,s.jsx)(r.p,{children:"使用此选项，您可以提供您的 SwitchBot 账户登录凭据，Home Assistant 会从您的账户导入相应的加密密钥。您的用户名和密码仅在设置过程中使用，不会被保存。"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.code,{children:"Username"})}),"：SwitchBot 账户用户名"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.code,{children:"Password"})}),"：SwitchBot 账户密码"]}),`
`]}),`
`,(0,s.jsx)(l.P,{type:"important",title:"Important",children:(0,s.jsxs)(r.p,{children:[`
使用用户名和密码登录不支持单点登录账户，例如`,(0,s.jsx)(r.strong,{children:"使用 Google 登录"}),"。对于这些账户，请使用 SwitchBot OAuth。"]})}),`
`,(0,s.jsxs)(r.h4,{id:"手动输入锁的加密密钥",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#手动输入锁的加密密钥",children:"#"}),"手动输入锁的加密密钥"]}),`
`,(0,s.jsx)(r.p,{children:"此选项适用于那些宁愿自己获取加密密钥，和/或想确切了解其账户凭据在何处以及如何被使用的用户。"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.code,{children:"Key ID"})}),"：锁的加密密钥 ID"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.code,{children:"Encryption key"})}),"：锁的加密密钥"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["有关如何获取加密密钥的说明，请参阅 ",(0,s.jsx)(r.a,{href:"https://github.com/Danielhiversen/pySwitchbot#obtaining-locks-encryption-key",rel:"noopener noreferrer",target:"_blank",children:"PySwitchbot"})," 项目中的 README。"]}),`
`,(0,s.jsxs)(r.h2,{id:"配置",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,s.jsx)(r.p,{children:"要将 SwitchBot Bluetooth device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=switchbot",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,s.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:["转到 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:[`在右下角，选择
`,(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=switchbot",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:["搜索 ",(0,s.jsx)(r.strong,{children:"SwitchBot Bluetooth"})," 并选择它。"]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"支持-home-assistant-认证设备",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持-home-assistant-认证设备",children:"#"}),"支持 Home Assistant 认证设备"]}),`
`,(0,s.jsxs)(r.p,{children:["SwitchBot 致力于确保其产品保持最新状态并可在 Home Assistant 中直接使用。以下设备已通过 Bluetooth 认证。要查看 SwitchBot Matter 认证设备列表，请访问 ",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/switchbot_matter/index.html",children:"SwitchBot Matter"})," 页面。"]}),`
`,(0,s.jsxs)(r.h2,{id:"其他受支持的设备",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他受支持的设备",children:"#"}),"其他受支持的设备"]}),`
`,(0,s.jsx)(r.p,{children:"除认证设备外，以下设备也受支持："}),`
`,(0,s.jsxs)(r.h3,{id:"插头和开关",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#插头和开关",children:"#"}),"插头和开关"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://switch-bot.com/pages/switchbot-bot",rel:"noopener noreferrer",target:"_blank",children:"Bot (WoHand)"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-plug-mini",rel:"noopener noreferrer",target:"_blank",children:"Plug Mini (WoPlug)"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-plug-mini-homekit-enabled",rel:"noopener noreferrer",target:"_blank",children:"Plug Mini（支持 HomeKit）"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-relay-switch-1",rel:"noopener noreferrer",target:"_blank",children:"Relay Switch 1"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-relay-switch-1pm",rel:"noopener noreferrer",target:"_blank",children:"Relay Switch 1PM"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-plug-mini-eu",rel:"noopener noreferrer",target:"_blank",children:"Plug Mini EU"})}),`
`,(0,s.jsx)(r.li,{children:"Plug Mini IT (W1197)"}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-relay-switch-2pm",rel:"noopener noreferrer",target:"_blank",children:"Relay Switch 2PM"})}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"窗帘",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#窗帘",children:"#"}),"窗帘"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://switch-bot.com/pages/switchbot-curtain",rel:"noopener noreferrer",target:"_blank",children:"Curtain (WoCurtain)"}),"（版本 1 和 2）"]}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://switch-bot.com/pages/switchbot-blind-tilt",rel:"noopener noreferrer",target:"_blank",children:"Blind Tilt (WoBlindTilt)"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-garage-door-opener",rel:"noopener noreferrer",target:"_blank",children:"车库门开启器"})}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"灯具",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯具",children:"#"}),"灯具"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://switch-bot.com/pages/switchbot-color-bulb",rel:"noopener noreferrer",target:"_blank",children:"Color Bulb (WoBulb)"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switchbot.jp/products/switchbot-strip-light",rel:"noopener noreferrer",target:"_blank",children:"Light Strip (WoStrip)"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switchbot.jp/products/switchbot-ceiling-light",rel:"noopener noreferrer",target:"_blank",children:"智能吸顶灯 (WoCeiling)"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-led-strip-light-3",rel:"noopener noreferrer",target:"_blank",children:"Strip Light 3"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-floor-lamp",rel:"noopener noreferrer",target:"_blank",children:"落地灯"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-rgbicww-strip-light",rel:"noopener noreferrer",target:"_blank",children:"RGBICWW 灯带"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-rgbicww-floor-lamp",rel:"noopener noreferrer",target:"_blank",children:"RGBICWW 落地灯"})}),`
`,(0,s.jsx)(r.li,{children:"RGBIC 霓虹灯带"}),`
`,(0,s.jsx)(r.li,{children:"RGBIC 霓虹线状灯带"}),`
`,(0,s.jsx)(r.li,{children:"RGBICWW 灯条"}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-permanent-outdoor-light",rel:"noopener noreferrer",target:"_blank",children:"永久户外灯"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-candle-warmer-lamp",rel:"noopener noreferrer",target:"_blank",children:"香薰加热灯"})}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"锁",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#锁",children:"#"}),"锁"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://switch-bot.com/pages/switchbot-lock",rel:"noopener noreferrer",target:"_blank",children:"Lock (WoLock)"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switchbot.jp/products/switchbot-lock-lite",rel:"noopener noreferrer",target:"_blank",children:"Lock Lite (WoLockLite)"})}),`
`,(0,s.jsx)(r.li,{children:"Lock Vision"}),`
`,(0,s.jsx)(r.li,{children:"Lock Vision Pro"}),`
`,(0,s.jsx)(r.li,{children:"Lock Pro Wifi"}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"加湿器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加湿器",children:"#"}),"加湿器"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switchbot.jp/products/switchbot-smart-humidifier",rel:"noopener noreferrer",target:"_blank",children:"加湿器 (WoHumi)"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-evaporative-humidifier-auto-refill",rel:"noopener noreferrer",target:"_blank",children:"蒸发式加湿器"})}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"传感器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://switch-bot.com/pages/switchbot-meter-plus",rel:"noopener noreferrer",target:"_blank",children:"Meter Plus (WoSensorTH)"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://switch-bot.com/pages/switchbot-motion-sensor",rel:"noopener noreferrer",target:"_blank",children:"人体存在传感器 (WoPresence)"})}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-remote",rel:"noopener noreferrer",target:"_blank",children:"遥控器 (WoRemote)"}),"（目前仅支持电池电量监控）"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-home-climate-panel",rel:"noopener noreferrer",target:"_blank",children:"气候面板"}),"（目前仅支持获取传感器数据，尚不支持设备控制）"]}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-presence-sensor",rel:"noopener noreferrer",target:"_blank",children:"人体存在传感器"})}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-outdoor-weather-station",rel:"noopener noreferrer",target:"_blank",children:"气象站"}),"（目前仅支持获取传感器数据）"]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"集线器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集线器",children:"#"}),"集线器"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://switch-bot.com/pages/switchbot-hub-2",rel:"noopener noreferrer",target:"_blank",children:"Hub 2 (WoHub2)"}),"（目前仅支持获取传感器数据，尚不支持设备控制）"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-hub-mini-matter-enabled",rel:"noopener noreferrer",target:"_blank",children:"Hub Mini Matter Enabled"}),"（目前仅支持获取传感器数据，尚不支持设备控制）"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-hub-3",rel:"noopener noreferrer",target:"_blank",children:"Hub 3 (WoHub3)"}),"（目前仅支持获取传感器数据，尚不支持设备控制）"]}),`
`,(0,s.jsx)(r.li,{children:"Hub 4 (W1213)，仅支持传感器数据"}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"风扇",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇",children:"#"}),"风扇"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-battery-circulator-fan",rel:"noopener noreferrer",target:"_blank",children:"循环风扇"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-battery-circulator-fan-2-pro",rel:"noopener noreferrer",target:"_blank",children:"循环风扇 Pro"})}),`
`,(0,s.jsx)(r.li,{children:"落地扇 (FAN2)"}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"扫地机器人",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#扫地机器人",children:"#"}),"扫地机器人"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-mini-robot-vacuum-k10",rel:"noopener noreferrer",target:"_blank",children:"K10+"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-mini-robot-vacuum-k10-pro",rel:"noopener noreferrer",target:"_blank",children:"K10+ Pro"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-k10-pro-combo",rel:"noopener noreferrer",target:"_blank",children:"K10+ Pro Combo"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-robot-vacuum-k11",rel:"noopener noreferrer",target:"_blank",children:"K11+"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner-k20-pro",rel:"noopener noreferrer",target:"_blank",children:"K20"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-floor-cleaning-robot-s10",rel:"noopener noreferrer",target:"_blank",children:"S10"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-floor-cleaning-robot-s20",rel:"noopener noreferrer",target:"_blank",children:"S20"})}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"温控",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温控",children:"#"}),"温控"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-smart-radiator-thermostat",rel:"noopener noreferrer",target:"_blank",children:"智能暖气恒温阀"})}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"按钮",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-ai-art-frame",rel:"noopener noreferrer",target:"_blank",children:"艺术相框"})}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"keypad-vision-系列",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#keypad-vision-系列",children:"#"}),"Keypad Vision 系列"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-keypad-vision",rel:"noopener noreferrer",target:"_blank",children:"Keypad Vision"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://www.switch-bot.com/products/switchbot-keypad-vision-pro",rel:"noopener noreferrer",target:"_blank",children:"Keypad Vision Pro"})}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"支持的功能",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,s.jsxs)(r.h3,{id:"通用",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通用",children:"#"}),"通用"]}),`
`,(0,s.jsxs)(r.h4,{id:"选项",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"Retry count"}),"：向 SwitchBot 设备发送命令的重试次数。"]}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"属性",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性",children:"#"}),"属性"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"last_run_success"}),"：如果发送到 SwitchBot 的最后一个操作成功，则返回 ",(0,s.jsx)(r.code,{children:"true"}),"。当 Bluetooth 连接不稳定时，此属性对于错误捕获很有用。如果为 ",(0,s.jsx)(r.code,{children:"false"}),"，请查看 ",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/logger/index.html#viewing-logs",children:"Home Assistant 日志"}),"以获取具体的错误信息。"]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"插头和开关-1",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#插头和开关-1",children:"#"}),"插头和开关"]}),`
`,(0,s.jsx)(r.p,{children:"会为 Bot、Plug Mini 和 Relay Switch 添加开关实体。"}),`
`,(0,s.jsxs)(r.h4,{id:"bot",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bot",children:"#"}),"Bot"]}),`
`,(0,s.jsx)(r.p,{children:"密码保护：您可以在 SwitchBot 应用中设置设备密码，以防止附近的人控制您的设备。设置密码后，您需要输入正确的密码才能将其添加到集成中。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"开启或关闭"}),`
`,(0,s.jsx)(r.li,{children:"按压"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"属性："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"Switch mode"}),"：指定设备的模式。如果为 ",(0,s.jsx)(r.code,{children:"true"}),"，则设备处于拨动开关的拉/收模式，否则设备处于瞬时开关模式。"]}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"plug-mini",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#plug-mini",children:"#"}),"Plug Mini"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"开启或关闭"}),`
`,(0,s.jsx)(r.li,{children:"获取功耗读数"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"plug-mini-eu-和-it",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#plug-mini-eu-和-it",children:"#"}),"Plug Mini EU 和 IT"]}),`
`,(0,s.jsx)(r.p,{children:"这是一个加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"开启或关闭"}),`
`,(0,s.jsx)(r.li,{children:"获取功率"}),`
`,(0,s.jsx)(r.li,{children:"获取电压"}),`
`,(0,s.jsx)(r.li,{children:"获取电流"}),`
`,(0,s.jsx)(r.li,{children:"获取用电量"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"relay-switch-1",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#relay-switch-1",children:"#"}),"Relay Switch 1"]}),`
`,(0,s.jsx)(r.p,{children:"这是一个加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"开启或关闭"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"relay-switch-1pm",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#relay-switch-1pm",children:"#"}),"Relay Switch 1PM"]}),`
`,(0,s.jsx)(r.p,{children:"这是一个加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"开启或关闭"}),`
`,(0,s.jsx)(r.li,{children:"获取功率"}),`
`,(0,s.jsx)(r.li,{children:"获取电压"}),`
`,(0,s.jsx)(r.li,{children:"获取电流"}),`
`,(0,s.jsx)(r.li,{children:"获取用电量"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"relay-switch-2pm",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#relay-switch-2pm",children:"#"}),"Relay Switch 2PM"]}),`
`,(0,s.jsx)(r.p,{children:"这是一个加密设备，它有两个开关通道，您可以独立设置它们。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"开启或关闭"}),`
`,(0,s.jsx)(r.li,{children:"获取功率"}),`
`,(0,s.jsx)(r.li,{children:"获取电压"}),`
`,(0,s.jsx)(r.li,{children:"获取电流"}),`
`,(0,s.jsx)(r.li,{children:"获取用电量"}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"窗帘-1",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#窗帘-1",children:"#"}),"窗帘"]}),`
`,(0,s.jsx)(r.p,{children:"会为 Curtain、Curtain 3、Blind Tilt、Roller Shade 和车库门开启器添加卷帘实体。"}),`
`,(0,s.jsxs)(r.h4,{id:"curtain",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#curtain",children:"#"}),"Curtain"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开/关闭/暂停"}),`
`,(0,s.jsx)(r.li,{children:"设置位置"}),`
`,(0,s.jsx)(r.li,{children:"获取位置"}),`
`,(0,s.jsx)(r.li,{children:"获取光照强度"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`,(0,s.jsx)(r.li,{children:"获取校准状态"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"curtain-3",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#curtain-3",children:"#"}),"Curtain 3"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开/关闭/暂停"}),`
`,(0,s.jsx)(r.li,{children:"设置位置"}),`
`,(0,s.jsx)(r.li,{children:"获取位置"}),`
`,(0,s.jsx)(r.li,{children:"获取光照强度"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`,(0,s.jsx)(r.li,{children:"获取校准状态"}),`
`,(0,s.jsx)(r.li,{children:"设置窗帘移动速度"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"窗帘移动速度通过设备选项进行配置。窗帘移动速度主要为 Curtain 3 型号设计。较旧的 Curtain 型号可能会忽略此设置。"}),`
`,(0,s.jsxs)(r.ol,{children:[`
`,(0,s.jsxs)(r.li,{children:["要设置",(0,s.jsx)(r.strong,{children:"窗帘移动速度"}),"，请前往 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,s.jsx)(r.li,{children:"找到 SwitchBot 集成，并选择您要配置的窗帘设备。"}),`
`,(0,s.jsxs)(r.li,{children:["为该设备选择",(0,s.jsx)(r.strong,{children:"配置"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["在",(0,s.jsx)(r.strong,{children:"选项"}),"对话框中，将",(0,s.jsx)(r.strong,{children:"窗帘移动速度"}),"设置为 0-255 之间的数字。默认值为 255。"]}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"blind-tilt",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#blind-tilt",children:"#"}),"Blind Tilt"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"向上关闭/向下关闭/暂停"}),`
`,(0,s.jsx)(r.li,{children:"设置位置"}),`
`,(0,s.jsx)(r.li,{children:"获取位置"}),`
`,(0,s.jsx)(r.li,{children:"获取光照强度"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`,(0,s.jsx)(r.li,{children:"获取校准状态"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"百叶窗倾斜以卷帘实体的形式呈现，仅可控制倾斜位置："}),`





















`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"倾斜位置"}),(0,s.jsx)(r.th,{children:"百叶窗状态"})]})}),(0,s.jsxs)(r.tbody,{children:[(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"100%"}),(0,s.jsx)(r.td,{children:"向上关闭"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"50%"}),(0,s.jsx)(r.td,{children:"完全打开"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"0%"}),(0,s.jsx)(r.td,{children:"向下关闭"})]})]})]}),`
`,(0,s.jsx)(r.p,{children:"关闭按钮会将百叶窗关闭到最近的关闭位置（0% 或 100%），如果百叶窗完全打开，则默认向下关闭。由于 Home Assistant 认为 100% 是打开状态，默认卡片会在倾斜位置为 100% 时禁用打开按钮，但该动作仍然有效，会将百叶窗打开到 50%。"}),`
`,(0,s.jsxs)(r.h5,{id:"简单卷帘模板实体",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#简单卷帘模板实体",children:"#"}),"简单卷帘模板实体"]}),`
`,(0,s.jsxs)(r.p,{children:["某些集成可能会将您的 SwitchBot Blind Tilt 暴露给其他期望 100% 为打开、0% 为完全关闭的动作。使用",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/template/index.html#cover",children:"卷帘模板"}),"，可以创建一个代理实体，它在 100% 时为打开、在 0% 时为关闭。此模板实体仅限于向一个方向关闭。"]}),`
`,(0,s.jsxs)(r.p,{children:["在此示例中，请将 ",(0,s.jsx)(r.code,{children:"cover.example_blinds"})," 替换为您的 Blind Tilt 的实体 ID。"]}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,s.jsxs)(r.code,{children:[(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"cover"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Example blinds (simple down)"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        device_class"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" blind"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        availability"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ has_value('cover.example_blinds') }}\""})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        open_cover"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.set_cover_tilt_position"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"            target"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.example_blinds"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"            data"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"              tilt_position"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:" 50"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        close_cover"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.set_cover_tilt_position"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"            target"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.example_blinds"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"            data"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"              tilt_position"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"        # 0% and 100% tilt are both closed, 50% tilt is fully open"})}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        position"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"          {% set tilt = state_attr('cover.example_blinds',"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"                                   'current_tilt_position') | int(0) %}"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ 100 - (tilt - 50) | abs * 2 }}"})}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        set_cover_position"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.set_cover_tilt_position"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"            target"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.example_blinds"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"            data"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"              tilt_position"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ position / 2 }}"'})]})]})})}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"position"})," 模板将两个关闭的倾斜位置都显示为关闭，因此模板卷帘保持在 0% 到 100% 之间。",(0,s.jsx)(r.code,{children:"set_cover_position"})," 中的 ",(0,s.jsx)(r.code,{children:"position"})," 变量仅在 Home Assistant 设置模板卷帘的位置时才存在。如果您在模板编辑器中测试此模板，它会显示 ",(0,s.jsx)(r.code,{children:"position"})," 未定义的错误。这是正常现象。"]}),`
`,(0,s.jsxs)(r.h4,{id:"roller-shade",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#roller-shade",children:"#"}),"Roller Shade"]}),`
`,(0,s.jsx)(r.p,{children:"Roller Shade 以卷帘实体的形式呈现，仅可控制位置："}),`

















`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"位置"}),(0,s.jsx)(r.th,{children:"Roller Shade 状态"})]})}),(0,s.jsxs)(r.tbody,{children:[(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"<=20%"}),(0,s.jsx)(r.td,{children:"打开"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:">20%"}),(0,s.jsx)(r.td,{children:"关闭"})]})]})]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开/关闭/暂停"}),`
`,(0,s.jsx)(r.li,{children:"设置位置"}),`
`,(0,s.jsx)(r.li,{children:"获取位置"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`,(0,s.jsx)(r.li,{children:"选择电机速度"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"Roller Shade 支持两种电机速度，可在每次打开、关闭或移动到某个位置时进行选择："}),`

















`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"速度"}),(0,s.jsx)(r.th,{children:"描述"})]})}),(0,s.jsxs)(r.tbody,{children:[(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"performance"})}),(0,s.jsx)(r.td,{children:"以全速移动卷帘。这是默认值。"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"quiet"})}),(0,s.jsx)(r.td,{children:"降低电机噪音，但移动速度较慢。"})]})]})]}),`
`,(0,s.jsxs)(r.p,{children:["要使用默认值以外的速度，请在",(0,s.jsx)(r.a,{href:"/home-assistant/actions/cover.open_cover/index.html",children:"打开卷帘"}),"、",(0,s.jsx)(r.a,{href:"/home-assistant/actions/cover.close_cover/index.html",children:"关闭卷帘"}),"或",(0,s.jsx)(r.a,{href:"/home-assistant/actions/cover.set_cover_position/index.html",children:"设置卷帘位置"}),"动作上设置",(0,s.jsx)(r.strong,{children:"速度"}),"选项："]}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,s.jsxs)(r.code,{children:[(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.close_cover"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.roller_shade"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  speed"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" quiet"})]})]})})}),`
`,(0,s.jsxs)(r.h4,{id:"车库门开启器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车库门开启器",children:"#"}),"车库门开启器"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开/关闭"}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"传感器-1",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器-1",children:"#"}),"传感器"]}),`
`,(0,s.jsx)(r.p,{children:"温度计和湿度计设备、运动传感器、门窗传感器、漏水传感器、存在传感器、遥控按钮以及空调面板会添加传感器实体。"}),`
`,(0,s.jsxs)(r.h4,{id:"meter仪表",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#meter仪表",children:"#"}),"Meter（仪表）"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"获取温度"}),`
`,(0,s.jsx)(r.li,{children:"获取湿度"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"meter-plus",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#meter-plus",children:"#"}),"Meter Plus"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"获取温度"}),`
`,(0,s.jsx)(r.li,{children:"获取湿度"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"indooroutdoor-meter室内室外仪表",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#indooroutdoor-meter室内室外仪表",children:"#"}),"Indoor/Outdoor Meter（室内/室外仪表）"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"获取温度"}),`
`,(0,s.jsx)(r.li,{children:"获取湿度"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"meter-pro",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#meter-pro",children:"#"}),"Meter Pro"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"获取温度"}),`
`,(0,s.jsx)(r.li,{children:"获取湿度"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"meter-pro-co2-monitor",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#meter-pro-co2-monitor",children:"#"}),"Meter Pro CO2 Monitor"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"获取温度"}),`
`,(0,s.jsx)(r.li,{children:"获取湿度"}),`
`,(0,s.jsx)(r.li,{children:"获取二氧化碳"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`,(0,s.jsx)(r.li,{children:"设置显示时间格式（12小时制/24小时制）"}),`
`,(0,s.jsx)(r.li,{children:"设置显示时间偏移"}),`
`,(0,s.jsx)(r.li,{children:"将设备日期和时间与 Home Assistant 同步"}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"设置显示时间偏移"}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"显示时间偏移"}),"实体会改变设备显示屏上显示的时间，而不会更改设备的内部计时。偏移量可以为负值，并且是独立应用的：例如，按下",(0,s.jsx)(r.strong,{children:"同步日期和时间"}),"按钮会将内部时钟更新为与 Home Assistant 一致，但不会更改或重置您的自定义偏移量。这使您可以在仍使用自动化来防止硬件时间漂移的同时，保持特定的时间偏移。"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"自动将设备日期和时间与 Home Assistant 同步"}),`
`,(0,s.jsxs)(r.p,{children:["该集成会在设备详情页面添加一个",(0,s.jsx)(r.strong,{children:"同步日期和时间"}),"按钮。您可以设置自己的自动化，定期触发该按钮。这有助于缓解设备上的时间漂移。以下是一个 ",(0,s.jsx)(r.code,{children:"configuration.yaml"})," 的简单示例："]}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,s.jsxs)(r.code,{children:[(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Daily SwitchBot CO2 Time Sync"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    description"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Sync date and time sync for the Meter Pro CO2 every night."'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"        # Ensures the time is in sync after a DST (summer/winter) time change."})}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        at"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "03:00:00"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" button.press"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"          # Replace with your actual entity ID"})}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" button.<your_device_name>_sync_date_and_time"})]})]})})}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"contact-sensor门窗传感器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#contact-sensor门窗传感器",children:"#"}),"Contact Sensor（门窗传感器）"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开或关闭状态"}),`
`,(0,s.jsx)(r.li,{children:"运动检测状态"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"motion-sensor运动传感器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#motion-sensor运动传感器",children:"#"}),"Motion Sensor（运动传感器）"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"运动检测状态"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"presence-sensor存在传感器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#presence-sensor存在传感器",children:"#"}),"Presence Sensor（存在传感器）"]}),`
`,(0,s.jsx)(r.p,{children:"注意：设备电池数据存储在服务数据中，而非广播中。只有在蓝牙处于活动模式时才能获取此数据。"}),`
`,(0,s.jsx)(r.p,{children:"功能"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"获取光照强度"}),`
`,(0,s.jsx)(r.li,{children:"获取电池"}),`
`,(0,s.jsx)(r.li,{children:"获取占用状态"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"water-leak-detector漏水检测器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#water-leak-detector漏水检测器",children:"#"}),"Water Leak Detector（漏水检测器）"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"漏水或干燥状态"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"remote遥控器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#remote遥控器",children:"#"}),"Remote（遥控器）"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"climate-panel空调面板",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#climate-panel空调面板",children:"#"}),"Climate Panel（空调面板）"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"获取温度"}),`
`,(0,s.jsx)(r.li,{children:"获取湿度"}),`
`,(0,s.jsx)(r.li,{children:"获取电池"}),`
`,(0,s.jsx)(r.li,{children:"运动检测状态"}),`
`,(0,s.jsx)(r.li,{children:"光照检测状态"}),`
`,(0,s.jsx)(r.li,{children:"开启按钮按下事件"}),`
`,(0,s.jsx)(r.li,{children:"关闭按钮按下事件"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"keypad-vision-pro",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#keypad-vision-pro",children:"#"}),"Keypad Vision (Pro)"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。如需测试，您可以在开发工具中单独执行该设备支持的动作。"}),`
`,(0,s.jsx)(r.p,{children:"注意：用户需要先将设备与锁绑定，门铃事件才能被触发。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"获取电池"}),`
`,(0,s.jsx)(r.li,{children:"获取防拆报警"}),`
`,(0,s.jsx)(r.li,{children:"获取门铃事件"}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["该设备支持",(0,s.jsx)(r.a,{href:"/home-assistant/actions/switchbot.add_password/index.html",children:"添加密码"}),"动作。"]}),`
`,(0,s.jsxs)(r.h3,{id:"灯光",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光",children:"#"}),"灯光"]}),`
`,(0,s.jsx)(r.p,{children:"Color Bulb、LED Strip Light 和 Ceiling Light 会添加灯光实体。"}),`
`,(0,s.jsxs)(r.h4,{id:"ceiling-light吸顶灯",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ceiling-light吸顶灯",children:"#"}),"Ceiling Light（吸顶灯）"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开或关闭"}),`
`,(0,s.jsx)(r.li,{children:"调节亮度"}),`
`,(0,s.jsx)(r.li,{children:"调节色温"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"color-bulb彩色灯泡",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#color-bulb彩色灯泡",children:"#"}),"Color Bulb（彩色灯泡）"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开或关闭"}),`
`,(0,s.jsx)(r.li,{children:"调节亮度"}),`
`,(0,s.jsx)(r.li,{children:"调节色温"}),`
`,(0,s.jsx)(r.li,{children:"调节颜色"}),`
`,(0,s.jsx)(r.li,{children:"设置效果"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"led-strip-lightled-灯带",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#led-strip-lightled-灯带",children:"#"}),"LED Strip Light（LED 灯带）"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开或关闭"}),`
`,(0,s.jsx)(r.li,{children:"调节亮度"}),`
`,(0,s.jsx)(r.li,{children:"调节颜色"}),`
`,(0,s.jsx)(r.li,{children:"设置效果"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"strip-light-3",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#strip-light-3",children:"#"}),"Strip Light 3"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开或关闭"}),`
`,(0,s.jsx)(r.li,{children:"调节亮度"}),`
`,(0,s.jsx)(r.li,{children:"调节色温"}),`
`,(0,s.jsx)(r.li,{children:"调节颜色"}),`
`,(0,s.jsx)(r.li,{children:"设置效果"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"floor-lamp落地灯",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#floor-lamp落地灯",children:"#"}),"Floor Lamp（落地灯）"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开或关闭"}),`
`,(0,s.jsx)(r.li,{children:"调节亮度"}),`
`,(0,s.jsx)(r.li,{children:"调节色温"}),`
`,(0,s.jsx)(r.li,{children:"调节颜色"}),`
`,(0,s.jsx)(r.li,{children:"设置效果"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"rgbicww-strip-light",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rgbicww-strip-light",children:"#"}),"RGBICWW Strip Light"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开或关闭"}),`
`,(0,s.jsx)(r.li,{children:"调节亮度"}),`
`,(0,s.jsx)(r.li,{children:"调节色温"}),`
`,(0,s.jsx)(r.li,{children:"调节颜色"}),`
`,(0,s.jsx)(r.li,{children:"设置效果"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"rgbicww-floor-lamp",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rgbicww-floor-lamp",children:"#"}),"RGBICWW Floor Lamp"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开或关闭"}),`
`,(0,s.jsx)(r.li,{children:"调节亮度"}),`
`,(0,s.jsx)(r.li,{children:"调节色温"}),`
`,(0,s.jsx)(r.li,{children:"调节颜色"}),`
`,(0,s.jsx)(r.li,{children:"设置效果"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"rgbic-neon-rope-light-和-rgbic-neon-wire-rope-light",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rgbic-neon-rope-light-和-rgbic-neon-wire-rope-light",children:"#"}),"RGBIC Neon Rope Light 和 RGBIC Neon Wire Rope Light"]}),`
`,(0,s.jsxs)(r.p,{children:["这些是加密设备。要设置它们，请按照",(0,s.jsx)(r.a,{href:"#adding-encrypted-switchbot-devices",children:"添加加密的 SwitchBot 设备"}),"操作。"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开或关闭"}),`
`,(0,s.jsx)(r.li,{children:"调节亮度"}),`
`,(0,s.jsx)(r.li,{children:"调节颜色"}),`
`,(0,s.jsx)(r.li,{children:"设置效果"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"rgbicww-light-bars",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rgbicww-light-bars",children:"#"}),"RGBICWW Light Bars"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开或关闭"}),`
`,(0,s.jsx)(r.li,{children:"调节亮度"}),`
`,(0,s.jsx)(r.li,{children:"调节色温"}),`
`,(0,s.jsx)(r.li,{children:"调节颜色"}),`
`,(0,s.jsx)(r.li,{children:"设置效果"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"permanent-outdoor-light永久户外灯",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#permanent-outdoor-light永久户外灯",children:"#"}),"Permanent Outdoor Light（永久户外灯）"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开或关闭"}),`
`,(0,s.jsx)(r.li,{children:"调节亮度"}),`
`,(0,s.jsx)(r.li,{children:"调节色温"}),`
`,(0,s.jsx)(r.li,{children:"调节颜色"}),`
`,(0,s.jsx)(r.li,{children:"设置效果"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"candle-warmer-lamp香薰蜡烛加热灯",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#candle-warmer-lamp香薰蜡烛加热灯",children:"#"}),"Candle Warmer Lamp（香薰蜡烛加热灯）"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开或关闭"}),`
`,(0,s.jsx)(r.li,{children:"调节亮度"}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"锁-1",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#锁-1",children:"#"}),"锁"]}),`
`,(0,s.jsx)(r.p,{children:"注意：该集成目前仅使用主锁状态；在双锁模式下，并非所有功能都能正常工作。"}),`
`,(0,s.jsxs)(r.h4,{id:"lock锁",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lock锁",children:"#"}),"Lock（锁）"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"上锁或解锁"}),`
`,(0,s.jsx)(r.li,{children:"打开或关闭状态"}),`
`,(0,s.jsx)(r.li,{children:"自动上锁暂停状态"}),`
`,(0,s.jsx)(r.li,{children:"校准状态"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"选项："}),`
`,(0,s.jsxs)(r.ol,{children:[`
`,(0,s.jsxs)(r.li,{children:["要启用夜间闩锁操作模式，请前往 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["在",(0,s.jsx)(r.strong,{children:"集成条目"}),"下，找到该锁并选择",(0,s.jsx)(r.strong,{children:"配置"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["在",(0,s.jsx)(r.strong,{children:"选项"}),"对话框中，配置夜间闩锁操作模式。"]}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"lock-pro-wifi",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lock-pro-wifi",children:"#"}),"Lock Pro (Wifi)"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"上锁或解锁"}),`
`,(0,s.jsx)(r.li,{children:"打开或关闭状态"}),`
`,(0,s.jsx)(r.li,{children:"自动上锁暂停状态"}),`
`,(0,s.jsx)(r.li,{children:"校准状态"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"选项："}),`
`,(0,s.jsxs)(r.ol,{children:[`
`,(0,s.jsxs)(r.li,{children:["要启用夜间闩锁操作模式，请前往 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["在",(0,s.jsx)(r.strong,{children:"集成条目"}),"下，找到该锁并选择",(0,s.jsx)(r.strong,{children:"配置"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["在",(0,s.jsx)(r.strong,{children:"选项"}),"对话框中，配置夜间闩锁操作模式。"]}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"lock-ultra",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lock-ultra",children:"#"}),"Lock Ultra"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。半锁功能仅在欧盟（EU）型号上受支持。要使用它，您需要启用夜间闩锁操作模式。请参阅下方的选项部分。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"上锁或解锁"}),`
`,(0,s.jsx)(r.li,{children:"打开或关闭状态"}),`
`,(0,s.jsx)(r.li,{children:"自动上锁暂停状态"}),`
`,(0,s.jsx)(r.li,{children:"校准状态"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`,(0,s.jsx)(r.li,{children:"半锁"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"选项："}),`
`,(0,s.jsxs)(r.ol,{children:[`
`,(0,s.jsxs)(r.li,{children:["要启用夜间闩锁操作模式，请前往 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["在",(0,s.jsx)(r.strong,{children:"集成条目"}),"下，找到该锁并选择",(0,s.jsx)(r.strong,{children:"配置"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["在",(0,s.jsx)(r.strong,{children:"选项"}),"对话框中，配置夜间闩锁操作模式。"]}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"lock-lite",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lock-lite",children:"#"}),"Lock Lite"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"上锁或解锁"}),`
`,(0,s.jsx)(r.li,{children:"校准状态"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"lock-vision",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lock-vision",children:"#"}),"Lock Vision"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"上锁或解锁"}),`
`,(0,s.jsx)(r.li,{children:"校准状态"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"选项："}),`
`,(0,s.jsxs)(r.ol,{children:[`
`,(0,s.jsxs)(r.li,{children:["要启用夜间闩锁操作模式，请前往 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["在",(0,s.jsx)(r.strong,{children:"集成条目"}),"下，找到该锁并选择",(0,s.jsx)(r.strong,{children:"配置"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["在",(0,s.jsx)(r.strong,{children:"选项"}),"对话框中，配置夜间闩锁操作模式。"]}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"lock-vision-pro",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lock-vision-pro",children:"#"}),"Lock Vision Pro"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"上锁或解锁"}),`
`,(0,s.jsx)(r.li,{children:"打开或关闭状态"}),`
`,(0,s.jsx)(r.li,{children:"自动上锁暂停状态"}),`
`,(0,s.jsx)(r.li,{children:"校准状态"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"选项："}),`
`,(0,s.jsxs)(r.ol,{children:[`
`,(0,s.jsxs)(r.li,{children:["要启用夜间闩锁操作模式，请前往 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["在",(0,s.jsx)(r.strong,{children:"集成条目"}),"下，找到该锁并选择",(0,s.jsx)(r.strong,{children:"配置"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["在",(0,s.jsx)(r.strong,{children:"选项"}),"对话框中，配置夜间闩锁操作模式。"]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"集线器hub",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集线器hub",children:"#"}),"集线器（Hub）"]}),`
`,(0,s.jsx)(r.p,{children:"部分集线器可以作为网桥使用，同时通过蓝牙连接获取传感器数据。Hub 2 通过传感器线缆显示温度和湿度。Hub Mini Matter Enabled 虽然没有数字显示屏，也可以从传感器线缆读取数据。"}),`
`,(0,s.jsxs)(r.h4,{id:"hub-2",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hub-2",children:"#"}),"Hub 2"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"获取温度"}),`
`,(0,s.jsx)(r.li,{children:"获取湿度"}),`
`,(0,s.jsx)(r.li,{children:"获取光照强度"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"hub-mini-matter-enabled",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hub-mini-matter-enabled",children:"#"}),"Hub Mini Matter Enabled"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"获取温度"}),`
`,(0,s.jsx)(r.li,{children:"获取湿度"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"hub3",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hub3",children:"#"}),"Hub3"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"获取温度"}),`
`,(0,s.jsx)(r.li,{children:"获取湿度"}),`
`,(0,s.jsx)(r.li,{children:"获取光照强度"}),`
`,(0,s.jsx)(r.li,{children:"运动检测状态"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"hub4",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hub4",children:"#"}),"Hub4"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"获取温度"}),`
`,(0,s.jsx)(r.li,{children:"获取湿度"}),`
`,(0,s.jsx)(r.li,{children:"获取光照强度（1 到 20 的等级，而非以勒克斯为单位的数值）"}),`
`,(0,s.jsx)(r.li,{children:"运动检测状态"}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"风扇-1",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇-1",children:"#"}),"风扇"]}),`
`,(0,s.jsx)(r.p,{children:"Battery Circulator Fan/Circulator Fan、Circulator Fan Pro 和 Standing Fan 会添加风扇实体。"}),`
`,(0,s.jsxs)(r.h4,{id:"battery-circulator-fancirculator-fan",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#battery-circulator-fancirculator-fan",children:"#"}),"Battery Circulator Fan/Circulator Fan"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开"}),`
`,(0,s.jsx)(r.li,{children:"关闭"}),`
`,(0,s.jsx)(r.li,{children:"设置速度"}),`
`,(0,s.jsx)(r.li,{children:"设置模式"}),`
`,(0,s.jsx)(r.li,{children:"左右摆动"}),`
`,(0,s.jsx)(r.li,{children:"获取电池电量（仅限 Battery Circulator Fan）"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"circulator-fan-pro",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#circulator-fan-pro",children:"#"}),"Circulator Fan Pro"]}),`
`,(0,s.jsxs)(r.p,{children:["这是一款加密设备。要设置它，请按照",(0,s.jsx)(r.a,{href:"#adding-encrypted-switchbot-devices",children:"添加加密的 SwitchBot 设备"}),"操作。"]}),`
`,(0,s.jsx)(r.p,{children:"Circulator Fan Pro 将风扇与内置夜灯结合在一起。它会添加以下实体："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"一个风扇，支持打开或关闭、设置速度、设置模式（包括飓风模式）以及摆动。"}),`
`,(0,s.jsx)(r.li,{children:"一个用于两档（高和低）夜灯的灯光。"}),`
`,(0,s.jsx)(r.li,{children:"一个用于垂直摆动的开关。"}),`
`,(0,s.jsx)(r.li,{children:"一个用于电池电量的传感器。"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"standing-fan落地扇",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#standing-fan落地扇",children:"#"}),"Standing Fan（落地扇）"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开或关闭"}),`
`,(0,s.jsx)(r.li,{children:"设置速度"}),`
`,(0,s.jsx)(r.li,{children:"设置模式（Normal、Natural、Sleep、Baby 或 Custom Natural）"}),`
`,(0,s.jsx)(r.li,{children:"控制水平和垂直摆动"}),`
`,(0,s.jsx)(r.li,{children:"设置水平和垂直摆动角度（30°、60° 或 90°）"}),`
`,(0,s.jsx)(r.li,{children:"设置夜灯亮度（关闭、1 级或 2 级）"}),`
`,(0,s.jsx)(r.li,{children:"查看电池电量"}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"空气净化器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空气净化器",children:"#"}),"空气净化器"]}),`
`,(0,s.jsx)(r.p,{children:"Air Purifier 和 Air Purifier Table 会添加风扇实体。"}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"滤芯使用时长"}),"诊断传感器显示设备报告的滤芯已使用的小时数。"]}),`
`,(0,s.jsxs)(r.p,{children:["更换滤芯后，使用设备页面上",(0,s.jsx)(r.strong,{children:"配置"}),"下的",(0,s.jsx)(r.strong,{children:"重置滤芯使用时长"}),"按钮来重置设备计数器。设备确认重置后，传感器将报告为零。"]}),`
`,(0,s.jsx)(r.p,{children:"空气净化器目前支持三个风速等级，您可以通过设置模式来调整。"}),`
`,(0,s.jsx)(r.p,{children:"注意：空气净化器有美版（US）和日版（JP）两种型号。当光线传感器被激活时，打开或关闭灯光会使其停用。"}),`
`,(0,s.jsxs)(r.h4,{id:"air-purifier空气净化器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-purifier空气净化器",children:"#"}),"Air Purifier（空气净化器）"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开/关闭设备"}),`
`,(0,s.jsx)(r.li,{children:"打开/关闭 LED"}),`
`,(0,s.jsx)(r.li,{children:"打开/关闭童锁"}),`
`,(0,s.jsx)(r.li,{children:"打开/关闭光线传感器"}),`
`,(0,s.jsx)(r.li,{children:"设置风扇模式"}),`
`,(0,s.jsx)(r.li,{children:"设置风扇速度"}),`
`,(0,s.jsx)(r.li,{children:"设置 LED RGB"}),`
`,(0,s.jsx)(r.li,{children:"设置 LED 亮度"}),`
`,(0,s.jsx)(r.li,{children:"获取空气质量等级"}),`
`,(0,s.jsx)(r.li,{children:"获取滤芯使用小时数"}),`
`,(0,s.jsx)(r.li,{children:"更换滤芯后重置滤芯使用时长"}),`
`,(0,s.jsx)(r.li,{children:"获取 PM2.5 数值（仅限美版）。空气中细颗粒物（PM2.5）的浓度，以 µg/m³ 为单位。"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"air-purifier-table",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-purifier-table",children:"#"}),"Air Purifier Table"]}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开/关闭设备"}),`
`,(0,s.jsx)(r.li,{children:"打开/关闭 LED"}),`
`,(0,s.jsx)(r.li,{children:"打开/关闭童锁"}),`
`,(0,s.jsx)(r.li,{children:"打开/关闭无线充电"}),`
`,(0,s.jsx)(r.li,{children:"打开/关闭光线传感器"}),`
`,(0,s.jsx)(r.li,{children:"设置风扇模式"}),`
`,(0,s.jsx)(r.li,{children:"设置风扇速度"}),`
`,(0,s.jsx)(r.li,{children:"设置 LED RGB"}),`
`,(0,s.jsx)(r.li,{children:"设置 LED 亮度"}),`
`,(0,s.jsx)(r.li,{children:"获取空气质量等级"}),`
`,(0,s.jsx)(r.li,{children:"获取滤芯使用小时数"}),`
`,(0,s.jsx)(r.li,{children:"更换滤芯后重置滤芯使用时长"}),`
`,(0,s.jsx)(r.li,{children:"获取 PM2.5 数值（仅限美版）。空气中细颗粒物（PM2.5）的浓度，以 µg/m³ 为单位。"}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"吸尘器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#吸尘器",children:"#"}),"吸尘器"]}),`
`,(0,s.jsx)(r.p,{children:"K10+、K10+ Pro、K10+ Pro Combo、K20、S10、K11+、S20 会添加吸尘器实体。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["获取状态，包括 ",(0,s.jsx)(r.code,{children:"cleaning"}),"、",(0,s.jsx)(r.code,{children:"docked"}),"、",(0,s.jsx)(r.code,{children:"idle"}),"、",(0,s.jsx)(r.code,{children:"paused"}),"、",(0,s.jsx)(r.code,{children:"returning"})," 和 ",(0,s.jsx)(r.code,{children:"error"}),"；详情请参阅已知限制"]}),`
`,(0,s.jsx)(r.li,{children:"启动"}),`
`,(0,s.jsx)(r.li,{children:"返回基站"}),`
`,(0,s.jsx)(r.li,{children:"获取电池"}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"加湿器-1",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加湿器-1",children:"#"}),"加湿器"]}),`
`,(0,s.jsx)(r.p,{children:"Humidifier 和 Evaporative Humidifier 会添加加湿器实体。"}),`
`,(0,s.jsxs)(r.h4,{id:"humidifier加湿器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#humidifier加湿器",children:"#"}),"Humidifier（加湿器）"]}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开"}),`
`,(0,s.jsx)(r.li,{children:"关闭"}),`
`,(0,s.jsx)(r.li,{children:"设置模式"}),`
`,(0,s.jsx)(r.li,{children:"设置湿度"}),`
`]}),`
`,(0,s.jsxs)(r.h4,{id:"evaporative-humidifier蒸发式加湿器",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#evaporative-humidifier蒸发式加湿器",children:"#"}),"Evaporative Humidifier（蒸发式加湿器）"]}),`
`,(0,s.jsx)(r.p,{children:`这是一款加密设备。
注意：除非绑定温湿度传感器，否则并非所有模式都可用。`}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开"}),`
`,(0,s.jsx)(r.li,{children:"关闭"}),`
`,(0,s.jsx)(r.li,{children:"设置模式"}),`
`,(0,s.jsx)(r.li,{children:"设置湿度"}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"空调",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空调",children:"#"}),"空调"]}),`
`,(0,s.jsx)(r.p,{children:"智能暖气恒温器会添加 climate 实体。"}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"打开"}),`
`,(0,s.jsx)(r.li,{children:"关闭"}),`
`,(0,s.jsx)(r.li,{children:"设置模式"}),`
`,(0,s.jsx)(r.li,{children:"设置目标温度"}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"按钮-1",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮-1",children:"#"}),"按钮"]}),`
`,(0,s.jsx)(r.p,{children:"art frame 会添加 button 实体。"}),`
`,(0,s.jsx)(r.p,{children:"这是一款加密设备。"}),`
`,(0,s.jsx)(r.p,{children:"注意：用户需要先在应用中预设图片。"}),`
`,(0,s.jsx)(r.p,{children:"功能："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"下一张图片"}),`
`,(0,s.jsx)(r.li,{children:"上一张图片"}),`
`,(0,s.jsx)(r.li,{children:"随机图片"}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"动作列表",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,s.jsxs)(r.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,s.jsx)(r.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,s.jsxs)(r.h2,{id:"数据更新",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,s.jsxs)(r.p,{children:["SwitchBot 设备使用",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/blog/2016-02-12-classifying-the-internet-of-things/#classifiers",rel:"noopener noreferrer",target:"_blank",children:"本地推送"}),`策略来保持实时状态更新。当设备检测到状态变化时，它们会主动将更新推送到 Home Assistant 以实现即时同步。对于用户通过 Home Assistant 发起的操作（例如打开/关闭设备），该集成会额外执行一次主动状态获取，以确保新状态得到即时确认。
该集成在本地连接设备，无需经由 SwitchBot 云端。`]}),`
`,(0,s.jsxs)(r.h2,{id:"已知限制",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,s.jsxs)(r.h3,{id:"连接时间较慢",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接时间较慢",children:"#"}),"连接时间较慢"]}),`
`,(0,s.jsxs)(r.p,{children:["将设备移近一些，或者更换为速度更快的蓝牙适配器。更多信息请参阅",(0,s.jsx)(r.a,{href:"/home-assistant/connectivity/bluetooth/index.html#improving-connection-times",children:"改善连接时间"}),"。"]}),`
`,(0,s.jsxs)(r.h3,{id:"设备名称未同步",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备名称未同步",children:"#"}),"设备名称未同步"]}),`
`,(0,s.jsx)(r.p,{children:"在 SwitchBot 应用中配置的设备名称不会传输到 Home Assistant。"}),`
`,(0,s.jsxs)(r.h3,{id:"电池电量",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池电量",children:"#"}),"电池电量"]}),`
`,(0,s.jsxs)(r.p,{children:["由于固件限制，",(0,s.jsx)(r.strong,{children:"Lock"})," 和 ",(0,s.jsx)(r.strong,{children:"Lock Lite"})," 等早期型号以粗略的范围而非精确值报告电池电量："]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"< 10 %  → 10"}),`
`,(0,s.jsx)(r.li,{children:"10 % – 20 % → 20"}),`
`,(0,s.jsx)(r.li,{children:"20 % – 60 % → 60"}),`
`,(0,s.jsx)(r.li,{children:"≥ 60 % → 100"}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["精确定义请参阅 ",(0,s.jsx)(r.a,{href:"https://github.com/OpenWonderLabs/SwitchBotAPI",rel:"noopener noreferrer",target:"_blank",children:"OpenAPI 文档"}),"的最新版本。"]}),`
`,(0,s.jsxs)(r.h3,{id:"锁状态",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#锁状态",children:"#"}),"锁状态"]}),`
`,(0,s.jsx)(r.p,{children:"该集成目前仅使用主锁状态；在双锁模式下，并非所有功能都能正常工作。"}),`
`,(0,s.jsxs)(r.h3,{id:"吸尘器状态",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#吸尘器状态",children:"#"}),"吸尘器状态"]}),`
`,(0,s.jsxs)(r.p,{children:["对于扫地机器人 K10+ 和 K10+ Pro，由于固件实现的原因，它仅返回 ",(0,s.jsx)(r.code,{children:"cleaning"})," 和 ",(0,s.jsx)(r.code,{children:"docked"})," 这两种状态。"]}),`
`,(0,s.jsxs)(r.h2,{id:"故障排除",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,s.jsxs)(r.p,{children:["一旦 ",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"})," 集成启用并正常工作，SwitchBot 集成将自动发现设备。"]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"无法加载配置流程"}),`
`,(0,s.jsx)(r.p,{children:"可能是自定义集成冲突，使用了不同版本的 PySwitchbot；请尝试卸载该自定义集成。"}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"未找到未配置的设备"}),`
`,(0,s.jsx)(r.p,{children:"请确保您的设备已通电并在有效范围内。"}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"示例",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,s.jsxs)(r.h3,{id:"自动化创意",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化创意",children:"#"}),"自动化创意"]}),`
`,(0,s.jsx)(r.p,{children:"您可以使用传感器作为触发器，使用开关、窗帘和灯光作为动作，创建各种自动化。"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"当检测到运动时，打开或关闭灯光和开关。"}),`
`,(0,s.jsx)(r.li,{children:"当温度或湿度过低时，打开或关闭 Bot 来控制风扇、空调遥控器或循环扇。"}),`
`,(0,s.jsx)(r.li,{children:"当温度过高时，关闭窗帘。"}),`
`,(0,s.jsx)(r.li,{children:"当功耗过高时，关闭继电器开关。"}),`
`,(0,s.jsx)(r.li,{children:"当二氧化碳过高时，通过 Bot 或继电器开关改变 LED 灯带或 Color Bulb 的颜色，或打开循环扇。"}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"移除集成",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,s.jsx)(r.p,{children:"该集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,s.jsxs)(r.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,s.jsxs)(r.ol,{children:[`
`,(0,s.jsxs)(r.li,{children:["前往 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,s.jsxs)(r.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,s.jsx)(r.strong,{children:"删除"}),`。
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.strong,{children:"设备"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.strong,{children:"集线器"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.strong,{children:"服务"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:["要确认，请选择",(0,s.jsx)(r.strong,{children:"删除"}),`。
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:["如果 Home Assistant 要求你重启，请",(0,s.jsx)(r.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,s.jsx)(r.strong,{children:"移除"}),"或",(0,s.jsx)(r.strong,{children:"保留"}),`。
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,s.jsxs)(r.li,{children:["要稍后删除它们，请参阅",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(h,{...e})}):h(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fswitchbot.md"]={toc:[{id:"您可以用这个集成做什么",text:"您可以用这个集成做什么",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"添加模式",text:"添加模式",depth:3},{id:"添加加密的-switchbot-设备",text:"添加加密的 SwitchBot 设备",depth:3},{id:"switchbot-oauth推荐",text:"SwitchBot OAuth（推荐）",depth:4},{id:"switchbot-用户名和密码",text:"SwitchBot 用户名和密码",depth:4},{id:"手动输入锁的加密密钥",text:"手动输入锁的加密密钥",depth:4},{id:"配置",text:"配置",depth:2},{id:"支持-home-assistant-认证设备",text:"支持 Home Assistant 认证设备",depth:2},{id:"其他受支持的设备",text:"其他受支持的设备",depth:2},{id:"插头和开关",text:"插头和开关",depth:3},{id:"窗帘",text:"窗帘",depth:3},{id:"灯具",text:"灯具",depth:3},{id:"锁",text:"锁",depth:3},{id:"加湿器",text:"加湿器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"集线器",text:"集线器",depth:3},{id:"风扇",text:"风扇",depth:3},{id:"扫地机器人",text:"扫地机器人",depth:3},{id:"温控",text:"温控",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"keypad-vision-系列",text:"Keypad Vision 系列",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"通用",text:"通用",depth:3},{id:"选项",text:"选项",depth:4},{id:"属性",text:"属性",depth:4},{id:"插头和开关-1",text:"插头和开关",depth:3},{id:"bot",text:"Bot",depth:4},{id:"plug-mini",text:"Plug Mini",depth:4},{id:"plug-mini-eu-和-it",text:"Plug Mini EU 和 IT",depth:4},{id:"relay-switch-1",text:"Relay Switch 1",depth:4},{id:"relay-switch-1pm",text:"Relay Switch 1PM",depth:4},{id:"relay-switch-2pm",text:"Relay Switch 2PM",depth:4},{id:"窗帘-1",text:"窗帘",depth:3},{id:"curtain",text:"Curtain",depth:4},{id:"curtain-3",text:"Curtain 3",depth:4},{id:"blind-tilt",text:"Blind Tilt",depth:4},{id:"roller-shade",text:"Roller Shade",depth:4},{id:"车库门开启器",text:"车库门开启器",depth:4},{id:"传感器-1",text:"传感器",depth:3},{id:"meter仪表",text:"Meter（仪表）",depth:4},{id:"meter-plus",text:"Meter Plus",depth:4},{id:"indooroutdoor-meter室内室外仪表",text:"Indoor/Outdoor Meter（室内/室外仪表）",depth:4},{id:"meter-pro",text:"Meter Pro",depth:4},{id:"meter-pro-co2-monitor",text:"Meter Pro CO2 Monitor",depth:4},{id:"contact-sensor门窗传感器",text:"Contact Sensor（门窗传感器）",depth:4},{id:"motion-sensor运动传感器",text:"Motion Sensor（运动传感器）",depth:4},{id:"presence-sensor存在传感器",text:"Presence Sensor（存在传感器）",depth:4},{id:"water-leak-detector漏水检测器",text:"Water Leak Detector（漏水检测器）",depth:4},{id:"remote遥控器",text:"Remote（遥控器）",depth:4},{id:"climate-panel空调面板",text:"Climate Panel（空调面板）",depth:4},{id:"keypad-vision-pro",text:"Keypad Vision (Pro)",depth:4},{id:"灯光",text:"灯光",depth:3},{id:"ceiling-light吸顶灯",text:"Ceiling Light（吸顶灯）",depth:4},{id:"color-bulb彩色灯泡",text:"Color Bulb（彩色灯泡）",depth:4},{id:"led-strip-lightled-灯带",text:"LED Strip Light（LED 灯带）",depth:4},{id:"strip-light-3",text:"Strip Light 3",depth:4},{id:"floor-lamp落地灯",text:"Floor Lamp（落地灯）",depth:4},{id:"rgbicww-strip-light",text:"RGBICWW Strip Light",depth:4},{id:"rgbicww-floor-lamp",text:"RGBICWW Floor Lamp",depth:4},{id:"rgbic-neon-rope-light-和-rgbic-neon-wire-rope-light",text:"RGBIC Neon Rope Light 和 RGBIC Neon Wire Rope Light",depth:4},{id:"rgbicww-light-bars",text:"RGBICWW Light Bars",depth:4},{id:"permanent-outdoor-light永久户外灯",text:"Permanent Outdoor Light（永久户外灯）",depth:4},{id:"candle-warmer-lamp香薰蜡烛加热灯",text:"Candle Warmer Lamp（香薰蜡烛加热灯）",depth:4},{id:"锁-1",text:"锁",depth:3},{id:"lock锁",text:"Lock（锁）",depth:4},{id:"lock-pro-wifi",text:"Lock Pro (Wifi)",depth:4},{id:"lock-ultra",text:"Lock Ultra",depth:4},{id:"lock-lite",text:"Lock Lite",depth:4},{id:"lock-vision",text:"Lock Vision",depth:4},{id:"lock-vision-pro",text:"Lock Vision Pro",depth:4},{id:"集线器hub",text:"集线器（Hub）",depth:3},{id:"hub-2",text:"Hub 2",depth:4},{id:"hub-mini-matter-enabled",text:"Hub Mini Matter Enabled",depth:4},{id:"hub3",text:"Hub3",depth:4},{id:"hub4",text:"Hub4",depth:4},{id:"风扇-1",text:"风扇",depth:3},{id:"battery-circulator-fancirculator-fan",text:"Battery Circulator Fan/Circulator Fan",depth:4},{id:"circulator-fan-pro",text:"Circulator Fan Pro",depth:4},{id:"standing-fan落地扇",text:"Standing Fan（落地扇）",depth:4},{id:"空气净化器",text:"空气净化器",depth:3},{id:"air-purifier空气净化器",text:"Air Purifier（空气净化器）",depth:4},{id:"air-purifier-table",text:"Air Purifier Table",depth:4},{id:"吸尘器",text:"吸尘器",depth:3},{id:"加湿器-1",text:"加湿器",depth:3},{id:"humidifier加湿器",text:"Humidifier（加湿器）",depth:4},{id:"evaporative-humidifier蒸发式加湿器",text:"Evaporative Humidifier（蒸发式加湿器）",depth:4},{id:"空调",text:"空调",depth:3},{id:"按钮-1",text:"按钮",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"连接时间较慢",text:"连接时间较慢",depth:3},{id:"设备名称未同步",text:"设备名称未同步",depth:3},{id:"电池电量",text:"电池电量",depth:3},{id:"锁状态",text:"锁状态",depth:3},{id:"吸尘器状态",text:"吸尘器状态",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"示例",text:"示例",depth:2},{id:"自动化创意",text:"自动化创意",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"SwitchBot Bluetooth",headingTitle:"",frontmatter:{title:"SwitchBot Bluetooth",ha_release:.78,ha_domain:"switchbot",works_with:["bluetooth"],ha_integration_type:"device",ha_category:["Sensors","Blinds & curtains","Plugs & switches"],ha_iot_class:"Local Push",ha_quality_scale:"gold",ha_config_flow:!0,ha_codeowners:["@danielhiversen","@RenierM26","@murtas","@Eloston","@dsypniewski","@zerzhang"],ha_platforms:["binary_sensor","button","climate","cover","diagnostics","event","fan","humidifier","light","lock","number","select","sensor","switch","vacuum"],description:"有关如何设置 SwitchBot 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何设置 SwitchBot 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(r,{},{default:t})}}]);