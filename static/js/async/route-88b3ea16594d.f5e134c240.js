"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["7fk"],{WPY(e,t,r){r.N(t);var s=r.r("X1"),l=r.r("l"),d=r.r("A");function n(e){let t={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(t.h1,{id:"kostal-plenticore-solar-inverter",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#kostal-plenticore-solar-inverter",children:"#"}),"Kostal Plenticore Solar Inverter"]}),`
`,(0,s.jsxs)(t.p,{children:[(0,s.jsx)(t.strong,{children:"Kostal Plenticore"})," 集成 集成允许您从 ",(0,s.jsx)(t.a,{href:"https://www.kostal-solar-electric.com/",rel:"noopener noreferrer",target:"_blank",children:"Kostal Plenticore"})," 太阳能逆变器获取数据，并将其集成到您的 Home Assistant 安装中。它还允许您更改逆变器的一些设置值。"]}),`
`,(0,s.jsx)(t.p,{children:"该集成使用 REST-API 接口，这也是内置 Web-UI 所使用的接口，因此使用相同的密码。"}),`
`,(0,s.jsxs)(t.h2,{id:"安装商访问",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装商访问",children:"#"}),"安装商访问"]}),`
`,(0,s.jsx)(t.p,{children:"该集成支持使用主密钥（Master key）和服务代码（Service Code）进行安装商级别访问。这可以访问未来新增的、通常仅限认证安装商使用的设置。"}),`
`,(0,s.jsxs)(d.P,{type:"warning",title:"Warning",children:[(0,s.jsx)(t.p,{children:`
使用安装商凭据：`}),(0,s.jsxs)(t.ul,{children:[`
`,(0,s.jsx)(t.li,{children:"仅应在您完全理解其影响的情况下进行"}),`
`,(0,s.jsx)(t.li,{children:"可能会使您的保修失效"}),`
`,(0,s.jsx)(t.li,{children:"如果设置配置不当，可能会损坏您的设备"}),`
`,(0,s.jsx)(t.li,{children:`应格外谨慎地进行
:::`}),`
`]}),(0,s.jsx)(t.p,{children:"要启用安装商访问，请在添加集成时将您的主密钥设置为密码，并填写服务代码。"}),(0,s.jsx)(t.p,{children:"有关获取安装商凭据的信息，请查阅您的设备文档或联系认证安装商。"}),(0,s.jsxs)(t.h2,{id:"配置",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),(0,s.jsx)(t.p,{children:"要将 Kostal Plenticore Solar Inverter device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),(0,s.jsx)(t.p,{children:(0,s.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=kostal_plenticore",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(t.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),(0,s.jsxs)(t.details,{children:[`
`,(0,s.jsx)(t.summary,{children:"手动配置步骤"}),(0,s.jsx)(t.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),(0,s.jsxs)(t.ul,{children:[`
`,(0,s.jsxs)(t.li,{children:[`
`,(0,s.jsx)(t.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,s.jsxs)(t.li,{children:[`
`,(0,s.jsxs)(t.p,{children:["转到 ",(0,s.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(t.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,s.jsxs)(t.li,{children:[`
`,(0,s.jsxs)(t.p,{children:[`在右下角，选择
`,(0,s.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=kostal_plenticore",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(t.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,s.jsxs)(t.li,{children:[`
`,(0,s.jsxs)(t.p,{children:["搜索 ",(0,s.jsx)(t.strong,{children:"Kostal Plenticore Solar Inverter"})," 并选择它。"]}),`
`]}),`
`,(0,s.jsxs)(t.li,{children:[`
`,(0,s.jsx)(t.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]})]}),(0,s.jsxs)(t.h2,{id:"传感器",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),(0,s.jsxs)(t.p,{children:["该集成默认禁用大多数传感器。您可以在",(0,s.jsx)(t.em,{children:"实体"}),"页面中启用它们。传感器分为两组，一组用于过程数据，另一组用于设置值。"]}),(0,s.jsx)(t.p,{children:`:::note
Plenticore 逆变器提供了更多的数据端点，其中一些还取决于固件版本。如果您缺少过程数据值，请提交包含必要信息的 issue 或发起 pull request。`})]}),`
`,(0,s.jsxs)(t.h3,{id:"过程数据传感器",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#过程数据传感器",children:"#"}),"过程数据传感器"]}),`
`,(0,s.jsx)(t.p,{children:"库中提供以下传感器："}),`









































































































































































































































































































































































































































`,(0,s.jsxs)(t.table,{children:[(0,s.jsx)(t.thead,{children:(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.th,{children:"名称"}),(0,s.jsx)(t.th,{children:"单位"}),(0,s.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,s.jsxs)(t.tbody,{children:[(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Inverter State"}),(0,s.jsx)(t.td,{}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"逆变器的状态。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Solar Power"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"所有直流组串的总和（包括电池）。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Grid Power"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"从电网获取（+）/馈入电网（-）的功率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Power from Battery"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"用于家庭用电的电池功率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Power from Grid"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"用于家庭用电的电网功率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Power from PV"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"用于家庭用电的光伏功率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Power"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"用于家庭用电的功率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"AC Power"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"逆变器的输出功率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"DC1 Power"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"组串 1 的功率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"DC2 Power"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"组串 2 的功率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"DC3 Power"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"组串 3 的功率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"DC1 Voltage"}),(0,s.jsx)(t.td,{children:"V"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"组串 1 的电压。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"DC2 Voltage"}),(0,s.jsx)(t.td,{children:"V"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"组串 2 的电压。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"DC3 Voltage"}),(0,s.jsx)(t.td,{children:"V"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"组串 3 的电压。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"DC1 Current"}),(0,s.jsx)(t.td,{children:"A"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"组串 1 的电流。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"DC2 Current"}),(0,s.jsx)(t.td,{children:"A"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"组串 2 的电流。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"DC3 Current"}),(0,s.jsx)(t.td,{children:"A"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"组串 3 的电流。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"PV to Battery Power"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"用于为电池充电的功率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy Manager State"}),(0,s.jsx)(t.td,{}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"能量管理器的状态。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery Cycles"}),(0,s.jsx)(t.td,{}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"完整充/放电循环次数。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery Power"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"从电池获取（+）/馈入电池（-）的功率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery SoC"}),(0,s.jsx)(t.td,{children:"%"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"电池的 SoC。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Autarky Day"}),(0,s.jsx)(t.td,{children:"%"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当日的自给率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Autarky Month"}),(0,s.jsx)(t.td,{children:"%"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当月的自给率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Autarky Year"}),(0,s.jsx)(t.td,{children:"%"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当年的自给率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Autarky Total"}),(0,s.jsx)(t.td,{children:"%"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"总自给率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Own Consumption Rate Day"}),(0,s.jsx)(t.td,{children:"%"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当日的自用率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Own Consumption Rate Month"}),(0,s.jsx)(t.td,{children:"%"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当月的自用率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Own Consumption Rate Year"}),(0,s.jsx)(t.td,{children:"%"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当年的自用率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Own Consumption Rate Total"}),(0,s.jsx)(t.td,{children:"%"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"总自用率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption Day"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当日的家庭用电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption Month"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当月的家庭用电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption Year"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当年的家庭用电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption Total"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"家庭用电总量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption from Battery Day"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当日来自电池的家庭用电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption from Battery Month"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当月来自电池的家庭用电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption from Battery Year"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当年来自电池的家庭用电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption from Battery Total"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"来自电池的家庭用电总量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption from Grid Day"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当日来自电网的家庭用电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption from Grid Month"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当月来自电网的家庭用电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption from Grid Year"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当年来自电网的家庭用电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption from Grid Total"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"来自电网的家庭用电总量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption from PV Day"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当日来自光伏的家庭用电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption from PV Month"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当月来自光伏的家庭用电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption from PV Year"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当年来自光伏的家庭用电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Home Consumption from PV Total"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"来自光伏的家庭用电总量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy PV1 Day"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当日光伏组串 1 的发电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy PV1 Month"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当月光伏组串 1 的发电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy PV1 Year"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当年光伏组串 1 的发电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy PV1 Total"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"光伏组串 1 的总发电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy PV2 Day"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当日光伏组串 2 的发电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy PV2 Month"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当月光伏组串 2 的发电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy PV2 Year"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当年光伏组串 2 的发电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy PV2 Total"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"光伏组串 2 的总发电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy PV3 Day"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当日光伏组串 3 的发电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy PV3 Month"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当月光伏组串 3 的发电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy PV3 Year"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当年光伏组串 3 的发电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy PV3 Total"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"光伏组串 3 的总发电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy Yield Day"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsxs)(t.td,{style:{textAlign:"left"},children:["当日的",(0,s.jsx)(t.a,{href:"##energy-yield",children:"发电量"}),"。"]})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy Yield Month"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsxs)(t.td,{style:{textAlign:"left"},children:["当月的",(0,s.jsx)(t.a,{href:"##energy-yield",children:"发电量"}),"。"]})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy Yield Year"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsxs)(t.td,{style:{textAlign:"left"},children:["当年的",(0,s.jsx)(t.a,{href:"##energy-yield",children:"发电量"}),"。"]})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy Yield Total"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsxs)(t.td,{style:{textAlign:"left"},children:[(0,s.jsx)(t.a,{href:"##energy-yield",children:"发电量"}),"总量。"]})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy Discharge to Grid Day"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当日从电池放电至电网的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy Discharge to Grid Month"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当月从电池放电至电网的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy Discharge to Grid Year"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当年从电池放电至电网的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy Discharge to Grid Total"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"从电池放电至电网的总电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery Charge from Grid Day"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当日从电网为电池充电的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery Charge from Grid Month"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当月从电网为电池充电的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery Charge from Grid Year"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当年从电网为电池充电的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery Charge from Grid Total"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"从电网为电池充电的总电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery Charge from PV Day"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当日在直流侧由光伏为电池充电的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery Charge from PV Month"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当月在直流侧由光伏为电池充电的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery Charge from PV Year"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当年在直流侧由光伏为电池充电的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery Charge from PV Total"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"在直流侧由光伏为电池充电的总电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery Discharge Day"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当日在直流侧从电池放电的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery Discharge Month"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当月直流侧来自光伏用于为电池充电的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery Discharge Year"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当年直流侧来自光伏用于为电池充电的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery Discharge Total"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"直流侧来自光伏用于为电池充电的总电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy to Grid Day"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当日馈入电网的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy to Grid Month"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当月馈入电网的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy to Grid Year"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当年馈入电网的电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Energy to Grid Total"}),(0,s.jsx)(t.td,{children:"kWh"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"自系统安装以来馈入电网的总电量。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Sum power of all PV DC inputs"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"所有光伏直流输入共同提供的总功率。"})]})]})]}),`
`,(0,s.jsx)(d.P,{type:"note",title:"Note",children:(0,s.jsxs)(t.p,{children:[`
逆变器不直接提供馈入电网电量的相关数据，但 `,(0,s.jsx)(t.code,{children:"pykoplenti"})," 库通过虚拟过程数据提供了该数据。"]})}),`
`,(0,s.jsxs)(t.h4,{id:"能源仪表盘的配置",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘的配置",children:"#"}),"能源仪表盘的配置"]}),`
`,(0,s.jsxs)(t.p,{children:["以下传感器可用于",(0,s.jsx)(t.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘"}),"："]}),`





















`,(0,s.jsxs)(t.table,{children:[(0,s.jsx)(t.thead,{children:(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.th,{children:"能源仪表盘"}),(0,s.jsx)(t.th,{style:{textAlign:"left"},children:"传感器"})]})}),(0,s.jsxs)(t.tbody,{children:[(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"电网消耗"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"Home Consumption from Grid Total"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"太阳能产量"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"Energy PV1 Total, Energy PV2 Total, Energy PV3 Total"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"电池系统"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"Battery Discharge Total, Battery Charge from PV Total"})]})]})]}),`
`,(0,s.jsx)(d.P,{type:"note",title:"Note",children:(0,s.jsx)(t.p,{children:`
部分能量在直流侧测量，部分在交流侧测量，因此由于直流和交流之间的损耗，数值可能略有差异。`})}),`
`,(0,s.jsxs)(t.h3,{id:"配置实体",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置实体",children:"#"}),"配置实体"]}),`
`,(0,s.jsx)(t.p,{children:"以下实体可用于设备配置："}),`















































`,(0,s.jsxs)(t.table,{children:[(0,s.jsx)(t.thead,{children:(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.th,{children:"名称"}),(0,s.jsx)(t.th,{children:"单位"}),(0,s.jsx)(t.th,{children:"域"}),(0,s.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,s.jsxs)(t.tbody,{children:[(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery min home consumption"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{children:"Number"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"电池的最小家庭用电功率"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery min Soc"}),(0,s.jsx)(t.td,{children:"%"}),(0,s.jsx)(t.td,{children:"Number"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"电池的最小 SoC"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery dynamic SoC"}),(0,s.jsx)(t.td,{}),(0,s.jsx)(t.td,{children:"Select"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"动态 SoC"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery smart control"}),(0,s.jsx)(t.td,{}),(0,s.jsx)(t.td,{children:"Switch"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"启用智能电池控制"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery strategy"}),(0,s.jsx)(t.td,{}),(0,s.jsx)(t.td,{children:"Switch"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"电池策略"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Shadow management"}),(0,s.jsx)(t.td,{}),(0,s.jsx)(t.td,{children:"Switch"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"光伏组串阴影管理"})]})]})]}),`
`,(0,s.jsx)(t.p,{children:"如果您使用安装商访问进行连接，您还可以使用以下传感器："}),`

















`,(0,s.jsxs)(t.table,{children:[(0,s.jsx)(t.thead,{children:(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.th,{children:"名称"}),(0,s.jsx)(t.th,{children:"单位"}),(0,s.jsx)(t.th,{children:"域"}),(0,s.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,s.jsx)(t.tbody,{children:(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery manual charge"}),(0,s.jsx)(t.td,{}),(0,s.jsx)(t.td,{children:"Switch"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"强制电池从交流侧充电"})]})})]}),`
`,(0,s.jsx)(d.P,{type:"note",title:"Note",children:(0,s.jsx)(t.p,{children:`
设置值的变化频率较低，因此这些传感器每 5 分钟才轮询一次。`})}),`
`,(0,s.jsxs)(t.h4,{id:"电池策略",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池策略",children:"#"}),"电池策略"]}),`
`,(0,s.jsx)(t.p,{children:"该传感器默认开启，对应 Kostal Plenticore Plus 文档中的“自动（Automatically）”模式。此模式推荐用于降雪较少的地区。"}),`
`,(0,s.jsx)(t.p,{children:"关闭该传感器对应“自动经济（Automatically economical）”模式。因此，逆变器会自动控制电池充电，但当光伏能量长期不足以给电池充电时，会关闭电池。此模式推荐用于降雪较多的地区。"}),`
`,(0,s.jsxs)(t.h4,{id:"电池智能控制",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池智能控制",children:"#"}),"电池智能控制"]}),`
`,(0,s.jsx)(t.p,{children:"电池智能控制传感器显示为一个标记为“电池充电/使用模式”的选择字段，有三个选项："}),`
`,(0,s.jsxs)(t.ul,{children:[`
`,(0,s.jsxs)(t.li,{children:[(0,s.jsx)(t.strong,{children:"None"}),"：当有多余的光伏能量时，电池立即充电。"]}),`
`,(0,s.jsxs)(t.li,{children:[(0,s.jsx)(t.strong,{children:"Battery:SmartBatteryControl:Enable"}),"：电池充电会优化电网馈电和电池充电。当电网馈电被限制为（例如）Plenticore Plus 峰值功率的 70% 时，推荐使用此设置。"]}),`
`,(0,s.jsxs)(t.li,{children:[(0,s.jsx)(t.strong,{children:"Battery:TimeControl:Enable"}),"：可以在不同时间（电价时段）灵活配置电池充电/放电。详细设置必须在 Kostal Plenticore Plus 逆变器的 Web 前端上进行。此选项会激活时间控制的电池使用模式。"]}),`
`]}),`
`,(0,s.jsxs)(t.h4,{id:"电池手动充电",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池手动充电",children:"#"}),"电池手动充电"]}),`
`,(0,s.jsxs)(t.p,{children:[`电池手动充电传感器允许您强制将电池充电至 100%，无论光伏发电量或家庭用电情况如何。
此设置仅在使用安装商访问时可用，因此应像使用安装商访问一样谨慎使用。
更多信息请参阅`,(0,s.jsx)(t.a,{href:"#installer-access",children:"安装商访问"}),"。"]}),`
`,(0,s.jsxs)(t.h4,{id:"阴影管理",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#阴影管理",children:"#"}),"阴影管理"]}),`
`,(0,s.jsx)(t.p,{children:"阴影管理开关会根据所支持的直流组串自动创建。"}),`
`,(0,s.jsxs)(t.h2,{id:"number",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#number",children:"#"}),"Number"]}),`
`,(0,s.jsx)(t.p,{children:"以下 Number 实体可用。这些值也可以从 Home Assistant 中更改。"}),`























`,(0,s.jsxs)(t.table,{children:[(0,s.jsx)(t.thead,{children:(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.th,{children:"名称"}),(0,s.jsx)(t.th,{children:"单位"}),(0,s.jsx)(t.th,{children:"RW"}),(0,s.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,s.jsxs)(t.tbody,{children:[(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery min home Ccnsumption"}),(0,s.jsx)(t.td,{children:"W"}),(0,s.jsx)(t.td,{children:"RW"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"电池的最小家庭用电功率。"})]}),(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Battery min SoC"}),(0,s.jsx)(t.td,{children:"%"}),(0,s.jsx)(t.td,{children:"RW"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"电池的最小 SoC。"})]})]})]}),`
`,(0,s.jsxs)(t.h2,{id:"诊断",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断",children:"#"}),"诊断"]}),`
`,(0,s.jsx)(t.p,{children:"以下诊断传感器可用。"}),`















`,(0,s.jsxs)(t.table,{children:[(0,s.jsx)(t.thead,{children:(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.th,{children:"名称"}),(0,s.jsx)(t.th,{children:"数据类型"}),(0,s.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,s.jsx)(t.tbody,{children:(0,s.jsxs)(t.tr,{children:[(0,s.jsx)(t.td,{children:"Active errors"}),(0,s.jsx)(t.td,{children:"Integer"}),(0,s.jsx)(t.td,{style:{textAlign:"left"},children:"当前活动错误的数量。"})]})})]}),`
`,(0,s.jsxs)(t.h2,{id:"kostal-术语",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#kostal-术语",children:"#"}),"Kostal 术语"]}),`
`,(0,s.jsx)(t.p,{children:"一些传感器名称使用了 Kostal 逆变器中的术语："}),`
`,(0,s.jsxs)(t.h3,{id:"自给率autarky",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自给率autarky",children:"#"}),"自给率（Autarky）"]}),`
`,(0,s.jsx)(t.p,{children:"您自己的系统所覆盖的家庭用电比例，以百分比表示。Kostal 也将其称为自给自足程度。该值越高，您从电网购买的电能就越少。"}),`
`,(0,s.jsxs)(t.h3,{id:"发电量energy-yield",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发电量energy-yield",children:"#"}),"发电量（Energy yield）"]}),`
`,(0,s.jsxs)(t.p,{children:["逆变器输送到您家庭和电网的电能，来自太阳能电池板（光伏）和电池。发电量与太阳能产量并不相同，因为它不包括用于为电池充电的光伏电能。要跟踪太阳能产量，请使用",(0,s.jsx)(t.a,{href:"#configuration-of-the-energy-dashboard",children:"能源仪表盘的配置"}),"下列出的传感器。"]}),`
`,(0,s.jsxs)(t.h3,{id:"自用率own-consumption-rate",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自用率own-consumption-rate",children:"#"}),"自用率（Own consumption rate）"]}),`
`,(0,s.jsx)(t.p,{children:"您自己使用的太阳能发电量占所生产太阳能的比例，以百分比表示。Kostal 也将其称为自发自用率。"})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:t}={...l.R(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(n,{...e})}):n(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fkostal_plenticore.md"]={toc:[{id:"安装商访问",text:"安装商访问",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"过程数据传感器",text:"过程数据传感器",depth:3},{id:"能源仪表盘的配置",text:"能源仪表盘的配置",depth:4},{id:"配置实体",text:"配置实体",depth:3},{id:"电池策略",text:"电池策略",depth:4},{id:"电池智能控制",text:"电池智能控制",depth:4},{id:"电池手动充电",text:"电池手动充电",depth:4},{id:"阴影管理",text:"阴影管理",depth:4},{id:"number",text:"Number",depth:2},{id:"诊断",text:"诊断",depth:2},{id:"kostal-术语",text:"Kostal 术语",depth:2},{id:"自给率autarky",text:"自给率（Autarky）",depth:3},{id:"发电量energy-yield",text:"发电量（Energy yield）",depth:3},{id:"自用率own-consumption-rate",text:"自用率（Own consumption rate）",depth:3}],title:"Kostal Plenticore Solar Inverter",headingTitle:"Kostal Plenticore Solar Inverter",frontmatter:{title:"Kostal Plenticore Solar Inverter",ha_release:2021.5,ha_domain:"kostal_plenticore",ha_integration_type:"device",ha_category:["Solar & batteries"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@stegm"],ha_platforms:["diagnostics","number","select","sensor","switch"],description:"关于如何在 Home Assistant 中集成 Kostal Plenticore 太阳能逆变器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 Kostal Plenticore 太阳能逆变器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(t,{},{default:i})}}]);