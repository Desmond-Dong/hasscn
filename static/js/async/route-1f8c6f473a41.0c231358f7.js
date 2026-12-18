"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["3sh"],{Kk(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),a=i.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"opendisplay",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#opendisplay",children:"#"}),"OpenDisplay"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"OpenDisplay"})," 集成 集成让您可以通过低功耗蓝牙（Bluetooth Low Energy）在 Home Assistant 中使用 ",(0,n.jsx)(s.a,{href:"https://opendisplay.org/",rel:"noopener noreferrer",target:"_blank",children:"OpenDisplay"})," 电子墨水屏。您可以在自动化和脚本中向显示屏上传图像。"]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsxs)(s.p,{children:["任何运行 ",(0,n.jsx)(s.a,{href:"https://opendisplay.org/firmware/install/",rel:"noopener noreferrer",target:"_blank",children:"OpenDisplay 固件"})," 的设备均受支持。有关支持的开发板和显示屏的完整列表，请参阅 ",(0,n.jsx)(s.a,{href:"https://opendisplay.org/firmware/seeed_display_compatibility.html",rel:"noopener noreferrer",target:"_blank",children:"OpenDisplay 硬件兼容性页面"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"不支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"带有 40 针或 60 针连接器的显示屏（例如 10.3 英寸单色面板）因连接器不兼容而不受支持。"}),`
`,(0,n.jsx)(s.li,{children:"Shelly 蓝牙代理不支持主动的低功耗蓝牙连接，无法上传图像。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["一个支持主动连接的、可正常工作的 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth.html",children:"蓝牙"}),` 设置，例如：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"内置蓝牙适配器"}),`
`,(0,n.jsx)(s.li,{children:"固件版本为 2022.9.3 或更高版本的 ESPHome 蓝牙代理"}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.li,{children:"一台已通电且在蓝牙范围内的 OpenDisplay 设备。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 OpenDisplay device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=opendisplay",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=opendisplay",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"OpenDisplay"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["一旦 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth.html",children:"蓝牙"})," 集成处于活动状态，OpenDisplay 设备就会被自动发现。"]}),`
`,(0,n.jsxs)(s.h3,{id:"加密",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加密",children:"#"}),"加密"]}),`
`,(0,n.jsx)(s.p,{children:"OpenDisplay 设备可能要求低功耗蓝牙通信使用 AES-128 加密。如果您的设备需要加密，在首次连接尝试后，设置流程会要求您输入 32 位十六进制加密密钥。设备启动时会显示该密钥。"}),`
`,(0,n.jsx)(a.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
为避免手动输入密钥，您可以扫描设备显示屏上的二维码。打开的页面会显示加密密钥。复制该密钥，然后将其粘贴到 Home Assistant 中。`})}),`
`,(0,n.jsx)(s.p,{children:"如果您在设置设备后加密密钥发生了变化，Home Assistant 会提示您输入新密钥。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"OpenDisplay"})," 集成提供以下实体。"]}),`
`,(0,n.jsxs)(s.h3,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"连接性"}),"：报告 Home Assistant 最近是否收到来自该设备的低功耗蓝牙广播。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(s.p,{children:["配置了 ",(0,n.jsx)(s.a,{href:"https://opendisplay.org/protocol/flex-standard.html",rel:"noopener noreferrer",target:"_blank",children:"OpenDisplay Flex"})," 的设备（包括使用 OpenDisplay Toolbox 预设设置的设备）可以提供以下诊断传感器。其他 OpenDisplay 设备仅提供 ",(0,n.jsx)(s.strong,{children:"连接性"})," 二进制传感器。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"温度"}),"：设备芯片温度。",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"电池电压"}),"：所连接电池的电压。当设备使用电池或太阳能供电时可用。默认禁用。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"电池"}),"：以百分比表示的电池电量。当设备使用电池或太阳能供电时可用。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"按钮事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮事件",children:"#"}),"按钮事件"]}),`
`,(0,n.jsxs)(s.p,{children:["配置了物理输入的 ",(0,n.jsx)(s.a,{href:"https://opendisplay.org/protocol/flex-standard.html",rel:"noopener noreferrer",target:"_blank",children:"OpenDisplay Flex"})," 设备会提供 事件 实体。Home Assistant 会为每个物理按钮创建一个事件实体。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"press_start"}),"：按钮被按下。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"press_end"}),"：按钮被释放。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["要在按下按钮时启动自动化，请使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/button.pressed/index.html",children:"按钮按下"})," 触发器。"]}),`
`,(0,n.jsx)(a.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
Home Assistant 通过比较低功耗蓝牙广播来检测按钮事件，因此不需要主动的蓝牙连接。发生在两次广播之间的按下和释放操作可能无法被检测到。`})}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"opendisplay-自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#opendisplay-自动化示例",children:"#"}),"OpenDisplay 自动化示例"]}),`
`,(0,n.jsx)(s.p,{children:"您可以使用自动化在合适的时间显示信息或图像。"}),`
`,(0,n.jsx)(a.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化每天早上显示每日图像",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化每天早上显示每日图像",children:"#"}),"自动化：每天早上显示每日图像"]}),`
`,(0,n.jsx)(s.p,{children:"每天早上在显示屏上显示媒体文件夹中的图像。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),"：时间：07:00:00"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：OpenDisplay：上传图像
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备"}),"：您的 OpenDisplay 设备"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"图像"}),"：要显示的图像"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"查看 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Show the daily image on the display"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "07:00:00"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: opendisplay.upload_image"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        device_id: "a1b2c3d4e5f6"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        image:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          media_content_id: "media-source://media_source/local/daily.png"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          media_content_type: "image/png"'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化日落时显示图像",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化日落时显示图像",children:"#"}),"自动化：日落时显示图像"]}),`
`,(0,n.jsx)(s.p,{children:"在日落时更改显示屏上的图像。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),"：日落"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：OpenDisplay：上传图像
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备"}),"：您的 OpenDisplay 设备"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"图像"}),"：要显示的图像"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"查看 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Show a sunset image on the display"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: sun.sunset"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: opendisplay.upload_image"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        device_id: "a1b2c3d4e5f6"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        image:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          media_content_id: "media-source://media_source/local/sunset.png"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          media_content_type: "image/png"'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"低功耗蓝牙的覆盖范围有限。距离蓝牙适配器较远的显示屏可能传输不稳定。"}),`
`,(0,n.jsx)(s.li,{children:"开始新的图像上传会取消同一集成条目中已在进行的上传。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"未发现设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未发现设备",children:"#"}),"未发现设备"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["检查 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth.html",children:"蓝牙"})," 集成是否已设置并正常工作。然后，确认您的 OpenDisplay 设备已通电，并且在 Home Assistant 主机或 ESPHome 蓝牙代理的范围内。"]}),`
`,(0,n.jsxs)(s.h3,{id:"身份验证失败",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#身份验证失败",children:"#"}),"身份验证失败"]}),`
`,(0,n.jsxs)(s.h4,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 中存储的加密密钥与设备上的密钥不再匹配。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integration/?domain=opendisplay",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integration.svg",alt:"Open Settings > Devices & services > OpenDisplay in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(s.strong,{children:"重新进行身份验证"})," 以输入正确的密钥。"]}),`
`,(0,n.jsxs)(s.h3,{id:"图像上传因连接错误而失败",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#图像上传因连接错误而失败",children:"#"}),"图像上传因连接错误而失败"]}),`
`,(0,n.jsxs)(s.h4,{id:"描述-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"低功耗蓝牙连接在较远距离下可能会中断。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"将显示屏移近您的蓝牙适配器。如果您使用 ESPHome 蓝牙代理，请检查其 Wi-Fi 连接是否稳定。"}),`
`,(0,n.jsxs)(s.h3,{id:"图像显示为旋转或颠倒",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#图像显示为旋转或颠倒",children:"#"}),"图像显示为旋转或颠倒"]}),`
`,(0,n.jsxs)(s.h4,{id:"描述-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 在处理图像之前会自动应用 EXIF 方向信息。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["如果图像仍然旋转，请使用 ",(0,n.jsx)(s.strong,{children:"上传图像"})," 动作中的 ",(0,n.jsx)(s.strong,{children:"旋转"})," 选项进行纠正。"]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fopendisplay.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"加密",text:"加密",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"按钮事件",text:"按钮事件",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"opendisplay-自动化示例",text:"OpenDisplay 自动化示例",depth:2},{id:"自动化每天早上显示每日图像",text:"自动化：每天早上显示每日图像",depth:3},{id:"自动化日落时显示图像",text:"自动化：日落时显示图像",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"未发现设备",text:"未发现设备",depth:3},{id:"解决方法",text:"解决方法",depth:4},{id:"身份验证失败",text:"身份验证失败",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"图像上传因连接错误而失败",text:"图像上传因连接错误而失败",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"图像显示为旋转或颠倒",text:"图像显示为旋转或颠倒",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"OpenDisplay",headingTitle:"OpenDisplay",frontmatter:{title:"OpenDisplay",ha_release:2026.4,ha_domain:"opendisplay",ha_integration_type:"device",ha_category:["Boards & hardware interfaces"],ha_iot_class:"Local Push",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@g4bri3lDev"],ha_platforms:["binary_sensor","diagnostics","event","sensor"],description:"有关如何将 OpenDisplay 电子墨水屏集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 OpenDisplay 电子墨水屏集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:t})}}]);