"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["yfk"],{Qns(e,i,n){n.N(i);var s=n.r("X1"),a=n.r("l");function r(e){let i={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...a.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(i.h1,{id:"rainmachine",children:[(0,s.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rainmachine",children:"#"}),"RainMachine"]}),`
`,(0,s.jsxs)(i.p,{children:[(0,s.jsx)(i.strong,{children:"RainMachine"})," 集成 是用于集成所有与 ",(0,s.jsx)(i.a,{href:"https://www.rainmachine.com/",rel:"noopener noreferrer",target:"_blank",children:"RainMachine 智能 Wi-Fi 洒水控制器"})," 相关平台的主要集成。"]}),`
`,(0,s.jsx)(i.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,s.jsxs)(i.ul,{children:[`
`,(0,s.jsx)(i.li,{children:"二进制传感器"}),`
`,(0,s.jsx)(i.li,{children:"按钮"}),`
`,(0,s.jsx)(i.li,{children:"传感器"}),`
`,(0,s.jsx)(i.li,{children:"开关"}),`
`]}),`
`,(0,s.jsxs)(i.p,{children:["请注意，某些实体（entity）默认处于",(0,s.jsx)(i.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"禁用状态"}),"。如果您缺少某个传感器或二进制传感器，请检查已配置的集成！"]}),`
`,(0,s.jsxs)(i.h2,{id:"配置",children:[(0,s.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,s.jsx)(i.p,{children:"要将 RainMachine device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,s.jsx)(i.p,{children:(0,s.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rainmachine",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,s.jsxs)(i.details,{children:[`
`,(0,s.jsx)(i.summary,{children:"手动配置步骤"}),`
`,(0,s.jsx)(i.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,s.jsxs)(i.ul,{children:[`
`,(0,s.jsxs)(i.li,{children:[`
`,(0,s.jsx)(i.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,s.jsxs)(i.li,{children:[`
`,(0,s.jsxs)(i.p,{children:["转到 ",(0,s.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,s.jsxs)(i.li,{children:[`
`,(0,s.jsxs)(i.p,{children:[`在右下角，选择
`,(0,s.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rainmachine",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,s.jsxs)(i.li,{children:[`
`,(0,s.jsxs)(i.p,{children:["搜索 ",(0,s.jsx)(i.strong,{children:"RainMachine"})," 并选择它。"]}),`
`]}),`
`,(0,s.jsxs)(i.li,{children:[`
`,(0,s.jsx)(i.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(i.h2,{id:"配置选项",children:[(0,s.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,s.jsx)(i.p,{children:"该集成有两个配置选项："}),`
`,(0,s.jsxs)(i.ol,{children:[`
`,(0,s.jsx)(i.li,{children:"“默认区域运行时间”：设置打开区域开关时的默认持续时间（默认：600 秒）。可以通过动作（action）覆盖此设置（见下文）。"}),`
`,(0,s.jsx)(i.li,{children:"“使用应用中的运行时间”：如果启用，将使用该区域在 RainMachine 应用中最后一次手动打开时的区域专属运行时间——这允许您使用 RainMachine 应用为每个区域设置默认时间，而不是为所有区域使用相同的默认时间。"}),`
`]}),`
`,(0,s.jsxs)(i.h2,{id:"动作列表",children:[(0,s.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,s.jsxs)(i.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,s.jsx)(i.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,s.jsxs)(i.h2,{id:"控制您的设备",children:[(0,s.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制您的设备",children:"#"}),"控制您的设备"]}),`
`,(0,s.jsx)(i.p,{children:"Home Assistant 加载后，将为每个已启用的程序和区域添加新的开关。它们的工作方式符合预期："}),`
`,(0,s.jsxs)(i.ul,{children:[`
`,(0,s.jsx)(i.li,{children:"程序开/关：启动/停止程序"}),`
`,(0,s.jsx)(i.li,{children:"区域开/关：启动/停止区域（使用上述配置选项确定运行时长）"}),`
`]}),`
`,(0,s.jsx)(i.p,{children:"程序和区域是相互关联的。当程序运行时，您会看到程序和区域的开关都处于打开状态；关闭其中任何一个都会关闭另一个（就像在 Web 应用中一样）。"}),`
`,(0,s.jsxs)(i.h2,{id:"实体可用性",children:[(0,s.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体可用性",children:"#"}),"实体可用性"]}),`
`,(0,s.jsx)(i.p,{children:"许多 RainMachine 实体默认处于启用状态。其他实体（例如与流量传感器相关的实体）如果仅适用于部分控制器，则默认处于禁用状态。您可以在 RainMachine 控制器的设备页面中查看该控制器的所有实体，并根据需要启用/禁用它们。"}),`
`,(0,s.jsxs)(i.h2,{id:"固件更新",children:[(0,s.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#固件更新",children:"#"}),"固件更新"]}),`
`,(0,s.jsxs)(i.p,{children:["该集成包含一个",(0,s.jsx)(i.a,{href:"/home-assistant/integrations/update/index.html",children:"更新实体"}),"，可提供最新可用 RainMachine 固件版本的信息。固件更新可以直接从 Home Assistant 触发并安装到您的 RainMachine 控制器上。"]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...a.R(),...e.components};return i?(0,s.jsx)(i,{...e,children:(0,s.jsx)(r,{...e})}):r(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Frainmachine.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"控制您的设备",text:"控制您的设备",depth:2},{id:"实体可用性",text:"实体可用性",depth:2},{id:"固件更新",text:"固件更新",depth:2}],title:"RainMachine",headingTitle:"RainMachine",frontmatter:{title:"RainMachine",ha_release:.69,ha_domain:"rainmachine",ha_integration_type:"device",ha_category:["Garden & plants"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@bachya"],ha_platforms:["binary_sensor","button","diagnostics","select","sensor","switch","update"],description:"有关如何在 Home Assistant 中集成 RainMachine 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 RainMachine 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(i,{},{default:t})}}]);