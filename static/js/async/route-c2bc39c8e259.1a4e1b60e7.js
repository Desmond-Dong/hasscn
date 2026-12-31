"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["gsq"],{dea(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"区域",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#区域",children:"#"}),"区域"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 中的区域（area）是对 设备 和 实体 的逻辑分组，旨在与您家中物理世界的区域（或房间）相对应。区域允许您通过一个动作来控制整组设备。"}),`
`,(0,n.jsxs)(s.p,{children:["例如，“客厅”区域将您客厅中的设备和实体分组在一起。这样您就可以通过一个动作关闭客厅的所有灯光。要了解当您选择一个区域时 Home Assistant 会包含哪些实体，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["区域可以分配给 楼层。区域还可用于自动生成卡片，例如",(0,n.jsx)(s.a,{href:"/home-assistant/dashboards/area/index.html",children:"区域卡片"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"创建区域",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建区域",children:"#"}),"创建区域"]}),`
`,(0,n.jsxs)(s.p,{children:["按照以下步骤在",(0,n.jsx)(s.strong,{children:"区域"}),"视图中创建新区域。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/areas/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/areas.svg",alt:"Open 设置 > 区域、标签与地理位置区域 in your Home Assistant instance."})}),"，然后选择",(0,n.jsx)(s.strong,{children:"添加"})," > ",(0,n.jsx)(s.strong,{children:"创建区域"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"在对话框中，输入区域详情："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["为区域指定一个",(0,n.jsx)(s.strong,{children:"名称"}),"（必填）。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"图标"}),"下，从 ",(0,n.jsx)(s.a,{href:"https://pictogrammers.com/library/mdi/",rel:"noopener noreferrer",target:"_blank",children:"Material Design Icons (MDI)"})," 中选择一个图标。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"楼层"}),`下，将区域分配给一个楼层。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果您尚未创建楼层，可以",(0,n.jsx)(s.a,{href:"/home-assistant/docs/organizing/floors/index.html#creating-a-floor",children:"创建新楼层"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"添加标签"}),"下，添加 标签。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"添加图片"}),"以添加代表该区域的图像。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"别名"}),`下，添加替代名称。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["别名是",(0,n.jsx)(s.a,{href:"/home-assistant/voice_control/aliases/index.html",children:"语音助手"}),"中用于指代区域、实体或楼层的替代名称。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/organizing/create_area_01.png",alt:"创建区域对话框"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["选择",(0,n.jsx)(s.strong,{children:"创建"}),"。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"结果：新区域已创建。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"将区域分配到楼层并添加标签",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将区域分配到楼层并添加标签",children:"#"}),"将区域分配到楼层并添加标签"]}),`
`,(0,n.jsxs)(s.p,{children:["如果某个区域尚未分配给 楼层，它将显示在",(0,n.jsx)(s.strong,{children:"其他区域"}),"部分中。按照以下步骤将区域分配到楼层。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/areas/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/areas.svg",alt:"Open 设置 > 区域、标签与地理位置区域 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[`将区域卡片拖放到目标楼层。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"或者，在区域卡片上选择编辑 [mdi:edit] 按钮，然后分配 楼层 和 标签。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"将设备或实体分配到区域",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将设备或实体分配到区域",children:"#"}),"将设备或实体分配到区域"]}),`
`,(0,n.jsx)(s.p,{children:"当您将设备分配到某个区域时，其实体也会位于该区域中，除非您将某个实体分配到其他区域。"}),`
`,(0,n.jsxs)(s.h3,{id:"将设备分配到区域",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将设备分配到区域",children:"#"}),"将设备分配到区域"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/devices/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/devices.svg",alt:"Open 设置 > 设备与服务 > 设备 in your Home Assistant instance."})}),"，然后选择该设备。"]}),`
`,(0,n.jsx)(s.li,{children:"在右上角，选择编辑 [mdi:pencil] 按钮。"}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"区域"}),"下，选择区域，然后选择",(0,n.jsx)(s.strong,{children:"更新"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"结果：该设备及其实体已位于该区域中。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"将实体分配到与其设备不同的区域",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将实体分配到与其设备不同的区域",children:"#"}),"将实体分配到与其设备不同的区域"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open 设置 > 设备与服务 > 实体 in your Home Assistant instance."})}),"，然后选择该实体。"]}),`
`,(0,n.jsx)(s.li,{children:"选择设置 [mdi:cog] 按钮。"}),`
`,(0,n.jsxs)(s.li,{children:["关闭",(0,n.jsx)(s.strong,{children:"使用设备区域"}),"，选择区域，然后选择",(0,n.jsx)(s.strong,{children:"更新"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"没有自己名称的实体始终使用其设备所在的区域。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:`An entity with its own area belongs to that area, for example, when you target the area in an automation.
Assigning an entity its own area also has these effects:`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`The entity keeps its own area when you move its device to another area later.
To make the entity follow the area of its device again, turn on `,(0,n.jsx)(s.strong,{children:"Use device area"})," in the entity settings."]}),`
`,(0,n.jsxs)(s.li,{children:[`By default, the entity is shown with its own name, without the name of its device.
For example, the `,(0,n.jsx)(s.code,{children:"Outdoor temperature"})," sensor of a device called ",(0,n.jsx)(s.code,{children:"Heating controller"})," is shown as ",(0,n.jsx)(s.code,{children:"Outdoor temperature"})," instead of ",(0,n.jsx)(s.code,{children:"Heating controller Outdoor temperature"}),`.
For more information, refer to `,(0,n.jsx)(s.a,{href:"/home-assistant/dashboards/naming/index.html#default-name",children:"Default name"}),"."]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"assigning-an-area-to-multiple-items",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#assigning-an-area-to-multiple-items",children:"#"}),"Assigning an area to multiple items"]}),`
`,(0,n.jsx)(s.p,{children:"您可以在 自动化、场景、脚本 和 设备 页面中一次将区域分配给多个项目。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"根据您要分配的内容，前往以下页面之一："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["对于自动化、脚本或场景，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})})," 并打开相应的标签页。"]}),`
`,(0,n.jsxs)(s.li,{children:["对于设备，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/devices/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/devices.svg",alt:"Open 设置 > 设备与服务 > 设备 in your Home Assistant instance."})}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["可选：要仅列出尚未分配区域的项目，请按",(0,n.jsx)(s.strong,{children:"无区域"}),(0,n.jsx)(s.a,{href:"/home-assistant/docs/organizing/tables.html#filtering-items-in-a-table",children:"筛选表格"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在列表中，",(0,n.jsx)(s.a,{href:"/home-assistant/docs/organizing/tables.html#selecting-multiple-items-in-a-table",children:"选择所有"}),"您要分配到某个区域的项目。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/organizing/area_assign_devices.png",alt:"显示如何将多个设备分配到某个区域的截图"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在右上角，选择",(0,n.jsx)(s.strong,{children:"移动到区域"}),"，并从列表中选择目标区域。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"从设备仪表盘将区域分配给设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从设备仪表盘将区域分配给设备",children:"#"}),"从设备仪表盘将区域分配给设备"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"概览"}),"仪表盘有一个",(0,n.jsx)(s.strong,{children:"设备"}),"磁贴，显示所有未分配到区域的设备。仅当某些设备没有区域时才会显示该磁贴。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在侧边栏中，选择",(0,n.jsx)(s.strong,{children:"概览"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["选择",(0,n.jsx)(s.strong,{children:"设备"}),"磁贴。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["对于您的设备，选择",(0,n.jsx)(s.strong,{children:"分配区域"}),"，并从列表中选择目标区域。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/organizing/devices-dashboard-assign-area.png",alt:"概览仪表盘上设备卡片的截图，显示未分配设备的分配区域操作"})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"编辑区域",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#编辑区域",children:"#"}),"编辑区域"]}),`
`,(0,n.jsx)(s.p,{children:"按照以下步骤编辑区域。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/areas/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/areas.svg",alt:"Open 设置 > 区域、标签与地理位置区域 in your Home Assistant instance."})}),"，然后在区域卡片上选择编辑 [mdi:edit] 按钮。"]}),`
`,(0,n.jsxs)(s.li,{children:[`在对话框中，调整您要更改的区域详情：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["编辑区域",(0,n.jsx)(s.strong,{children:"名称"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"图标"}),"下，从 ",(0,n.jsx)(s.a,{href:"https://pictogrammers.com/library/mdi/",rel:"noopener noreferrer",target:"_blank",children:"Material Design Icons (MDI)"})," 中选择一个图标。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"楼层"}),`下，将区域分配给一个楼层。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果您尚未创建楼层，可以",(0,n.jsx)(s.a,{href:"/home-assistant/docs/organizing/floors/index.html#creating-a-floor",children:"创建新楼层"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"添加标签"}),"下，添加或移除 标签。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"添加图片"}),"以添加代表该区域的图像。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"别名"}),`下，添加替代名称。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["别名是",(0,n.jsx)(s.a,{href:"/home-assistant/voice_control/aliases/index.html",children:"语音助手"}),"中用于指代区域、实体或楼层的替代名称。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"相关传感器"}),"下，选择代表该区域的",(0,n.jsx)(s.strong,{children:"温度传感器"}),"和",(0,n.jsx)(s.strong,{children:"湿度传感器"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"从区域仪表盘编辑区域",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从区域仪表盘编辑区域",children:"#"}),"从区域仪表盘编辑区域"]}),`
`,(0,n.jsx)(s.p,{children:"您也可以在区域仪表盘上编辑区域详情。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["在侧边栏中，选择",(0,n.jsx)(s.strong,{children:"概览"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"选择该区域。"}),`
`,(0,n.jsx)(s.li,{children:"在右上角，选择编辑 [mdi:edit] 按钮。"}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"更新区域"}),"对话框中，",(0,n.jsx)(s.a,{href:"#editing-an-area",children:"编辑区域详情"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"在内置仪表盘上重新排序区域",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在内置仪表盘上重新排序区域",children:"#"}),"在内置仪表盘上重新排序区域"]}),`
`,(0,n.jsxs)(s.p,{children:["请按照以下步骤在内置仪表盘（例如 ",(0,n.jsx)(s.strong,{children:"概览"}),"、",(0,n.jsx)(s.strong,{children:"灯光"})," 和 ",(0,n.jsx)(s.strong,{children:"安全"}),"）上重新排列楼层和区域。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/areas/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/areas.svg",alt:"Open Settings > Areas, labels & zones in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[`通过以下方式之一重新排列楼层和区域：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"拖放楼层和区域。"}),`
`,(0,n.jsxs)(s.li,{children:["在楼层旁边，或 ",(0,n.jsx)(s.strong,{children:"其他区域"})," 部分旁边，选择 ",(0,n.jsx)(s.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(s.strong,{children:"重新排序"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"在对话框中，移动楼层或区域。"}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"将吸尘器发送到指定区域",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将吸尘器发送到指定区域",children:"#"}),"将吸尘器发送到指定区域"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您的吸尘器支持区域清扫，您可以",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/vacuum/index.html#creating-an-automation-to-send-the-vacuum-to-clean-specific-areas",children:"设置自动化以将吸尘器发送到特定区域"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"删除区域",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#删除区域",children:"#"}),"删除区域"]}),`
`,(0,n.jsx)(s.p,{children:"按照以下步骤删除区域。该区域将从其所属的楼层中移除，所有分配到该区域的设备将变为未分配状态。如果您在自动化或脚本中将该区域用作目标，或在语音助手中使用它，这些功能将不再起作用。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["Go to ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/areas/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/areas.svg",alt:"Open Settings > Areas, labels & zones in your Home Assistant instance."})})," and select the area card."]}),`
`,(0,n.jsxs)(s.li,{children:["In the top-right corner, select ",(0,n.jsx)(s.strong,{children:"Menu"})," [mdi:dots-vertical] > ",(0,n.jsx)(s.strong,{children:"Delete"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["To confirm, select ",(0,n.jsx)(s.strong,{children:"Delete"}),`.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Result: The area is deleted. Its devices are no longer assigned to any area."}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.li,{children:"Adjust or delete the automations and scripts that used this area, and assign its devices to a new area."}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"troubleshooting",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#troubleshooting",children:"#"}),"Troubleshooting"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"实体……有区域但没有自己的名称"}),`
`,(0,n.jsxs)(s.h3,{id:"symptom-entity--has-an-area-but-no-name-of-its-own",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#symptom-entity--has-an-area-but-no-name-of-its-own",children:"#"}),'Symptom: "Entity … has an area but no name of its own"']}),`
`,(0,n.jsxs)(s.p,{children:["Under ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})}),", Home Assistant shows ",(0,n.jsx)(s.strong,{children:"Entity … has an area but no name of its own"}),". The title shows the entity ID of the affected entity."]}),`
`,(0,n.jsxs)(s.h4,{id:"description",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description",children:"#"}),"Description"]}),`
`,(0,n.jsx)(s.p,{children:`An entity without a name of its own is the main entity of its device.
It represents the device, so it's shown with the name of the device and always uses the area of the device.
The affected entity has no name of its own, but it has an area of its own, and Home Assistant doesn't support that combination.
This can happen, for example, when the integration that provides the entity removes the entity's name.`}),`
`,(0,n.jsxs)(s.h4,{id:"resolution",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution",children:"#"}),"Resolution"]}),`
`,(0,n.jsx)(s.p,{children:"Decide whether the entity should stay the main entity of its device, or have its own name and area:"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["In the repair, select ",(0,n.jsx)(s.strong,{children:"entity settings"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:[`Choose one of the following:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["To keep the entity as the main entity of its device, turn on ",(0,n.jsx)(s.strong,{children:"Use device area"}),`.
The entity is then in the same area as its device, and is still shown with the name of the device.`]}),`
`,(0,n.jsxs)(s.li,{children:["To keep the entity in its own area, turn off ",(0,n.jsx)(s.strong,{children:"Main entity of the device"}),", and enter a ",(0,n.jsx)(s.strong,{children:"Name"}),` for the entity.
The entity then keeps its own area, and is shown with its own name, without the name of the device.
For more information, refer to `,(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#recommendations-on-entity-naming-and-related-elements",children:"Recommendations on entity naming and related elements"}),"."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["Select ",(0,n.jsx)(s.strong,{children:"Update"}),`.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Result: The repair goes away."}),`
`]}),`
`]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Forganizing%2Fareas.md"]={toc:[{id:"创建区域",text:"创建区域",depth:2},{id:"将区域分配到楼层并添加标签",text:"将区域分配到楼层并添加标签",depth:2},{id:"将设备或实体分配到区域",text:"将设备或实体分配到区域",depth:2},{id:"将设备分配到区域",text:"将设备分配到区域",depth:3},{id:"将实体分配到与其设备不同的区域",text:"将实体分配到与其设备不同的区域",depth:3},{id:"assigning-an-area-to-multiple-items",text:"Assigning an area to multiple items",depth:2},{id:"从设备仪表盘将区域分配给设备",text:"从设备仪表盘将区域分配给设备",depth:2},{id:"编辑区域",text:"编辑区域",depth:2},{id:"从区域仪表盘编辑区域",text:"从区域仪表盘编辑区域",depth:2},{id:"在内置仪表盘上重新排序区域",text:"在内置仪表盘上重新排序区域",depth:2},{id:"将吸尘器发送到指定区域",text:"将吸尘器发送到指定区域",depth:2},{id:"删除区域",text:"删除区域",depth:2},{id:"troubleshooting",text:"Troubleshooting",depth:2},{id:"symptom-entity--has-an-area-but-no-name-of-its-own",text:'Symptom: "Entity … has an area but no name of its own"',depth:3},{id:"description",text:"Description",depth:4},{id:"resolution",text:"Resolution",depth:4}],title:"区域",headingTitle:"区域",frontmatter:{title:"区域",description:"将您的设备和实体分组到区域中，并将区域分组到楼层中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/dashboards/area/"},{title:"区域卡片"},{docs:"/docs/organizing/"},{docs:"/docs/organizing/labels/"},{title:"标签"},{docs:"/docs/organizing/categories/"},{title:"类别"},{docs:"/template-functions/#area"},{title:"Using areas in templates"},{docs:"/dashboards/dashboards/#overview-dashboard"},{title:"Overview dashboard"}],search:!1},description:"将您的设备和实体分组到区域中，并将区域分组到楼层中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);