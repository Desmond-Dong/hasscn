"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["d5"],{AI4(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"cover",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cover",children:"#"}),"Cover"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 可以为您提供一个界面，用于控制卷帘、百叶窗和车库门等遮盖物（cover）。"}),`
`,(0,n.jsxs)(l.P,{type:"note",title:"Note",children:[(0,n.jsxs)(e.p,{children:[`
`,(0,n.jsx)(e.strong,{children:"构建块集成"})]}),(0,n.jsx)(e.p,{children:"此 cover 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,n.jsx)(e.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 cover 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,n.jsx)(e.p,{children:"如果您的某个集成具有此构建块，本页面将记录 cover 构建块所提供的功能。"})]}),`
`,(0,n.jsxs)(e.h2,{id:"卷帘状态",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卷帘状态",children:"#"}),"卷帘状态"]}),`
`,(0,n.jsx)(e.p,{children:"卷帘可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储该状态时所用的状态值。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态值。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"正在打开"}),"（",(0,n.jsx)(e.code,{children:"opening"}),"）：卷帘正在打开以到达设定位置。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"已打开"}),"（",(0,n.jsx)(e.code,{children:"open"}),"）：卷帘已到达打开位置。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"正在关闭"}),"（",(0,n.jsx)(e.code,{children:"closing"}),"）：卷帘正在关闭以到达设定位置。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"已关闭"}),"（",(0,n.jsx)(e.code,{children:"closed"}),"）：卷帘已到达关闭位置。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不可用"}),"（",(0,n.jsx)(e.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"未知"}),"（",(0,n.jsx)(e.code,{children:"unknown"}),"）：状态尚不清楚。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"卷帘的设备类型决定了每种状态所显示的图标。所有设备类型的状态标签都是相同的。"}),`
`,(0,n.jsxs)(e.h2,{id:"设备类型",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备类型",children:"#"}),"设备类型"]}),`
`,(0,n.jsxs)(e.p,{children:["设备类型（device class）告诉 Home Assistant 一个实体是哪种卷帘，例如车库门或窗帘。Home Assistant 使用设备类型来选择图标以及打开和关闭按钮上的箭头。在更多信息对话框中，它会据此选择卷帘的图形。例如，具有 ",(0,n.jsx)(e.strong,{children:"Garage"})," 设备类型的卷帘会显示车库门。门、窗、风阀以及没有设备类型的卷帘会显示一个普通面板。当您控制卷帘的倾斜角度时，对话框会为每种设备类型显示叶片。设备类型还决定了您可以在哪里使用该卷帘，例如在触发器和条件中、在 ",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/index.html",children:"Assist"})," 中、在",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/dashboards/index.html#security-dashboard",children:"安全仪表盘"}),"上，或在语音助手中。如果卷帘没有出现在您期望的位置，请检查它的设备类型。"]}),`
`,(0,n.jsxs)(e.p,{children:["提供该卷帘的集成会设置设备类型。当您使用",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/template/index.html",children:"模板辅助元素"}),"自行创建卷帘时，由您选择设备类型。"]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化和模板中的设备类型",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化和模板中的设备类型",children:"#"}),"自动化和模板中的设备类型"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["自动化：大多数设备类型都有自己的触发器和条件，例如",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/garage_door.opened/index.html",children:"车库门已打开"}),"。在您的卷帘中，这些触发器和条件只会列出具有该设备类型的卷帘。下面的列表显示了每种设备类型的触发器和条件。风阀和没有设备类型的卷帘则没有。"]}),`
`,(0,n.jsxs)(e.li,{children:["模板：设备类型是实体的 ",(0,n.jsx)(e.code,{children:"device_class"})," 属性。请使用存储的值，例如 ",(0,n.jsx)(e.code,{children:"garage"}),"。例如，您可以",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/patterns/index.html#finding-entities-by-device-class",children:"按设备类型查找实体"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"可用设备类型列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用设备类型列表",children:"#"}),"可用设备类型列表"]}),`
`,(0,n.jsx)(e.p,{children:"没有设备类型的卷帘是通用卷帘，显示 [mdi:dock-top]。"}),`
`,(0,n.jsx)(e.p,{children:"每一项都显示了您在 Home Assistant 界面中看到的名称，其后是 Home Assistant 存储该设备类型时所用的值。图标显示的是打开状态的卷帘。如果该设备类型有自己的触发器和条件，它们会列在该项下方。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["[mdi:awning] ",(0,n.jsx)(e.strong,{children:"Awning"}),"（",(0,n.jsx)(e.code,{children:"awning"}),`）：遮阳篷，例如窗户、门或露台的外部可伸缩遮篷。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["触发器：",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/cover.awning_closed/index.html",children:"遮阳篷已关闭"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/cover.awning_opened/index.html",children:"遮阳篷已打开"})]}),`
`,(0,n.jsxs)(e.li,{children:["条件：",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/cover.awning_is_closed/index.html",children:"遮阳篷处于关闭状态"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/cover.awning_is_open/index.html",children:"遮阳篷处于打开状态"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["[mdi:blinds-horizontal] ",(0,n.jsx)(e.strong,{children:"Blind"}),"（",(0,n.jsx)(e.code,{children:"blind"}),`）：百叶窗，由相互连接的叶片组成，可以展开或收起以遮盖开口，也可以倾斜以部分遮盖开口，例如窗户百叶窗。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["触发器：",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/cover.blind_closed/index.html",children:"百叶窗已关闭"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/cover.blind_opened/index.html",children:"百叶窗已打开"})]}),`
`,(0,n.jsxs)(e.li,{children:["条件：",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/cover.blind_is_closed/index.html",children:"百叶窗处于关闭状态"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/cover.blind_is_open/index.html",children:"百叶窗处于打开状态"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["[mdi:curtains] ",(0,n.jsx)(e.strong,{children:"Curtain"}),"（",(0,n.jsx)(e.code,{children:"curtain"}),`）：窗帘或帷幔，通常是悬挂在窗户或门上方、可以拉开的织物。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["触发器：",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/cover.curtain_closed/index.html",children:"窗帘已关闭"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/cover.curtain_opened/index.html",children:"窗帘已打开"})]}),`
`,(0,n.jsxs)(e.li,{children:["条件：",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/cover.curtain_is_closed/index.html",children:"窗帘处于关闭状态"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/cover.curtain_is_open/index.html",children:"窗帘处于打开状态"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["[mdi:circle] ",(0,n.jsx)(e.strong,{children:"Damper"}),"（",(0,n.jsx)(e.code,{children:"damper"}),"）：用于减少气流、声音或光线的机械风阀。"]}),`
`,(0,n.jsxs)(e.li,{children:["[mdi:door-open] ",(0,n.jsx)(e.strong,{children:"Door"}),"（",(0,n.jsx)(e.code,{children:"door"}),`）：提供进入某个区域通道的门。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["触发器：",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/door.closed/index.html",children:"门已关闭"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/door.opened/index.html",children:"门已打开"})]}),`
`,(0,n.jsxs)(e.li,{children:["条件：",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/door.is_closed/index.html",children:"门处于关闭状态"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/door.is_open/index.html",children:"门处于打开状态"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["[mdi:garage-open] ",(0,n.jsx)(e.strong,{children:"Garage"}),"（",(0,n.jsx)(e.code,{children:"garage"}),"）：提供进入车库通道的车库门。在 ",(0,n.jsx)(e.strong,{children:"Show as"})," 下，此类型称为 ",(0,n.jsx)(e.strong,{children:"Garage door"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["触发器：",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/garage_door.closed/index.html",children:"车库门已关闭"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/garage_door.opened/index.html",children:"车库门已打开"})]}),`
`,(0,n.jsxs)(e.li,{children:["条件：",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/garage_door.is_closed/index.html",children:"车库门处于关闭状态"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/garage_door.is_open/index.html",children:"车库门处于打开状态"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["[mdi:gate-open] ",(0,n.jsx)(e.strong,{children:"Gate"}),"（",(0,n.jsx)(e.code,{children:"gate"}),`）：大门。大门位于建筑物外部，通常是围栏的一部分。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["触发器：",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/gate.closed/index.html",children:"大门已关闭"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/gate.opened/index.html",children:"大门已打开"})]}),`
`,(0,n.jsxs)(e.li,{children:["条件：",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/gate.is_closed/index.html",children:"大门处于关闭状态"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/gate.is_open/index.html",children:"大门处于打开状态"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["[mdi:roller-shade] ",(0,n.jsx)(e.strong,{children:"Shade"}),"（",(0,n.jsx)(e.code,{children:"shade"}),`）：卷帘，由连续的材料平面或相互连接的蜂窝组成，可以在开口上方展开或收起，例如窗户卷帘。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["触发器：",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/cover.shade_closed/index.html",children:"卷帘已关闭"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/cover.shade_opened/index.html",children:"卷帘已打开"})]}),`
`,(0,n.jsxs)(e.li,{children:["条件：",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/cover.shade_is_closed/index.html",children:"卷帘处于关闭状态"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/cover.shade_is_open/index.html",children:"卷帘处于打开状态"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["[mdi:window-shutter-open] ",(0,n.jsx)(e.strong,{children:"Shutter"}),"（",(0,n.jsx)(e.code,{children:"shutter"}),`）：百叶门，由相互连接的叶片组成，可以升起或降下以遮盖开口，例如窗户或门的卷帘门。有些百叶门，例如某些室内或室外窗户百叶门，会向外或向内摆动以遮盖开口，或者可以倾斜以提供部分遮盖。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["触发器：",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/cover.shutter_closed/index.html",children:"百叶门已关闭"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/cover.shutter_opened/index.html",children:"百叶门已打开"})]}),`
`,(0,n.jsxs)(e.li,{children:["条件：",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/cover.shutter_is_closed/index.html",children:"百叶门处于关闭状态"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/cover.shutter_is_open/index.html",children:"百叶门处于打开状态"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["[mdi:window-open-variant] ",(0,n.jsx)(e.strong,{children:"Window"}),"（",(0,n.jsx)(e.code,{children:"window"}),`）：可以打开、关闭或倾斜的物理窗户。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["触发器：",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/window.closed/index.html",children:"窗户已关闭"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/window.opened/index.html",children:"窗户已打开"})]}),`
`,(0,n.jsxs)(e.li,{children:["条件：",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/window.is_closed/index.html",children:"窗户处于关闭状态"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/window.is_open/index.html",children:"窗户处于打开状态"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"更改卷帘的设备类型",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改卷帘的设备类型",children:"#"}),"更改卷帘的设备类型"]}),`
`,(0,n.jsx)(e.p,{children:"如果卷帘显示的类型不正确，例如显示为窗户而不是车库门，您可以更改它的设备类型。"}),`
`,(0,n.jsxs)(e.p,{children:["只有当卷帘具有唯一 ID 时，您才能在 UI 中更改设备类型。没有唯一 ID 的卷帘会在其实体设置中显示一条消息来代替。对于这类卷帘，您可以通过",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#customizing-an-entity-in-yaml",children:"自定义"}),"在 YAML 中更改设备类型。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})})," 并选择该卷帘。"]}),`
`,(0,n.jsxs)(e.li,{children:["在右上角，选择 ",(0,n.jsx)(e.strong,{children:"Settings"})," [mdi:cog-outline]。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Show as"})," 下，选择与您的设备匹配的类型。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Update"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：该卷帘在触发器和仪表盘中将显示为新类型。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在更多信息对话框中控制卷帘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在更多信息对话框中控制卷帘",children:"#"}),"在更多信息对话框中控制卷帘"]}),`
`,(0,n.jsxs)(e.p,{children:[`更多信息对话框会显示卷帘的图形，该图形同时也是控制器。
图形取决于卷帘的`,(0,n.jsx)(e.a,{href:"#device-class",children:"设备类型"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"要在更多信息对话框中控制卷帘："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`在仪表盘上，选择该卷帘。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：更多信息对话框打开。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`如果卷帘同时具有位置和倾斜位置，请选择您想要控制的内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要移动卷帘，请选择 ",(0,n.jsx)(e.strong,{children:"Position"})," [mdi:arrow-up-down]。"]}),`
`,(0,n.jsxs)(e.li,{children:["要倾斜叶片，请选择 ",(0,n.jsx)(e.strong,{children:"Tilt position"})," [mdi:angle-acute]。"]}),`
`,(0,n.jsx)(e.li,{children:"图形、按钮和常用位置随后将控制您所选的内容。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`使用图形或按钮移动卷帘。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"要到达某个位置，请在图形上选择该位置。"}),`
`,(0,n.jsx)(e.li,{children:"要从当前位置移动卷帘，请在图形上拖动。拖动时，对话框会显示新位置和当前位置。"}),`
`,(0,n.jsxs)(e.li,{children:["如果卷帘只能打开和关闭，请将手柄拖过一半然后松开。或者选择图形的另一半。超过一半时，对话框会显示 ",(0,n.jsx)(e.strong,{children:"Opens on release"})," 或 ",(0,n.jsx)(e.strong,{children:"Closes on release"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["您也可以选择 ",(0,n.jsx)(e.strong,{children:"Open"}),"、",(0,n.jsx)(e.strong,{children:"Stop"})," 或 ",(0,n.jsx)(e.strong,{children:"Close"}),"。对话框只显示该卷帘支持的按钮。"]}),`
`,(0,n.jsxs)(e.li,{children:["结果：对话框显示状态，例如 ",(0,n.jsx)(e.strong,{children:"Opening"}),"。在其下方，在卷帘到达位置或停止之前，会显示 ",(0,n.jsx)(e.strong,{children:"Requested"})," 以及您选择的位置。例如，",(0,n.jsx)(e.strong,{children:"Requested 40%"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果卷帘只能打开和关闭，则会显示 ",(0,n.jsx)(e.strong,{children:"Requested open"})," 或 ",(0,n.jsx)(e.strong,{children:"Requested closed"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`要使用常用位置或常用倾斜位置，请选择按钮下方的常用项。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"常用位置仅适用于具有唯一 ID 且可以设置位置或倾斜位置的卷帘。默认情况下，常用位置为 0%、25%、75% 和 100%。"}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/features/index.html#cover-favorite-positions",children:"卷帘常用位置"}),"和",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/features/index.html#cover-favorite-tilt-positions",children:"卷帘常用倾斜位置"}),"卡片功能使用相同的常用位置。"]}),`
`,(0,n.jsxs)(e.li,{children:["要更改常用位置，请参阅",(0,n.jsx)(e.a,{href:"#changing-the-favorite-positions-of-a-cover",children:"更改卷帘的常用位置"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"更改卷帘的常用位置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改卷帘的常用位置",children:"#"}),"更改卷帘的常用位置"]}),`
`,(0,n.jsxs)(e.p,{children:[`更多信息对话框中的常用位置可让您一步将卷帘移动到某个位置或倾斜位置。
`,(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/features/index.html#cover-favorite-positions",children:"卷帘常用位置"}),"和",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/features/index.html#cover-favorite-tilt-positions",children:"卷帘常用倾斜位置"}),"卡片功能使用相同的常用位置。"]}),`
`,(0,n.jsx)(e.p,{children:"前提条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"您是管理员。"}),`
`,(0,n.jsx)(e.li,{children:"该卷帘具有唯一 ID，并且可以设置位置或倾斜位置。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"要更改卷帘的常用位置："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`在仪表盘上，选择该卷帘。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：更多信息对话框打开。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果卷帘同时具有位置和倾斜位置，请选择 ",(0,n.jsx)(e.strong,{children:"Position"})," [mdi:arrow-up-down] 或 ",(0,n.jsx)(e.strong,{children:"Tilt position"})," [mdi:angle-acute]。"]}),`
`,(0,n.jsxs)(e.li,{children:["长按一个常用位置，或选择三个点 [mdi:dots-vertical] 菜单 > ",(0,n.jsx)(e.strong,{children:"Edit favorites"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"添加、更改、重新排序或删除常用位置。"}),`
`,(0,n.jsxs)(e.li,{children:["完成后，选择 ",(0,n.jsx)(e.strong,{children:"Exit edit mode"})," [mdi:check]。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"在三个点 [mdi:dots-vertical] 菜单中，您还可以执行以下操作："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要恢复为默认常用位置，请选择 ",(0,n.jsx)(e.strong,{children:"Reset favorites"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["要将相同的常用位置用于其他卷帘，请选择 ",(0,n.jsx)(e.strong,{children:"Copy favorites to..."}),"。其他卷帘必须支持相同的位置控制。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"仪表盘上的卷帘颜色",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仪表盘上的卷帘颜色",children:"#"}),"仪表盘上的卷帘颜色"]}),`
`,(0,n.jsxs)(e.p,{children:[`在磁贴和卡片功能上，未关闭的卷帘显示为蓝色。
如果您的主题设置了 `,(0,n.jsx)(e.code,{children:"state-cover-active-color"}),"，则会改用您主题的颜色。"]}),`
`,(0,n.jsxs)(e.h2,{id:"倾斜位置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#倾斜位置",children:"#"}),"倾斜位置"]}),`
`,(0,n.jsx)(e.p,{children:"卷帘的倾斜位置范围从 0 到 100。在大多数卷帘上，叶片在 0 时关闭，在 100 时打开。有些卷帘的工作方式不同。例如，许多百叶窗的叶片在中间位置（50）时打开，在两端（0 和 100）时关闭。"}),`
`,(0,n.jsx)(e.p,{children:"提供该卷帘的集成会告诉 Home Assistant 叶片在何处打开、在何处关闭。有些集成则告诉 Home Assistant 叶片的角度，Home Assistant 随后根据角度计算出位置。Home Assistant 在以下地方使用这些位置："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/actions/cover.toggle_cover_tilt/index.html",children:"切换卷帘倾斜"}),"在叶片处于关闭位置时将其打开。否则，将其关闭。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/actions/cover.open_cover_tilt/index.html",children:"打开卷帘倾斜"}),"将叶片移动到打开的位置。"]}),`
`,(0,n.jsxs)(e.li,{children:[`更多信息对话框按其角度绘制叶片。如果集成没有告诉 Home Assistant 角度，对话框会根据打开位置估算角度。当叶片打开时，您无法选择打开倾斜按钮。当叶片关闭时，您无法选择关闭倾斜按钮。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果卷帘可以打开和关闭叶片，但无法设置倾斜位置，对话框会在图形上显示一个手柄。要打开或关闭叶片，请将手柄拖过一半然后松开。或者选择图形的另一半。"}),`
`,(0,n.jsxs)(e.li,{children:["当卷帘正在移动叶片时，对话框会显示 ",(0,n.jsx)(e.strong,{children:"Requested open"})," 或 ",(0,n.jsx)(e.strong,{children:"Requested closed"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/features/index.html#cover-tilt-position",children:"卷帘倾斜位置"}),"卡片功能显示叶片打开的位置。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"如果集成既没有告诉 Home Assistant 位置也没有告诉角度，则叶片在 100 时打开，在 0 时关闭。"}),`
`,(0,n.jsxs)(e.h3,{id:"模板中的倾斜位置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板中的倾斜位置",children:"#"}),"模板中的倾斜位置"]}),`
`,(0,n.jsx)(e.p,{children:"可以设置倾斜位置的卷帘具有以下属性："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"open_tilt_position"}),"：叶片打开时的倾斜位置。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"closed_tilt_positions"}),"：叶片关闭时的倾斜位置。其值为 ",(0,n.jsx)(e.code,{children:"[0]"}),"、",(0,n.jsx)(e.code,{children:"[100]"})," 或 ",(0,n.jsx)(e.code,{children:"[0, 100]"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"tilt_start_angle"}),"：倾斜位置为 0 时叶片的角度，范围为 -90 到 90 度。在 0 度时，叶片透过的光线最多。在 -90 和 90 度时，叶片平放。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"tilt_end_angle"}),"：倾斜位置为 100 时叶片的角度，范围为 -90 到 90 度。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["只有其集成知道叶片角度的卷帘才具有 ",(0,n.jsx)(e.code,{children:"tilt_start_angle"})," 和 ",(0,n.jsx)(e.code,{children:"tilt_end_angle"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"触发器列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,n.jsxs)(e.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,n.jsxs)(e.h2,{id:"条件列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件列表",children:"#"}),"条件列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/index.html",children:"条件参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"卷帘自动化示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卷帘自动化示例",children:"#"}),"卷帘自动化示例"]}),`
`,(0,n.jsx)(e.p,{children:"您可以使用卷帘触发器和条件来调节照明、在某个东西仍然打开时提醒自己，以及运行取决于卷帘是打开还是关闭的例程。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化日出后百叶窗打开时关闭办公室台灯",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化日出后百叶窗打开时关闭办公室台灯",children:"#"}),"自动化：日出后百叶窗打开时关闭办公室台灯"]}),`
`,(0,n.jsx)(e.p,{children:"如果日光足以照亮房间，此自动化会在早晨百叶窗打开时关闭办公室台灯。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：百叶窗已打开
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：办公室百叶窗"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：关闭灯
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：办公室台灯"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"关闭办公室台灯的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off the office lamp when the blind opens"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: cover.blind_opened"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: cover.office_blind"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: sun.is_up"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_off"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.office_lamp"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化日落时关闭仍然打开的卧室百叶门",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化日落时关闭仍然打开的卧室百叶门",children:"#"}),"自动化：日落时关闭仍然打开的卧室百叶门"]}),`
`,(0,n.jsx)(e.p,{children:"在日落时，此自动化会检查卧室百叶门是否仍然打开。如果是，Home Assistant 会在夜间将其关闭。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),"：日落"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"条件"}),`：百叶门处于打开状态
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：卧室百叶门"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),"：关闭卷帘"]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"日落时关闭卧室百叶窗的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Close the bedroom shutter at sunset"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: sun.sunset"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: cover.shutter_is_open"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: cover.bedroom_shutter"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: cover.close_cover"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: cover.bedroom_shutter"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"#list-of-triggers",children:"触发器列表"}),"和",(0,n.jsx)(e.a,{href:"#list-of-conditions",children:"条件列表"}),"中的触发器和条件仅适用于使用 ",(0,n.jsx)(e.code,{children:"awning"}),"、",(0,n.jsx)(e.code,{children:"blind"}),"、",(0,n.jsx)(e.code,{children:"curtain"}),"、",(0,n.jsx)(e.code,{children:"shade"})," 或 ",(0,n.jsx)(e.code,{children:"shutter"})," 设备类型的 ",(0,n.jsx)(e.code,{children:"cover"})," 实体。"]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(d,{...s})}):d(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fcover.md"]={toc:[{id:"卷帘状态",text:"卷帘状态",depth:2},{id:"设备类型",text:"设备类型",depth:2},{id:"自动化和模板中的设备类型",text:"自动化和模板中的设备类型",depth:3},{id:"可用设备类型列表",text:"可用设备类型列表",depth:3},{id:"更改卷帘的设备类型",text:"更改卷帘的设备类型",depth:3},{id:"在更多信息对话框中控制卷帘",text:"在更多信息对话框中控制卷帘",depth:2},{id:"更改卷帘的常用位置",text:"更改卷帘的常用位置",depth:2},{id:"仪表盘上的卷帘颜色",text:"仪表盘上的卷帘颜色",depth:2},{id:"倾斜位置",text:"倾斜位置",depth:2},{id:"模板中的倾斜位置",text:"模板中的倾斜位置",depth:3},{id:"触发器列表",text:"触发器列表",depth:2},{id:"条件列表",text:"条件列表",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"卷帘自动化示例",text:"卷帘自动化示例",depth:2},{id:"自动化日出后百叶窗打开时关闭办公室台灯",text:"自动化：日出后百叶窗打开时关闭办公室台灯",depth:3},{id:"自动化日落时关闭仍然打开的卧室百叶门",text:"自动化：日落时关闭仍然打开的卧室百叶门",depth:3},{id:"已知限制",text:"已知限制",depth:2}],title:"Cover",headingTitle:"Cover",frontmatter:{title:"Cover",ha_release:.27,ha_domain:"cover",related:[{docs:"/docs/configuration/customizing-entities/"},{title:"自定义设备"},{docs:"/dashboards/"},{title:"仪表盘"}],ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"关于如何将卷帘（cover）集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将卷帘（cover）集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:h})}}]);