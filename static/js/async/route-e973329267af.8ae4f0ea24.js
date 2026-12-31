"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tp"],{Fa(e,i,s){s.N(i);var n=s.r("X1"),r=s.r("l"),l=s.r("A");function a(e){let i={a:"a",br:"br",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(i.h1,{id:"daikin-ac",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#daikin-ac",children:"#"}),"Daikin AC"]}),`
`,(0,n.jsxs)(i.p,{children:[(0,n.jsx)(i.strong,{children:"Daikin"})," 集成 将 Daikin 空调系统集成到 Home Assistant 中。"]}),`
`,(0,n.jsx)(i.p,{children:"目前支持 Home Assistant 中的以下设备类型："}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"#climate",children:"气候"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"#sensor",children:"传感器"})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"#switch",children:"开关"})}),`
`]}),`
`,(0,n.jsxs)(i.h2,{id:"支持的硬件",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的硬件",children:"#"}),"支持的硬件"]}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:["欧洲版本的 Wifi 控制器单元 BRP069Axx，由 ONECTA 应用控制（",(0,n.jsx)(i.a,{href:"https://play.google.com/store/apps/details?id=com.daikineurope.online.controller",rel:"noopener noreferrer",target:"_blank",children:"Google Play"}),"，",(0,n.jsx)(i.a,{href:"https://apps.apple.com/fr/app/onecta/id1474811586?l=en-GB",rel:"noopener noreferrer",target:"_blank",children:"App Store"}),"，以前称为 ",(0,n.jsx)(i.a,{href:"https://play.google.com/store/apps/details?id=eu.daikin.remoapp",rel:"noopener noreferrer",target:"_blank",children:"Daikin Online Controller"}),"）。新版 Wifi 控制器单元 BRP069Bxx 也确认可正常工作。已测试可正常工作的设备包括 BRP069B41 和 BRP069B45。"]}),`
`,(0,n.jsxs)(i.li,{children:[`澳大利亚 Daikin Wifi 控制器：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:["BRP072A42，由 ",(0,n.jsx)(i.a,{href:"https://apps.apple.com/au/app/id917168708",rel:"noopener noreferrer",target:"_blank",children:"Daikin Mobile Controller (iOS)"}),"（",(0,n.jsx)(i.a,{href:"https://play.google.com/store/apps/details?id=ao.daikin.remoapp",rel:"noopener noreferrer",target:"_blank",children:"Android"}),`）应用操作。已确认可正常工作的型号包括：
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"Daikin Cora 系列反向循环分体式空调系统 2.5kW 制冷 FTXM25QVMA，支持运行模式、温度和风扇摆动（3d、水平、垂直）。"}),`
`,(0,n.jsx)(i.li,{children:"Daikin Alira X 系列（FTXM20YVMA 和 FTXM60WVMA）。"}),`
`]}),`
`]}),`
`,(0,n.jsx)(i.li,{children:"基于 BRP072Cxx 的设备（包括 Zena 设备）*。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:["美国版本的 Wifi 控制器单元（BRP072A43），由 ",(0,n.jsx)(i.a,{href:"https://play.google.com/store/apps/details?id=us.daikin.comfortcontrols",rel:"noopener noreferrer",target:"_blank",children:"Daikin Comfort Control"})," 应用控制。已确认可在 Daikin 壁挂式设备 FTXS09LVJU、FTXS15LVJU、FTXS18LVJU 和落地式设备 FVXS15NVJU 上正常工作，支持运行模式、温度、风扇摆动（3d、水平、垂直）。"]}),`
`,(0,n.jsx)(i.li,{children:"使用固件 2.8.0 的 BRP084Cxx 设备已在 Home Assistant 2025.9 中添加。"}),`
`,(0,n.jsxs)(i.li,{children:["澳大利亚版本的 Daikin Wifi 控制器，用于 ",(0,n.jsx)(i.strong,{children:"AirBase"})," 设备（BRP15B61），由 ",(0,n.jsx)(i.a,{href:"https://play.google.com/store/apps/details?id=au.com.daikin.airbase",rel:"noopener noreferrer",target:"_blank",children:"Daikin Airbase"})," 应用操作。"]}),`
`,(0,n.jsxs)(i.li,{children:["基于 ",(0,n.jsx)(i.strong,{children:"SKYFi"})," 的设备，由 SKYFi 应用操作*。"]}),`
`]}),`
`,(0,n.jsxs)(i.p,{children:["如果您的设备不在上述列表中，还有其他选择：购买并安装 ",(0,n.jsx)(i.a,{href:"https://codeberg.org/RevK/ESP32-Faikout",rel:"noopener noreferrer",target:"_blank",children:"ESP32-Faikout"}),"。"]}),`
`,(0,n.jsxs)(i.h2,{id:"配置",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(i.p,{children:"要将 Daikin AC device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=daikin",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(i.details,{children:[`
`,(0,n.jsx)(i.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(i.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[`
`,(0,n.jsx)(i.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[`
`,(0,n.jsxs)(i.p,{children:["转到 ",(0,n.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[`
`,(0,n.jsxs)(i.p,{children:[`在右下角，选择
`,(0,n.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=daikin",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[`
`,(0,n.jsxs)(i.p,{children:["搜索 ",(0,n.jsx)(i.strong,{children:"Daikin AC"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(i.li,{children:[`
`,(0,n.jsx)(i.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(i.p,{children:"如果您的设备设置了密码，请使用密码。如果设备有 API 密钥，请使用 API 密钥。在其他所有情况下，请将字段留空。"}),`
`,(0,n.jsxs)(l.P,{type:"note",title:"Note",children:[(0,n.jsx)(i.p,{children:`
如果您的 Daikin 设备与 Home Assistant 实例不在同一网络中（也就是说，您的网络是分段网络），请注意在发现期间会建立几个 UDP 连接：`}),(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:["从 Home Assistant 到 Daikin 控制器：",(0,n.jsx)(i.code,{children:"UDP:30000"})," => ",(0,n.jsx)(i.code,{children:"30050"})]}),`
`,(0,n.jsxs)(i.li,{children:["从 Daikin 控制器到 Home Assistant：",(0,n.jsx)(i.code,{children:"UDP:<random port>"})," => ",(0,n.jsx)(i.code,{children:"30000"})]}),`
`]}),(0,n.jsx)(i.p,{children:"如果符合这种情况，您可能需要相应地调整防火墙。"})]}),`
`,(0,n.jsxs)(i.h2,{id:"气候",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候",children:"#"}),"气候"]}),`
`,(0,n.jsxs)(i.p,{children:[(0,n.jsx)(i.code,{children:"daikin"})," 气候平台将 Daikin 空调系统集成到 Home Assistant 中，可控制以下参数的设置："]}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.a,{href:"/home-assistant/integrations/climate/index.html#action-set-hvac-mode",children:(0,n.jsx)(i.strong,{children:"set_hvac_mode"})}),"（",(0,n.jsx)(i.code,{children:"off"}),"、",(0,n.jsx)(i.code,{children:"heat"}),"、",(0,n.jsx)(i.code,{children:"cool"}),"、",(0,n.jsx)(i.code,{children:"heat_cool"})," 或 ",(0,n.jsx)(i.code,{children:"fan_only"}),"）"]}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/climate/index.html#action-set-temperature",children:(0,n.jsx)(i.strong,{children:"目标温度"})})}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/climate/index.html#action-turn-on",children:(0,n.jsx)(i.strong,{children:"打开/关闭"})})}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.a,{href:"/home-assistant/integrations/climate/index.html#action-set-fan-mode",children:(0,n.jsx)(i.strong,{children:"风扇模式"})}),"（速度）"]}),`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.a,{href:"/home-assistant/integrations/climate/index.html#action-set-swing-mode",children:(0,n.jsx)(i.strong,{children:"摆动模式"})})}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.a,{href:"/home-assistant/integrations/climate/index.html#action-set-preset-mode",children:(0,n.jsx)(i.strong,{children:"set_preset_mode"})}),"（away、none）"]}),`
`]}),`
`,(0,n.jsx)(i.p,{children:"显示当前室内温度。"}),`
`,(0,n.jsx)(i.p,{children:"当您的控制器支持区域温度控制（AirBase/SKYFi）时，集成还会为每个区域提供一个气候实体。"}),`
`,(0,n.jsxs)(i.h3,{id:"区域气候实体",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#区域气候实体",children:"#"}),"区域气候实体"]}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"每个区域气候实体可在系统设定点 ±2 °C 的范围内设置温度。"}),`
`,(0,n.jsx)(i.li,{children:"可以从区域气候实体或区域开关实体打开或关闭区域。两个实体保持同步，且任一实体都不会更改主 Daikin 气候实体的电源状态。"}),`
`,(0,n.jsx)(i.li,{children:"即使区域已关闭，您也可以调整其目标温度；一旦重新启用该区域，Daikin 就会应用已存储的设定点。"}),`
`,(0,n.jsx)(i.li,{children:"只有支持 Linear Zone Control 并公开区域温度表的控制器（例如 AirHub Touch Zone Controller、带 Linear Zone Control 的 AirBase/SKYFi 型号）才会创建这些额外的气候实体。"}),`
`]}),`
`,(0,n.jsxs)(i.p,{children:["主 Daikin 气候实体仍会提供 ",(0,n.jsx)(i.code,{children:"zone_temps"})," 属性，以便快速概览所有区域目标温度。"]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(i.p,{children:[`
某些型号不支持设置 `,(0,n.jsx)(i.strong,{children:"风扇速度"})," 或 ",(0,n.jsx)(i.strong,{children:"摆动模式"}),"。"]})}),`
`,(0,n.jsxs)(l.P,{type:"note",title:"Note",children:[(0,n.jsxs)(i.p,{children:[`
预设模式 `,(0,n.jsx)(i.strong,{children:"away"})," 对应 Daikin 的“Holiday Mode”：",(0,n.jsx)(i.br,{}),`
`,(0,n.jsx)(i.br,{}),`
`,(0,n.jsx)(i.em,{children:"当您长时间离家时，如果想关闭设备，可使用“Holiday mode”。"}),(0,n.jsx)(i.br,{}),`
`,(0,n.jsx)(i.br,{}),`
`,(0,n.jsx)(i.em,{children:"启用“Holiday mode”后，将执行以下操作："})]}),(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:(0,n.jsx)(i.em,{children:"所有已连接的设备都会关闭。"})}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.em,{children:"所有日程定时器都会被禁用。"}),`
:::`]}),`
`]}),(0,n.jsxs)(i.h2,{id:"传感器",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),(0,n.jsxs)(i.p,{children:[(0,n.jsx)(i.code,{children:"daikin"})," 传感器平台将 Daikin 空调系统集成到 Home Assistant 中，可按设备显示以下参数："]}),(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"室内温度"}),`
`,(0,n.jsx)(i.li,{children:"室内湿度"}),`
`,(0,n.jsx)(i.li,{children:"制冷模式下的每小时能耗"}),`
`,(0,n.jsx)(i.li,{children:"制热模式下的每小时能耗"}),`
`,(0,n.jsx)(i.li,{children:"今日总能耗（每小时更新，00:00 重置）"}),`
`]}),(0,n.jsx)(i.p,{children:"该集成会显示室外压缩机的以下参数："}),(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"室外温度"}),`
`,(0,n.jsx)(i.li,{children:"室外压缩机估算功耗（所有设备之和）"}),`
`,(0,n.jsx)(i.li,{children:"室外压缩机能耗（所有设备之和，00:00 重置）"}),`
`,(0,n.jsx)(i.li,{children:"室外压缩机频率"}),`
`]}),(0,n.jsx)(i.p,{children:":::note"}),(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"某些型号仅在开启时才报告室外温度。"}),`
`,(0,n.jsx)(i.li,{children:"某些型号没有湿度传感器。"}),`
`,(0,n.jsx)(i.li,{children:"某些型号不报告功率/能耗。"}),`
`,(0,n.jsx)(i.li,{children:`某些型号不报告压缩机频率。
:::`}),`
`]}),(0,n.jsx)(i.p,{children:":::note"}),(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"“室外压缩机能耗”和“室外压缩机估算功耗”传感器会在所有不同运行模式合计消耗 100 Wh 时更新。"}),`
`,(0,n.jsx)(i.li,{children:"“室外压缩机估算功耗”传感器根据上述能耗推算得出，并非由空调直接提供。"}),`
`,(0,n.jsx)(i.li,{children:"“制冷/制热”能耗传感器每小时更新一次，使用特定模式和特定空调上一小时的能耗。"}),`
`,(0,n.jsx)(i.li,{children:"“制冷”模式还包括“风扇”和“除湿”模式的功耗。"}),`
`,(0,n.jsx)(i.li,{children:`如果您有多个室内设备，“室外压缩机”传感器会被创建多次，但都会报告相同的值。您可以禁用除一个之外的所有传感器。
:::`}),`
`]}),(0,n.jsxs)(i.h2,{id:"开关",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),(0,n.jsx)(i.p,{children:"AirBase 和 SKYFi 设备提供可单独打开/关闭的区域（通常是房间）。"}),(0,n.jsxs)(i.p,{children:[`:::note
名称为 `,(0,n.jsx)(i.code,{children:"-"})," 的区域将被忽略，这与 AirBase 应用的行为一致。"]})]}),`
`,(0,n.jsx)(i.p,{children:"会为每个设备创建一个开关，用于切换设备的开启/关闭状态。这会将设备开启到之前的状态，或将其关闭。此开关与气候实体配合工作。"}),`
`,(0,n.jsx)(i.p,{children:"此外，在支持的设备上，可以使用开关切换 Daikin Streamer（空气净化器）功能。请注意，目前无法可靠检测特定设备是否支持 Streamer，因此即使实际不支持该功能，开关也可能出现在 UI 中。"}),`
`,(0,n.jsxs)(i.h2,{id:"更改区域",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改区域",children:"#"}),"更改区域"]}),`
`,(0,n.jsx)(i.p,{children:"欧洲和美国的控制器（很可能澳大利亚控制器也是如此）有一个 HTTP API 端点，允许您更改控制器区域，以便可以使用其他区域的应用。（有时这些控制器会被出口到无法下载控制器所在区域应用的地区。）"}),`
`,(0,n.jsxs)(i.p,{children:[(0,n.jsx)(i.code,{children:"http://Daikin-IP-Address/common/set_regioncode?reg=XX"})," 将 XX 替换为您选择的区域代码。"]}),`
`,(0,n.jsx)(i.p,{children:"当前已知的区域代码："}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"AU"}),`
`,(0,n.jsx)(i.li,{children:"EU"}),`
`,(0,n.jsx)(i.li,{children:"JP"}),`
`,(0,n.jsx)(i.li,{children:"US"}),`
`,(0,n.jsx)(i.li,{children:"TH"}),`
`]}),`
`,(0,n.jsxs)(i.p,{children:["如果您在使用某些应用（例如 Daikin ONECTA）时遇到问题，请尝试设置小写区域代码（例如 ",(0,n.jsx)(i.code,{children:"eu"}),"）。"]}),`
`,(0,n.jsxs)(i.h2,{id:"动作列表",children:[(0,n.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(i.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(i.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...r.R(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fdaikin.md"]={toc:[{id:"支持的硬件",text:"支持的硬件",depth:2},{id:"配置",text:"配置",depth:2},{id:"气候",text:"气候",depth:2},{id:"区域气候实体",text:"区域气候实体",depth:3},{id:"传感器",text:"传感器",depth:2},{id:"开关",text:"开关",depth:2},{id:"更改区域",text:"更改区域",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"Daikin AC",headingTitle:"Daikin AC",frontmatter:{title:"Daikin AC",ha_release:.59,ha_domain:"daikin",ha_integration_type:"device",ha_category:["Heat pumps & air conditioning"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@fredrike"],ha_platforms:["climate","diagnostics","sensor","switch"],description:"有关如何将 Daikin 空调设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Daikin 空调设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(i,{},{default:d})}}]);