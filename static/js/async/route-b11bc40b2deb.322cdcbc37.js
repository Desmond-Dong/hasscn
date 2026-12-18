"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ic7"],{u4(e,r,s){s.N(r);var n=s.r("X1"),i=s.r("l");function t(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"smart-meter-b-route",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#smart-meter-b-route",children:"#"}),"Smart Meter B Route"]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Smart Meter B Route"})," 集成 允许您通过 B Route 协议访问智能电表的数据。"]}),`
`,(0,n.jsxs)(r.h2,{id:"概述",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#概述",children:"#"}),"概述"]}),`
`,(0,n.jsxs)(r.p,{children:["此集成使您能够在 Home Assistant 中通过 B Route 协议访问和监控智能电表的家庭能耗数据。您需要一个兼容的 USB 适配器（dongle）以及您的 B Route 凭据来设置此集成。它已针对日本市场进行测试，大多数家庭都符合条件，智能电表的安装是免费的。您可以在东京电力公司（TEPCO）的",(0,n.jsx)(r.a,{href:"https://www.tepco.co.jp/en/pg/development/domestic/smartmeter-e.html",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"找到一些信息，其他电力公司可能也有类似的页面。"]}),`
`,(0,n.jsxs)(r.h2,{id:"前提条件",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(r.p,{children:`即使您与新电力零售商签订了合同，您仍然可以通过向地区电力公司（例如东京的 TEPCO）申请来使用此服务。
请确保您的供电不是公寓楼的集中供电。`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`兼容的 USB 适配器（已测试的有）：
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["来自 ",(0,n.jsx)(r.a,{href:"https://www.ratocsystems.com/products/wisun/usb-wisun/rs-wsuha/",rel:"noopener noreferrer",target:"_blank",children:"Ratoc Systems"})," 的 Wi-SUN USB 适配器。"]}),`
`,(0,n.jsxs)(r.li,{children:["来自 ",(0,n.jsx)(r.a,{href:"https://www.tessera.co.jp/product/rfmodul/rl7023stick-d_dss.html",rel:"noopener noreferrer",target:"_blank",children:"Tessera Technology Inc."})," 的 Wi-SUN Module RL7023 Stick-D/DSS。"]}),`
`,(0,n.jsxs)(r.li,{children:["来自 ",(0,n.jsx)(r.a,{href:"https://www.tessera.co.jp/product/rfmodul/rl7023stick-d_ips.html",rel:"noopener noreferrer",target:"_blank",children:"Tessera Technology Inc."})," 的 Wi-SUN Module RL7023 Stick-D/IPS（已停产）。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:"#obtaining-b-route-credentials",children:"从您的电力公司获取的 B Route 凭据"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:[`智能电表：
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"支持 B Route 协议的智能电表。"}),`
`,(0,n.jsx)(r.li,{children:"如果您是租户但房屋未配备智能电表，您需要联系您的房屋管理公司，因为安装是免费的，但可能需要获得许可。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"配置",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(r.p,{children:"要将 Smart Meter B Route device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=route_b_smart_meter",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(r.details,{children:[`
`,(0,n.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["转到 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`在右下角，选择
`,(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=route_b_smart_meter",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["搜索 ",(0,n.jsx)(r.strong,{children:"Smart Meter B Route"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Device"})}),"：Wi-SUN USB 适配器，从 Home Assistant 发现的 USB 串行设备中选择。Home Assistant 发现的适配器已被自动选中。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"B Route ID"})}),"：来自您电力公司的 B Route ID。请参阅",(0,n.jsx)(r.a,{href:"#obtaining-b-route-credentials",children:"获取 B Route 凭据"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Password"})}),"：来自您电力公司的 B Route 密码。"]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:"信号覆盖范围",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#信号覆盖范围",children:"#"}),"信号覆盖范围"]}),`
`,(0,n.jsx)(r.p,{children:"Wi-SUN USB 适配器的典型信号覆盖范围在室内约为 50 米，在室外可达 200 米，具体取决于墙壁、干扰和其他障碍物等环境因素。"}),`
`,(0,n.jsxs)(r.h2,{id:"获取-b-route-凭据",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取-b-route-凭据",children:"#"}),"获取 B Route 凭据"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"联系您的电力公司"}),"：联系您的电力供应商并索取您的 B Route 凭据。例如，如果您住在东京，请联系 TEPCO。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"提供必要信息"}),"：您可能需要提供您的智能电表 ID、客户 ID 或其他身份识别信息。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"接收凭据"}),"：您的电力公司将为您提供用于访问 B Route 数据的用户 ID 和密码。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"请参阅以下链接申请您的 B Route 凭据："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://www.hepco.co.jp/network/electric_life/service/electronic_meter/b_route_service_low.html",rel:"noopener noreferrer",target:"_blank",children:"北海道电力"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://nw.tohoku-epco.co.jp/consignment/request/other/",rel:"noopener noreferrer",target:"_blank",children:"东北电力"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"http://www.tepco.co.jp/pg/consignment/liberalization/smartmeter-broute.html",rel:"noopener noreferrer",target:"_blank",children:"东京电力（TEPCO）"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://www.chuden.co.jp/home/smartmeter/intro/use/index.html",rel:"noopener noreferrer",target:"_blank",children:"中部电力"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"http://www.rikuden.co.jp/nw_kojin/b_routeservice.html",rel:"noopener noreferrer",target:"_blank",children:"北陆电力"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"http://www.kepco.co.jp/corporate/smartmeter/routeb/routeb_how.html",rel:"noopener noreferrer",target:"_blank",children:"关西电力"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://www.energia.co.jp/nw/safety/smartmeter/route-b.html",rel:"noopener noreferrer",target:"_blank",children:"中国电力"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://www.yonden.co.jp/nw/b_root/index.html",rel:"noopener noreferrer",target:"_blank",children:"四国电力"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://www.kyuden.co.jp/td_service_meter_b-root_index.html",rel:"noopener noreferrer",target:"_blank",children:"九州电力"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://www.okiden.co.jp/business-support/service/smartmeter/b-route/index.html",rel:"noopener noreferrer",target:"_blank",children:"冲绳电力"})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"获取您的每月用电量数据",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取您的每月用电量数据",children:"#"}),"获取您的每月用电量数据"]}),`
`,(0,n.jsxs)(r.p,{children:["默认情况下，您获得的数据是自过去某个未知日期以来的总用电量。如果您想获取每月用电量数据，可以使用 ",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/utility_meter/index.html",children:"utility_meter"})," 集成。"]}),`
`,(0,n.jsxs)(r.h2,{id:"获取您的每月费用数据",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取您的每月费用数据",children:"#"}),"获取您的每月费用数据"]}),`
`,(0,n.jsxs)(r.p,{children:["要获取每月费用数据，您可以将 ",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/template/index.html",children:"template sensor"})," 集成 与 ",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/utility_meter/index.html",children:"utility_meter"})," 集成 结合使用。您需要知道您的电价（每 kWh 的费用）才能计算费用。例如，如果您使用的是东京燃气（Tokyo Gas）且价格取决于您的用量，您可以使用以下模板，并将计量单位设置为您的货币每 kWh（例如 JPY/kWh）以及相应的传感器名称："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(r.code,{children:[(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"raw %"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"set consumption = states('sensor.tokyo_gas_electricity_monthly_consumption') | float(0) %"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"if consumption < 120 %"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]}),`
`,(0,n.jsx)(r.span,{className:"line",children:(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:"29.9"})}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"elif consumption < 300 %"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]}),`
`,(0,n.jsx)(r.span,{className:"line",children:(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:"35.41"})}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"else %"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]}),`
`,(0,n.jsx)(r.span,{className:"line",children:(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:"37.47"})}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"endif %"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"endraw %"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]})]})})}),`
`,(0,n.jsxs)(r.h2,{id:"数据更新",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(r.p,{children:"此集成每 5 分钟轮询一次智能电表。"}),`
`,(0,n.jsxs)(r.h2,{id:"移除-集成",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除-集成",children:"#"}),"移除 集成"]}),`
`,(0,n.jsx)(r.p,{children:"此 集成 遵循标准的 集成 移除流程，无需额外步骤。"}),`
`,(0,n.jsxs)(r.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["前往 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(r.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(r.strong,{children:"删除"}),`。
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"设备"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"集线器"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"服务"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:["要确认，请选择",(0,n.jsx)(r.strong,{children:"删除"}),`。
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(r.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(r.strong,{children:"移除"}),"或",(0,n.jsx)(r.strong,{children:"保留"}),`。
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(r.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...i.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Froute_b_smart_meter.md"]={toc:[{id:"概述",text:"概述",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"信号覆盖范围",text:"信号覆盖范围",depth:3},{id:"获取-b-route-凭据",text:"获取 B Route 凭据",depth:2},{id:"获取您的每月用电量数据",text:"获取您的每月用电量数据",depth:2},{id:"获取您的每月费用数据",text:"获取您的每月费用数据",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"移除-集成",text:"移除 集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Smart Meter B Route",headingTitle:"Smart Meter B Route",frontmatter:{title:"Smart Meter B Route",ha_release:2025.1,ha_domain:"route_b_smart_meter",ha_integration_type:"device",ha_category:["Meters & monitoring"],ha_iot_class:"Local Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@SeraphicRav"],ha_platforms:["sensor"],description:"使用 B Route 集成您的智能电表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"使用 B Route 集成您的智能电表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:l})}}]);