"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ic8"],{Xda(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function t(s){let e={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"nord-pool",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nord-pool",children:"#"}),"Nord Pool"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Nord Pool"})," 集成 集成将 ",(0,n.jsx)(e.a,{href:"https://www.nordpoolgroup.com/",rel:"noopener noreferrer",target:"_blank",children:"Nord Pool Group"})," 的能源价格接入 Home Assistant。"]}),`
`,(0,n.jsxs)(e.p,{children:["该 集成 提供 ",(0,n.jsx)(e.a,{href:"https://data.nordpoolgroup.com/auction/day-ahead/prices",rel:"noopener noreferrer",target:"_blank",children:"Nord Pool Auction 页面"})," 上显示的公开市场价格。"]}),`
`,(0,n.jsxs)(e.p,{children:["欧洲大部分能源都是通过 Nord Pool Group 市场交易的。如果你的能源供应商没有专用的 Home Assistant 集成，并且你使用的是基于现货价格的合同，那么可以使用 ",(0,n.jsx)(e.strong,{children:"Nord Pool"})," 集成。该集成为你所选市场提供现货价格，例如，你可以在 模板 中使用它来为你的",(0,n.jsx)(e.a,{href:"#energy-dashboard",children:"能源仪表盘"}),"计算价格。"]}),`
`,(0,n.jsxs)(l.P,{type:"important",title:"Important",children:[(0,n.jsxs)(e.p,{children:[`
能源市场正在从 60 分钟的 `,(0,n.jsx)(e.abbr,{title:"market time unit",children:"MTU"})," 过渡到 15 分钟的 MTU。"]}),(0,n.jsxs)(e.p,{children:["当这一变化最终发生时，",(0,n.jsx)(e.strong,{children:"Nord Pool"})," 集成 将自动切换并使用 15 分钟的 ",(0,n.jsx)(e.abbr,{title:"market time unit",children:"MTU"}),"。这意味着在过渡期间，你可能会同时看到基于小时计算的当前价格和以 15 分钟为单位的未来价格。"]}),(0,n.jsx)(e.p,{children:"如果你使用此集成来计算自己的能源成本，建议了解这对你的影响。检查是否有任何自动化、模板或其他设置需要相应地进行修改。"}),(0,n.jsxs)(e.p,{children:["你可以在 ",(0,n.jsx)(e.a,{href:"https://www.nordpoolgroup.com/en/trading/transition-to-15-minute-market-time-unit-mtu/",rel:"noopener noreferrer",target:"_blank",children:"Nordpool 关于过渡到 15 分钟 MTU 的页面"}),"上了解更多信息并关注时间表。"]})]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Nord Pool service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nordpool",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nordpool",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Nord Pool"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Areas"})}),"：选择一个或多个市场区域以创建相应的传感器。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Currency"})}),"：显示价格所用的货币。EUR 是 Nord Pool 价格的基础货币。"]}),`
`]}),`
`,(0,n.jsxs)(l.P,{type:"tip",title:"Tip",children:[(0,n.jsx)(e.p,{children:`
仅支持单个集成条目。要修改设置，可以使用集成条目中的重新配置选项。`}),(0,n.jsxs)(e.p,{children:["EUR 是市场价格的基础货币。如果你选择其他货币，可以在 ",(0,n.jsx)(e.code,{children:"Exchange rate"}),` 传感器中找到换算汇率。
所有价格均以 `,(0,n.jsx)(e.code,{children:"[Currency]/kWh"})," 显示。"]})]}),`
`,(0,n.jsxs)(e.h2,{id:"数据获取与限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据获取与限制",children:"#"}),"数据获取与限制"]}),`
`,(0,n.jsxs)(e.p,{children:["数据每小时整点从 ",(0,n.jsx)(e.strong,{children:"Nord Pool"})," API 轮询一次，以确保价格传感器显示正确的价格。"]}),`
`,(0,n.jsxs)(e.p,{children:[`如果由于没有网络连接或 API 出现故障而无法进行轮询，它将等待并重试几次，然后才会失败。
如果用户已经解决了连接问题，可以使用 `,(0,n.jsx)(e.a,{href:"/home-assistant/integrations/homeassistant/index.html#action-update-entity",children:(0,n.jsx)(e.code,{children:"homeassistant.update_entity"})})," 动作稍后手动重试。"]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.p,{children:["此服务依赖于互联网连接以及 ",(0,n.jsx)(e.strong,{children:"Nord Pool"})," API 的可用性。在提交问题之前，你可以尝试以下操作："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"检查你的 Home Assistant 实例是否可以访问互联网。"}),`
`,(0,n.jsxs)(e.li,{children:["点击",(0,n.jsx)(e.a,{href:"https://dataportal-api.nordpoolgroup.com/api/DayAheadPrices",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"检查 ",(0,n.jsx)(e.strong,{children:"Nord Pool"})," API 是否可用。你应该会收到一个标题为 ",(0,n.jsx)(e.code,{children:"Unauthorized"})," 的 JSON。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 Home Assistant 实例的终端中使用 ",(0,n.jsx)(e.code,{children:"curl"}),"，并使用之前在浏览器中打开的相同 URL。",(0,n.jsx)(e.code,{children:"curl https://dataportal-api.nordpoolgroup.com/api/DayAheadPrices"})]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(e.p,{children:"该集成将创建实体，显示所配置市场区域今天的能源价格。仅显示基础能源价格，不包括增值税（VAT）和其他附加费用。"}),`
`,(0,n.jsxs)(e.h3,{id:"主要传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要传感器",children:"#"}),"主要传感器"]}),`








































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"传感器"}),(0,n.jsx)(e.th,{children:"类型"}),(0,n.jsx)(e.th,{children:"描述"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"当前价格"}),(0,n.jsx)(e.td,{children:"[Currency]/kWh"}),(0,n.jsx)(e.td,{children:"当前（每小时）能源价格。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"上一小时价格"}),(0,n.jsx)(e.td,{children:"[Currency]/kWh"}),(0,n.jsx)(e.td,{children:"上一小时的价格。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"下一小时价格"}),(0,n.jsx)(e.td,{children:"[Currency]/kWh"}),(0,n.jsx)(e.td,{children:"下一小时的价格。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"日均价"}),(0,n.jsx)(e.td,{children:"[Currency]/kWh"}),(0,n.jsx)(e.td,{children:"今天能源价格的平均值。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"最低价格"}),(0,n.jsx)(e.td,{children:"[Currency]/kWh"}),(0,n.jsx)(e.td,{children:"今天的最低价格（开始和结束时间在状态属性中提供）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"最高价格"}),(0,n.jsx)(e.td,{children:"[Currency]/kWh"}),(0,n.jsx)(e.td,{children:"今天的最高价格（开始和结束时间在状态属性中提供）"})]})]})]}),`
`,(0,n.jsxs)(e.h3,{id:"高峰与低谷传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#高峰与低谷传感器",children:"#"}),"高峰与低谷传感器"]}),`
`,(0,n.jsx)(e.p,{children:"还为高峰和低谷时段提供了额外的传感器。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"高峰（Peak）指从早上 8 点到晚上 8 点期间的价格。"}),`
`,(0,n.jsx)(e.li,{children:"低谷 1（Off-peak 1）指从午夜到早上 8 点期间的价格。"}),`
`,(0,n.jsx)(e.li,{children:"低谷 2（Off-peak 2）指从晚上 8 点到午夜期间的平均价格。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
  `,(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/nordpool/nordpool-blocks.png",alt:"Time blocks"}),`
`]}),`



































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"传感器"}),(0,n.jsx)(e.th,{children:"类型"}),(0,n.jsx)(e.th,{children:"描述"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"[peak/off-peak] highest price"}),(0,n.jsx)(e.td,{children:"[Currency]/kWh"}),(0,n.jsx)(e.td,{children:"给定时间段内的最高小时价格。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"[peak/off-peak] lowest  price"}),(0,n.jsx)(e.td,{children:"[Currency]/kWh"}),(0,n.jsx)(e.td,{children:"给定时间段内的最低小时价格。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"[peak/off-peak] average"}),(0,n.jsx)(e.td,{children:"[Currency]/kWh"}),(0,n.jsx)(e.td,{children:"给定时间段的平均价格。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"[peak/off-peak] time from"}),(0,n.jsx)(e.td,{children:"Datetime"}),(0,n.jsx)(e.td,{children:"给定时间段的开始日期/时间。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"[peak/off-peak] time until"}),(0,n.jsx)(e.td,{children:"Datetime"}),(0,n.jsx)(e.td,{children:"给定时间段的结束日期/时间。"})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"时段价格传感器默认未启用。"}),`
`,(0,n.jsxs)(e.h3,{id:"诊断传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断传感器",children:"#"}),"诊断传感器"]}),`






























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"传感器"}),(0,n.jsx)(e.th,{children:"类型"}),(0,n.jsx)(e.th,{children:"描述"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Currency"}),(0,n.jsx)(e.td,{children:"[Currency]"}),(0,n.jsx)(e.td,{children:"所配置的货币。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Exchange rate"}),(0,n.jsx)(e.td,{children:"Decimal"}),(0,n.jsx)(e.td,{children:"所配置货币与欧元之间的汇率。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Last updated"}),(0,n.jsx)(e.td,{children:"Datetime"}),(0,n.jsx)(e.td,{children:"市场价格上次更新的时间。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Tomorrow price available"}),(0,n.jsx)(e.td,{children:"Binary"}),(0,n.jsx)(e.td,{children:"明天的价格是否可用，为 True 或 False"})]})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsx)(e.p,{children:"使用模板传感器添加增值税和固定费用，有助于在能源仪表盘中获得实际的能源成本。"}),`
`,(0,n.jsxs)(e.h3,{id:"ui-模板",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-模板",children:"#"}),"UI 模板"]}),`
`,(0,n.jsx)(e.p,{children:"通过 UI 创建辅助元素（helper）。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，然后在顶部选择 ",(0,n.jsx)(e.strong,{children:"Helpers"})," 标签页。"]}),`
`,(0,n.jsxs)(e.li,{children:["在右下角，选择 ",(0,n.jsx)(e.strong,{children:"Create helper"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Template"})," 和 ",(0,n.jsx)(e.strong,{children:"Template a sensor"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"按如下所示填写各字段。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"下面的模板获取当前价格属性，添加 0.1293 EUR 作为固定费用，并加上 21% 的增值税。"}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
  `,(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/nordpool/nordpool_create_template.png",alt:"Screenshot: Create template sensor"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"yaml-模板",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-模板",children:"#"}),"YAML 模板"]}),`
`,(0,n.jsxs)(e.p,{children:["一个模板传感器，用于添加增值税以及来自辅助元素实体 ",(0,n.jsx)(e.code,{children:"input_number.add_fixed_cost"})," 的固定费用。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Nordpool"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        unit_of_measurement"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "EUR/kWh"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state_class"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" measurement"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          # create a variable with the current price"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {% set cost = states('sensor.nord_pool_nl_current_price') | float(0) %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          # create a variable with the additional fixed cost"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {% set add_cost = states('input_number.add_fixed_cost') | float(0) %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          # Add cost and additional fixed cost. Add VAT (25%) by multiplying with 1.25 and round to 2 digits:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ ((cost + add_cost) * 1.25) | round(2, default=0) }}"})})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"明天的最低价格",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#明天的最低价格",children:"#"}),"明天的最低价格"]}),`
`,(0,n.jsx)(e.p,{children:"使用触发器模板，你可以创建一个模板传感器来计算明天的最低价格，同时将所有价格的列表放入传感器的属性中。所有价格均以 [Currency]/MWh 返回。"}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
下面的示例将把动作调用的响应转换为所选货币的 kWh 价格，并将明天的所有价格以列表形式添加到一个属性中。`})}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
你可以通过在`,(0,n.jsx)(e.a,{href:"/home-assistant/docs/tools/dev-tools/index.html",children:"工具"}),"中使用动作来获取你的 ",(0,n.jsx)(e.code,{children:"config_entry"}),"：使用其中一个 Nord Pool 动作并查看 YAML。"]})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        minutes"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" /10"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" start"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" nordpool.get_prices_for_date"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          config_entry"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 01JEDAR1YEHJ6DZ376MP24MRDG"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          date"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ now().date() + timedelta(days=1) }}"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          areas"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" SE3"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          currency"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" SEK"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        response_variable"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" tomorrow_price"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    sensor"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Tomorrow lowest price"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        unique_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" se3_tomorrow_low_price"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {% set data = namespace(prices=[]) %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {% for state in tomorrow_price['SE3'] %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {% set data.prices = data.prices + [(state.price / 1000)] %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {% endfor %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{min(data.prices)}}"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        attributes"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {% set data = namespace(prices=[]) %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {% for state in tomorrow_price['SE3'] %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              {% set data.prices = data.prices + [{'start':state.start, 'end':state.end, 'price': state.price/1000}] %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {% endfor %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {{data.prices}}"})})]})})}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
  `,(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/nordpool/nordpool_tomorrow_lowest_price.png",alt:"Screenshot: Trigger template: Tomorrow lowest price"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"能源仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘",children:"#"}),"能源仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["要在 ",(0,n.jsx)(e.strong,{children:"Energy"})," 仪表盘中使用 Nordpool 集成，在配置电网用电和产电时，请使用 ",(0,n.jsx)(e.strong,{children:"Use an entity with current price"})," 选项。"]}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
  `,(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/nordpool/nordpool_energy_dashboard.png",alt:"Screenshot: Create template sensor"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnordpool.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"数据获取与限制",text:"数据获取与限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"主要传感器",text:"主要传感器",depth:3},{id:"高峰与低谷传感器",text:"高峰与低谷传感器",depth:3},{id:"诊断传感器",text:"诊断传感器",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"示例",text:"示例",depth:2},{id:"ui-模板",text:"UI 模板",depth:3},{id:"yaml-模板",text:"YAML 模板",depth:3},{id:"明天的最低价格",text:"明天的最低价格",depth:3},{id:"能源仪表盘",text:"能源仪表盘",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Nord Pool",headingTitle:"Nord Pool",frontmatter:{title:"Nord Pool",ha_release:2024.12,ha_domain:"nordpool",ha_integration_type:"service",ha_category:["Energy prices"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@gjohansson-ST"],ha_platforms:["binary_sensor","diagnostics","sensor"],description:"如何与 Nord Pool 能源市场价格集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何与 Nord Pool 能源市场价格集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);