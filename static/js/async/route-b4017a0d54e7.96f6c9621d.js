"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["n5u"],{Hur(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function l(e){let s={a:"a",code:"code",h2:"h2",h3:"h3",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...e.components},r=s["lite-youtube"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Person"}),"（人员）集成 集成允许将",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/device_tracker/index.html",children:"设备追踪器"}),"实体连接到一个或多个人员实体。你可以将人员实体与",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/zone/index.html",children:"地理位置区域"}),"结合使用，创建在有人进入或离开某个地点时作出反应的自动化。已连接设备追踪器的状态更新会设置人员的状态。当你使用多个设备追踪器时，人员的状态按以下顺序确定："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果连接了一个或多个",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/device_tracker/index.html#connection-trackers",children:"连接型追踪器"}),"，则使用最近更新的追踪器。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果存在",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/device_tracker/index.html#position-trackers",children:"位置型追踪器"}),"，则使用最近更新的追踪器。"]}),`
`,(0,n.jsxs)(s.li,{children:["否则，使用状态为 ",(0,n.jsx)(s.code,{children:"not_home"})," 的最新追踪器。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["举例来说，假设你有三个追踪器：",(0,n.jsx)(s.code,{children:"tracker_gps"}),"、",(0,n.jsx)(s.code,{children:"tracker_router"})," 和 ",(0,n.jsx)(s.code,{children:"tracker_ble"}),"。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["你在家，三个设备都显示状态 ",(0,n.jsx)(s.code,{children:"home"}),"。你的 Person 实体的状态将是 ",(0,n.jsx)(s.code,{children:"home"}),"，来源为 ",(0,n.jsx)(s.code,{children:"tracker_router"})," 或 ",(0,n.jsx)(s.code,{children:"tracker_ble"}),"，取决于哪个最近更新过。"]}),`
`,(0,n.jsxs)(s.li,{children:["你刚离开家。",(0,n.jsx)(s.code,{children:"tracker_gps"})," 显示状态 ",(0,n.jsx)(s.code,{children:"not_home"}),"，但另外两个追踪器显示状态 ",(0,n.jsx)(s.code,{children:"home"}),"（由于它们的 ",(0,n.jsx)(s.code,{children:"consider_home"})," 设置，它们可能尚未更新，参见 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/device_tracker/index.html",children:"device_tracker"}),"）。由于固定式追踪器具有优先级，你被视为 ",(0,n.jsx)(s.code,{children:"home"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["过了一段时间，两个固定式追踪器都显示状态 ",(0,n.jsx)(s.code,{children:"not_home"}),"。现在你的 Person 实体状态为 ",(0,n.jsx)(s.code,{children:"not_home"}),"，来源为 ",(0,n.jsx)(s.code,{children:"tracker_gps"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["当你离家在外时，你的 Home Assistant 实例重启了。在 ",(0,n.jsx)(s.code,{children:"tracker_gps"})," 收到更新之前，你的状态将由固定式追踪器决定，因为重启后它们拥有最近的更新。状态将是 ",(0,n.jsx)(s.code,{children:"not_home"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["然后你进入了一个你定义为 ",(0,n.jsx)(s.code,{children:"zone1"})," 的地理位置区域，",(0,n.jsx)(s.code,{children:"tracker_gps"})," 发送了更新，现在你的状态为 ",(0,n.jsx)(s.code,{children:"zone1"}),"，来源为 ",(0,n.jsx)(s.code,{children:"tracker_gps"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["你回到了家，你的移动设备已连接到路由器，但 ",(0,n.jsx)(s.code,{children:"tracker_gps"})," 尚未更新。你的状态将是 ",(0,n.jsx)(s.code,{children:"home"}),"，来源为 ",(0,n.jsx)(s.code,{children:"tracker_router"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.code,{children:"tracker_gps"})," 更新发生后，你的状态仍将是 ",(0,n.jsx)(s.code,{children:"home"}),"，来源为 ",(0,n.jsx)(s.code,{children:"tracker_router"})," 或 ",(0,n.jsx)(s.code,{children:"tracker_ble"}),"，取决于哪个拥有最近的更新。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"简而言之，当你在家时，你的位置首先由连接型追踪器（如果有）决定，然后由位置型追踪器决定。当你不在家时，你的位置首先由位置型追踪器决定，然后由连接型追踪器决定。"}),`
`,(0,n.jsxs)(s.p,{children:["除了状态之外，人员还将拥有从来源设备追踪器复制的状态属性 ",(0,n.jsx)(s.code,{children:"latitude"}),"、",(0,n.jsx)(s.code,{children:"longitude"}),"、",(0,n.jsx)(s.code,{children:"gps_accuracy"})," 和 ",(0,n.jsx)(s.code,{children:"in_zones"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["你可以",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open 通过配置面板中的人员页面在 UI 中管理 in your Home Assistant instance."})}),"人员，也可以在 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件中通过 YAML 进行管理。"]}),`
`,(0,n.jsxs)(s.h2,{id:"触发器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器",children:"#"}),"触发器"]}),`
`,(0,n.jsxs)(s.p,{children:["人员实体可与",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/zone.entered/index.html",children:"进入地理位置区域"}),"和",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/zone.left/index.html",children:"离开地理位置区域"}),"触发器配合使用，因此你可以在人员进入或离开某个地理位置区域时运行自动化。这对于在场的自动化非常有用，例如到家时开灯，或在有人离开某个地点时发送通知。"]}),`
`,(0,n.jsxs)(s.p,{children:["你还可以使用",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/state/index.html",children:"状态改变触发器"}),"来响应人员实体的状态，例如 ",(0,n.jsx)(s.code,{children:"home"}),"、",(0,n.jsx)(s.code,{children:"not_home"})," 或某个地理位置区域的名称。"]}),`
`,(0,n.jsxs)(s.h2,{id:"向-home-assistant-添加人员",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向-home-assistant-添加人员",children:"#"}),"向 Home Assistant 添加人员"]}),`
`,(0,n.jsx)(s.p,{children:"如果你拥有管理员权限，你可以向 Home Assistant 添加其他人员并为他们创建用户账户。根据你授予他们的权限，他们可以在自己的设备上使用 Home Assistant、拥有自己的仪表盘，并被包含在自动化中。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open Settings > People in your Home Assistant instance."})}),"，然后选择 ",(0,n.jsx)(s.strong,{children:"Add person"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["输入他们的",(0,n.jsx)(s.strong,{children:"姓名"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"如果愿意，可以添加一张图片。"}),`
`,(0,n.jsxs)(s.li,{children:[`决定他们是否应该能够登录。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果他们无法登录，他们将不会获得用户账户，也无法对 Home Assistant 做太多操作。"}),`
`,(0,n.jsx)(s.li,{children:"例如，他们不能拥有自己的仪表盘。"}),`
`,(0,n.jsx)(s.li,{children:"但他们仍然可以用于设备追踪、显示在地图上，并被包含在自动化中。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果他们可以登录，请开启 ",(0,n.jsx)(s.strong,{children:"Allow login"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果存在尚未与人员关联的用户账户，将打开 ",(0,n.jsx)(s.strong,{children:"Select user account"})," 对话框。要使用其中一个账户，请选择它并继续执行第 6 步。更多信息请参阅",(0,n.jsx)(s.a,{href:"#linking-an-existing-user-account-to-a-person",children:"将现有用户账户关联到人员"}),"。要创建新账户，请选择 ",(0,n.jsx)(s.strong,{children:"Create a new username"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果你选择 ",(0,n.jsx)(s.strong,{children:"Create a new username"}),"，将打开 ",(0,n.jsx)(s.strong,{children:"Add user"})," 对话框，你可以在其中填写用户信息。"]}),`
`,(0,n.jsxs)(s.li,{children:[`检查用户名是否正确。Home Assistant 会根据人员姓名建议一个用户名，但两者不必完全相同。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["用户名必须为小写且不包含空格。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/user-configuration/index.html#username-format",children:"用户名格式"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"登录时需要用户名。"}),`
`,(0,n.jsx)(s.li,{children:"人员姓名是显示在 UI 中的名称。"}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.li,{children:"输入密码，确认密码，并将其保存在安全的地方。"}),`
`,(0,n.jsxs)(s.li,{children:["定义他们是否应该只有",(0,n.jsx)(s.strong,{children:"本地访问权限"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果启用了此选项，当他们在你的网络之外（例如通过手机）时，将无法访问 Home Assistant。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["定义他们是否应该拥有",(0,n.jsx)(s.strong,{children:"管理员"}),"权限。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Create"})," 以创建用户账户并返回人员对话框。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果你已经为",(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/presence-detection/index.html",children:"在场检测"}),"设置了设备，请选择属于此人员的设备。"]}),`
`,(0,n.jsxs)(s.li,{children:["要保存该人员，请选择 ",(0,n.jsx)(s.strong,{children:"Add"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"向现有人员添加设备追踪器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向现有人员添加设备追踪器",children:"#"}),"向现有人员添加设备追踪器"]}),`
`,(0,n.jsx)(s.p,{children:"如果你在创建人员之后设置了新的在场检测集成，请将新的设备追踪器添加到该人员。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open Settings > People in your Home Assistant instance."})}),"，然后选择该人员。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Select the devices that belong to this person"})," 下，选择 ",(0,n.jsx)(s.strong,{children:"Add entity"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"选择你要添加的设备追踪器实体。"}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"将现有用户账户关联到人员",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将现有用户账户关联到人员",children:"#"}),"将现有用户账户关联到人员"]}),`
`,(0,n.jsxs)(s.p,{children:["如果某人已经拥有用户账户，例如因为你是在 ",(0,n.jsx)(s.strong,{children:"Users"})," 标签页中创建的，你可以将该账户关联到人员。这样，该人员可以使用其现有的登录信息登录，而无需创建新的用户账户。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open Settings > People in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择该人员，或选择 ",(0,n.jsx)(s.strong,{children:"Add person"})," 创建新人员。"]}),`
`,(0,n.jsxs)(s.li,{children:["开启 ",(0,n.jsx)(s.strong,{children:"Allow login"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Select user account"}),` 对话框中，选择用户账户。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"列表仅显示尚未与人员关联的用户账户。"}),`
`,(0,n.jsxs)(s.li,{children:["如果没有此类账户，将改为打开 ",(0,n.jsx)(s.strong,{children:"Add user"})," 对话框，以便你创建新账户。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果你正在添加新人员，请选择 ",(0,n.jsx)(s.strong,{children:"Add"}),` 保存该人员。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"对于现有人员，用户账户会立即关联。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自定义人员的图片",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自定义人员的图片",children:"#"}),"自定义人员的图片"]}),`
`,(0,n.jsx)(s.p,{children:"要在前端上传图片，请打开人员页面，选择一个图片文件或将其拖放到输入框中，然后进行裁剪。"}),`
`,(0,n.jsxs)(s.p,{children:["你也可以从你的用户配置文件中更改自己的图片和姓名。具体步骤请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/user-configuration/index.html#changing-your-name-and-picture",children:"更改你的姓名和图片"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(r,{videoid:"rOlRnwaaT7Y",videotitle:"Changing a profile picture",posterquality:"maxresdefault"})}),`
`,(0,n.jsxs)(s.p,{children:["有关 ",(0,n.jsx)(s.code,{children:"www"})," 文件夹的更多信息，请参阅关于",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/http/index.html#hosting-files",children:"托管文件"}),"的文档。"]}),`
`,(0,n.jsxs)(s.h2,{id:"通过-home-assistant-配置面板配置-person-集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-home-assistant-配置面板配置-person-集成",children:"#"}),"通过 Home Assistant 配置面板配置 ",(0,n.jsx)(s.code,{children:"person"})," 集成"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成默认启用，除非你已从配置中禁用或移除了 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/default_config/index.html",children:(0,n.jsx)(s.code,{children:"default_config:"})})," 行。如果是这种情况，请通过在配置中添加以下内容来手动启用它："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"person"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})})})}),`
`,(0,n.jsxs)(s.h2,{id:"通过-yaml-配置-person-集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-yaml-配置-person-集成",children:"#"}),"通过 YAML 配置 ",(0,n.jsx)(s.code,{children:"person"})," 集成"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你更喜欢 YAML，也可以通过 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件配置你的人员："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"person"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Ada"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ada6789"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    device_trackers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"device_tracker.ada"})]})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 人员的唯一 ID。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 人员的姓名。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  user_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 该人员的 Home Assistant 用户账户的用户 ID。你可以在 **Settings** > **People** 的 **Users** 标签页中找到 `user_id`（也显示为 `ID`）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  device_trackers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要追踪的设备追踪器实体 ID 列表。它们将代表该人员的状态。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"string"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"下面是一个扩展示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"person"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Ada"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ada6789"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    device_trackers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"device_tracker.ada"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Stacey"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" stacey12345"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    user_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 12345678912345678912345678912345"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    device_trackers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"device_tracker.stacey"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"device_tracker.beacon"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["如果你更改了 YAML，可以通过调用 ",(0,n.jsx)(s.code,{children:"person.reload"})," 动作来重新加载它。"]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fperson.md"]={toc:[{id:"触发器",text:"触发器",depth:2},{id:"向-home-assistant-添加人员",text:"向 Home Assistant 添加人员",depth:2},{id:"向现有人员添加设备追踪器",text:"向现有人员添加设备追踪器",depth:3},{id:"将现有用户账户关联到人员",text:"将现有用户账户关联到人员",depth:3},{id:"自定义人员的图片",text:"自定义人员的图片",depth:3},{id:"通过-home-assistant-配置面板配置-person-集成",text:"通过 Home Assistant 配置面板配置 `person` 集成",depth:2},{id:"通过-yaml-配置-person-集成",text:"通过 YAML 配置 `person` 集成",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"Person",headingTitle:"",frontmatter:{title:"Person",ha_release:.88,ha_domain:"person",related:[{docs:"/integrations/device_tracker/"},{title:"设备追踪器"},{docs:"/integrations/zone/"},{title:"地理位置区域"}],ha_integration_type:"system",ha_iot_class:"calculated",ha_quality_scale:"internal",description:"在 Home Assistant 中设置人员追踪的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置人员追踪的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);