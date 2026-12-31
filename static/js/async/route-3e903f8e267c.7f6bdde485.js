"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["nsy"],{ENu(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"tibber",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tibber",children:"#"}),"Tibber"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Tibber"})," 集成 集成为您提供一个显示当前电价的传感器（前提您是 ",(0,i.jsx)(s.a,{href:"https://tibber.com/",rel:"noopener noreferrer",target:"_blank",children:"Tibber"}),` 客户）。
如果您拥有 `,(0,i.jsx)(s.a,{href:"https://tibber.com/no/store/produkt/pulse",rel:"noopener noreferrer",target:"_blank",children:"Tibber Pulse"})," 或 ",(0,i.jsx)(s.a,{href:"https://tibber.com/se/store/produkt/watty-smart-energimatare",rel:"noopener noreferrer",target:"_blank",children:"Watty"}),"，它还会实时显示用电量。您将获得月度用电量、月度费用和月度峰值小时的传感器。如果您有实时电表，它每小时更新一次，否则每天更新一次。系统会生成包含每小时用电量和费用数据的统计数据，可用于",(0,i.jsx)(s.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘"}),"（其 id 为 ",(0,i.jsx)(s.code,{children:"tibber:energy_consumption_HOMEID"})," 和 ",(0,i.jsx)(s.code,{children:"tibber:energy_totalcost_HOMEID"}),"）。如果您有发电，还会生成包含每小时发电量和收益数据的统计数据，同样可在那里使用（其 id 为 ",(0,i.jsx)(s.code,{children:"tibber:energy_production_HOMEID"})," 和 ",(0,i.jsx)(s.code,{children:"tibber:energy_profit_HOMEID"}),"）。"]}),`
`,(0,i.jsx)(s.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#binary-sensor",children:"二进制传感器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#notifications",children:"通知"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#sensor",children:"传感器"})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"设置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,i.jsxs)(s.p,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://developer.tibber.com/settings/accesstoken",rel:"noopener noreferrer",target:"_blank",children:"developer.tibber.com/settings/accesstoken"})," 获取您的 API 令牌。"]}),`
`,(0,i.jsxs)(s.h2,{id:"client-id-和-client-secrettibber-data-api",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#client-id-和-client-secrettibber-data-api",children:"#"}),"Client ID 和 client secret（Tibber Data API）"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["前往 Tibber 开发者门户 ",(0,i.jsx)(s.a,{href:"https://data-api.tibber.com/clients/manage%E3%80%82",rel:"noopener noreferrer",target:"_blank",children:"https://data-api.tibber.com/clients/manage。"})]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"创建一个新客户端。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"为 Home Assistant 添加重定向 URI："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"保存该应用。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["复制 ",(0,i.jsx)(s.strong,{children:"client ID"})," 和 ",(0,i.jsx)(s.strong,{children:"client secret"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/application_credentials/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/application_credentials.svg",alt:"Open Settings > Devices & services > Application credentials in your Home Assistant instance."})}),"，添加 Tibber 凭据，并粘贴您的 client ID 和 client secret。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Tibber hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tibber",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tibber",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Tibber"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知",children:"#"}),"通知"]}),`
`,(0,i.jsxs)(s.p,{children:["Tibber 可以通过调用 ",(0,i.jsxs)(s.a,{href:"/home-assistant/integrations/notify/index.html",children:[(0,i.jsx)(s.code,{children:"notify.send_message"})," 动作"]}),"发送通知。它会向 Tibber 账户中注册的所有设备发送通知。"]}),`
`,(0,i.jsxs)(s.p,{children:["要使用通知，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/getting-started/automation/index.html",children:"自动化入门页面"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"发送消息",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送消息",children:"#"}),"发送消息"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.tibber"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Your title"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "This is a message for you!"'})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您是 ",(0,i.jsx)(s.a,{href:"https://tibber.com/",rel:"noopener noreferrer",target:"_blank",children:"Tibber"})," 客户，",(0,i.jsx)(s.code,{children:"tibber"}),` 传感器会提供当前电价。
您还会获得月度用电量、月度费用和月度峰值小时的传感器。
如果您拥有 Tibber Pulse，它还会实时显示用电量。`]}),`
`,(0,i.jsxs)(s.h2,{id:"可用传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用传感器",children:"#"}),"可用传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"自午夜起累计费用（需要有效的 Tibber 电力合约）"}),`
`,(0,i.jsx)(s.li,{children:"自午夜起消耗的 kWh"}),`
`,(0,i.jsx)(s.li,{children:"自午夜起净发电量（kWh）"}),`
`,(0,i.jsx)(s.li,{children:"自上一个整点起净发电量（kWh）"}),`
`,(0,i.jsx)(s.li,{children:"L1、L2 和 L3 上的电流"}),`
`,(0,i.jsx)(s.li,{children:"当前小时用电量估算"}),`
`,(0,i.jsx)(s.li,{children:"自上一个整点起消耗的 kWh"}),`
`,(0,i.jsx)(s.li,{children:"自午夜起平均用电量（瓦特）"}),`
`,(0,i.jsx)(s.li,{children:"电表最近一次正向有功寄存器状态（kWh）"}),`
`,(0,i.jsx)(s.li,{children:"电表最近一次反向有功寄存器状态（kWh）"}),`
`,(0,i.jsx)(s.li,{children:"自午夜起峰值用电量（瓦特）"}),`
`,(0,i.jsx)(s.li,{children:"自午夜起最小用电量（瓦特）"}),`
`,(0,i.jsx)(s.li,{children:"当前用电量（瓦特）"}),`
`,(0,i.jsx)(s.li,{children:"当前用电量（瓦特）"}),`
`,(0,i.jsx)(s.li,{children:"当前净发电量（A-）（瓦特）"}),`
`,(0,i.jsx)(s.li,{children:"总价格（能源 + 税费）"}),`
`,(0,i.jsx)(s.li,{children:"设备信号强度（Pulse - dB；Watty - 百分比）"}),`
`,(0,i.jsx)(s.li,{children:"相位 1、2 和 3 的电压"}),`
`,(0,i.jsx)(s.li,{children:"月度费用"}),`
`,(0,i.jsx)(s.li,{children:"月度净用电量"}),`
`,(0,i.jsx)(s.li,{children:"月度峰值小时"}),`
`,(0,i.jsx)(s.li,{children:"最大小时用电量的时间"}),`
`,(0,i.jsx)(s.li,{children:"储能荷电状态"}),`
`,(0,i.jsx)(s.li,{children:"储能目标荷电状态"}),`
`,(0,i.jsx)(s.li,{children:"剩余续航里程"}),`
`,(0,i.jsx)(s.li,{children:"最大充电电流"}),`
`,(0,i.jsx)(s.li,{children:"离线回退充电电流"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(s.p,{children:"Tibber 集成提供二进制传感器。"}),`
`,(0,i.jsxs)(s.h2,{id:"可用二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用二进制传感器",children:"#"}),"可用二进制传感器"]}),`
`,(0,i.jsxs)(s.h3,{id:"充电桩传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#充电桩传感器",children:"#"}),"充电桩传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"充电中：指示充电桩当前是否正在为车辆充电"}),`
`,(0,i.jsx)(s.li,{children:"插头：指示车辆是否已插入充电桩"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"电动车传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电动车传感器",children:"#"}),"电动车传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"充电中：指示电动车当前是否正在充电"}),`
`,(0,i.jsx)(s.li,{children:"插头：指示电动车是否已插入"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"加热器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加热器",children:"#"}),"加热器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"电源：指示智能插座或恒温器是否已通电"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,i.jsxs)(s.p,{children:["电价通过一个返回包含价格数据的",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/action/index.html#action-response-data",children:"响应数据"}),"的动作来提供。"]}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsx)(s.p,{children:"在本节中，您将找到一些如何使用此传感器的实际示例。"}),`
`,(0,i.jsxs)(s.h3,{id:"电价",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电价",children:"#"}),"电价"]}),`
`,(0,i.jsxs)(s.p,{children:["电价可用于创建自动化。该传感器具有 ",(0,i.jsx)(s.code,{children:"max_price"})," 和 ",(0,i.jsx)(s.code,{children:"min_price"})," 属性，分别表示当天的最高和最低价格。以下示例演示了当价格超过当天最高价格的 90% 时发送通知："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Electricity price"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"      # Matches every hour at 1 minutes past whole"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  conditions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      value_template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{{ float(states('sensor.electricity_price_hamretunet_10')) > 0.9 * float(state_attr('sensor.electricity_price_hamretunet_10', 'max_price')) }}'"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"   - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.pushbullet"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"     data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"       title"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Electricity price"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"       target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "device/daniel_telefon_cat"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"       message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"The electricity price is now {{ states('sensor.electricity_price_hamretunet_10') }}\""})]})]})})})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftibber.md"]={toc:[{id:"设置",text:"设置",depth:2},{id:"client-id-和-client-secrettibber-data-api",text:"Client ID 和 client secret（Tibber Data API）",depth:2},{id:"配置",text:"配置",depth:2},{id:"通知",text:"通知",depth:2},{id:"发送消息",text:"发送消息",depth:3},{id:"传感器",text:"传感器",depth:2},{id:"可用传感器",text:"可用传感器",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"可用二进制传感器",text:"可用二进制传感器",depth:2},{id:"充电桩传感器",text:"充电桩传感器",depth:3},{id:"电动车传感器",text:"电动车传感器",depth:3},{id:"加热器",text:"加热器",depth:3},{id:"动作",text:"动作",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"示例",text:"示例",depth:2},{id:"电价",text:"电价",depth:3}],title:"Tibber",headingTitle:"Tibber",frontmatter:{title:"Tibber",ha_release:.8,ha_domain:"tibber",ha_integration_type:"hub",ha_category:["Energy prices","Meters & monitoring"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@danielhiversen"],ha_platforms:["binary_sensor","diagnostics","notify","sensor"],description:"在 Home Assistant 中集成 Tibber 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 Tibber 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);