"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["89y"],{Mw(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.p,{children:["地理位置区域（zone）允许您在地图上指定某些区域。它们支持",(0,i.jsx)(e.a,{href:"/home-assistant/getting-started/presence-detection/index.html",children:"区域在场检测"}),"。这些信息可用于自动化中。例如，在您离开家后启动吸尘器，或在您离开办公室时启动家中的供暖。"]}),`
`,(0,i.jsxs)(e.p,{children:["为您想要实现自动化的每个地点创建一个地理位置区域，例如工作地点、学校和家。可以使用不同的技术来检测这些区域中的在场情况。一种常见的方法是使用手机进行基于应用的检测。地理位置区域自动化可与",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/person/index.html",children:"人员（person）"}),"和",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/device_tracker/index.html",children:"设备追踪器（device tracker）"}),"实体配合使用。"]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
    `,(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/zone/zones-page.png",alt:"Home Assistant 中地理位置区域页面的截图。地图上显示了家和超市区域及其圆形范围，列表中显示了家、健身房、学校、超市和工作地点区域。"}),`
    地理位置区域页面，地图上的区域与区域列表并排显示。
`]}),`
`,(0,i.jsxs)(e.h2,{id:"关于家庭地理位置区域",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于家庭地理位置区域",children:"#"}),"关于家庭地理位置区域"]}),`
`,(0,i.jsxs)(e.p,{children:["在",(0,i.jsx)(e.a,{href:"/home-assistant/getting-started/onboarding/index.html",children:"入门引导过程"}),"中，Home Assistant 会询问您的家庭位置。您可以手动输入，也可以让 Home Assistant 自动检测。该位置被用于创建半径为 100 米（m）的家庭地理位置区域。家庭地理位置区域是一个特殊的、预定义的区域，具有一些使其区别于其他区域的特性。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"此区域的名称由您的 Home Assistant 安装名称定义（默认为“Home”）。"}),`
`,(0,i.jsx)(e.li,{children:"家庭地理位置区域无法删除，并在区域配置页面上以家的图标标识。"}),`
`,(0,i.jsxs)(e.li,{children:["基于位置的集成会使用家庭地理位置区域的位置。例如，",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/sun/index.html",children:"Sun 集成"}),"使用它来计算太阳相对于您家的位置。"]}),`
`,(0,i.jsx)(e.li,{children:"在入门引导期间，Home Assistant 使用该位置来定义单位系统和时区等设置。如果您之后更改位置，单位系统和时区将不再自动更改。"}),`
`,(0,i.jsxs)(e.li,{children:["位于家庭地理位置区域内的人员和设备会显示在",(0,i.jsx)(e.a,{href:"/home-assistant/dashboards/dashboards/index.html#map-dashboard",children:"地图仪表盘"}),"的家庭地理位置区域上。当多个人在家时，他们会在家的图标上方共享一个气泡。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"添加新区域或编辑区域",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加新区域或编辑区域",children:"#"}),"添加新区域或编辑区域"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
如果您已按照`,(0,i.jsx)(e.a,{href:"/home-assistant/integrations/zone/index.html#editing-zones-in-yaml",children:"在 YAML 中编辑区域"}),"和",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/homeassistant/index.html#editing-the-general-settings-in-yaml",children:"在 YAML 中编辑常规设置"}),"中的说明，在 YAML 中配置了区域或某些常规设置，则无法使用用户界面编辑它们。"]})}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/zones/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/zones.svg",alt:"Open 设置 > 区域、标签与地理位置区域 in your Home Assistant instance."})}),"，并选择",(0,i.jsx)(e.strong,{children:"地理位置区域"}),"标签页。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"列表中的每个区域都有一个彩色图标，与其在地图上的颜色相匹配。"}),`
`,(0,i.jsx)(e.li,{children:"在宽屏幕上，您的区域也会显示在列表旁边的地图上。选择列表中的一个区域，地图会缩放到该区域。将鼠标指向地图上的某个区域可查看其名称。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["要编辑现有区域，请选择编辑 [mdi:edit] 按钮。要添加新区域，请选择",(0,i.jsx)(e.strong,{children:"创建区域"}),"。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在宽屏幕上，新区域从地图中心开始。在选择",(0,i.jsx)(e.strong,{children:"创建区域"}),"之前，请先将地图移动到正确的位置。"]}),`
`,(0,i.jsxs)(e.li,{children:["要在某人当前所在的位置添加区域，请打开该",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/person/index.html",children:"人员"}),"的 更多信息对话框，并选择",(0,i.jsx)(e.strong,{children:"从当前位置创建区域"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["为您的区域命名，例如 ",(0,i.jsx)(e.code,{children:"Nina's office"})," 或 ",(0,i.jsx)(e.code,{children:"school"}),"。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["家庭地理位置区域始终使用您的 Home Assistant 安装名称。要更改家的名称，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open 设置 > 系统 > 常规 in your Home Assistant instance."})}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["从 ",(0,i.jsx)(e.a,{href:"https://pictogrammers.com/library/mdi/",rel:"noopener noreferrer",target:"_blank",children:"Material Design Icons"})," 中选择任意图标，并在名称前加上 ",(0,i.jsx)(e.code,{children:"mdi:"})," 前缀。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["例如，",(0,i.jsx)(e.code,{children:"mdi:school"}),"、",(0,i.jsx)(e.code,{children:"mdi:briefcase"}),"、",(0,i.jsx)(e.code,{children:"mdi:home"}),"、",(0,i.jsx)(e.code,{children:"mdi:cart"})," 或 ",(0,i.jsx)(e.code,{children:"mdi:castle"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"家庭地理位置区域的图标无法更改。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"要更改位置，请执行以下操作之一："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["搜索地址或地点：在",(0,i.jsx)(e.strong,{children:"搜索地址"}),"中输入，然后按 ",(0,i.jsx)(e.kbd,{children:"Enter"})," 或选择",(0,i.jsx)(e.strong,{children:"搜索"})," [mdi:map-search-outline]。从搜索结果中选择该地点。地图上的标记会移动到该地点，",(0,i.jsx)(e.strong,{children:"纬度"}),"和",(0,i.jsx)(e.strong,{children:"经度"}),"会随之更新。半径不会改变。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"纬度"}),"和",(0,i.jsx)(e.strong,{children:"经度"}),"中输入 GPS 坐标。"]}),`
`,(0,i.jsx)(e.li,{children:"拖动地图上的图标。"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["搜索请求会直接发送到 ",(0,i.jsx)(e.a,{href:"https://www.openstreetmap.org/",rel:"noopener noreferrer",target:"_blank",children:"OpenStreetMap"}),"，后者可能会收到您的 IP 地址。详情请参阅 ",(0,i.jsx)(e.a,{href:"https://osmfoundation.org/wiki/Privacy_Policy",rel:"noopener noreferrer",target:"_blank",children:"OpenStreetMap 隐私政策"}),"。Home Assistant 不会存储地址，只存储坐标。"]}),`
`,(0,i.jsxs)(e.p,{children:["要更改区域半径，请拖动区域圆形边缘上的手柄，或以米为单位编辑",(0,i.jsx)(e.strong,{children:"半径"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/zone/zone_edit_ui.png",alt:"添加或编辑区域的用户界面截图"})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["如果您想在前端隐藏该区域，并且不将该区域用于设备追踪器状态，请启用",(0,i.jsx)(e.strong,{children:"被动模式（Passive）"}),"。您仍然可以在自动化中使用它。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["对于家庭地理位置区域，",(0,i.jsx)(e.strong,{children:"被动模式"}),"不可用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["要保存更改，如果您正在编辑区域，请选择",(0,i.jsx)(e.strong,{children:"保存"}),"；如果您正在添加新区域，请选择",(0,i.jsx)(e.strong,{children:"创建"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"在宽屏幕上，您还可以直接在列表旁边的地图上移动和调整区域大小，而无需打开某个区域。拖动区域即可移动它，或拖动其圆形边缘上的手柄来更改半径。更改会立即保存。被动区域也会显示在此地图上，但当您打开页面时，地图会自动适配到您的其他区域。"}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中编辑区域",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中编辑区域",children:"#"}),"在 YAML 中编辑区域"]}),`
`,(0,i.jsxs)(e.p,{children:["也可以通过 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 配置区域。如果您在 YAML 中定义这些设置，则无法在用户界面中编辑它们。它们将显示为灰色。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"zone"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" School"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    latitude"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 32.8773367"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    longitude"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" -117.2494053"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    radius"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 250"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    icon"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mdi:school"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Work"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    latitude"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 32.8753367"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    longitude"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" -117.2474053"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  # This will override the default home zone"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Home"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    latitude"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 32.8793367"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    longitude"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" -117.2474053"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    radius"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    icon"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mdi:account-multiple"})]})]})})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 区域的友好名称。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"latitude"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 区域中心点的纬度。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" float"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"longitude"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 区域中心点的经度。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" float"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"radius"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 区域的半径（米）。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"icon"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 代替名称显示的图标。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"passive"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅将该区域用于自动化，在前端隐藏它，并且不将该区域用于设备追踪器状态。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" boolean"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]})]})})}),`
`,(0,i.jsx)(e.p,{children:"要查找某个地点的纬度和经度："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"在 Bing Maps 中，右键单击并复制坐标。"}),`
`,(0,i.jsxs)(e.li,{children:["在 Google Maps 中，右键单击并选择",(0,i.jsx)(e.strong,{children:"这是什么地方？"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"home-assistant-如何判断某人是否在某个区域内",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-如何判断某人是否在某个区域内",children:"#"}),"Home Assistant 如何判断某人是否在某个区域内"]}),`
`,(0,i.jsxs)(e.p,{children:["Home Assistant 使用",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/person/index.html",children:"人员（person）"}),"或",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/device_tracker/index.html",children:"设备追踪器（device tracker）"}),"报告的位置及其 GPS 精度。GPS 精度会在该位置周围形成一个圆圈：设备位于该圆圈内的某个位置。"]}),`
`,(0,i.jsx)(e.p,{children:"默认情况下，只要设备的 GPS 精度圆圈接触到某个区域，该设备就被视为在该区域内。因此，靠近某个区域但报告较差 GPS 精度的设备可能被视为在该区域内，即使它实际上并不在。"}),`
`,(0,i.jsxs)(e.h3,{id:"改进的区域在场检测",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#改进的区域在场检测",children:"#"}),"改进的区域在场检测"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Labs 预览",children:(0,i.jsxs)(e.p,{children:[`
需要`,(0,i.jsx)(e.strong,{children:"改进的区域在场检测"})," Labs 预览功能。请在 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/labs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/labs.svg",alt:"Open 设置 > 系统 > Labs in your Home Assistant instance."})})," 中启用它。"]})}),`
`,(0,i.jsxs)(e.p,{children:["启用",(0,i.jsx)(e.strong,{children:"改进的区域在场检测"}),"后，Home Assistant 使用更严格的方法："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"只有当设备的整个 GPS 精度圆圈都位于某个区域内时，该设备才被视为在该区域内。"}),`
`,(0,i.jsx)(e.li,{children:"只有当设备的 GPS 精度圆圈不再接触某个区域时，该设备才被视为在该区域外。"}),`
`,(0,i.jsx)(e.li,{children:"当 GPS 精度圆圈仅部分与区域重叠时，设备将保持其之前的区域状态。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"这减少了报告较差 GPS 精度的靠近区域的设备造成的误判到达。报告较差 GPS 精度的设备可能永远不会被视为在较小的区域内，因此请确保您的区域足够大。"}),`
`,(0,i.jsx)(e.p,{children:"请注意："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"当您启用或禁用该功能时，区域状态会立即更新。这可能会运行由进入或离开区域触发的自动化。"}),`
`,(0,i.jsxs)(e.li,{children:["某些设备会报告它们所在的区域。例如，",(0,i.jsx)(e.a,{href:"https://companion.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Companion 应用"}),"就可以做到。对于这些设备，Home Assistant 使用设备报告的区域，此功能不适用。"]}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant 仅在运行期间保留之前的区域状态。重启后，如果设备的第一个位置仅部分与某个区域重叠，则该设备被视为在该区域外。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"状态",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态",children:"#"}),"状态"]}),`
`,(0,i.jsxs)(e.p,{children:["地理位置区域的状态是一个数字，表示当前位于该区域中的 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open 人员 in your Home Assistant instance."})})," 数量。"]}),`
`,(0,i.jsx)(e.p,{children:"区域中的人员数量对自动化很有帮助。例如，您可以判断是否有人在家、是否只有一个人在家，或者是否没有人在家。这同样适用于所有其他区域。"}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(e.p,{children:"地理位置区域为自动化提供触发器、条件和动作。您可以使用它们在人员或被追踪的设备进入或离开某个区域时做出反应，或检查某个区域是否有人。"}),`
`,(0,i.jsxs)(e.h2,{id:"触发器列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,i.jsxs)(e.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,i.jsxs)(e.h2,{id:"条件列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件列表",children:"#"}),"条件列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/index.html",children:"条件参考"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"动作列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"地理位置区域自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#地理位置区域自动化示例",children:"#"}),"地理位置区域自动化示例"]}),`
`,(0,i.jsx)(e.p,{children:"这些示例展示了如何在自动化中使用区域触发器和条件。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化nina-到达工作地点时通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化nina-到达工作地点时通知",children:"#"}),"自动化：Nina 到达工作地点时通知"]}),`
`,(0,i.jsx)(e.p,{children:"当 Nina 进入工作区域时，此自动化会向您的手机发送通知。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：进入区域
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：Nina（",(0,i.jsx)(e.code,{children:"person.nina"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"区域"}),"：Work（",(0,i.jsx)(e.code,{children:"zone.work"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,i.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"工作地点到达通知的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when Nina arrives at work"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: zone.entered"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: person.nina"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        zone: zone.work"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Nina arrived at work."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化家中无人时关闭办公室风扇",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化家中无人时关闭办公室风扇",children:"#"}),"自动化：家中无人时关闭办公室风扇"]}),`
`,(0,i.jsx)(e.p,{children:"当家庭区域变为无人时，此自动化会检查 Nina 是否不在家庭区域，并关闭办公室风扇。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：区域占用清空
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"区域"}),"：Home（",(0,i.jsx)(e.code,{children:"zone.home"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),`：不在区域内
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：Nina（",(0,i.jsx)(e.code,{children:"person.nina"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"区域"}),"：Home（",(0,i.jsx)(e.code,{children:"zone.home"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：关闭风扇
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：Office fan（",(0,i.jsx)(e.code,{children:"fan.office"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"家中无人时关闭办公室风扇的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off the office fan when home is empty"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: zone.occupancy_cleared"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        zone: zone.home"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: zone.not_in_zone"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: person.nina"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        zone: zone.home"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: fan.turn_off"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: fan.office"})})]})})}),`
`]}),`
`]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fzone.md"]={toc:[{id:"关于家庭地理位置区域",text:"关于家庭地理位置区域",depth:2},{id:"添加新区域或编辑区域",text:"添加新区域或编辑区域",depth:2},{id:"在-yaml-中编辑区域",text:"在 YAML 中编辑区域",depth:2},{id:"home-assistant-如何判断某人是否在某个区域内",text:"Home Assistant 如何判断某人是否在某个区域内",depth:2},{id:"改进的区域在场检测",text:"改进的区域在场检测",depth:3},{id:"状态",text:"状态",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"触发器列表",text:"触发器列表",depth:2},{id:"条件列表",text:"条件列表",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"地理位置区域自动化示例",text:"地理位置区域自动化示例",depth:2},{id:"自动化nina-到达工作地点时通知",text:"自动化：Nina 到达工作地点时通知",depth:3},{id:"自动化家中无人时关闭办公室风扇",text:"自动化：家中无人时关闭办公室风扇",depth:3}],title:"Zone",headingTitle:"",frontmatter:{title:"Zone",ha_release:.69,ha_domain:"zone",related:[{docs:"/integrations/device_tracker/"},{title:"设备追踪器"},{docs:"/integrations/person/"},{title:"人员"},{docs:"/docs/configuration/basic/"},{title:"编辑基本设置"},{docs:"/docs/organizing/areas/"},{title:"区域"},{docs:"/getting-started/onboarding/"},{title:"入门引导"},{docs:"/getting-started/presence-detection/"},{title:"在场检测"}],ha_integration_type:"system",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"关于如何在 Home Assistant 中设置地理位置区域的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中设置地理位置区域的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:o})}}]);