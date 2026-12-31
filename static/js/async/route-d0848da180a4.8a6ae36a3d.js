"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["52o"],{eHW(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l");function o(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"poolsense",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#poolsense",children:"#"}),"PoolSense"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://www.proautomation.co/",rel:"noopener noreferrer",target:"_blank",children:"PoolSense"})," 是一款智能泳池监测器，通过 SigFox 将数据发布到云端。PoolSense 免去了您修复泳池水质问题所花费的时间和精力。PoolSense 智能泳池监测器中的精准传感器会按固定时间间隔将数据发送到云服务器。"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 目前支持以下信息："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"氯含量"}),`
`,(0,r.jsx)(s.li,{children:"pH 值"}),`
`,(0,r.jsx)(s.li,{children:"水温"}),`
`,(0,r.jsx)(s.li,{children:"电池"}),`
`,(0,r.jsx)(s.li,{children:"pH 状态指示器"}),`
`,(0,r.jsx)(s.li,{children:"氯状态指示器"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"您需要使用该设备配套的独立应用程序注册用户名和密码。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"https://play.google.com/store/apps/details?id=co.proautomation.app.poolSense",rel:"noopener noreferrer",target:"_blank",children:"Google"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"https://apps.apple.com/app/id1288535609",rel:"noopener noreferrer",target:"_blank",children:"Apple"})}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 PoolSense device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=poolsense",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=poolsense",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"PoolSense"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"提示",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提示",children:"#"}),"提示"]}),`
`,(0,r.jsx)(s.p,{children:"建议您使用以下传感器创建自己的卡片："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"sensor.poolsense_chlorine"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"sensor.poolsense_ph"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"sensor.poolsense_battery"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"sensor.poolsense_temperature"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"sensor.poolsense_last_seen"})}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["将 ",(0,r.jsx)(s.code,{children:"sensor.poolsense_ph_status"})," 和 ",(0,r.jsx)(s.code,{children:"sensor.poolsense_chlorine_status"})," 保留为徽章（badge）。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(o,{...e})}):o(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fpoolsense.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"提示",text:"提示",depth:2}],title:"PoolSense",headingTitle:"PoolSense",frontmatter:{title:"PoolSense",ha_release:.113,ha_domain:"poolsense",ha_integration_type:"device",ha_category:["Pools & spas"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@haemishkyd"],ha_platforms:["binary_sensor","sensor"],description:"如何将您的 PoolSense 设备集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将您的 PoolSense 设备集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:l})}}]);