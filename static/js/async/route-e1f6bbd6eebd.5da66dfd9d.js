"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1r9"],{XZ(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function c(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"获取行程时间",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取行程时间",children:"#"}),"获取行程时间"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Waze Travel Time: Get travel times"}),"（获取行程时间）动作可获取两个地点之间的路线备选方案和行程时间。"]}),`
`,(0,i.jsx)(s.p,{children:"当你希望自动化或脚本按需查询实时行程时间时，这非常有用，例如决定何时出发，或查找沿线的确切街道名称。"}),`
`,(0,i.jsx)(s.p,{children:"此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体（entity）或标签（label）。相反，你需要提供起点、终点和路线偏好。"}),`
`,(0,i.jsx)(s.p,{children:"此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。"}),`
`,(0,i.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,i.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,i.jsx)(s.p,{children:"要从自动化或脚本中获取行程时间："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,i.jsx)(s.strong,{children:"Create automation"})," > ",(0,i.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果你正在设置新的自动化，请在 ",(0,i.jsx)(s.strong,{children:"When"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,i.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,i.jsx)(s.strong,{children:"Waze Travel Time: Get travel times"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["输入 ",(0,i.jsx)(s.strong,{children:"Origin"}),"、",(0,i.jsx)(s.strong,{children:"Destination"})," 和 ",(0,i.jsx)(s.strong,{children:"Region"}),"，然后可选地设置其他选项。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"用户界面中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Origin"})}),"（必需）：路线的起点。接受坐标、地址，或人员、地理位置区域（zone）等实体。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Destination"})}),"（必需）：路线的终点。接受坐标、地址，或人员、地理位置区域（zone）等实体。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Region"})}),"（必需）：区域，用于控制使用哪个 Waze 服务器。可选 US、North America、Europe、Israel 或 Australia。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Realtime travel time?"})}),"（可选）：使用实时数据而非统计数据。默认关闭。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Vehicle type"})}),"（可选）：要使用的车辆。可选 car、taxi 或 motorcycle。默认为 car。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Units"})}),"（可选）：要使用的单位制。可选 metric 或 imperial。默认为 metric。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Avoid toll roads?"})}),"（可选）：避开收费公路。默认关闭。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Avoid roads needing a vignette / subscription?"})}),"（可选）：避开需要通行证（vignette）或订阅的公路。默认关闭。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Avoid ferries?"})}),"（可选）：避开轮渡。默认关闭。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Streets to include"})}),"（可选）：一个或多个必须包含在所选路线中的确切街道名称。匹配区分大小写，必须包含空格和特殊字符。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Streets to exclude"})}),"（可选）：一个或多个不得包含在所选路线中的确切街道名称。匹配区分大小写，必须包含空格和特殊字符。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Time delta"})}),"（可选）：相对于当前的时间偏移，用于计算该时间的路线。正值表示未来，负值表示过去。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Base coordinates"})}),"（可选）：当 Waze 为一个地址找到多个匹配地点时，会选择最接近这些坐标的地点。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,i.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,i.jsx)(s.code,{children:"waze_travel_time.get_travel_times"}),"。由于此动作会返回数据，请使用 ",(0,i.jsx)(s.code,{children:"response_variable"})," 来捕获结果。一个基本示例如下："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: waze_travel_time.get_travel_times"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    origin: "51.330436, 3.802043"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    destination: "51.445677, 3.749929"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    region: eu"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: routes"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["这会查询路线并将结果存储在 ",(0,i.jsx)(s.code,{children:"routes"})," 变量中。"]}),`
`,(0,i.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"origin"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：路线的起点。接受坐标、地址，或人员、地理位置区域（zone）等实体。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"destination"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：路线的终点。接受坐标、地址，或人员、地理位置区域（zone）等实体。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"region"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：区域，用于控制使用哪个 Waze 服务器。可选 ",(0,i.jsx)(s.code,{children:"us"})," （美国）、",(0,i.jsx)(s.code,{children:"na"}),"（北美）、",(0,i.jsx)(s.code,{children:"eu"}),"（欧洲）、",(0,i.jsx)(s.code,{children:"il"}),"（以色列） 或 ",(0,i.jsx)(s.code,{children:"au"}),"（澳大利亚）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"realtime"})}),"（",(0,i.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"false"}),"）：使用实时数据而非统计数据。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"vehicle_type"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"car"}),"）：要使用的车辆。可选 ",(0,i.jsx)(s.code,{children:"car"}),"、",(0,i.jsx)(s.code,{children:"taxi"})," 或 ",(0,i.jsx)(s.code,{children:"motorcycle"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"units"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"metric"}),"）：要使用的单位制。可选 ",(0,i.jsx)(s.code,{children:"metric"})," 或 ",(0,i.jsx)(s.code,{children:"imperial"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"avoid_toll_roads"})}),"（",(0,i.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"false"}),"）：避开收费公路。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"avoid_subscription_roads"})}),"（",(0,i.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"false"}),"）：避开需要通行证（vignette）或订阅的公路。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"avoid_ferries"})}),"（",(0,i.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"false"}),"）：避开轮渡。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"incl_filter"})}),"（",(0,i.jsx)(s.code,{children:"list"}),"，可选）：一个或多个必须包含在所选路线中的确切街道名称。匹配区分大小写， 必须包含空格和特殊字符。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"excl_filter"})}),"（",(0,i.jsx)(s.code,{children:"list"}),"，可选）：一个或多个不得包含在所选路线中的确切街道名称。匹配区分大小写， 必须包含空格和特殊字符。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"time_delta"})}),"（",(0,i.jsx)(s.code,{children:"map"}),"，可选）：相对于当前的时间偏移，用于计算该时间的路线。正值表示未来， 负值表示过去。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"base_coordinates"})}),"（",(0,i.jsx)(s.code,{children:"map"}),"，可选）：当 Waze 为一个地址找到多个匹配地点时使用的坐标（纬度和经度）。 例如：",(0,i.jsx)(s.code,{children:"latitude: 52.5200"})," 和 ",(0,i.jsx)(s.code,{children:"longitude: 13.4050"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"响应数据",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,i.jsxs)(s.p,{children:["此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/action/index.html#action-response-data",children:"动作响应数据"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["此动作返回一个 ",(0,i.jsx)(s.code,{children:"routes"})," 列表。每条路线包含："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"name"}),"：路线的简短描述，通常是沿途的一条主要道路。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"distance"}),"：路线的距离，使用所选单位制。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"duration"}),"：路线的行程时间，单位为分钟。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"street_names"}),"：沿线的街道名称列表。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"对于上面的示例，响应类似于："}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  routes:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - duration: 16.15"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      distance: 13.942"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      name: B455 - Boelckestraße Wiesbaden"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      street_names:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - Eleonorenstraße"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - Wiesbadener Straße"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - Otto-Suhr-Ring"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - Boelckestraße"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - duration: 16.9"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      distance: 15.319"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      name: L3482 - Wiesbadener Landstraße Wiesbaden"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      street_names:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - Eleonorenstraße"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - Wiesbadener Landstraße"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - Kasteler Straße"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"亲自试一试",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,i.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,i.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,i.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,i.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,i.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,i.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(c,{...e})}):c(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fwaze_travel_time.get_travel_times.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"响应数据",text:"响应数据",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2}],title:"获取行程时间",headingTitle:"获取行程时间",frontmatter:{title:"获取行程时间",action:"waze_travel_time.get_travel_times",domain:"waze_travel_time",response:"required",description:"获取两个地点之间的路线备选方案和行程时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"获取两个地点之间的路线备选方案和行程时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:d})}}]);