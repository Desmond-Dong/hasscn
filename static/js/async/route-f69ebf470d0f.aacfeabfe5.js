"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5dh"],{sK(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"easyenergy",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#easyenergy",children:"#"}),"easyEnergy"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"easyEnergy"})," 集成 集成将 ",(0,n.jsx)(s.a,{href:"https://www.easyenergy.com",rel:"noopener noreferrer",target:"_blank",children:"easyEnergy"})," API 平台与 Home Assistant 集成在一起。"]}),`
`,(0,n.jsx)(s.p,{children:"该集成可以从 easyEnergy 获取动态能源/天然气价格，帮助您了解当天的价格趋势，并据此调整您的用电用气行为。"}),`
`,(0,n.jsx)(s.p,{children:"使用 easyEnergy 数据的公司："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://nieuwestroom.nl",rel:"noopener noreferrer",target:"_blank",children:"NieuweStroom"})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 easyEnergy service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=easyenergy",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=easyenergy",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"easyEnergy"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"easyEnergy 集成为天然气和电力价格创建多个传感器实体。"}),`
`,(0,n.jsxs)(s.h4,{id:"电力市场价格",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电力市场价格",children:"#"}),"电力市场价格"]}),`
`,(0,n.jsx)(s.p,{children:"easyEnergy 为您使用（购买）和回馈（出售）的电力提供不同的价格。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"current hour"}),"（当前小时）和 ",(0,n.jsx)(s.code,{children:"next hour"}),"（下一小时）电力市场价格"]}),`
`,(0,n.jsx)(s.li,{children:"当天平均电价"}),`
`,(0,n.jsx)(s.li,{children:"最低能源价格"}),`
`,(0,n.jsx)(s.li,{children:"最高能源价格"}),`
`,(0,n.jsx)(s.li,{children:"价格最高的时间"}),`
`,(0,n.jsx)(s.li,{children:"价格最低的时间"}),`
`,(0,n.jsx)(s.li,{children:"当前价格相对于最高价格的百分比"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"对于用电，另有一个传感器统计价格等于或低于当前用电价格的小时数。对于电力回馈，另有一个传感器统计价格等于或高于当前回馈价格的小时数。利用这些信息，您可以在一天中最便宜的时段使用设备，如下图所示。"}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
  `,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/easyenergy/pricegraph.png",alt:"显示能源价格图表的截图。"}),`
  显示能源价格图表的示例。
`]}),`
`,(0,n.jsxs)(s.h4,{id:"天然气市场价格",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#天然气市场价格",children:"#"}),"天然气市场价格"]}),`
`,(0,n.jsxs)(s.p,{children:["对于动态天然气价格，由于价格在 24 小时内始终固定，因此只创建显示 ",(0,n.jsx)(s.code,{children:"current hour"}),"（当前小时）和 ",(0,n.jsx)(s.code,{children:"next hour"}),"（下一小时）价格的实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsxs)(s.p,{children:["借助",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/energy",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"，您可以使用 ",(0,n.jsx)(s.code,{children:"current hour"})," 价格实体，根据 easyEnergy 的价格计算每小时电力或天然气的费用。或者将其中一个动作与",(0,n.jsx)(s.a,{href:"#prices-sensor-with-response-data",children:"模板传感器"}),"结合使用，在仪表盘的图表中显示今天的价格。"]}),`
`,(0,n.jsxs)(s.h2,{id:"easyenergy-自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#easyenergy-自动化示例",children:"#"}),"easyEnergy 自动化示例"]}),`
`,(0,n.jsxs)(s.p,{children:["这些蓝图使用 easyEnergy ",(0,n.jsx)(s.strong,{children:"Energy market price - Usage"})," 设备上的 ",(0,n.jsx)(s.strong,{children:"Current hour"})," 传感器。请以 EUR/kWh 为单位设置您的价格阈值；传感器价格包含增值税，但不包含能源税和采购成本。两个蓝图都会在价格跌破阈值时运行。如果您在价格已经低于阈值时启用它们，它们不会立即运行。当价格数据重新可用且数值低于阈值时，它们也可以运行。"]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化能源价格低时发送通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化能源价格低时发送通知",children:"#"}),"自动化：能源价格低时发送通知"]}),`
`,(0,n.jsx)(s.p,{children:"当用电价格低于您选择的阈值时接收通知。创建自动化时，请选择您的 easyEnergy 价格传感器和一个通知实体。消息中包含当前价格。"}),`
`,(0,n.jsxs)(s.h3,{id:"自动化能源价格低时启动洗碗机",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化能源价格低时启动洗碗机",children:"#"}),"自动化：能源价格低时启动洗碗机"]}),`
`,(0,n.jsx)(s.p,{children:"当用电价格低于您选择的阈值时打开一个开关。对于洗碗机，请选择一个能启动其程序的开关；仅接通电源可能无法启动洗涤程序。您也可以将此蓝图用于其他由开关控制的设备。价格上涨时，开关保持开启状态。"}),`
`,(0,n.jsxs)(s.h2,{id:"模板",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板",children:"#"}),"模板"]}),`
`,(0,n.jsx)(s.p,{children:"创建模板传感器以在图表中显示价格，或计算全包小时价格。"}),`
`,(0,n.jsxs)(s.h3,{id:"带响应数据的价格传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#带响应数据的价格传感器",children:"#"}),"带响应数据的价格传感器"]}),`
`,(0,n.jsxs)(s.p,{children:["要使用动作的响应数据，您可以创建一个每小时更新的模板传感器。此示例以一刻钟为间隔获取今天的全包用电价格。请将 ",(0,n.jsx)(s.code,{children:"YOUR_CONFIG_ENTRY_ID"})," 替换为您的 easyEnergy 配置条目 ID。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        minutes"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" easyenergy.get_energy_usage_prices"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        response_variable"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" prices"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          config_entry"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_CONFIG_ENTRY_ID"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          incl_vat"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          granularity"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" quarter"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          price_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" invoice"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    sensor"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Energy prices"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        device_class"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" timestamp"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ now() }}"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        attributes"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          prices"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ prices }}"'})]})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"全包价格传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#全包价格传感器",children:"#"}),"全包价格传感器"]}),`
`,(0,n.jsx)(s.p,{children:"通过在当前 easyEnergy 用电价格上加上您的能源税和采购成本，创建一个全包电价传感器。"}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将每 10 分钟轮询一次 easyEnergy API，以更新 Home Assistant 中的数据。"}),`
`,(0,n.jsx)(s.p,{children:"次日的电力价格和天然气价格每天发布一次。您可以使用动作获取特定日期已发布的价格。"}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.p,{children:["传感器价格是包含增值税的裸价格，但能源公司还会收取其他费用，例如能源税和采购成本。该集成没有添加这些数值的配置选项，但您可以为此创建一个",(0,n.jsx)(s.a,{href:"#all-in-price-sensor",children:"模板传感器"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"无法获取明天的价格"}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"症状："})," 动作无法获取明天的价格。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述："})," 所请求日期的价格可能尚未发布。请参阅",(0,n.jsx)(s.a,{href:"#data-updates",children:"数据更新"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"解决方法："}),`
等待 easyEnergy 发布价格，然后再次运行动作，并将 `,(0,n.jsx)(s.code,{children:"start"})," 和 ",(0,n.jsx)(s.code,{children:"end"})," 设置为 ",(0,n.jsx)(s.code,{children:"YYYY-MM-DD"})," 格式的同一日期。在 YAML 中，请为日期值加上引号，使其保持为字符串。"]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"价格与我的能源账单不符"}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"症状："})," Home Assistant 显示的价格低于能源公司收取的价格。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述："})," 传感器价格不包含",(0,n.jsx)(s.a,{href:"#known-limitations",children:"已知限制"}),"中所述的额外费用。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"解决方法："}),`
创建一个模板传感器，将这些额外费用加到当前价格中。请参阅`,(0,n.jsx)(s.a,{href:"#all-in-price-sensor",children:"全包价格传感器"}),"示例。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除步骤。如果您还使用了模板传感器，则需要手动移除它们。"}),`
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
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Feasyenergy.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"电力市场价格",text:"电力市场价格",depth:4},{id:"天然气市场价格",text:"天然气市场价格",depth:4},{id:"动作列表",text:"动作列表",depth:2},{id:"使用场景",text:"使用场景",depth:2},{id:"easyenergy-自动化示例",text:"easyEnergy 自动化示例",depth:2},{id:"自动化能源价格低时发送通知",text:"自动化：能源价格低时发送通知",depth:3},{id:"自动化能源价格低时启动洗碗机",text:"自动化：能源价格低时启动洗碗机",depth:3},{id:"模板",text:"模板",depth:2},{id:"带响应数据的价格传感器",text:"带响应数据的价格传感器",depth:3},{id:"全包价格传感器",text:"全包价格传感器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"easyEnergy",headingTitle:"easyEnergy",frontmatter:{title:"easyEnergy",ha_release:2023.3,ha_domain:"easyenergy",ha_integration_type:"service",ha_category:["Energy prices"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@klaasnicolaas"],ha_platforms:["diagnostics","sensor"],description:"如何在 Home Assistant 中集成 easyEnergy 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 easyEnergy 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);