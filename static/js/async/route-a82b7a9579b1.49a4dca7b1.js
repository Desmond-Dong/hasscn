"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1iq"],{nP(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"nobø-ecohub",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nobø-ecohub",children:"#"}),"Nobø Ecohub"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Nobø Ecohub"})," 集成 将 Home Assistant 连接到您的 ",(0,i.jsx)(e.a,{href:"https://en.nobo.no/product/nobo-hub",rel:"noopener noreferrer",target:"_blank",children:"Nobø Ecohub"}),"，这是 Glen Dimplex Nordic AS 出品的一款挪威供暖控制器。该集线器管理电暖器、地暖以及按地理区域（zone）分组的开/关接收器，并让您可以遵循带有节能、舒适和外出设定点的每周供暖计划。"]}),`
`,(0,i.jsx)(e.p,{children:"通过此集成，您可以控制供暖区域、切换周配置文件，并从任何已连接的 Nobø Switch 读取温度——全部通过本地网络完成，无需依赖云服务。"}),`
`,(0,i.jsx)(e.p,{children:"此集成未获得 Glen Dimplex Nordic AS 的官方支持或认可，作者和维护者也不是 Glen Dimplex Nordic AS 的官方合作伙伴。"}),`
`,(0,i.jsxs)(e.h2,{id:"您可以如何使用此集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#您可以如何使用此集成",children:"#"}),"您可以如何使用此集成"]}),`
`,(0,i.jsx)(e.p,{children:"Nobø Ecohub 主要用于北欧地区使用电供暖的住宅和度假小屋。使用此集成可以做的典型事情包括："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"直接从仪表盘控制供暖区域，使用与 Nobø Energy 移动应用中相同的节能、舒适和外出预设。"}),`
`,(0,i.jsx)(e.li,{children:"通过自动化切换区域的活动周配置文件。例如，当您周五出发旅行时，将小屋切换到其周末配置文件。"}),`
`,(0,i.jsx)(e.li,{children:"当所有人都离开家时触发全局覆盖（例如外出或节能），并在有人回家时再次清除。"}),`
`,(0,i.jsx)(e.li,{children:"使用 Nobø Switch 的温度读数作为自动化的触发器，或在仪表盘上与其他房间传感器一起显示。"}),`
`,(0,i.jsx)(e.li,{children:"根据室外温度、电价或太阳能发电量切换预设或周配置文件，从而将 Nobø 加热器与热泵等其他热源协调起来。"}),`
`,(0,i.jsxs)(e.li,{children:["将某个区域的加热器完全关闭，例如在供暖季之外关闭小屋供暖。请参阅",(0,i.jsx)(e.a,{href:"#turning-a-zone-fully-off",children:"将区域完全关闭"}),"了解推荐的方法。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"此集成围绕 Nobø Ecohub 构建，支持集线器自身管理的设备："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Nobø Ecohub"}),"：您的 Nobø 系统与 Home Assistant 之间的桥梁。您在集线器中配置的每个区域都会在 Home Assistant 中呈现。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"加热器和开/关接收器"}),"：地暖和壁挂式加热器，以及区域中的任何开/关接收器，都通过其区域的气候（climate）实体进行控制。带有支持远程控制的内置恒温器的加热器，可让您从 Home Assistant 更改区域的节能和舒适温度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Nobø Switch (SW4)"}),"：作为温度传感器呈现。如果该开关在 Nobø Energy 应用中已关联到某个区域，其温度也会显示为该区域的当前温度。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"单个加热器、开关和区域必须使用 Nobø Energy 移动应用添加和配置。Home Assistant 只读取集线器已知的所有信息。"}),`
`,(0,i.jsxs)(e.p,{children:["每个区域都会作为设备添加到 Home Assistant 中，其区域名称会作为建议的",(0,i.jsx)(e.a,{href:"/home-assistant/docs/organizing/areas/index.html#creating-an-area",children:"区域（area）"}),"提供。您可以接受该建议，将区域的实体与该房间的其他实体分组在一起，也可以选择其他区域。"]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(e.p,{children:"在添加此集成之前，请确保满足以下条件："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"您的 Nobø Ecohub 已通电并连接到您的网络。"}),`
`,(0,i.jsx)(e.li,{children:"您的区域、加热器以及任何 Nobø Switch 已在 Nobø Energy 移动应用中设置完成，并且您可以从应用中控制它们。"}),`
`,(0,i.jsx)(e.li,{children:"您知道集线器序列号的最后 3 位数字。完整的 12 位序列号印在集线器背面的标签上。"}),`
`,(0,i.jsx)(e.li,{children:"如果您的集线器与 Home Assistant 不在同一网络中，例如在 IoT VLAN 上，请确保该网络可从 Home Assistant 路由到达，并且您知道集线器的 IP 地址。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Nobø Ecohub hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nobo_hub",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nobo_hub",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Nobø Ecohub"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["在大多数情况下，集线器会在您的网络上被自动发现，您只需输入 3 位序列号后缀。如果未发现集线器，请在设备列表中选择",(0,i.jsx)(e.strong,{children:"手动"}),"，并输入完整的 12 位序列号以及集线器的 IP 地址。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Discovered hubs"})}),"：选择在本地网络上发现的 Nobø Ecohub，或选择",(0,i.jsx)(e.strong,{children:"手动"}),"以手动输入详细信息。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Serial number suffix (3 digits)"})}),"：印在 Nobø Ecohub 背面的序列号的最后 3 位数字。用于确认您拥有该被发现的集线器。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Serial number (12 digits)"})}),"：印在 Nobø Ecohub 背面的完整 12 位序列号。仅在手动添加集线器时需要。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"IP address"})}),"：您的 Nobø Ecohub 的 IP 地址。仅在手动添加集线器时需要，例如当集线器与 Home Assistant 不在同一网络时。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"重新配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,i.jsx)(e.p,{children:"您可以在不移除并重新添加集成的情况下更新 IP 地址。"}),`
`,(0,i.jsx)(e.p,{children:"这在以下情况下很有用："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"集线器已移至新网络，存储的 IP 地址不再能访问它。"}),`
`,(0,i.jsx)(e.li,{children:"您想在内部和外部地址之间切换（例如，当集线器在多个子网上均可访问时）。"}),`
`]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Nobø Ecohub"})," 集成上，选择三点菜单 [mdi:dots-vertical] 并选择",(0,i.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"输入新的 IP 地址。"}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"提交"}),"以保存。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成提供了一个配置选项，您稍后可以在 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 中通过选择 Nobø Ecohub 条目上的",(0,i.jsx)(e.strong,{children:"配置"}),"来更改它："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Override type"})}),"：控制当您更改区域的预设或触发全局覆盖时，覆盖保持活动状态的时长。选择",(0,i.jsx)(e.strong,{children:"Constant"}),"可保持覆盖直到您手动清除，或选择",(0,i.jsx)(e.strong,{children:"Now"}),"以在下次周配置文件切换时结束覆盖（与 Nobø Energy 应用中的时长",(0,i.jsx)(e.strong,{children:"Now"}),"相同）。默认值为",(0,i.jsx)(e.strong,{children:"Constant"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(e.p,{children:"此集成为集线器中的每个区域创建实体，为集线器本身创建一个全局覆盖选择器，并为每个报告温度的 Nobø Switch 和恒温器创建温度传感器。每个区域还会获得一个开关，用于将其排除在全局覆盖之外。"}),`
`,(0,i.jsxs)(e.h3,{id:"气候实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候实体",children:"#"}),"气候实体"]}),`
`,(0,i.jsx)(e.p,{children:"集线器中的每个区域都呈现为一个气候（climate）实体。您可以使用它设置 HVAC 模式、更改预设以及调整节能和舒适目标温度。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"HVAC 模式"}),`：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Auto"}),"：区域遵循活动的周配置文件。预设反映区域当前所处的状态。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Heat"}),"：区域被覆盖，并保持在所选预设（外出、节能或舒适）中，直到覆盖结束。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Off"}),"：仅当当前周配置文件将区域设置为关闭时显示。您无法手动选择此模式。请参阅",(0,i.jsx)(e.a,{href:"#turning-a-zone-fully-off",children:"将区域完全关闭"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"预设"}),"：",(0,i.jsx)(e.strong,{children:"None"}),"、",(0,i.jsx)(e.strong,{children:"Comfort"}),"、",(0,i.jsx)(e.strong,{children:"Eco"})," 和 ",(0,i.jsx)(e.strong,{children:"Away"}),"。在 ",(0,i.jsx)(e.strong,{children:"Away"})," 中，设定点固定为 7°C 以防冻，无法更改，并且区域中的任何开/关接收器都会被关闭。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标温度"}),"：节能（低）和舒适（高）设定点，介于 7°C 和 30°C 之间，步长为 1°C。您可以在任何区域上更改这些设定点，但只有当该区域包含支持远程控制其节能或舒适温度的恒温器时，新值才会生效。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"HVAC 模式和预设是相互关联的，因此更改其中一个会更新另一个："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Away"}),"、",(0,i.jsx)(e.strong,{children:"Eco"})," 或 ",(0,i.jsx)(e.strong,{children:"Comfort"})," 预设会将 HVAC 模式切换为 ",(0,i.jsx)(e.strong,{children:"Heat"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择预设 ",(0,i.jsx)(e.strong,{children:"None"})," 会将 HVAC 模式切换为 ",(0,i.jsx)(e.strong,{children:"Auto"}),"，并将预设更新为与活动的周配置文件相匹配。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 HVAC 模式 ",(0,i.jsx)(e.strong,{children:"Auto"})," 会清除覆盖，并将预设更新为与活动的周配置文件相匹配。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 HVAC 模式 ",(0,i.jsx)(e.strong,{children:"Heat"})," 会将预设设置为 ",(0,i.jsx)(e.strong,{children:"Comfort"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"选择器实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择器实体",children:"#"}),"选择器实体"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"周配置文件"}),"：每个区域一个。让您可以更改哪个周配置文件处于活动状态。周配置文件必须在 Nobø Energy 移动应用中创建和编辑。选择器会列出集线器当前已知的配置文件。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"全局覆盖"}),"：每个集线器一个。将每个区域覆盖为所选预设，但开启了",(0,i.jsx)(e.strong,{children:"禁用全局覆盖"}),"的区域除外。可用选项为 ",(0,i.jsx)(e.strong,{children:"None"}),"、",(0,i.jsx)(e.strong,{children:"Away"}),"、",(0,i.jsx)(e.strong,{children:"Eco"})," 和 ",(0,i.jsx)(e.strong,{children:"Comfort"}),"。全局覆盖使用与预设更改相同的覆盖类型。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"传感器实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体",children:"#"}),"传感器实体"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"温度"}),"：每个报告温度的设备一个，例如 Nobø Switch (SW4) 或带有温度传感器的恒温器。读数以摄氏度为单位。如果设备已关联到某个区域，则相同的温度也会显示在该区域的气候实体上作为当前温度。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"开关实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关实体",children:"#"}),"开关实体"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"禁用全局覆盖"}),"：每个区域一个。此配置实体控制该区域是否响应集线器的",(0,i.jsx)(e.strong,{children:"全局覆盖"}),"选择器。开启时，区域会忽略全局覆盖，并继续遵循其自己的周配置文件和预设；关闭时，区域会遵循全局覆盖。这对应于 Nobø Energy 移动应用中该区域的",(0,i.jsx)(e.strong,{children:"禁用全局覆盖"}),"设置。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsx)(e.p,{children:"使用此集成的一些实用方法："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["当没人在家时激活外出模式：使用您的家庭和外出分组或人员实体的状态更改作为触发器，并让自动化在全局覆盖选择器上选择 ",(0,i.jsx)(e.strong,{children:"Away"}),"。当有人回家时，将全局覆盖改回 ",(0,i.jsx)(e.strong,{children:"None"}),"，以再次遵循正常的周配置文件。"]}),`
`,(0,i.jsxs)(e.li,{children:["到达前预热：当您开始驾车前往小屋时，将相关区域设置为预设 ",(0,i.jsx)(e.strong,{children:"Comfort"}),"。到达后，将它们切换回预设 ",(0,i.jsx)(e.strong,{children:"None"}),"，让周配置文件再次接管。"]}),`
`,(0,i.jsxs)(e.li,{children:["当热泵可以承担负荷时暂停供暖：当您的热泵产生足够的热量时，将 Nobø 区域切换到预设 ",(0,i.jsx)(e.strong,{children:"Eco"}),"，以避免重复供暖。当热泵停止时切换回 ",(0,i.jsx)(e.strong,{children:"None"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"在仪表盘上显示房间温度：将来自 Nobø Switch 的温度传感器添加到仪表盘中，与其他房间传感器一起，以便一目了然地关注每个区域。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"使用全局覆盖跟随在家状态",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用全局覆盖跟随在家状态",children:"#"}),"使用全局覆盖跟随在家状态"]}),`
`,(0,i.jsxs)(e.p,{children:["这对自动化在所有人离开家时将全局覆盖设置为 ",(0,i.jsx)(e.strong,{children:"Away"}),"，并在第一个人回家时再次清除它，使每个区域回到其正常的周配置文件。将 ",(0,i.jsx)(e.code,{children:"group.family"})," 替换为您自己的在家状态分组或人员实体，并将 ",(0,i.jsx)(e.code,{children:"select.my_eco_hub_global_override"})," 替换为您集线器的全局覆盖选择器的名称。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "Nobø: set away when everyone leaves"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: group.family"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        from: "home"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: select.select_option"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: select.my_eco_hub_global_override"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          option: "away"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "Nobø: clear away when someone comes home"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: group.family"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        to: "home"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: select.select_option"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: select.my_eco_hub_global_override"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          option: "none"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"将区域完全关闭",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将区域完全关闭",children:"#"}),"将区域完全关闭"]}),`
`,(0,i.jsx)(e.p,{children:"Nobø 系统不提供关闭预设，因为外出预设兼作防冻保护，并固定在 7°C。要将区域完全关闭，例如在供暖季之外或小屋长时间无人时，请使用专用的周配置文件："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"在 Nobø Energy 移动应用中，创建一个新的周配置文件，并将每一天设置为关闭状态。"}),`
`,(0,i.jsxs)(e.li,{children:["要关闭某个区域，请将该区域切换到新的周配置文件。您可以通过更改该区域的",(0,i.jsx)(e.strong,{children:"周配置文件"}),"选择器实体在 Home Assistant 中完成此操作。"]}),`
`,(0,i.jsx)(e.li,{children:"要重新开启该区域，请切换回您的正常周配置文件。"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["要将其自动化，请对该区域的周配置文件选择器使用 ",(0,i.jsx)(e.code,{children:"select.select_option"})," 动作。将 ",(0,i.jsx)(e.code,{children:"select.cabin_week_profile"})," 替换为您区域的周配置文件选择器，并将 ",(0,i.jsx)(e.code,{children:"Off"})," 替换为您在 Nobø Energy 应用中创建的配置文件的确切名称。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  - action: select.select_option"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: select.cabin_week_profile"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      option: "Off"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["当活动的周配置文件使区域保持关闭时，该区域的气候实体会显示 HVAC 模式 ",(0,i.jsx)(e.strong,{children:"Off"}),"。区域中的开/关接收器会被关闭，带有自己恒温器的加热器不再由集线器控制。"]}),`
`,(0,i.jsxs)(e.p,{children:["有关周配置文件的更多背景信息，请参阅 ",(0,i.jsx)(e.a,{href:"https://help.nobo.no/en/user-manual/before-you-start/what-is-a-weekly-program/",rel:"noopener noreferrer",target:"_blank",children:"Nobø Ecohub 手册"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"此集成使用到您的 Nobø Ecohub 的本地推送连接。当您设置此集成时，Home Assistant 会打开一个到集线器的持久 TCP 连接，并注册以接收实时更新。在集线器上进行的任何更改——例如，当周配置文件更改状态时、当 Nobø Switch 报告的温度发生变化时，或当有人按下 Nobø Switch 时——都会在几秒钟内推送到 Home Assistant。"}),`
`,(0,i.jsx)(e.p,{children:"当活动的周配置文件从一个计划状态移动到下一个时，区域的当前预设也可能自行更改。集线器不会为此发送事件。为了保持区域预设的准确性，该集成每 60 秒根据时钟重新检查一次活动的周配置文件。此检查是本地的，不会给集线器增加任何流量。"}),`
`,(0,i.jsx)(e.p,{children:"如果与集线器的连接丢失，例如因为集线器的 IP 地址已更改，该集成会尝试使用 UDP 广播在您的本地网络上重新发现集线器，并在再次找到集线器时自动重新连接。此重新发现仅在 Home Assistant 和集线器位于同一网络段时才有效。"}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsx)(e.p,{children:"此集成无法管理您的 Nobø 系统的配置。以下操作必须在 Nobø Energy 移动应用中完成："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"注册或注销 Nobø 设备：加热器、开/关接收器和 Nobø Switch 必须在 Nobø Energy 应用中与集线器配对和移除。"}),`
`,(0,i.jsx)(e.li,{children:"创建或删除区域：区域（包括其名称以及哪些设备属于它们）在 Nobø Energy 应用中定义。"}),`
`,(0,i.jsx)(e.li,{children:"创建、更新或删除周配置文件：周配置文件计划只能在 Nobø Energy 应用中编辑。在 Home Assistant 中，您只能选择某个区域当前激活的现有配置文件。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.h3,{id:"设置失败提示无法连接---请检查序列号",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置失败提示无法连接---请检查序列号",children:"#"}),"设置失败，提示“无法连接 - 请检查序列号”"]}),`
`,(0,i.jsx)(e.p,{children:"集线器在网络上可达，但它拒绝了您输入的序列号。请重新检查集线器背面标签上序列号的最后 3 位数字，然后重试。如果您是手动设置集线器的，还请检查完整的 12 位序列号是否匹配。"}),`
`,(0,i.jsxs)(e.h3,{id:"设置失败提示无法连接---请检查-ip-地址",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置失败提示无法连接---请检查-ip-地址",children:"#"}),"设置失败，提示“无法连接 - 请检查 IP 地址”"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 无法打开到您输入的 IP 地址的连接。请确保："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"集线器已通电并连接到您的网络。"}),`
`,(0,i.jsxs)(e.li,{children:["IP 地址正确。要确认集线器可达，请检查 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})})," 中的连接错误，或从网络上的另一台设备 ping 集线器的 IP 地址。"]}),`
`,(0,i.jsx)(e.li,{children:"没有防火墙规则阻止 Home Assistant 与集线器之间的流量，尤其是当集线器位于不同的 VLAN 上时。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"集线器在-ip-地址更改后变为不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集线器在-ip-地址更改后变为不可用",children:"#"}),"集线器在 IP 地址更改后变为不可用"]}),`
`,(0,i.jsx)(e.p,{children:"当集成无法访问存储的 IP 地址时，它会尝试自动重新发现集线器。这使用仅在相同网络段上有效的 UDP 广播。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果 Home Assistant 和集线器在同一网络上，集成通常会自行获取新的 IP 地址。"}),`
`,(0,i.jsxs)(e.li,{children:["如果集线器在不同的网络上，重新发现无法到达它。在这种情况下，请使用",(0,i.jsx)(e.a,{href:"#reconfiguration",children:"重新配置"}),"更新存储的地址。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"为避免此问题，请在路由器上为集线器分配静态 IP 地址或 DHCP 保留。"}),`
`,(0,i.jsxs)(e.h3,{id:"设置目标温度似乎没有任何效果",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置目标温度似乎没有任何效果",children:"#"}),"设置目标温度似乎没有任何效果"]}),`
`,(0,i.jsx)(e.p,{children:"节能和舒适设定点总是会更新，但它们仅在包含支持远程控制温度设定点的恒温器的区域上生效。仅包含开/关接收器或不支持此功能的加热器的区域会继续遵循其自己的温度设置，并忽略新的设定点。"}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnobo_hub.md"]={toc:[{id:"您可以如何使用此集成",text:"您可以如何使用此集成",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"气候实体",text:"气候实体",depth:3},{id:"选择器实体",text:"选择器实体",depth:3},{id:"传感器实体",text:"传感器实体",depth:3},{id:"开关实体",text:"开关实体",depth:3},{id:"示例",text:"示例",depth:2},{id:"使用全局覆盖跟随在家状态",text:"使用全局覆盖跟随在家状态",depth:3},{id:"将区域完全关闭",text:"将区域完全关闭",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"设置失败提示无法连接---请检查序列号",text:"设置失败，提示“无法连接 - 请检查序列号”",depth:3},{id:"设置失败提示无法连接---请检查-ip-地址",text:"设置失败，提示“无法连接 - 请检查 IP 地址”",depth:3},{id:"集线器在-ip-地址更改后变为不可用",text:"集线器在 IP 地址更改后变为不可用",depth:3},{id:"设置目标温度似乎没有任何效果",text:"设置目标温度似乎没有任何效果",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Nobø Ecohub",headingTitle:"Nobø Ecohub",frontmatter:{title:"Nobø Ecohub",ha_release:2022.1,ha_domain:"nobo_hub",related:[{docs:"/docs/organizing/areas/#creating-an-area"},{title:"Home Assistant 中的区域"},{docs:"/docs/automation/"},{title:"自动化"}],ha_integration_type:"hub",ha_category:["Thermostats & heating"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@echoromeo","@oyvindwe"],ha_platforms:["climate","diagnostics","select","sensor","switch"],description:"将 Nobø Ecohub 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Nobø Ecohub 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:t})}}]);