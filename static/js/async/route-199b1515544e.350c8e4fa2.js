"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["v6d"],{HE(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"saunum",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#saunum",children:"#"}),"Saunum"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Saunum"})," 集成 可将您的 ",(0,r.jsx)(e.a,{href:"https://saunum.com/en/product/control-devices/",rel:"noopener noreferrer",target:"_blank",children:"Saunum Leil"})," 桑拿控制单元与 Home Assistant 集成。",(0,r.jsx)(e.a,{href:"https://saunum.com/",rel:"noopener noreferrer",target:"_blank",children:"Saunum"})," 是一家爱沙尼亚公司，致力于打造具有智能功能的先进桑拿加热器和控制系统。"]}),`
`,(0,r.jsx)(e.p,{children:"借助 Leil 控制单元，您可以精确控制温度、定制桑拿体验，并监控桑拿的运行状态。"}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"以下设备已知可被该集成支持："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Saunum Leil 触摸屏控制面板"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"在设置该集成之前，您需要："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"已安装 Saunum Leil 桑拿控制单元并连接到您的网络。"}),`
`,(0,r.jsxs)(e.li,{children:[`知道控制单元的 IP 地址。您可以在 Leil 触摸面板上找到：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["导航至 ",(0,r.jsx)(e.strong,{children:"Settings"})," > ",(0,r.jsx)(e.strong,{children:"Modbus Settings"})]}),`
`,(0,r.jsx)(e.li,{children:"记下显示的 IP 地址"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Saunum device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=saunum",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=saunum",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Saunum"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Host"})}),"：您的 Saunum Leil 控制单元的 IP 地址。您可以在 Leil 触摸面板的 ",(0,r.jsx)(e.strong,{children:"Settings"})," > ",(0,r.jsx)(e.strong,{children:"Modbus Settings"})," 下找到它。"]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"更改温度单位"}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 中显示的温度单位由您的 Home Assistant 系统设置控制，而不是由该集成或 Leil 触摸面板设置控制。"}),`
`,(0,r.jsx)(e.p,{children:"要在摄氏度和华氏度之间切换："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open Settings > System > General in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Unit system"}),` 下，选择以下之一：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Metric"})," 表示摄氏度（°C）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Imperial"})," 表示华氏度（°F）"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"温度实体将自动更新为您所选单位的显示方式。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"Saunum Leil 控制单元本身以摄氏度运行，即使在 Leil 触摸面板显示设置中选择了华氏度也是如此。当选择 Imperial 单位系统时，Home Assistant 会自动转换并以华氏度显示温度。温度范围为："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"摄氏度：40-100°C"}),`
`,(0,r.jsx)(e.li,{children:"华氏度：104-212°F"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"使用桑拿",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用桑拿",children:"#"}),"使用桑拿"]}),`
`,(0,r.jsxs)(e.h3,{id:"开始桑拿会话",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开始桑拿会话",children:"#"}),"开始桑拿会话"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"开启会话"}),"：将 ",(0,r.jsx)(e.strong,{children:"Sauna"})," 气候实体设置为加热模式。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"调节目标温度"}),"：使用气候实体的温度旋钮（40-100°C / 104-212°F）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"调节风扇模式"}),"（可选）：控制桑拿空气循环风扇的速度。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"会话开始后，桑拿开始加热至目标温度，并在配置的时长结束后自动关闭。在会话进行期间，您无法更改桑拿类型、桑拿时长或风扇时长设置。"}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
桑拿门打开时无法开始桑拿会话。作为安全措施，控制单元会阻止加热启动。在尝试开始加热会话之前，请先关闭桑拿门。您可以使用 `,(0,r.jsx)(e.strong,{children:"Door open"})," 二进制传感器监控门的状态。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"桑拿类型预设模式",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#桑拿类型预设模式",children:"#"}),"桑拿类型预设模式"]}),`
`,(0,r.jsx)(e.p,{children:"Saunum Leil 控制单元支持三种桑拿类型预设，可以存储不同的温度、桑拿时长和风扇时长配置。这些预设让您可以快速以不同的设置开始桑拿会话。"}),`
`,(0,r.jsx)(e.p,{children:"您可以使用气候实体的预设模式控件选择当前激活的预设。预设决定了开始桑拿会话时温度、时长和风扇设置的默认值。"}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(e.p,{children:`
预设模式（桑拿类型）只能在桑拿会话未激活时更改。`})}),`
`,(0,r.jsxs)(e.h4,{id:"自定义预设名称",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自定义预设名称",children:"#"}),"自定义预设名称"]}),`
`,(0,r.jsx)(e.p,{children:"预设名称可以在 Saunum Leil 控制单元本身上进行配置。您也可以在 Home Assistant 中自定义预设名称，以匹配您设备上配置的名称："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 中前往 Saunum 集成。"]}),`
`,(0,r.jsxs)(e.li,{children:["为您的 Saunum Leil 设备选择 ",(0,r.jsx)(e.strong,{children:"Configure"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["为三个桑拿类型预设分别输入自定义名称，以匹配您在 Leil 触摸面板上配置的名称（例如 ",(0,r.jsx)(e.strong,{children:"Finnish Sauna"}),"、",(0,r.jsx)(e.strong,{children:"Quick Session"}),"、",(0,r.jsx)(e.strong,{children:"Deep Heat"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Submit"})," 保存更改。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"自定义预设名称将立即出现在气候实体的预设模式选择器中，便于识别和选择您偏好的桑拿配置。"}),`
`,(0,r.jsxs)(e.h3,{id:"风扇模式设置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇模式设置",children:"#"}),"风扇模式设置"]}),`
`,(0,r.jsx)(e.p,{children:"桑拿加热器内置通风风扇，有助于空气循环并保持温度均匀分布。您可以在桑拿会话进行期间使用气候实体的风扇模式控件调节风扇速度："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Off"}),"（0）：风扇关闭"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Low"}),"（1）：低风扇速度"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Medium"}),"（2）：中风扇速度"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"High"}),"（3）：高风扇速度"]}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(e.p,{children:`
只有在桑拿会话激活（加热模式开启）时才能更改风扇模式。当桑拿关闭时，风扇模式设置不可用。`})}),`
`,(0,r.jsxs)(l.P,{type:"warning",title:"Warning",children:[(0,r.jsxs)(e.p,{children:[`
`,(0,r.jsx)(e.strong,{children:"火灾和烧伤危险"}),"：留在桑拿加热器上或附近易燃物品（如毛巾、衣物或清洁用品）可能被点燃并引发火灾，导致财产损失、严重伤害或死亡。高温的桑拿表面可能造成严重烧伤。"]}),(0,r.jsx)(e.p,{children:"切勿长时间让加热中的桑拿处于无人看管状态。务必确保通风良好，切勿在桑拿加热器附近或上面放置易燃物品。在开始加热会话之前，请保持桑拿区域没有可燃物品。"}),(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"远程控制安全指南"}),(0,r.jsx)(e.p,{children:"通过 Home Assistant 远程控制桑拿时："}),(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"在开始远程加热会话之前，务必确认桑拿房内无人。"}),`
`,(0,r.jsx)(e.li,{children:"确保桑拿房内或附近没有遗留易燃物品。"}),`
`,(0,r.jsx)(e.li,{children:"设置适当的会话时长，以防止长时间无人看管运行。"}),`
`,(0,r.jsx)(e.li,{children:"定期监控报警传感器，留意任何安全问题。"}),`
`,(0,r.jsx)(e.li,{children:"桑拿表面，尤其是加热器附近，可能造成严重烧伤。桑拿高温时请小心谨慎。"}),`
`]})]}),`
:::`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Saunum"})," 集成提供以下实体。"]}),(0,r.jsxs)(e.h3,{id:"climate气候",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#climate气候",children:"#"}),"Climate（气候）"]}),(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Sauna"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：桑拿的主气候控制，允许您设置目标温度并控制加热。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"功能"}),"：温度控制、HVAC 模式（关闭、加热）、风扇模式（关闭、低、中、高）、预设模式（桑拿类型选择）。"]}),`
`]}),`
`]}),`
`]}),(0,r.jsxs)(e.h3,{id:"lights灯",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lights灯",children:"#"}),"Lights（灯）"]}),(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Sauna light"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：如果灯连接到控制单元，则可控制桑拿照明。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"功能"}),"：打开或关闭桑拿灯。"]}),`
`]}),`
`]}),`
`]}),(0,r.jsxs)(e.h3,{id:"numbers数字",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#numbers数字",children:"#"}),"Numbers（数字）"]}),(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Sauna duration"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：配置桑拿会话在自动关闭之前运行的时长。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"单位"}),"：分钟"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"范围"}),"：1-720 分钟（0-12 小时）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"默认值"}),"：未设置时为 120 分钟（2 小时）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：在桑拿会话进行期间无法更改。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Fan duration"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：配置桑拿空气循环风扇在自动关闭之前运行的时长。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"单位"}),"：分钟"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"范围"}),"：1-15 分钟"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"默认值"}),"：未设置时为 15 分钟"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：在桑拿会话进行期间无法更改。"]}),`
`]}),`
`]}),`
`]}),(0,r.jsxs)(e.h3,{id:"sensors传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensors传感器",children:"#"}),"Sensors（传感器）"]}),(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Temperature"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：桑拿房内的当前温度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"单位"}),"：°C（摄氏度）或 °F（华氏度），取决于您的 Home Assistant 单位系统。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Heater elements active"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：激活的加热元件数量（0-3）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"用途"}),"：监控加热强度和功耗。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"On time"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：Leil 触摸屏控制面板自上次重启以来的累计运行时间。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"单位"}),"：秒"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：该传感器",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。如果您想跟踪使用统计信息，请在实体设置中启用它。"]}),`
`]}),`
`]}),`
`]}),(0,r.jsxs)(e.h3,{id:"binary-sensors二进制传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#binary-sensors二进制传感器",children:"#"}),"Binary sensors（二进制传感器）"]}),(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Door open"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：指示桑拿门当前是否打开。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备类别"}),"：Door"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"用途"}),"：出于安全和自动化目的监控桑拿门状态。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Door open during heating alarm"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：当加热器正在运行时打开桑拿门而触发的安全报警。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备类别"}),"：Problem"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：Diagnostic"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"用途"}),"：防止过热并确保安全运行的重要安全警报。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Door open too long alarm"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：当桑拿门长时间保持打开时触发的报警。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备类别"}),"：Problem"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：Diagnostic"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"用途"}),"：提醒您可能存在能源浪费或门被遗忘未关。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Thermal cutoff alarm"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：当因过热导致热安全切断装置启动时触发的关键安全报警。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备类别"}),"：Problem"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：Diagnostic"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"用途"}),"：需要立即关注——表示存在严重的过热情况。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Internal temperature alarm"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：当内部电子元件温度过高时触发的报警。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备类别"}),"：Problem"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：Diagnostic"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"用途"}),"：表示控制单元可能存在通风或散热问题。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Temperature sensor shorted alarm"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：指示温度传感器短路的诊断报警。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备类别"}),"：Problem"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：Diagnostic"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"用途"}),"：传感器故障，需要技术维修。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Temperature sensor disconnected alarm"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：指示温度传感器断开连接或存在断路的诊断报警。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备类别"}),"：Problem"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：Diagnostic"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"用途"}),"：传感器连接问题，需要技术维修。"]}),`
`]}),`
`]}),`
`]}),(0,r.jsx)(e.p,{children:`:::important
请定期监控报警二进制传感器。任何处于激活状态的报警传感器都表示存在潜在的安全或运行问题，应立即处理。当触发安全报警时，桑拿加热器将自动关闭。`})]}),`
`,(0,r.jsxs)(e.h2,{id:"动作列表",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,r.jsx)(e.p,{children:"使用 Saunum 集成可以创建的自动化示例。"}),`
`,(0,r.jsxs)(e.h3,{id:"桑拿就绪通知带灯光",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#桑拿就绪通知带灯光",children:"#"}),"桑拿就绪通知（带灯光）"]}),`
`,(0,r.jsx)(e.p,{children:"当达到目标温度时发送通知并打开桑拿灯。"}),`
`,`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/blueprint_import/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/blueprint_import.svg",alt:"Open Import blueprint in your Home Assistant instance."})})}),`
`,`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"YAML 配置示例"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Sauna ready notification with light"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Sends a notification and turns on the sauna light when the target"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  temperature is reached."})}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" restart"})]}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"variables"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  notification_title"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Sauna is Ready!"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  notification_message"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Your sauna has reached {target_temperature}°C. Enjoy!"'})]}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" climate.saunum_leil"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" heat"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"wait_template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% set current = state_attr('climate.saunum_leil', 'current_temperature') | float(0) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% set target = state_attr('climate.saunum_leil', 'temperature') | float(0) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {{ current >= target }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    continue_on_timeout"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_on"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.saunum_leil"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ notification_title }}"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {% set target_temperature = state_attr('climate.saunum_leil', 'temperature') | int %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {{ notification_message.replace('{target_temperature}', target_temperature | string) }}"})}),`
`,(0,r.jsx)(e.span,{className:"line"})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Saunum"})," 集成默认每 1 分钟从控制单元轮询一次数据。"]}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"该集成使用 Modbus TCP 协议与控制单元通信。请确保您的网络允许 502 端口上的通信。"}),`
`,(0,r.jsx)(e.li,{children:"当桑拿会话激活时，无法更改桑拿时长、风扇时长和桑拿类型。"}),`
`,(0,r.jsx)(e.li,{children:"该集成不提供重启功能，可以通过 Leil 触摸屏控制面板进行重启。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"无法连接到设备"}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"症状："}),"“无法连接到设备”"]}),`
`,(0,r.jsx)(e.p,{children:"在尝试设置该集成时，您收到连接失败的错误消息。"}),`
`,(0,r.jsx)(e.p,{children:"这通常意味着控制单元在您的网络上不可达，或 Modbus TCP 设置不正确。"}),`
`,(0,r.jsx)(e.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"确认控制单元已通电并连接到您的网络。"}),`
`,(0,r.jsxs)(e.li,{children:[`在 Leil 触摸面板上检查 IP 地址：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.strong,{children:"Settings"})," > ",(0,r.jsx)(e.strong,{children:"Modbus Settings"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"确认 IP 地址与您输入的一致。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`确保您的 Home Assistant 实例可以访问控制单元：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"尝试从您的 Home Assistant 主机系统 ping 该 IP 地址。"}),`
`,(0,r.jsx)(e.li,{children:"检查是否有防火墙或网络分段阻止通信。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["确认端口 ",(0,r.jsx)(e.strong,{children:"502"}),` 可访问：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"检查您的路由器和防火墙设置。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"确保没有其他设备或软件已在同一 Modbus 连接上与控制单元通信。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"实体显示为不可用"}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"症状："}),"所有实体显示为“不可用”"]}),`
`,(0,r.jsx)(e.p,{children:"设置成功后，实体已出现但显示不可用状态。"}),`
`,(0,r.jsx)(e.p,{children:"这表示该集成最初成功连接，但现在无法与控制单元通信。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"检查控制单元是否仍然通电。"}),`
`,(0,r.jsx)(e.li,{children:"验证 Home Assistant 与控制单元之间的网络连接。"}),`
`,(0,r.jsxs)(e.li,{children:[`检查控制单元的 IP 地址是否已更改（DHCP）：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"考虑在路由器中为控制单元设置静态 IP 地址。"}),`
`,(0,r.jsx)(e.li,{children:"如果 IP 地址已更改，请使用新地址移除并重新添加该集成。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"如果通信问题持续存在，请重启 Saunum Leil 控制单元。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"移除该集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除该集成",children:"#"}),"移除该集成"]}),`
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
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsaunum.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"使用桑拿",text:"使用桑拿",depth:2},{id:"开始桑拿会话",text:"开始桑拿会话",depth:3},{id:"桑拿类型预设模式",text:"桑拿类型预设模式",depth:3},{id:"自定义预设名称",text:"自定义预设名称",depth:4},{id:"风扇模式设置",text:"风扇模式设置",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"climate气候",text:"Climate（气候）",depth:3},{id:"lights灯",text:"Lights（灯）",depth:3},{id:"numbers数字",text:"Numbers（数字）",depth:3},{id:"sensors传感器",text:"Sensors（传感器）",depth:3},{id:"binary-sensors二进制传感器",text:"Binary sensors（二进制传感器）",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"示例",text:"示例",depth:2},{id:"桑拿就绪通知带灯光",text:"桑拿就绪通知（带灯光）",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除该集成",text:"移除该集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Saunum",headingTitle:"Saunum",frontmatter:{title:"Saunum",ha_release:2025.12,ha_domain:"saunum",related:[{url:"https://www.saunum.com/"},{title:"Saunum"},{url:"https://saunum.com/en/product/control-devices/"},{title:"Saunum Leil 产品页面"}],ha_integration_type:"device",ha_category:["Pools & spas","Thermostats & heating"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@mettolen"],ha_platforms:["binary_sensor","climate","diagnostics","light","number","sensor"],description:"将 Saunum 桑拿控制单元集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Saunum 桑拿控制单元集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);