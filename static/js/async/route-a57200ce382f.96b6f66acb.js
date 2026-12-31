"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["gf"],{f8(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function l(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"mealie",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mealie",children:"#"}),"Mealie"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://mealie.io/",rel:"noopener noreferrer",target:"_blank",children:"Mealie"})," 是一个开源、自托管的食谱管理器、膳食计划器和购物清单。Mealie 集成 将获取并允许您创建和更新 Mealie 实例中保存的数据。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"在日历中查看您即将到来的膳食计划。"}),`
`,(0,n.jsx)(s.li,{children:"使用自动化或语音助手将物品添加到购物清单。"}),`
`,(0,n.jsxs)(s.li,{children:["使用",(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/presence-detection/index.html",children:"地理围栏存在检测"}),"，当您接近商店时提醒您购物清单中还有物品需要取货。"]}),`
`,(0,n.jsx)(s.li,{children:"按食材搜索食谱。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的版本",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的版本",children:"#"}),"支持的版本"]}),`
`,(0,n.jsx)(s.p,{children:"支持 Mealie 3.2.0 及更高版本的实例。"}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(s.p,{children:"您需要在 Mealie 安装中创建 API 令牌："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"登录 Mealie。"}),`
`,(0,n.jsx)(s.li,{children:"进入您的用户（个人资料）页面。"}),`
`,(0,n.jsxs)(s.li,{children:["在（",(0,n.jsx)(s.code,{children:"/user/profile/api-tokens"}),"）下进入 ",(0,n.jsx)(s.strong,{children:"Manage Your API Tokens"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"输入一个有意义的令牌名称，例如 'Home Assistant'。"}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Generate"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"复制现在显示的令牌，以便稍后粘贴到 Home Assistant 中。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Mealie service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mealie",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mealie",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Mealie"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"URL"})}),"：您的 Mealie 安装的 URL。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"API token"})}),"：您在前提条件中为 Mealie 安装生成的 API 令牌。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Verify SSL certificate"})}),"：除非您的 Mealie 安装使用自签名证书，否则请启用此选项。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsx)(s.p,{children:"要为 Mealie 定义选项，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果配置了多个 Mealie 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此服务的选项。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/screenshots/service-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,n.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Recognize food in new items"})}),"：启用后，Mealie 会检查新的待办清单项，以在您的食材中查找匹配项并识别数量和单位。如果找到确定的匹配项，Mealie 会将食材、单位和数量分别添加。否则，该项目将作为备注添加。默认启用。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Recognize food in edited items"})}),"：启用后，Mealie 会检查已编辑的待办清单项，以在您的食材中查找匹配项并识别数量和单位。如果找到确定的匹配项，Mealie 会更新食材、单位和数量。如果禁用，该项目将按输入内容更新。默认启用。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Recognition method"})}),"：用于处理待办清单项的方法。可用方法为 ",(0,n.jsx)(s.strong,{children:"Brute force"}),"、",(0,n.jsx)(s.strong,{children:"Natural language processing"})," 和 ",(0,n.jsx)(s.strong,{children:"OpenAI"}),"。默认为 ",(0,n.jsx)(s.strong,{children:"Natural language processing"}),"。如果您选择 ",(0,n.jsx)(s.strong,{children:"OpenAI"}),"，则必须在 Mealie 中设置 API 密钥。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"可用日历",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用日历",children:"#"}),"可用日历"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将为每种膳食计划类型创建一个 日历，每小时更新一次："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"早餐"}),`
`,(0,n.jsx)(s.li,{children:"午餐"}),`
`,(0,n.jsx)(s.li,{children:"晚餐"}),`
`,(0,n.jsx)(s.li,{children:"配菜"}),`
`,(0,n.jsx)(s.li,{children:"甜点"}),`
`,(0,n.jsx)(s.li,{children:"饮品"}),`
`,(0,n.jsx)(s.li,{children:"小吃"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"购物清单",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#购物清单",children:"#"}),"购物清单"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将为每个 Mealie 购物清单创建一个待办清单，每 5 分钟更新一次。"}),`
`,(0,n.jsx)(s.p,{children:"在选项中启用后，添加到待办清单或在待办清单中编辑的项目将由 Mealie 解析。如果找到与现有食材的确定匹配项，该项目将作为带有单独数量和单位的 Mealie 食材添加或更新。"}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"该集成为统计数据提供以下传感器，每 15 分钟更新一次："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"食谱数量"}),`
`,(0,n.jsx)(s.li,{children:"分类（例如饮料、甜点、意大利菜、海鲜）"}),`
`,(0,n.jsx)(s.li,{children:"标签（例如酒精）"}),`
`,(0,n.jsx)(s.li,{children:"工具（例如电压力锅、空气炸锅或烧烤架）"}),`
`,(0,n.jsx)(s.li,{children:"用户"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["当您编辑购物清单中的食材时，如果解析未找到确定的匹配项，或者 ",(0,n.jsx)(s.strong,{children:"Parse edited to-do list items"})," 已禁用，它将被转换为备注。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsx)(s.p,{children:"如果您使用的是适用于 Home Assistant 的 Mealie 应用（以前称为 Mealie 附加组件），请使用带有端口号（默认 9090）的直接 URL 访问 Mealie 网页。不要使用以 /xxx_mealie 结尾的 ingress URL。"}),`
`,(0,n.jsxs)(s.p,{children:["在报告问题之前，请启用",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志记录"}),"并重启集成。一旦问题再次出现，请再次停止调试日志记录（",(0,n.jsx)(s.em,{children:"调试日志文件将自动开始下载"}),"）。此外，",(0,n.jsx)(s.em,{children:"如果仍然可能"}),"，请下载 diagnostics 数据。如果您已收集调试日志和诊断数据，请将它们包含在问题报告中。"]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成遵循标准的集成移除流程。移除集成后，您可以通过进入 Mealie 网页界面中的您的账户，然后进入 ",(0,n.jsx)(s.strong,{children:"Manage Your API Tokens"}),"，删除您为 Home Assistant 创建的令牌（假设它仅被此集成使用）。"]}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmealie.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的版本",text:"支持的版本",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"可用日历",text:"可用日历",depth:2},{id:"购物清单",text:"购物清单",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Mealie",headingTitle:"Mealie",frontmatter:{title:"Mealie",ha_release:2024.7,ha_domain:"mealie",ha_integration_type:"service",ha_category:["Productivity & information"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@joostlek","@andrew-codechimp"],ha_platforms:["calendar","diagnostics","sensor","todo"],description:"关于如何在 Home Assistant 中设置 Mealie 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中设置 Mealie 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:t})}}]);