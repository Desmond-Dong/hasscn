"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["avo"],{ZX(e,t,s){s.N(t);var r=s.r("X1"),i=s.r("l"),l=s.r("A");function n(e){let t={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.h1,{id:"hunter-douglas-powerview",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hunter-douglas-powerview",children:"#"}),"Hunter Douglas PowerView"]}),`
`,(0,r.jsxs)(t.p,{children:[(0,r.jsx)(t.strong,{children:"Hunter Douglas PowerView"})," 集成 集成（integration）允许您将 ",(0,r.jsx)(t.a,{href:"https://www.hunterdouglas.com/smart-automation",rel:"noopener noreferrer",target:"_blank",children:"Hunter Douglas PowerView"})," 设备集成到 Home Assistant 中。在欧洲和澳大利亚，该产品也以 Luxaflex Powerview 品牌名称销售",(0,r.jsx)(t.a,{href:"https://www.hunterdouglasgroup.com/worldwide-offices/",rel:"noopener noreferrer",target:"_blank",children:"如其网站所述"}),"，但此集成应适用于这两个品牌。"]}),`
`,(0,r.jsx)(t.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"按钮"}),`
`,(0,r.jsx)(t.li,{children:"窗帘"}),`
`,(0,r.jsx)(t.li,{children:"数字"}),`
`,(0,r.jsx)(t.li,{children:"场景"}),`
`,(0,r.jsx)(t.li,{children:"选择"}),`
`,(0,r.jsx)(t.li,{children:"传感器"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"配置",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(t.p,{children:"要将 Hunter Douglas PowerView hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hunterdouglas_powerview",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(t.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(t.details,{children:[`
`,(0,r.jsx)(t.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(t.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsx)(t.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:["转到 ",(0,r.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(t.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:[`在右下角，选择
`,(0,r.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hunterdouglas_powerview",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(t.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:["搜索 ",(0,r.jsx)(t.strong,{children:"Hunter Douglas PowerView"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsx)(t.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"网关功能",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网关功能",children:"#"}),"网关功能"]}),`
`,(0,r.jsxs)(t.h3,{id:"第一代--第二代",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第一代--第二代",children:"#"}),"第一代 + 第二代"]}),`
`,(0,r.jsx)(t.p,{children:"当所有调用都直接通过 Powerview 应用程序或 Home Assistant 本身进行时，第一代和第二代网关与 Home Assistant 配合使用效果更好。"}),`
`,(0,r.jsx)(t.p,{children:"第一代和第二代 Pebble 遥控器使用专有的低功耗蓝牙（PLE），不会将窗帘位置变化报告回网关。"}),`
`,(0,r.jsx)(t.p,{children:"这将导致 Home Assistant 中显示的窗帘位置不正确。"}),`
`,(0,r.jsxs)(l.P,{type:"note",title:"Note",children:[(0,r.jsxs)(t.p,{children:[`
对窗帘实体（entity）调用更新实体操作（`,(0,r.jsx)(t.code,{children:"homeassistant.update_entity"}),"）将触发网关唤醒窗帘并报告其当前位置。"]}),(0,r.jsxs)(t.p,{children:["下面",(0,r.jsx)(t.a,{href:"#force-update-shade-position",children:"提供了一个示例自动化（automation）"}),"适用于市电供电的窗帘。虽然该自动化也适用于电池供电的窗帘，但会很快耗尽这些设备的电池。"]})]}),`
`,(0,r.jsxs)(t.h3,{id:"第三代",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第三代",children:"#"}),"第三代"]}),`
`,(0,r.jsx)(t.p,{children:"第三代引入了 RF 无线电 Pebble 遥控器。"}),`
`,(0,r.jsx)(t.p,{children:"第三代窗帘会自动将位置变化报告回网关。它们应该能正确显示在 Home Assistant 中，无需任何额外的自动化或位置方面的考虑。"}),`
`,(0,r.jsxs)(t.h2,{id:"窗帘",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#窗帘",children:"#"}),"窗帘"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(t.p,{children:`
即使未列出，您的窗帘可能仍然可以正常工作。如果遇到问题，请在社区论坛上提出功能请求。`})}),`

























































































































































`,(0,r.jsxs)(t.table,{children:[(0,r.jsx)(t.thead,{children:(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.th,{style:{textAlign:"left"},children:"名称（类型）"}),(0,r.jsx)(t.th,{style:{textAlign:"left"},children:"功能"})]})}),(0,r.jsxs)(t.tbody,{children:[(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"AC Roller  (49)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Banded Shades (52)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up (5)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Curtain, Left Stack (69)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vertical"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Curtain, Right Stack (70)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vertical"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Curtain, Split Stack (71)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vertical"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Facette (43)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up TiltOnClosed 90°"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Designer Roller (1)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Duette (6)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Duette, Top Down Bottom Up (8)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Top Down Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Duette and Applause SkyLift (10)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Duette Architella, Top Down Bottom Up (9)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Top Down Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Duette DuoLite, Top Down Bottom Up (9)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Top Down Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Duolite Lift (79)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Dual Shade Overlapped"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"M25T Roller Blind (42)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Palm Beach Shutters (66)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Tilt Only 180°"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Pirouette (18)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up TiltOnClosed 90°"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Pleated, Top Down Bottom Up (47)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Top Down Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Provenance Woven Wood (19)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Roman (4)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Silhouette (23)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up TiltOnClosed 90°"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Silhouette Duolite (38)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Dual Shade Overlapped Tilt 90°"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Skyline Panel, Left Stack (26)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vertical"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Skyline Panel, Right Stack (27)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vertical"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Skyline Panel, Split Stack (28)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vertical"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Top Down (7)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Top Down"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Twist (44)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up TiltOnClosed 180°"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Venetian, Tilt Anywhere (51)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up TiltAnywhere 180°"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Venetian, Tilt Anywhere (62)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up TiltAnywhere 180°"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vertical Slats, Left Stack (54)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vertical TiltAnywhere 180°"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vertical Slats, Right Stack (55)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vertical TiltAnywhere 180°"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vertical Slats, Split Stack (56)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vertical TiltAnywhere 180°"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vignette (31)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vignette (32)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vignette (84)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Bottom Up"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Vignette Duolite (65)"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"Dual Shade Overlapped"})]})]})]}),`
`,(0,r.jsxs)(t.h2,{id:"功能信息",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能信息",children:"#"}),"功能信息"]}),`
`,(0,r.jsxs)(t.h3,{id:"bottom-up",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bottom-up",children:"#"}),"Bottom Up"]}),`
`,(0,r.jsx)(t.p,{children:"这些窗帘仅提供传统窗帘的简单上下移动功能。"}),`
`,(0,r.jsxs)(t.h3,{id:"top-down",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#top-down",children:"#"}),"Top Down"]}),`
`,(0,r.jsx)(t.p,{children:"这些窗帘提供一种与传统窗帘相反的独特移动方式，窗帘固定在地板上并从顶部向下放。"}),`
`,(0,r.jsxs)(t.h3,{id:"top-down-bottom-uptdbu",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#top-down-bottom-uptdbu",children:"#"}),"Top Down Bottom Up（TDBU）"]}),`
`,(0,r.jsx)(t.p,{children:`TDBU 窗帘由两条导轨组成，由分别指定为顶部和底部的两个电机控制，中间是面料。
顶部和底部可以独立移动以覆盖窗户的不同部分，但不能越过对方。`}),`
`,(0,r.jsx)(t.p,{children:"每个窗帘将创建两个不同的实体：顶部和底部。"}),`
`,(0,r.jsxs)(t.h4,{id:"顶部实体",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#顶部实体",children:"#"}),"顶部实体"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"“向上/打开”将把顶部导轨移动到窗户底部，并将底部导轨设置为其关闭位置。"}),`
`,(0,r.jsx)(t.li,{children:"“向下/关闭”将把顶部导轨移动到窗户顶部，并将底部导轨设置为其关闭位置。"}),`
`,(0,r.jsx)(t.li,{children:"“位置”是顶部导轨可以从窗户顶部（0）移动到底部（100）的位置。"}),`
`,(0,r.jsx)(t.li,{children:"顶部导轨的位置不能越过底部导轨的位置。如果您设置了一个不可能的位置，该位置将回退到最接近所请求值的可能值。"}),`
`]}),`
`,(0,r.jsxs)(t.h4,{id:"底部实体",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#底部实体",children:"#"}),"底部实体"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"“向上/打开”将把底部导轨移动到窗户顶部，并将顶部导轨设置为其关闭位置。"}),`
`,(0,r.jsx)(t.li,{children:"“向下/关闭”将把底部导轨移动到窗户底部，并将顶部导轨设置为其关闭位置。"}),`
`,(0,r.jsx)(t.li,{children:"“位置”是底部导轨可以从窗户底部（0）移动到顶部（100）的位置。"}),`
`,(0,r.jsx)(t.li,{children:"底部导轨的位置不能越过顶部导轨的位置。如果您设置了一个不可能的位置，该位置将回退到最接近所请求值的可能值。"}),`
`]}),`
`,(0,r.jsxs)(t.h3,{id:"关闭时倾斜",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关闭时倾斜",children:"#"}),"关闭时倾斜"]}),`
`,(0,r.jsx)(t.p,{children:"具有关闭时倾斜功能的窗帘仅允许在关闭状态下倾斜，并且当窗帘从关闭位置移动时会自动关闭叶片。"}),`
`,(0,r.jsxs)(t.h3,{id:"任意位置倾斜",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#任意位置倾斜",children:"#"}),"任意位置倾斜"]}),`
`,(0,r.jsx)(t.p,{children:"这些窗帘可以在任何位置倾斜，不需要窗帘处于打开或关闭状态即可调整倾斜位置。"}),`
`,(0,r.jsxs)(t.h3,{id:"双层重叠窗帘",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#双层重叠窗帘",children:"#"}),"双层重叠窗帘"]}),`
`,(0,r.jsx)(t.p,{children:"这些窗帘由连接到单条导轨上的两块面料组成。前帘是纱质的，后帘是不透明的，两个面板都不能独立于另一个移动。"}),`
`,(0,r.jsx)(t.p,{children:"每个窗帘将创建三个不同的实体：前帘、后帘和组合。"}),`
`,(0,r.jsxs)(t.h4,{id:"前帘实体",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前帘实体",children:"#"}),"前帘实体"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"“向上/打开”将把前帘移动到天花板"}),`
`,(0,r.jsx)(t.li,{children:"“向下/关闭”将把前帘移动到地板"}),`
`,(0,r.jsx)(t.li,{children:"由于前帘的定位需要后部不透明帘完全打开，任何移动都会强制后帘打开"}),`
`]}),`
`,(0,r.jsxs)(t.h4,{id:"后帘实体",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后帘实体",children:"#"}),"后帘实体"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"“向上/打开”将把后帘移动到天花板"}),`
`,(0,r.jsx)(t.li,{children:"“向下/关闭”将把后帘移动到地板"}),`
`,(0,r.jsx)(t.li,{children:"由于后帘的定位需要前部纱帘完全关闭，任何移动都会强制前帘关闭"}),`
`]}),`
`,(0,r.jsxs)(t.h4,{id:"组合实体",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#组合实体",children:"#"}),"组合实体"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"“向上/打开”将把前帘和后帘移动到天花板"}),`
`,(0,r.jsx)(t.li,{children:"“向下/关闭”将把前帘和后帘移动到地板"}),`
`,(0,r.jsxs)(t.li,{children:[`此实体将两个实体的移动合二为一
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"0-50 代表后帘"}),`
`,(0,r.jsx)(t.li,{children:"51-100 代表前帘"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`对于支持倾斜的窗帘，此实体也将具有倾斜功能
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"倾斜时前部纱帘需要完全关闭，这会自动发生"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"按钮",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(t.h3,{id:"校准",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#校准",children:"#"}),"校准"]}),`
`,(0,r.jsxs)(l.P,{type:"important",title:"Important",children:[(0,r.jsx)(t.p,{children:`
仅限第一代和第二代。
:::
启动窗帘位置的校准。对于带有拉绳升降系统的 Duette 类型窗帘，校准是常见需求，而对于卷帘类型则较少需要。`}),(0,r.jsxs)(t.h3,{id:"识别",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#识别",children:"#"}),"识别"]}),(0,r.jsx)(t.p,{children:"识别将“轻移”窗帘位置，作为一种诊断工具，以确保您尝试移动的窗帘既是目标窗帘又能正常通信。"}),(0,r.jsxs)(t.h3,{id:"收藏",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#收藏",children:"#"}),"收藏"]}),(0,r.jsx)(t.p,{children:`:::important
仅限第一代和第二代。`})]}),`
`,(0,r.jsx)(t.p,{children:"将窗帘移动到设备上物理编程的收藏位置。这将执行与 Pebble 遥控器上的心形按钮相同的移动。"}),`
`,(0,r.jsxs)(t.h2,{id:"选择实体",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择实体",children:"#"}),"选择实体"]}),`
`,(0,r.jsxs)(t.h3,{id:"电源类型",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电源类型",children:"#"}),"电源类型"]}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsx)(t.p,{children:`
仅限第一代和第二代。`})}),`
`,(0,r.jsx)(t.p,{children:"设置所连接电源的类型。可用选项为硬接线电源、电池棒和充电电池。"}),`
`,(0,r.jsxs)(t.h2,{id:"数字实体",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字实体",children:"#"}),"数字实体"]}),`
`,(0,r.jsxs)(t.h3,{id:"速度",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#速度",children:"#"}),"速度"]}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsx)(t.p,{children:`
仅限第三代。`})}),`
`,(0,r.jsx)(t.p,{children:"速度控制窗帘的移动速度。Hunter Douglas 的默认速度为 0；将其设置为更高的值将提高窗帘的速度。"}),`
`,(0,r.jsxs)(t.h2,{id:"自动化示例",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,r.jsxs)(t.h3,{id:"调用-powerview-场景",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调用-powerview-场景",children:"#"}),"调用 Powerview 场景"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Blinds closed at night"'})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"    at"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "18:00:00"'})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:" scene.turn_on"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:" scene.10877"})]})]})})}),`
`,(0,r.jsxs)(t.h3,{id:"强制更新窗帘位置",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#强制更新窗帘位置",children:"#"}),"强制更新窗帘位置"]}),`
`,(0,r.jsx)(t.p,{children:"不建议对电池供电的窗帘使用此自动化。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Force Update"'})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Update the position of defined shades"'})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"    hours"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant.update_entity"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:"cover.family_right"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:"cover.family_left"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:"cover.kitchen_roller"})]})]})})})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:t}={...i.R(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(n,{...e})}):n(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhunterdouglas_powerview.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"网关功能",text:"网关功能",depth:2},{id:"第一代--第二代",text:"第一代 + 第二代",depth:3},{id:"第三代",text:"第三代",depth:3},{id:"窗帘",text:"窗帘",depth:2},{id:"功能信息",text:"功能信息",depth:2},{id:"bottom-up",text:"Bottom Up",depth:3},{id:"top-down",text:"Top Down",depth:3},{id:"top-down-bottom-uptdbu",text:"Top Down Bottom Up（TDBU）",depth:3},{id:"顶部实体",text:"顶部实体",depth:4},{id:"底部实体",text:"底部实体",depth:4},{id:"关闭时倾斜",text:"关闭时倾斜",depth:3},{id:"任意位置倾斜",text:"任意位置倾斜",depth:3},{id:"双层重叠窗帘",text:"双层重叠窗帘",depth:3},{id:"前帘实体",text:"前帘实体",depth:4},{id:"后帘实体",text:"后帘实体",depth:4},{id:"组合实体",text:"组合实体",depth:4},{id:"按钮",text:"按钮",depth:2},{id:"校准",text:"校准",depth:3},{id:"识别",text:"识别",depth:3},{id:"收藏",text:"收藏",depth:3},{id:"选择实体",text:"选择实体",depth:2},{id:"电源类型",text:"电源类型",depth:3},{id:"数字实体",text:"数字实体",depth:2},{id:"速度",text:"速度",depth:3},{id:"自动化示例",text:"自动化示例",depth:2},{id:"调用-powerview-场景",text:"调用 Powerview 场景",depth:3},{id:"强制更新窗帘位置",text:"强制更新窗帘位置",depth:3}],title:"Hunter Douglas PowerView",headingTitle:"Hunter Douglas PowerView",frontmatter:{title:"Hunter Douglas PowerView",ha_release:.15,ha_domain:"hunterdouglas_powerview",ha_integration_type:"hub",ha_category:["Blinds & curtains"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@bdraco","@kingy444"],ha_platforms:["button","cover","diagnostics","number","scene","select","sensor"],description:"在 Home Assistant 中设置 Hunter Douglas PowerView 场景的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 Hunter Douglas PowerView 场景的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(t,{},{default:d})}}]);