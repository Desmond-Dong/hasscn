"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["01o"],{It(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",em:"em",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"AlarmDecoder"})," 集成 集成让拥有 DSC 或 Honeywell 报警主机的 Home Assistant 用户能够利用其报警系统及其传感器，为 Home Assistant 提供关于家庭的丰富信息。Home Assistant 与报警主机之间的连接通过 Nu Tech Software Solutions 生产的一款名为 AlarmDecoder 的设备实现。AlarmDecoder 设备提供串口、TCP/IP 套接字或 USB 接口连接到报警主机，并模拟一个报警键盘。"]}),`
`,(0,n.jsxs)(s.p,{children:["请访问 ",(0,n.jsx)(s.a,{href:"https://www.alarmdecoder.com/",rel:"noopener noreferrer",target:"_blank",children:"AlarmDecoder 网站"})," 了解有关 AlarmDecoder 设备的更多信息。"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 目前支持以下 设备 类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"#alarm-control-panel",children:"报警控制面板"}),"：报告报警状态，可用于布防/撤防系统"]}),`
`,(0,n.jsx)(s.li,{children:"传感器：模拟键盘显示屏"}),`
`,(0,n.jsx)(s.li,{children:"二进制传感器：报告防区状态"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"这是一个完全基于事件的集成。AlarmDecoder 设备发送的任何 事件 都会立即反映在 Home Assistant 中。"}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 AlarmDecoder device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=alarmdecoder",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=alarmdecoder",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"AlarmDecoder"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["系统会提示您选择一种协议（例如 ",(0,n.jsx)(s.code,{children:"socket"})," 或 ",(0,n.jsx)(s.code,{children:"serial"}),"）。根据您的选择，系统会要求您提供以下连接信息："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"socket"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"host"})," - 连接到您报警主机的 AlarmDecoder 设备的主机名或 IP 地址。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"port"})," - AlarmDecoder 可访问的端口（例如 ",(0,n.jsx)(s.code,{children:"10000"}),"）。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"serial"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"path"})," - AlarmDecoder 设备的路径（例如 ",(0,n.jsx)(s.code,{children:"/dev/ttyUSB0"}),"）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"baud rate"})," - AlarmDecoder 设备的波特率（例如 ",(0,n.jsx)(s.code,{children:"115200"}),"）。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"设置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,n.jsxs)(s.p,{children:["按照上述说明完成 AlarmDecoder 的设置后，可以在",(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"页面上的 ",(0,n.jsx)(s.em,{children:"AlarmDecoder"})," 卡片中选择_选项_来配置布防设置和防区。"]}),`
`,(0,n.jsxs)(s.h3,{id:"布防设置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#布防设置",children:"#"}),"布防设置"]}),`
`,(0,n.jsx)(s.p,{children:"AlarmDecoder 目前有 3 项布防设置（如下所示）。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Alternative Night Mode（备用夜间模式）"})," - 对于 Honeywell 系统，设置为 ",(0,n.jsx)(s.code,{children:"true"})," 可在夜间布防时启用 ",(0,n.jsx)(s.em,{children:"Night-Stay"})," 模式而非 ",(0,n.jsx)(s.em,{children:"Instant"})," 模式。对于 DSC 系统，设置为 ",(0,n.jsx)(s.code,{children:"true"})," 可在夜间布防时启用 ",(0,n.jsx)(s.em,{children:"No-Entry"})," 模式而非 ",(0,n.jsx)(s.em,{children:"Stay"})," 模式。对于这两种系统，只要此选项设置为 ",(0,n.jsx)(s.code,{children:"true"}),"，夜间布防时就需要输入密码，",(0,n.jsx)(s.strong,{children:"无论_布防需要密码_设置如何。"}),"更多信息请参阅下文的",(0,n.jsx)(s.a,{href:"#arming-key-sequences",children:"布防按键序列"}),"部分。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Auto Bypass on Arm（布防时自动旁路）"})," - （仅限 Honeywell）设置为 ",(0,n.jsx)(s.code,{children:"true"})," 可在布防前通过发送 ",(0,n.jsx)(s.code,{children:"code"})," + ",(0,n.jsx)(s.code,{children:"6#"})," 自动旁路所有打开的防区。此设置仅在布防时存在故障防区的情况下才需要密码。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Code Required for Arming（布防需要密码）"})," - 设置为 ",(0,n.jsx)(s.code,{children:"false"})," 可在无需密码的情况下布防。更多信息请参阅下文的",(0,n.jsx)(s.a,{href:"#arming-key-sequences",children:"布防按键序列"}),"部分。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"防区",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#防区",children:"#"}),"防区"]}),`
`,(0,n.jsxs)(s.p,{children:["要添加、编辑或删除防区，请前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(s.strong,{children:"AlarmDecoder"}),"，选择",(0,n.jsx)(s.strong,{children:"选项"}),"，然后选择",(0,n.jsx)(s.strong,{children:"防区"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["添加到 AlarmDecoder 的每个 zone 都会创建其对应的",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/binary_sensor/index.html",children:"二进制传感器"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"添加新防区",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加新防区",children:"#"}),"添加新防区"]}),`
`,(0,n.jsxs)(s.p,{children:["在提示时，输入您要添加的 zone 编号。选择_提交_进入下一屏幕，系统会提示您输入",(0,n.jsx)(s.a,{href:"#zone-settings",children:"防区设置"}),"。再次选择_提交_以保存。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"注意："}),"输入的防区编号将作为属性显示在所创建的二进制传感器实体上，以便日后轻松编辑防区设置。"]}),`
`,(0,n.jsxs)(s.h4,{id:"编辑现有防区",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#编辑现有防区",children:"#"}),"编辑现有防区"]}),`
`,(0,n.jsx)(s.p,{children:"在提示时，输入您要编辑的 zone 编号。选择_提交_进入下一屏幕，现有防区设置将被预填充。编辑防区设置并选择_提交_以保存更改。"}),`
`,(0,n.jsxs)(s.h4,{id:"删除现有防区",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#删除现有防区",children:"#"}),"删除现有防区"]}),`
`,(0,n.jsx)(s.p,{children:"在提示时，输入您要删除的 zone 编号。选择_提交_进入下一屏幕，现有防区设置将被预填充。清空_防区名称_字段并选择_提交_。"}),`
`,(0,n.jsxs)(s.h4,{id:"防区设置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#防区设置",children:"#"}),"防区设置"]}),`
`,(0,n.jsx)(s.p,{children:"zone 的设置说明如下："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Zone Name（防区名称）"})," - 防区的名称"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Zone Type（防区类型）"})," - 传感器类型（参见",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/binary_sensor/index.html#device-class",children:"设备类别"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"RF Serial（RF 序列号）"})," - （可选）与无线 RF 防区关联的 RF 序列号。提供此字段可让 Home Assistant 将原始传感器数据关联到指定防区，从而直接监控状态、电池和监管状态。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"RF Loop（RF 回路）"})," - （可选）与 RF 防区关联的回路编号（1、2、3 或 4）。提供此字段可让 Home Assistant 除了从主机显示屏读取开/闭状态外，还能从原始传感器数据中读取开/闭状态，这意味着在报警布防时，它可以正确显示被旁路的 RF 防区为打开或关闭。（这是下文 relayaddr/relaychan 针对 RF 防区的替代方案。）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Relay Address（继电器地址）"})," - （可选）要与该防区关联的继电器或防区扩展板的地址（例如：12、13、14 或 15）。通常用于主机不会发送被旁路防区（如在家布防状态下的移动探测器）的情况，Vista 20P 就是一个例子。AlarmDecoder 可以模拟一块防区扩展板，并且可以将主机编程为向该虚拟扩展板推送防区事件。这样就可以使用被旁路防区的二进制传感器。一个例子是在系统布防且移动探测器被旁路的情况下，夜间使用被旁路的移动探测器实现基于移动的自动灯光。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Relay Channel（继电器通道）"})," - （可选）要与该防区关联的继电器或防区扩展板的通道（例如：继电器扩展板为 1、2、3 或 4，防区扩展板为 1 - 8）"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"报警控制面板",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报警控制面板",children:"#"}),"报警控制面板"]}),`
`,(0,n.jsx)(s.p,{children:"报警面板上有多个可用属性，可为您提供有关报警的更多信息。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"ac_power"}),"：如果您的系统有交流电源供电，则设置为 ",(0,n.jsx)(s.code,{children:"true"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"alarm_event_occurred"}),"：如果您的系统最近被触发，则设置为 ",(0,n.jsx)(s.code,{children:"true"}),"。当 ",(0,n.jsx)(s.code,{children:"alarm_event_occurred"})," 为 ",(0,n.jsx)(s.code,{children:"true"})," 时，必须先输入密码 + 1（或调用 ",(0,n.jsx)(s.code,{children:"alarm_control_panel.alarm_disarm"})," 动作）清除该状态，然后才能尝试布防报警。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"backlight_on"}),"：如果键盘背光已开启，则设置为 ",(0,n.jsx)(s.code,{children:"true"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"battery_low"}),"：如果系统的备用电池电量低，则设置为 ",(0,n.jsx)(s.code,{children:"true"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"check_zone"}),"：如果系统检测到某个防区存在问题，则设置为 ",(0,n.jsx)(s.code,{children:"true"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"chime"}),"：如果系统的门铃提示音已激活，则设置为 ",(0,n.jsx)(s.code,{children:"true"}),"。激活后，只要在报警撤防状态下门或窗被触发，系统就会发出蜂鸣声。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"entry_delay_off"}),'：如果您的系统处于"Instant"（即时）模式，则设置为 ',(0,n.jsx)(s.code,{children:"true"}),"，这意味着任何触发都会立即响起警报。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"programming_mode"}),"：如果您的系统处于编程模式，则设置为 ",(0,n.jsx)(s.code,{children:"true"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"ready"}),"：如果您的系统已准备好布防，则设置为 ",(0,n.jsx)(s.code,{children:"true"}),"。任何故障（包括移动传感器）都会使该值变为 ",(0,n.jsx)(s.code,{children:"false"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"zone_bypassed"}),"：如果您的系统当前正在旁路某个防区，则设置为 ",(0,n.jsx)(s.code,{children:"true"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"code_arm_required"}),"：设置为在 AlarmDecoder 选项中指定的值。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["除此之外，",(0,n.jsx)(s.strong,{children:"AlarmDecoder"})," 集成 集成还支持标准的报警控制面板动作来控制您的报警：离家布防、在家布防、夜间布防和撤防。"]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
`,(0,n.jsx)(s.code,{children:"alarm_arm_custom_bypass"})," 和 ",(0,n.jsx)(s.code,{children:"alarm_trigger"})," 虽然在 Home Assistant 的动作列表中可用，但目前尚未在 AlarmDecoder 平台中实现。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsxs)(s.h3,{id:"门铃提示音状态与控制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#门铃提示音状态与控制",children:"#"}),"门铃提示音状态与控制"]}),`
`,(0,n.jsx)(s.p,{children:"结合可用的 动作 和属性，您可以创建开关模板。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"switch"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Chime"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        unique_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alarm_chime"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ is_state_attr('alarm_control_panel.alarm_panel', 'chime', true) }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        turn_on"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alarm_control_panel.alarm_panel"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            attribute"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" chime"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alarmdecoder.alarm_toggle_chime"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alarm_control_panel.alarm_panel"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              code"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" !secret"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alarm_code"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        turn_off"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alarm_control_panel.alarm_panel"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            attribute"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" chime"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alarmdecoder.alarm_toggle_chime"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alarm_control_panel.alarm_panel"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              code"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" !secret"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alarm_code"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        icon"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ 'mdi:bell-ring'"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"             if is_state_attr('alarm_control_panel.alarm_panel', 'chime', true)"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"             else 'mdi:bell-off' }}"})})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"布防按键序列",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#布防按键序列",children:"#"}),"布防按键序列"]}),`
`,(0,n.jsxs)(s.p,{children:["下表显示了针对不同主机品牌和配置设置组合进行布防所使用的按键序列。它们取自 ",(0,n.jsx)(s.a,{href:"https://pypi.org/project/adext/",rel:"noopener noreferrer",target:"_blank",children:"adext"})," PyPI 软件包。"]}),`
`,(0,n.jsxs)(s.h3,{id:"honeywell",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#honeywell",children:"#"}),"Honeywell"]}),`
`,(0,n.jsxs)(s.h4,{id:"code_arm_required--true默认",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#code_arm_required--true默认",children:"#"}),"code_arm_required = true（默认）"]}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"模式"}),(0,n.jsx)(s.th,{children:"按键序列"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"alarm_arm_home"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"code"})," + ",(0,n.jsx)(s.code,{children:"3"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"alarm_arm_away"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"code"})," + ",(0,n.jsx)(s.code,{children:"2"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"alarm_arm_night"})," (",(0,n.jsx)(s.code,{children:"alt_night_mode"})," = ",(0,n.jsx)(s.code,{children:"false"}),"，默认)"]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"code"})," + ",(0,n.jsx)(s.code,{children:"7"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"alarm_arm_night"})," (",(0,n.jsx)(s.code,{children:"alt_night_mode"})," = ",(0,n.jsx)(s.code,{children:"true"}),")"]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"code"})," + ",(0,n.jsx)(s.code,{children:"33"})]})]})]})]}),`
`,(0,n.jsxs)(s.h4,{id:"code_arm_required--false",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#code_arm_required--false",children:"#"}),"code_arm_required = false"]}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"模式"}),(0,n.jsx)(s.th,{children:"按键序列"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"alarm_arm_home"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"#3"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"alarm_arm_away"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"#2"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"alarm_arm_night"})," (",(0,n.jsx)(s.code,{children:"alt_night_mode"})," = ",(0,n.jsx)(s.code,{children:"false"}),"，默认)"]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"#7"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"alarm_arm_night"})," (",(0,n.jsx)(s.code,{children:"alt_night_mode"})," = ",(0,n.jsx)(s.code,{children:"true"}),")"]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"code"})," + ",(0,n.jsx)(s.code,{children:"33"})]})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"dsc",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dsc",children:"#"}),"DSC"]}),`
`,(0,n.jsxs)(s.h4,{id:"code_arm_required--true默认-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#code_arm_required--true默认-1",children:"#"}),"code_arm_required = true（默认）"]}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"模式"}),(0,n.jsx)(s.th,{children:"按键序列"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"alarm_arm_home"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"code"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"alarm_arm_away"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"code"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"alarm_arm_night"})," (",(0,n.jsx)(s.code,{children:"alt_night_mode"})," = ",(0,n.jsx)(s.code,{children:"false"}),"，默认)"]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"code"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"alarm_arm_night"})," (",(0,n.jsx)(s.code,{children:"alt_night_mode"})," = ",(0,n.jsx)(s.code,{children:"true"}),")"]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"*9"})," + ",(0,n.jsx)(s.code,{children:"code"})]})]})]})]}),`
`,(0,n.jsxs)(s.h4,{id:"code_arm_required--false-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#code_arm_required--false-1",children:"#"}),"code_arm_required = false"]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
下文中的 `,(0,n.jsx)(s.code,{children:"chr(4)"})," 和 ",(0,n.jsx)(s.code,{children:"chr(5)"})," 序列分别等同于按下键盘上的 ",(0,n.jsx)(s.em,{children:"Stay"}),"（在家）和 ",(0,n.jsx)(s.em,{children:"Away"}),"（离家）按键（如 ",(0,n.jsx)(s.a,{href:"https://www.alarmdecoder.com/wiki/index.php/Protocol#Special_Keys",rel:"noopener noreferrer",target:"_blank",children:"AlarmDecoder 文档"}),"所述）。"]})}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"模式"}),(0,n.jsx)(s.th,{children:"按键序列"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"alarm_arm_home"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"chr(4)"})," + ",(0,n.jsx)(s.code,{children:"chr(4)"})," + ",(0,n.jsx)(s.code,{children:"chr(4)"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"alarm_arm_away"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"chr(5)"})," + ",(0,n.jsx)(s.code,{children:"chr(5)"})," + ",(0,n.jsx)(s.code,{children:"chr(5)"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"alarm_arm_night"})," (",(0,n.jsx)(s.code,{children:"alt_night_mode"})," = ",(0,n.jsx)(s.code,{children:"false"}),"，默认)"]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"chr(4)"})," + ",(0,n.jsx)(s.code,{children:"chr(4)"})," + ",(0,n.jsx)(s.code,{children:"chr(4)"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"alarm_arm_night"})," (",(0,n.jsx)(s.code,{children:"alt_night_mode"})," = ",(0,n.jsx)(s.code,{children:"true"}),")"]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"*9"})," + ",(0,n.jsx)(s.code,{children:"code"})]})]})]})]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Falarmdecoder.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"设置",text:"设置",depth:2},{id:"布防设置",text:"布防设置",depth:3},{id:"防区",text:"防区",depth:3},{id:"添加新防区",text:"添加新防区",depth:4},{id:"编辑现有防区",text:"编辑现有防区",depth:4},{id:"删除现有防区",text:"删除现有防区",depth:4},{id:"防区设置",text:"防区设置",depth:4},{id:"报警控制面板",text:"报警控制面板",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"示例",text:"示例",depth:2},{id:"门铃提示音状态与控制",text:"门铃提示音状态与控制",depth:3},{id:"布防按键序列",text:"布防按键序列",depth:2},{id:"honeywell",text:"Honeywell",depth:3},{id:"code_arm_required--true默认",text:"code_arm_required = true（默认）",depth:4},{id:"code_arm_required--false",text:"code_arm_required = false",depth:4},{id:"dsc",text:"DSC",depth:3},{id:"code_arm_required--true默认-1",text:"code_arm_required = true（默认）",depth:4},{id:"code_arm_required--false-1",text:"code_arm_required = false",depth:4}],title:"AlarmDecoder",headingTitle:"",frontmatter:{title:"AlarmDecoder",ha_release:.43,ha_domain:"alarmdecoder",ha_integration_type:"device",ha_category:["Alarm systems"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_platforms:["alarm_control_panel","binary_sensor","sensor"],description:"关于如何使用 AlarmDecoder 设备将 DSC/Honeywell 报警主机与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何使用 AlarmDecoder 设备将 DSC/Honeywell 报警主机与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:c})}}]);