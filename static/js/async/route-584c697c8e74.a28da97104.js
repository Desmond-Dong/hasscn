"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["mrr"],{Q7G(e,i,s){s.N(i);var r=s.r("X1"),a=s.r("l");function n(e){let i={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...a.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(i.h1,{id:"islamic-prayer-times",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#islamic-prayer-times",children:"#"}),"Islamic Prayer Times"]}),`
`,(0,r.jsxs)(i.p,{children:[(0,r.jsx)(i.strong,{children:"Islamic Prayer Times"}),"（伊斯兰祷告时间）集成 以传感器（sensor）的形式显示穆斯林的各种祷告时间。"]}),`
`,(0,r.jsx)(i.p,{children:"此平台使用以下计算方法计算祷告时间："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"Shia Ithna-Ansari"}),`
`,(0,r.jsx)(i.li,{children:"Islamic Society of North America"}),`
`,(0,r.jsx)(i.li,{children:"University of Islamic Sciences, Karachi"}),`
`,(0,r.jsx)(i.li,{children:"Muslim World League"}),`
`,(0,r.jsx)(i.li,{children:"Umm Al-Qura University, Makkah"}),`
`,(0,r.jsx)(i.li,{children:"Egyptian General Authority of Survey"}),`
`,(0,r.jsx)(i.li,{children:"Institute of Geophysics, University of Tehran"}),`
`,(0,r.jsx)(i.li,{children:"Gulf Region"}),`
`,(0,r.jsx)(i.li,{children:"Kuwait"}),`
`,(0,r.jsx)(i.li,{children:"Qatar"}),`
`,(0,r.jsx)(i.li,{children:"Majlis Ugama Islam Singapura, Singapore"}),`
`,(0,r.jsx)(i.li,{children:"Union Organization islamic de France"}),`
`,(0,r.jsx)(i.li,{children:"Diyanet İşleri Başkanlığı, Turkiye"}),`
`,(0,r.jsx)(i.li,{children:"Spiritual Administration of Muslims of Russia"}),`
`,(0,r.jsx)(i.li,{children:"Moonsighting Committee Worldwide"}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"配置",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(i.p,{children:"要将 Islamic Prayer Times service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=islamic_prayer_times",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(i.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["转到 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:[`在右下角，选择
`,(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=islamic_prayer_times",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["搜索 ",(0,r.jsx)(i.strong,{children:"Islamic Prayer Times"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"集成传感器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成传感器",children:"#"}),"集成传感器"]}),`
`,(0,r.jsx)(i.p,{children:"该集成会添加以下传感器："}),`
`,(0,r.jsx)(i.p,{children:"sensors:"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"fajr: 显示今天的晨礼（fajr）祷告时间。"}),`
`,(0,r.jsx)(i.li,{children:"sunrise: 显示今天的日出时间，即晨礼祷告的结束时间。这是一个计算字段，可能与天文日出时间不完全相同。"}),`
`,(0,r.jsx)(i.li,{children:"dhuhr: 显示今天的晌礼（dhuhr）祷告时间。"}),`
`,(0,r.jsx)(i.li,{children:"asr: 显示今天的晡礼（asr）祷告时间。"}),`
`,(0,r.jsx)(i.li,{children:"maghrib: 显示今天的昏礼（maghrib）祷告时间。"}),`
`,(0,r.jsx)(i.li,{children:"isha: 显示今天的宵礼（isha）祷告时间。"}),`
`,(0,r.jsx)(i.li,{children:"midnight: 显示今天的午夜时间，即宵礼祷告的结束时间。这是一个计算字段，与凌晨 12 点不同。"}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"配置-1",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置-1",children:"#"}),"配置"]}),`
`,(0,r.jsxs)(i.h3,{id:"祷告计算方法",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#祷告计算方法",children:"#"}),"祷告计算方法"]}),`
`,(0,r.jsx)(i.p,{children:"默认值：Islamic Society of North America"}),`
`,(0,r.jsx)(i.p,{children:"祷告时间的计算方法。不同方法代表关于如何计算时间的不同思想流派。如果未指定，默认为 Islamic Society of North America。"}),`
`,(0,r.jsxs)(i.h3,{id:"纬度调整方法",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#纬度调整方法",children:"#"}),"纬度调整方法"]}),`
`,(0,r.jsx)(i.p,{children:"默认值：Middle of the night"}),`
`,(0,r.jsx)(i.p,{children:"用于调整高纬度地区时间的方法——例如，如果您在英国或瑞典查询时间。"}),`
`,(0,r.jsxs)(i.h3,{id:"午夜模式",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#午夜模式",children:"#"}),"午夜模式"]}),`
`,(0,r.jsx)(i.p,{children:"默认值：Standard (mid sunset to sunrise)"}),`
`,(0,r.jsxs)(i.h3,{id:"学派",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#学派",children:"#"}),"学派"]}),`
`,(0,r.jsx)(i.p,{children:"默认值：Shafi"}),`
`,(0,r.jsx)(i.p,{children:"用于调整晡礼（Asr）时间计算的方法，如果未指定，默认为 Shafi。"})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...a.R(),...e.components};return i?(0,r.jsx)(i,{...e,children:(0,r.jsx)(n,{...e})}):n(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fislamic_prayer_times.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"集成传感器",text:"集成传感器",depth:2},{id:"配置-1",text:"配置",depth:2},{id:"祷告计算方法",text:"祷告计算方法",depth:3},{id:"纬度调整方法",text:"纬度调整方法",depth:3},{id:"午夜模式",text:"午夜模式",depth:3},{id:"学派",text:"学派",depth:3}],title:"Islamic Prayer Times",headingTitle:"Islamic Prayer Times",frontmatter:{title:"Islamic Prayer Times",ha_release:.85,ha_domain:"islamic_prayer_times",ha_integration_type:"service",ha_category:["Calendars & to-dos"],ha_iot_class:"calculated",ha_config_flow:!0,ha_codeowners:["@engrbm87","@cpfair"],ha_platforms:["sensor"],description:"关于如何在 Home Assistant 中集成 Islamic Prayer Times 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 Islamic Prayer Times 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(i,{},{default:t})}}]);