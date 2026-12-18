"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[77],{mEu(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"airly",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#airly",children:"#"}),"Airly"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Airly"})," 集成 集成使用 ",(0,i.jsx)(e.a,{href:"https://airly.org/",rel:"noopener noreferrer",target:"_blank",children:"Airly"})," 网络服务作为您所在位置空气质量数据的来源。"]}),`
`,(0,i.jsxs)(e.h2,{id:"使用场景",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"当空气质量变差时，收到包含 Airly 建议的通知。"}),`
`,(0,i.jsx)(e.li,{children:"当颗粒物浓度上升时，自动打开空气净化器或通风设备。"}),`
`,(0,i.jsx)(e.li,{children:"当室外空气受到污染时，收到保持窗户关闭的提醒。"}),`
`,(0,i.jsx)(e.li,{children:"在仪表盘上显示当前的室外空气质量。"}),`
`,(0,i.jsx)(e.li,{children:"在历史面板中跟踪空气质量随时间的变化。"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["请参阅",(0,i.jsx)(e.a,{href:"#automation-examples",children:"自动化示例"}),"，将其作为起点。"]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(e.p,{children:"此集成需要一个免费的 Airly API 密钥。获取方法如下："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://developer.airly.org/en/register",rel:"noopener noreferrer",target:"_blank",children:"Airly for developers"})," 门户。"]}),`
`,(0,i.jsx)(e.li,{children:"输入您的姓名、电子邮件地址、密码以及一段关于您计划如何使用 API 的简短描述来创建账户。或者，使用您的 GitHub、Google 或 Facebook 账户注册。"}),`
`,(0,i.jsx)(e.li,{children:"打开 Airly 发送给您的电子邮件中的激活链接。"}),`
`,(0,i.jsx)(e.li,{children:"登录您的 Airly for developers 账户。"}),`
`,(0,i.jsx)(e.li,{children:"复制您的 API 密钥。设置集成时需要用到它。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Airly service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airly",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airly",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Airly"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"API key"})}),"：您的 Airly 账户的 API 密钥。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Location"})}),"：要获取空气质量数据的位置。默认情况下，Home Assistant 使用您的家庭位置。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Airly"})," 集成提供以下实体。具体创建哪些实体取决于距离您位置最近的 Airly 测量站所提供的数据。"]}),`
`,(0,i.jsxs)(e.h3,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"通用空气质量指数"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：显示您所在位置的通用空气质量指数（CAQI）。",(0,i.jsx)(e.code,{children:"level"}),"、",(0,i.jsx)(e.code,{children:"description"})," 和 ",(0,i.jsx)(e.code,{children:"advice"})," 属性提供人类可读的空气质量等级以及来自 Airly 的建议。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"PM1"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：显示直径小于 1 微米的颗粒物浓度，单位为微克/立方米。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"PM2.5"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：显示直径小于 2.5 微米的颗粒物浓度，单位为微克/立方米。",(0,i.jsx)(e.code,{children:"limit"})," 和 ",(0,i.jsx)(e.code,{children:"percent"})," 属性显示建议限值以及实测值占该限值的百分比。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"PM10"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：显示直径小于 10 微米的颗粒物浓度，单位为微克/立方米。",(0,i.jsx)(e.code,{children:"limit"})," 和 ",(0,i.jsx)(e.code,{children:"percent"})," 属性显示建议限值以及实测值占该限值的百分比。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"一氧化碳"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：显示一氧化碳浓度，单位为微克/立方米。",(0,i.jsx)(e.code,{children:"limit"})," 和 ",(0,i.jsx)(e.code,{children:"percent"})," 属性显示建议限值以及实测值占该限值的百分比。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"二氧化氮"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：显示二氧化氮浓度，单位为微克/立方米。",(0,i.jsx)(e.code,{children:"limit"})," 和 ",(0,i.jsx)(e.code,{children:"percent"})," 属性显示建议限值以及实测值占该限值的百分比。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"臭氧"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：显示臭氧浓度，单位为微克/立方米。",(0,i.jsx)(e.code,{children:"limit"})," 和 ",(0,i.jsx)(e.code,{children:"percent"})," 属性显示建议限值以及实测值占该限值的百分比。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"二氧化硫"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：显示二氧化硫浓度，单位为微克/立方米。",(0,i.jsx)(e.code,{children:"limit"})," 和 ",(0,i.jsx)(e.code,{children:"percent"})," 属性显示建议限值以及实测值占该限值的百分比。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"湿度"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：显示相对湿度，单位为百分比。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"气压"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：显示大气压力，单位为百帕。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"温度"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"描述"}),"：显示空气温度，单位为摄氏度。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,i.jsx)(e.p,{children:"以下示例展示了如何在 Home Assistant 自动化中使用此集成。这些示例仅作为起点，您可以以此为灵感创建自己的自动化。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化空气质量差时发送通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化空气质量差时发送通知",children:"#"}),"自动化：空气质量差时发送通知"]}),`
`,(0,i.jsx)(e.p,{children:"当通用空气质量指数超过 75（即指数进入“高”范围）时，此自动化会发送通知。消息中包含当前指数值以及 Airly 提供的建议。"}),`
`,(0,i.jsx)(e.p,{children:"在自动化编辑器中："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：通用空气质量指数（",(0,i.jsx)(e.code,{children:"sensor.airly_common_air_quality_index"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"高于"}),"：",(0,i.jsx)(e.code,{children:"75"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,i.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"标题"}),"：",(0,i.jsx)(e.code,{children:"Poor air quality"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"消息"}),"：当前指数值以及来自 Airly 的建议"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"空气质量差时发送通知的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the air quality is poor"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.airly_common_air_quality_index"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 75"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Poor air quality"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          The air quality index is"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states('sensor.airly_common_air_quality_index') }}."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ state_attr('sensor.airly_common_air_quality_index', 'advice') }}"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化根据-pm25-浓度控制空气净化器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化根据-pm25-浓度控制空气净化器",children:"#"}),"自动化：根据 PM2.5 浓度控制空气净化器"]}),`
`,(0,i.jsx)(e.p,{children:"这两个自动化在 PM2.5 浓度超过 25 µg/m³ 时打开空气净化器，在浓度低于 15 µg/m³ 时将其关闭。使用两个不同的阈值可以避免当浓度在单一阈值附近波动时，净化器反复开关。"}),`
`,(0,i.jsx)(e.p,{children:"在自动化编辑器中，创建第一个自动化："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：PM2.5（",(0,i.jsx)(e.code,{children:"sensor.airly_pm2_5"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"高于"}),"：",(0,i.jsx)(e.code,{children:"25"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：打开风扇
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：空气净化器（",(0,i.jsx)(e.code,{children:"fan.air_purifier"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"打开空气净化器的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn on the air purifier when PM2.5 is high"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.airly_pm2_5"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 25"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: fan.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: fan.air_purifier"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"然后创建第二个自动化："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：PM2.5（",(0,i.jsx)(e.code,{children:"sensor.airly_pm2_5"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"低于"}),"：",(0,i.jsx)(e.code,{children:"15"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：关闭风扇
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：空气净化器（",(0,i.jsx)(e.code,{children:"fan.air_purifier"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"关闭空气净化器的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off the air purifier when PM2.5 is low"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.airly_pm2_5"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 15"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: fan.turn_off"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: fan.air_purifier"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"Airly API 每天允许 100 次数据更新。因此，配置的 Airly 实例越多，更新频率就越低。配置一个 Airly 实例时，数据每 15 分钟更新一次；配置两个实例时，数据每 30 分钟更新一次；配置三个实例时，数据每 45 分钟更新一次，依此类推。"}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.p,{children:["Airly 每天允许 100 次数据更新。随着您添加 Airly 集成实例，数据更新频率会降低，如",(0,i.jsx)(e.a,{href:"#data-updates",children:"数据更新"}),"中所述。"]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"无法设置集成：该区域没有测量站"}),`
`,(0,i.jsxs)(e.h3,{id:"症状该区域没有-airly-测量站",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状该区域没有-airly-测量站",children:"#"}),"症状：该区域没有 Airly 测量站"]}),`
`,(0,i.jsx)(e.p,{children:"当您尝试设置集成时，Home Assistant 显示消息“该区域没有 Airly 测量站”。"}),`
`,(0,i.jsxs)(e.h4,{id:"描述",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"Airly 仅为其测量站覆盖的位置提供数据。在设置过程中，集成首先在您输入的精确坐标处查找数据。如果该点没有数据，则会在 5 公里范围内查找最近的测量站。如果两次查找都没有找到测量站，设置将停止并显示此消息。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["打开 ",(0,i.jsx)(e.a,{href:"https://airly.org/map/",rel:"noopener noreferrer",target:"_blank",children:"Airly 地图"}),"，检查您的位置附近是否有测量站。"]}),`
`,(0,i.jsx)(e.li,{children:"如果附近有测量站，请重新设置集成，并输入更靠近该测量站的坐标。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"传感器不可用"}),`
`,(0,i.jsxs)(e.h3,{id:"症状传感器变为不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状传感器变为不可用",children:"#"}),"症状：传感器变为不可用"]}),`
`,(0,i.jsxs)(e.p,{children:["Airly 传感器显示为不可用，或者 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 页面上的 Airly 条目显示",(0,i.jsx)(e.strong,{children:"正在重试设置"}),"。",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})})," 中包含类似“An error occurred while retrieving data from the Airly API for Airly: ...”的消息。"]}),`
`,(0,i.jsxs)(e.h4,{id:"描述-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"当集成无法从 Airly 获取数据时，会将其传感器标记为不可用。冒号后面的文字说明了原因："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"“no measuring stations in this area”：距离您位置最近的测量站已停止报告数据。测量站可能暂时离线，也可能已被移除。"}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"AirlyError(429, ...)"}),"：您的 API 密钥的每日请求限额已用完。该限额在 UTC 午夜重置。"]}),`
`,(0,i.jsx)(e.li,{children:"其他任何文字：Home Assistant 无法访问 Airly 服务，或者服务返回了错误。"}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果测量站停止报告数据，请打开 ",(0,i.jsx)(e.a,{href:"https://airly.org/map/",rel:"noopener noreferrer",target:"_blank",children:"Airly 地图"}),"，检查该测量站是否仍然处于活动状态。如果测量站恢复，传感器会自动重新变为可用。如果测量站已被移除，请使用靠近另一个测量站的坐标重新添加集成，然后删除旧条目。现有条目的位置无法更改。新条目会创建新的传感器，因此请更新所有使用旧传感器的自动化和仪表盘。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果请求限额已用完，请等待 UTC 午夜。传感器会自动重新变为可用。如果这种情况经常发生，请检查同一个 API 密钥是否也被其他应用程序或另一个 Home Assistant 安装使用。要查看剩余的请求数量，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})}),"，选择三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(e.strong,{children:"System information"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"在其他所有情况下，请检查 Home Assistant 是否可以访问互联网。集成会自动重试。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"缺少部分传感器"}),`
`,(0,i.jsxs)(e.h3,{id:"症状传感器列表中的部分传感器未被创建",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状传感器列表中的部分传感器未被创建",children:"#"}),"症状：传感器列表中的部分传感器未被创建"]}),`
`,(0,i.jsxs)(e.p,{children:["某些传感器（例如",(0,i.jsx)(e.strong,{children:"一氧化碳"}),"或",(0,i.jsx)(e.strong,{children:"臭氧"}),"）在您的 Airly 条目中不存在。"]}),`
`,(0,i.jsxs)(e.h4,{id:"描述-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"集成只为设置集成时最近测量站所报告的测量项目创建传感器。并非每个测量站都会测量所有数值。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.p,{children:["如果测量站后来开始报告更多数值，请重新加载集成。前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,i.jsx)(e.strong,{children:"Airly"}),"，选择条目旁边的三个点 [mdi:dots-vertical] 菜单，然后选择",(0,i.jsx)(e.strong,{children:"重新加载"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"Home Assistant 要求提供新的 API 密钥"}),`
`,(0,i.jsxs)(e.h3,{id:"症状airly-身份验证失败请更新您的-api-密钥",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状airly-身份验证失败请更新您的-api-密钥",children:"#"}),"症状：Airly 身份验证失败，请更新您的 API 密钥"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 要求您重新进行 Airly 集成的身份验证，或者日志中显示消息“Authentication failed for Airly, please update your API key”。"}),`
`,(0,i.jsxs)(e.h4,{id:"描述-3",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(e.p,{children:["您的 API 密钥不再被 Airly 接受。例如，当密钥在 ",(0,i.jsx)(e.a,{href:"https://developer.airly.org/",rel:"noopener noreferrer",target:"_blank",children:"Airly for developers"})," 页面上被撤销或重新生成时，就会发生这种情况。"]}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-3",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.a,{href:"https://developer.airly.org/",rel:"noopener noreferrer",target:"_blank",children:"Airly for developers"})," 页面上生成一个新的 API 密钥。"]}),`
`,(0,i.jsx)(e.li,{children:"如果 Home Assistant 显示重新身份验证提示，请选择它并输入新的 API 密钥。"}),`
`,(0,i.jsxs)(e.li,{children:["否则，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,i.jsx)(e.strong,{children:"Airly"}),"，选择条目旁边的三个点 [mdi:dots-vertical] 菜单，然后选择",(0,i.jsx)(e.strong,{children:"重新配置"}),"。输入新的 API 密钥。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"如果新密钥被拒绝并显示消息“No Airly measuring stations in this area.”，则表示您所在位置附近的测量站已不可用。请参阅传感器不可用的解决方法。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fairly.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"自动化示例",text:"自动化示例",depth:2},{id:"自动化空气质量差时发送通知",text:"自动化：空气质量差时发送通知",depth:3},{id:"自动化根据-pm25-浓度控制空气净化器",text:"自动化：根据 PM2.5 浓度控制空气净化器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状该区域没有-airly-测量站",text:"症状：该区域没有 Airly 测量站",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状传感器变为不可用",text:"症状：传感器变为不可用",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状传感器列表中的部分传感器未被创建",text:"症状：传感器列表中的部分传感器未被创建",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"症状airly-身份验证失败请更新您的-api-密钥",text:"症状：Airly 身份验证失败，请更新您的 API 密钥",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Airly",headingTitle:"Airly",frontmatter:{title:"Airly",ha_release:.101,ha_domain:"airly",ha_integration_type:"service",ha_category:["Air quality & pollen"],ha_iot_class:"Cloud Polling",ha_quality_scale:"gold",ha_config_flow:!0,ha_codeowners:["@bieniu"],ha_platforms:["diagnostics","sensor"],description:"在 Home Assistant 中集成 Airly 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 Airly 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);