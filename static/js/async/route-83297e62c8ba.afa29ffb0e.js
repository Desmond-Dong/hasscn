"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["uzn"],{SAE(e,s,i){i.N(s);var t=i.r("X1"),n=i.r("l");function r(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"change-device-type-of-a-switch",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#change-device-type-of-a-switch",children:"#"}),"Change device type of a switch"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"更改开关的设备类型"}),"辅助元素（helper）集成 可让你将任意 Home Assistant 开关转换为 Home Assistant 的灯、卷帘、风扇、锁、警报器或阀门。"]}),`
`,(0,t.jsx)(s.p,{children:"在 Home Assistant 的世界里，墙壁插座就是一个开关。虽然这对于墙壁插座本身来说是正确的，但这些插座通常用于灯具或风扇等设备。通用继电器也类似，它们有时用于锁或车库门等用途。"}),`
`,(0,t.jsxs)(s.p,{children:["使用",(0,t.jsx)(s.strong,{children:"更改开关的设备类型"}),"辅助元素集成，你可以将这些开关转换为最符合你使用场景的实体类型。"]}),`
`,(0,t.jsxs)(s.h2,{id:"配置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(s.p,{children:"要将 Switch as X helper 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=switch_as_x",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(s.details,{children:[`
`,(0,t.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["转到 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["在屏幕顶部，选择标签页：",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Helpers in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[`在右下角，选择
`,(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=switch_as_x",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Create helper in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["搜索 ",(0,t.jsx)(s.strong,{children:"Switch as X"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"Switch entity"})}),"：你想要转换为其他类型的开关实体。"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"Type"})}),"：你希望开关转换成的实体类型。"]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"从现有实体进行更改开关的设备类型",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从现有实体进行更改开关的设备类型",children:"#"}),"从现有实体进行",(0,t.jsx)(s.strong,{children:"更改开关的设备类型"})]}),`
`,(0,t.jsxs)(s.p,{children:["在兼容的情况下，",(0,t.jsx)(s.strong,{children:"更改开关的设备类型"}),"会显示在实体属性中。实体列表可以在 ",(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})})})," 中找到。"]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.img,{src:"/home-assistant/images/integrations/switch_as_x/Entities_Properties.png",alt:"实体属性示例"})}),`
`,(0,t.jsxs)(s.h2,{id:"新实体的名称",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新实体的名称",children:"#"}),"新实体的名称"]}),`
`,(0,t.jsx)(s.p,{children:"新实体属于与开关相同的设备，并且它与开关同名。如果你重命名了开关，新实体也会使用你设置的名称。"}),`
`,(0,t.jsxs)(s.p,{children:["与设备的其他实体一样，新实体显示时会在自身名称前面加上设备名称。如果实体名称重复了设备名称，你就会看到它出现两次。例如，如果设备名为 ",(0,t.jsx)(s.em,{children:"Plug lamp XYZ"}),"，而 you 将新实体命名为 ",(0,t.jsx)(s.em,{children:"Lamp XYZ"}),"，它将显示为 ",(0,t.jsx)(s.em,{children:"Plug lamp XYZ Lamp XYZ"}),"。"]}),`
`,(0,t.jsx)(s.p,{children:"为避免这种情况，请选择以下选项之一："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["将设备重命名为开关所控制的设备，例如 ",(0,t.jsx)(s.em,{children:"Lamp XYZ"}),"，并为实体取一个只补充缺失部分的名称，或者不命名。"]}),`
`,(0,t.jsxs)(s.li,{children:["保留设备名称，并为实体取一个简短的名称来描述所连接的设备，例如 ",(0,t.jsx)(s.em,{children:"Lamp"}),"。这样它将显示为 ",(0,t.jsx)(s.em,{children:"Plug lamp XYZ Lamp"}),"。"]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["有关名称构建方式的更多信息，请参阅",(0,t.jsx)(s.a,{href:"/home-assistant/dashboards/naming/index.html#default-name",children:"实体和卡片命名"}),"。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(r,{...e})}):r(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fswitch_as_x.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"从现有实体进行更改开关的设备类型",text:"从现有实体进行**更改开关的设备类型**",depth:2},{id:"新实体的名称",text:"新实体的名称",depth:2}],title:"Change device type of a switch",headingTitle:"Change device type of a switch",frontmatter:{title:"Change device type of a switch",ha_release:2022.4,ha_domain:"switch_as_x",ha_integration_type:"helper",ha_category:["Helpers"],ha_iot_class:"calculated",ha_quality_scale:"internal",ha_config_flow:!0,ha_codeowners:["@home-assistant/core"],ha_platforms:["cover","fan","light","lock","siren","valve"],description:"关于如何将任意 Home Assistant 开关转换为其他设备类型的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将任意 Home Assistant 开关转换为其他设备类型的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);