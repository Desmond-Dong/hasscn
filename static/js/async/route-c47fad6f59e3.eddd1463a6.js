"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["c4k"],{iOJ(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),t=i.r("A");function h(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"geolocation",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#geolocation",children:"#"}),"Geolocation"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"地理位置（Geolocation）"}),"集成为您的家附近的真实世界事件提供实体（entity），例如天气事件、森林火灾或地震。每个实体都有坐标以及到该集成所监测位置（通常是您的家）的距离。这使您可以在地图上查看它，并在自动化中对其做出反应。"]}),`
`,(0,n.jsxs)(t.P,{type:"note",title:"Note",children:[(0,n.jsxs)(s.p,{children:[`
`,(0,n.jsx)(s.strong,{children:"构建块集成"})]}),(0,n.jsx)(s.p,{children:"此 geolocation 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,n.jsx)(s.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 geolocation 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,n.jsx)(s.p,{children:"如果您的某个集成具有此构建块，本页面将记录 geolocation 构建块所提供的功能。"})]}),`
`,(0,n.jsxs)(s.h2,{id:"关于地理位置实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于地理位置实体",children:"#"}),"关于地理位置实体"]}),`
`,(0,n.jsx)(s.p,{children:"每个地理位置实体代表集成数据源中的一个事件，例如一次地震或一场森林火灾。地理位置实体是临时的，因此您无法提前选择某个特定实体。例如，尚未发生的地震没有对应的实体。地理位置实体也不属于任何设备（device），因此您不会在设备页面上找到它们。"}),`
`,(0,n.jsxs)(s.p,{children:["要选择地理位置实体，您需要使用集成的来源（source）：集成添加到其所有地理位置实体上的一个短名称。地图卡片和地理位置触发器（trigger）使用来源一次性选择某个集成的所有事件。有关每个集成的来源，请参阅",(0,n.jsx)(s.a,{href:"#integrations-that-provide-geolocation-entities",children:"提供地理位置实体的集成"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"在仪表盘上显示地理位置事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在仪表盘上显示地理位置事件",children:"#"}),"在仪表盘上显示地理位置事件"]}),`
`,(0,n.jsxs)(s.p,{children:["要在地图上查看事件，请添加一个提供地理位置实体的集成。事件会显示在",(0,n.jsx)(s.strong,{children:"地图"}),"仪表盘上，您也可以使用地图卡片在自己的仪表盘上显示它们。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["从",(0,n.jsx)(s.a,{href:"#integrations-that-provide-geolocation-entities",children:"提供地理位置实体的集成"}),`列表中添加一个集成。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["GDACS、GeoJSON 和 GeoNet NZ Quakes 可在",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"中添加。"]}),`
`,(0,n.jsxs)(s.li,{children:["其他集成需要在您的 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件中设置。请按照集成页面上的步骤操作。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.li,{children:"在设置过程中，选择您想查看的事件，例如，通过设置围绕您家的半径。可用的筛选条件取决于集成。"}),`
`,(0,n.jsxs)(s.li,{children:["要查看事件，请在侧边栏中选择",(0,n.jsx)(s.strong,{children:"地图"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"结果：地图会显示符合您筛选条件的事件。"}),`
`,(0,n.jsx)(s.li,{children:"当数据源中出现新事件时，集成会为其创建一个实体，并显示在地图上。当事件不再出现在数据源中时，集成会移除该实体。"}),`
`,(0,n.jsx)(s.li,{children:"如果没有匹配的事件，地图上不会显示任何事件。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`可选：要在您自己的仪表盘上显示事件，请添加一个地图卡片：
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["在您的仪表盘中",(0,n.jsx)(s.a,{href:"/home-assistant/dashboards/map/index.html#adding-the-map-card-to-a-dashboard",children:"添加地图卡片"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在卡片设置中，在",(0,n.jsx)(s.strong,{children:"地理位置来源"}),`下，选择该集成的来源。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["每个集成的来源可以在",(0,n.jsx)(s.a,{href:"#integrations-that-provide-geolocation-entities",children:"提供地理位置实体的集成"}),"中找到。"]}),`
`,(0,n.jsxs)(s.li,{children:["该列表仅显示当前存在的事件的来源。如果列表中没有该来源，请自行输入。详情请参阅",(0,n.jsx)(s.a,{href:"#troubleshooting",children:"故障排除"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"获取家附近事件的通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取家附近事件的通知",children:"#"}),"获取家附近事件的通知"]}),`
`,(0,n.jsx)(s.p,{children:"要在您选择的区域（例如您家附近）发生事件（如地震）时收到通知，请创建一个使用地理位置触发器的自动化（automation）。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["添加一个提供地理位置实体的集成，如",(0,n.jsx)(s.a,{href:"#showing-geolocation-events-on-a-dashboard",children:"在仪表盘上显示地理位置事件"}),"中所述。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/zones/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/zones.svg",alt:"Open 设置 > 区域、标签与地理位置区域 in your Home Assistant instance."})}),"中创建您想监测的地理位置区域（zone）。为避免该区域影响人员和设备的显示位置，请开启",(0,n.jsx)(s.strong,{children:"被动模式"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["创建一个使用",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/geo_location/index.html",children:"地理位置触发器"}),"的自动化。输入集成的来源，选择该区域，并在",(0,n.jsx)(s.strong,{children:"事件"}),"下保持",(0,n.jsx)(s.strong,{children:"进入"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["可选：要仅对某些事件做出反应，请添加一个",(0,n.jsx)(s.a,{href:"/home-assistant/conditions/template/index.html",children:"模板条件（condition）"}),"来检查事件的属性。"]}),`
`,(0,n.jsxs)(s.li,{children:[`添加一个发送通知的动作（action），然后保存自动化。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["有关完整的自动化示例，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/geo_location/index.html#automation-get-a-notification-about-a-bush-fire-near-your-home",children:"森林火灾示例"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"提供地理位置实体的集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提供地理位置实体的集成",children:"#"}),"提供地理位置实体的集成"]}),`
`,(0,n.jsx)(s.p,{children:"以下集成会创建地理位置实体。每项显示集成名称，后跟其来源："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/integrations/gdacs/index.html",children:"全球灾害预警与协调系统（GDACS）"}),"：",(0,n.jsx)(s.code,{children:"gdacs"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/integrations/geo_json_events/index.html",children:"GeoJSON"}),"：",(0,n.jsx)(s.code,{children:"geo_json_events"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/integrations/geonetnz_quakes/index.html",children:"GeoNet NZ Quakes"}),"：",(0,n.jsx)(s.code,{children:"geonetnz_quakes"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/integrations/ign_sismologia/index.html",children:"IGN Sismología"}),"：",(0,n.jsx)(s.code,{children:"ign_sismologia"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/integrations/nsw_rural_fire_service_feed/index.html",children:"NSW Rural Fire Service Incidents"}),"：",(0,n.jsx)(s.code,{children:"nsw_rural_fire_service_feed"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/integrations/qld_bushfire/index.html",children:"Queensland Bushfire Alert"}),"：",(0,n.jsx)(s.code,{children:"qld_bushfire"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/integrations/usgs_earthquakes_feed/index.html",children:"美国地质调查局地震灾害（USGS）"}),"：",(0,n.jsx)(s.code,{children:"usgs_earthquakes_feed"})]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"地理位置状态",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#地理位置状态",children:"#"}),"地理位置状态"]}),`
`,(0,n.jsxs)(s.p,{children:["地理位置实体（entity）的状态（state）是事件到集成所监测位置的距离，四舍五入到小数点后一位，例如 ",(0,n.jsx)(s.code,{children:"12.3"}),"。默认情况下，这是您家的位置。单位由集成决定。大多数集成使用公里，如果您的 Home Assistant 使用美制单位系统，一些集成会切换为英里。"]}),`
`,(0,n.jsx)(s.p,{children:"此外，实体还可以具有以下状态。每项显示界面标签，后跟存储的状态："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"不可用"}),"（",(0,n.jsx)(s.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"未知"}),"（",(0,n.jsx)(s.code,{children:"unknown"}),"）：距离未知。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"地理位置属性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#地理位置属性",children:"#"}),"地理位置属性"]}),`
`,(0,n.jsx)(s.p,{children:"每个地理位置实体具有以下属性。每项显示您在 Home Assistant 界面中看到的标签，后跟 Home Assistant 存储该属性时使用的属性名称："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"来源"}),"（",(0,n.jsx)(s.code,{children:"source"}),"）：创建该实体的集成的来源，例如 ",(0,n.jsx)(s.code,{children:"gdacs"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"纬度"}),"（",(0,n.jsx)(s.code,{children:"latitude"}),"）：事件的纬度，四舍五入到小数点后五位。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"经度"}),"（",(0,n.jsx)(s.code,{children:"longitude"}),"）：事件的经度，四舍五入到小数点后五位。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["许多集成会添加自己的属性，例如事件（incident）的类型或状态。要仅对某些事件做出反应，请在",(0,n.jsx)(s.a,{href:"/home-assistant/conditions/template/index.html",children:"模板条件"}),"中检查这些属性。"]}),`
`,(0,n.jsxs)(s.h2,{id:"触发器列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"地图卡片设置中未列出地理位置来源"}),`
`,(0,n.jsxs)(s.h3,{id:"症状地理位置来源下未列出任何来源",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状地理位置来源下未列出任何来源",children:"#"}),"症状：地理位置来源下未列出任何来源"]}),`
`,(0,n.jsxs)(s.p,{children:["在地图卡片设置中，您想添加一个地理位置来源，但在",(0,n.jsx)(s.strong,{children:"地理位置来源"}),"下没有列出任何来源。列表也可能显示",(0,n.jsx)(s.strong,{children:"没有可用的地理位置来源"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"地理位置来源"}),"列表仅显示您已添加且当前有事件的集成的来源。地图卡片不会为您添加集成。如果您尚未添加提供地理位置实体的集成，则列表为空。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`检查您是否已添加提供地理位置实体的集成：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"并查找该集成。对于在 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中设置的集成，请检查该文件。"]}),`
`,(0,n.jsxs)(s.li,{children:["有关集成列表，请参阅",(0,n.jsx)(s.a,{href:"#integrations-that-provide-geolocation-entities",children:"提供地理位置实体的集成"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果您尚未添加，请按照",(0,n.jsx)(s.a,{href:"#showing-geolocation-events-on-a-dashboard",children:"在仪表盘上显示地理位置事件"}),"中的步骤操作。"]}),`
`,(0,n.jsxs)(s.li,{children:[`如果已添加集成但其来源仍未列出，则说明当前没有匹配的事件。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["请自行输入来源，例如 ",(0,n.jsx)(s.code,{children:"gdacs"}),"，然后选择",(0,n.jsx)(s.strong,{children:"保存"}),"。一旦集成为事件创建实体，事件就会显示在地图上。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您预期会看到某个事件，请检查集成的筛选条件（例如围绕您家的半径），并在需要时将其放宽。对于 GDACS、GeoJSON 和 GeoNet NZ Quakes，设置后无法更改筛选条件：请删除该集成，然后使用更宽的筛选条件重新添加。对于其他集成，请在您的 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件中更改筛选条件，然后重启 Home Assistant。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["如果集成提供了数据提供者的名称，列表会显示数据提供者的名称而不是来源。例如，来源 ",(0,n.jsx)(s.code,{children:"gdacs"})," 会显示为",(0,n.jsx)(s.strong,{children:"全球灾害预警与协调系统"}),"。"]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(h,{...e})}):h(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgeo_location.md"]={toc:[{id:"关于地理位置实体",text:"关于地理位置实体",depth:2},{id:"在仪表盘上显示地理位置事件",text:"在仪表盘上显示地理位置事件",depth:2},{id:"获取家附近事件的通知",text:"获取家附近事件的通知",depth:2},{id:"提供地理位置实体的集成",text:"提供地理位置实体的集成",depth:2},{id:"地理位置状态",text:"地理位置状态",depth:2},{id:"地理位置属性",text:"地理位置属性",depth:3},{id:"触发器列表",text:"触发器列表",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状地理位置来源下未列出任何来源",text:"症状：地理位置来源下未列出任何来源",depth:3},{id:"说明",text:"说明",depth:4},{id:"解决方法",text:"解决方法",depth:4}],title:"Geolocation",headingTitle:"Geolocation",frontmatter:{title:"Geolocation",ha_release:.78,ha_domain:"geo_location",ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"在地图上显示您家附近的事件（如地震和森林火灾），并在自动化中使用它们。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在地图上显示您家附近的事件（如地震和森林火灾），并在自动化中使用它们。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);