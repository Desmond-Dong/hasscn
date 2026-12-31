"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hr"],{Ge9(e,r,s){s.N(r);var t=s.r("X1"),n=s.r("l");function i(e){let r={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(r.h1,{id:"aurora",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#aurora",children:"#"}),"Aurora"]}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:"Aurora"})," 集成 使用 ",(0,t.jsx)(r.a,{href:"https://www.swpc.noaa.gov/products/aurora-30-minute-forecast",rel:"noopener noreferrer",target:"_blank",children:"NOAA 极光预报"})," 操作，根据当前的太阳耀斑活动，让您知道未来 30 分钟内极光是否可能在您的家庭位置可见。"]}),`
`,(0,t.jsx)(r.p,{children:"此服务返回一个 0-100 的数字，表示在您的纬度/经度处当前可见极光的可能性。默认情况下，此传感器设置为当您所在位置的报告可能性 > 75 时触发。它每 5 分钟更新一次。"}),`
`,(0,t.jsxs)(r.h2,{id:"配置",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(r.p,{children:"要将 Aurora service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(r.p,{children:(0,t.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=aurora",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:["转到 ",(0,t.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[`在右下角，选择
`,(0,t.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=aurora",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:["搜索 ",(0,t.jsx)(r.strong,{children:"Aurora"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsx)(r.p,{children:"您可以通过多次添加该集成来配置多个位置。"}),`
`,(0,t.jsxs)(r.h2,{id:"选项",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,t.jsx)(r.p,{children:"安装后，您可以通过点击集成上的“选项”链接来调整此位置的阈值。"}),`
`,(0,t.jsxs)(r.h2,{id:"传感器",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,t.jsx)(r.p,{children:"该集成将为您配置的每个位置添加两个传感器："}),`




















`,(0,t.jsxs)(r.table,{children:[(0,t.jsx)(r.thead,{children:(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.th,{children:"传感器类型"}),(0,t.jsx)(r.th,{children:"值"}),(0,t.jsx)(r.th,{children:"描述"})]})}),(0,t.jsxs)(r.tbody,{children:[(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:"binary_sensor"}),(0,t.jsx)(r.td,{children:"on/off"}),(0,t.jsx)(r.td,{children:"on = 极光可见概率高，off = 可见概率低"})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:"sensor"}),(0,t.jsx)(r.td,{children:"% 值"}),(0,t.jsx)(r.td,{children:"可见概率百分比"})]})]})]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Faurora.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"传感器",text:"传感器",depth:2}],title:"Aurora",headingTitle:"Aurora",frontmatter:{title:"Aurora",ha_release:.39,ha_domain:"aurora",ha_integration_type:"service",ha_category:["Forecasts"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@djtimca"],ha_platforms:["binary_sensor","sensor"],description:"了解极光何时可能在您所在位置可见 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"了解极光何时可能在您所在位置可见 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:a})}}]);