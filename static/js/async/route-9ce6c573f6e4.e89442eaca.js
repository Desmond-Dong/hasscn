"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zxu"],{kZ(e,t,s){s.N(t);var r=s.r("X1"),a=s.r("l");function n(e){let t={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...a.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.h1,{id:"063实体注册表sql-传感器mercedes-汽车",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#063实体注册表sql-传感器mercedes-汽车",children:"#"}),"0.63：实体注册表、SQL 传感器、Mercedes 汽车"]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.a,{href:"/home-assistant/integrations/#version/0.63",children:(0,r.jsx)(t.img,{src:"/home-assistant/images/blog/2018-02-0.63/components.png",style:{border:"0",boxShadow:"none"}})})}),`
`,(0,r.jsxs)(t.h2,{id:"移除-python-34-支持的日期已确定",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除-python-34-支持的日期已确定",children:"#"}),"移除 Python 3.4 支持的日期已确定"]}),`
`,(0,r.jsxs)(t.p,{children:["正如",(0,r.jsx)(t.a,{href:"/home-assistant/blog/2017-10-06-deprecating-python-3.4-support/index.html",children:"十月份宣布的"}),"，我们将在 2018 年放弃对 Python 3.4 的支持。我们现在已经决定，在两个版本之后的 0.65 中，支持的最低 Python 版本将提升至 3.5.3。这不会影响大多数用户。如果您使用的是 Hass.io、最新的 Debian 稳定版（Stretch）或其衍生版本（Raspbian、Ubuntu），那么您已经没有问题。"]}),`
`,(0,r.jsxs)(t.h2,{id:"实体注册表entity-registry",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体注册表entity-registry",children:"#"}),"实体注册表（Entity Registry）"]}),`
`,(0,r.jsx)(t.p,{children:"本版本引入了实体注册表。实体注册表允许集成保留实体 ID。这意味着我们会自动为设备分配一个实体 ID。该 ID 是被保留的，因此其他设备永远不会获得该实体 ID。这也意味着，作为用户，您将能够自定义这些设备的实体 ID。"}),`
`,(0,r.jsx)(t.p,{children:"要利用实体注册表，集成需要为其每个实体定义一个唯一 ID。唯一 ID 是我们能够唯一标识设备且不可配置的东西。因此序列号和 MAC 地址是可以的，而 IP 地址或名称则不行。"}),`
`,(0,r.jsx)(t.p,{children:"在本版本中定义了唯一 ID 的集成示例有 Z-Wave、Hue、Nest、LIFX、Sonos、Apple TV。"}),`
`,(0,r.jsxs)(t.p,{children:["要更新将分配给您的设备的实体 ID，请更新 ",(0,r.jsx)(t.code,{children:"<config>/entity_registry.yaml"})," 并重启 Home Assistant（即时重新加载计划在未来的版本中实现）。"]}),`
`,(0,r.jsx)(t.p,{children:"实体注册表将在第一次看到设备时为其分配一个实体 ID。这应该与之前一直使用的实体 ID 相同。如果不是这样，请更新注册实体以将其改回旧的实体 ID。"}),`
`,(0,r.jsx)(t.p,{children:"我们正在围绕实体注册表规划很多很酷的功能。敬请期待！"}),`
`,(0,r.jsxs)(t.h2,{id:"新平台",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新平台",children:"#"}),"新平台"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"添加来自 Pollen.com 的过敏/疾病传感器平台 ([@bachya] - [#11573]) ([sensor.pollen docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"添加 Goalfeed 平台 ([@craigjmidwinter] - [#11098]) ([goalfeed docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"添加 Melissa（HVAC/空调）组件 ([@kennedyshead] - [#11503]) ([melissa docs]) ([sensor.melissa docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"Mediaroom ([@dgomes] - [#11864]) ([media_player.mediaroom docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"添加小米万能红外遥控器（Chuangmi IR）([@cnrd] - [#11891]) ([remote.xiaomi_miio docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"SQL 传感器 ([@dgomes] - [#12142]) ([sensor.sql docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"添加 Mercedes me 组件 ([@ReneNulschDE] - [#11743]) (new-platform)"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"0631-版本---2-月-12-日",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#0631-版本---2-月-12-日",children:"#"}),"0.63.1 版本 - 2 月 12 日"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"修复 Alexa Step Volume ([@lucasweb78] - [#12314]) ([alexa docs])"}),`
`,(0,r.jsx)(t.li,{children:"从 netatmo 中移除唯一 ID ([@balloob] - [#12317]) ([binary_sensor.netatmo docs]) ([camera.netatmo docs]) ([sensor.netatmo docs])"}),`
`,(0,r.jsx)(t.li,{children:"允许通过实体注册表覆盖名称 ([@balloob] - [#12292])"}),`
`,(0,r.jsx)(t.li,{children:"实体注册表遵循实体命名空间 ([@balloob] - [#12313])"}),`
`,(0,r.jsx)(t.li,{children:"修复 Alexa Brightness Controller 的 Report State ([@lucasweb78] - [#12318]) ([alexa docs])"}),`
`,(0,r.jsx)(t.li,{children:"处理 Alexa.LockController 时始终返回 lockState == LOCKED ([@lucasweb78] - [#12328]) ([alexa docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复平台依赖 ([@balloob] - [#12330])"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"0632-版本---2-月-14-日",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#0632-版本---2-月-14-日",children:"#"}),"0.63.2 版本 - 2 月 14 日"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"修复 MercedesMe - 添加对不支持功能的检查 ([@ReneNulschDE] - [#12342]) (mercedesme docs) (binary_sensor.mercedesme docs) (device_tracker.mercedesme docs) (sensor.mercedesme docs)"}),`
`,(0,r.jsx)(t.li,{children:"修复 WUnderground 名称 ([@OttoWinter] - [#12346]) ([sensor.wunderground docs])"}),`
`,(0,r.jsx)(t.li,{children:"更新 beacontools ([@citruz] - [#12368]) ([sensor.eddystone_temperature docs])"}),`
`,(0,r.jsx)(t.li,{children:"引入 zone_id 以标识播放器+区域 ([@sdague] - [#12382]) ([media_player.yamaha docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 limitlessled 降级到 1.0.8 ([@amelchio] - [#12403]) ([light.limitlessled docs])"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"0633-版本---2-月-17-日",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#0633-版本---2-月-17-日",children:"#"}),"0.63.3 版本 - 2 月 17 日"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"python-miio 版本提升。（关闭：#12389，关闭：#12298）([@syssi] - [#12392]) ([fan.xiaomi_miio docs]) ([light.xiaomi_miio docs]) ([remote.xiaomi_miio docs]) ([switch.xiaomi_miio docs]) ([vacuum.xiaomi_miio docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 isy994 组件中的 3 个小问题 ([@OverloadUT] - [#12421]) ([isy994 docs])"}),`
`,(0,r.jsx)(t.li,{children:"减轻 met.no 服务器的负载，yr.no 传感器 ([@danielhiversen] - [#12435])"}),`
`,(0,r.jsx)(t.li,{children:"修复 contentRating 错误 ([@ryanm101] - [#12445]) ([media_player.plex docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复灯光模板以将亮度作为整数返回 ([@andrey-git] - [#12447]) ([light.template docs])"}),`
`,(0,r.jsx)(t.li,{children:"优化记录器清除 ([@amelchio] - [#12448])"}),`
`,(0,r.jsx)(t.li,{children:"[SQL 传感器] 始终关闭会话 ([@dgomes] - [#12452]) ([sensor.sql docs])"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"如果您需要帮助",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如果您需要帮助",children:"#"}),"如果您需要帮助……"]}),`
`,(0,r.jsxs)(t.p,{children:["……请随时使用我们非常活跃的",(0,r.jsx)(t.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"，或加入我们的",(0,r.jsx)(t.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"聊天"}),"。发布说明已启用评论，但更建议您使用前述沟通渠道。谢谢。"]}),`
`,(0,r.jsxs)(t.h2,{id:"报告问题",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告问题",children:"#"}),"报告问题"]}),`
`,(0,r.jsxs)(t.p,{children:["遇到了本版本引入的问题？请在我们的",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/issues",rel:"noopener noreferrer",target:"_blank",children:"问题跟踪器"}),"中报告。请确保填写问题模板中的所有字段。"]}),`
`,`
`,(0,r.jsxs)(t.h2,{id:"不向后兼容的变更",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不向后兼容的变更",children:"#"}),"不向后兼容的变更"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsx)(t.p,{children:"更新了传感器名称 ([@philklei] - [#12084]) ([sensor.tahoma docs]) (breaking change)"}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsx)(t.p,{children:"最初 Canary 摄像头是按位置添加的，并且仅显示因运动而捕获的图像。现在它按设备添加（每个位置可以有多个设备）并支持实时流。([@snjoetw] - [#11949]) ([canary docs]) ([camera.canary docs]) (breaking change)"}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:["避免 influxdb 填满连接池：influxdb 的 ",(0,r.jsx)(t.code,{children:"retry_queue_limit"})," 配置变量不再有任何效果，可以移除。([@amelchio] - [#12182]) ([influxdb docs]) (breaking change)"]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:["在 ([@OttoWinter] - [#12041]) 中修复了默认实体名称中的一些拼写错误。这导致以下 ",(0,r.jsx)(t.code,{children:"entity_id"})," 变更："]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/home-assistant/integrations/seven_segments.html",children:"七段数码管显示"}),"：",(0,r.jsx)(t.code,{children:"image_processing.seven_segement_ocr_[...]"})," → ",(0,r.jsx)(t.code,{children:"image_processing.seven_segment_ocr_[...]"})]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/home-assistant/integrations/rainbird.html#switch",children:"Rain Bird 开关"}),"：",(0,r.jsx)(t.code,{children:"switch.sprinker_[...]"})," → ",(0,r.jsx)(t.code,{children:"switch.sprinkler_[...]"})]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/home-assistant/integrations/openevse.html",children:"OpenEVSE 传感器"}),"：",(0,r.jsx)(t.code,{children:"sensor.ambient_termperature"})," → ",(0,r.jsx)(t.code,{children:"sensor.ambient_temperature"})]}),`
`,(0,r.jsxs)(t.li,{children:[(0,r.jsx)(t.a,{href:"/home-assistant/integrations/fido.html",children:"Fido"}),"：",(0,r.jsx)(t.code,{children:"sensor.[...]_internaltional_remaining"})," → ",(0,r.jsx)(t.code,{children:"sensor.[...]_international remaining"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsx)(t.p,{children:"从 0.64 版本开始，Home Assistant 将默认清除超过 10 天的已记录状态历史。如果您想将记录的数据保留更长时间，必须配置保留天数："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"recorder"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"  purge_keep_days"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-constant)"},children:" 30"})]})]})})}),`
`,(0,r.jsx)(t.p,{children:"如果您想保留之前从不删除历史的默认行为，请使用以下配置："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(t.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(t.code,{children:[(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"recorder"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(t.span,{className:"line",children:[(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:"  purge_interval"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(t.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]})]})})}),`
`,(0,r.jsx)(t.p,{children:"([@amelchio] - [#11976])"}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsx)(t.p,{children:"修复系统监视器中重复的 entity_ids ([@fanaticDavid] - [#12124]) ([sensor.systemmonitor docs]) (breaking change)"}),`





















































































`,(0,r.jsxs)(t.table,{children:[(0,r.jsx)(t.thead,{children:(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.th,{style:{textAlign:"left"},children:"资源"}),(0,r.jsx)(t.th,{style:{textAlign:"left"},children:"旧实体 ID"}),(0,r.jsx)(t.th,{style:{textAlign:"left"},children:"新实体 ID"})]})}),(0,r.jsxs)(t.tbody,{children:[(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"disk_use"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.disk_used"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.disk_use"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"disk_use_percent"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.disk_used"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.disk_use_percent"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"load_15m"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.average_load_15m"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.load_15m"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"load_1m"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.average_load_1m"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.load_1m"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"load_5m"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.average_load_5m"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.load_5m"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"memory_free"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.ram_available"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.memory_free"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"memory_use"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.ram_used"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.memory_use"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"memory_use_percent"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.ram_used"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.memory_use_percent"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"network_in"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.received"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.network_in"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"network_out"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.sent"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.network_out"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"packets_in"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.packets_received"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.packets_in"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"packets_out"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.packets_sent"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.packets_out"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"processor_use"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.cpu_used"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.processor_use"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"swap_use"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.swap_used"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.swap_use"})]}),(0,r.jsxs)(t.tr,{children:[(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"swap_use_percent"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.swap_used"}),(0,r.jsx)(t.td,{style:{textAlign:"left"},children:"sensor.swap_use_percent"})]})]})]}),`
`]}),`
`,(0,r.jsxs)(t.li,{children:[`
`,(0,r.jsxs)(t.p,{children:["仅限开发者：以下 EntityComponent 方法已被移除：",(0,r.jsx)(t.code,{children:"extract_from_service"}),"、",(0,r.jsx)(t.code,{children:"async_update_group"}),"、",(0,r.jsx)(t.code,{children:"async_reset"}),"、",(0,r.jsx)(t.code,{children:"prepare_reload"})," ([@balloob] - [#12237]) (breaking change)"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"所有变更",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有变更",children:"#"}),"所有变更"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"将 media_stop 映射到 idle 状态 ([@akloeckner] - [#11819])"}),`
`,(0,r.jsx)(t.li,{children:"添加来自 Pollen.com 的过敏/疾病传感器平台 ([@bachya] - [#11573]) ([sensor.pollen docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"check_config.py：允许 colorlog==3.1。([@dotlambda] - [#11927])"}),`
`,(0,r.jsx)(t.li,{children:"Weblink - 允许在配置中使用相对 URL ([@ReneNulschDE] - [#11808])"}),`
`,(0,r.jsx)(t.li,{children:"Panel_Iframe - 允许在配置中使用相对 URL ([@ReneNulschDE] - [#11832]) ([panel_iframe docs])"}),`
`,(0,r.jsx)(t.li,{children:"Python 3.6 无效转义序列弃用修复 ([@scop] - [#11941])"}),`
`,(0,r.jsx)(t.li,{children:"tests：使用 assertEqual 代替已弃用的 assertEquals ([@scop] - [#11943])"}),`
`,(0,r.jsx)(t.li,{children:"huawei_router：修复文档链接 ([@scop] - [#11961]) ([device_tracker.huawei_router docs])"}),`
`,(0,r.jsx)(t.li,{children:"拼写修复 ([@scop] - [#11940])"}),`
`,(0,r.jsx)(t.li,{children:"将 sqlalchemy 升级到 1.2.2 ([@fabaff] - [#11956])"}),`
`,(0,r.jsx)(t.li,{children:"将 youtube_dl 升级到 2018.01.21 ([@fabaff] - [#11955]) ([media_extractor docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 sphinx-autodoc-typehints 升级到 1.2.4 ([@fabaff] - [#11954])"}),`
`,(0,r.jsx)(t.li,{children:"将 coinmarketcap 升级到 4.2.1 ([@fabaff] - [#11953]) ([sensor.coinmarketcap docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 dev 提升到 0.63.0.dev0 ([@fabaff] - [#11952])"}),`
`,(0,r.jsx)(t.li,{children:"更新 xiaomi_aqara.py ([@MGWGIT] - [#11969]) ([sensor.xiaomi_aqara docs])"}),`
`,(0,r.jsx)(t.li,{children:"panasonic_viera：从发现信息中设置设备名称 ([@scop] - [#11990]) ([media_player.panasonic_viera docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 panasonic_viera 更新到 0.3 ([@scop] - [#11989]) ([media_player.panasonic_viera docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 11982 - uvc 不将 null 作为用户名处理 ([@bratanon] - [#11984]) ([camera.uvc docs])"}),`
`,(0,r.jsx)(t.li,{children:"添加 Goalfeed 平台 ([@craigjmidwinter] - [#11098]) ([goalfeed docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"为 coinmarketcap 组件添加每小时百分比变化支持 ([@kevindgoff] - [#11996]) ([sensor.coinmarketcap docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 coinbase 升级到 2.0.7 ([@fabaff] - [#11992]) ([coinbase docs]) ([sensor.coinbase docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 pyota 升级到 2.0.4 ([@fabaff] - [#11991]) ([iota docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 Canary 温度传感器并重新映射空气质量值 ([@snjoetw] - [#11355]) ([canary docs]) ([sensor.canary docs])"}),`
`,(0,r.jsx)(t.li,{children:"重构 Alexa Smart Home API ([@bitglue] - [#12016]) ([alexa docs])"}),`
`,(0,r.jsx)(t.li,{children:"报告状态 ([@bitglue] - [#11973]) ([alexa docs])"}),`
`,(0,r.jsx)(t.li,{children:"alexa：添加 media_player InputController 支持 ([@philk] - [#11946]) ([alexa docs])"}),`
`,(0,r.jsx)(t.li,{children:"emulated_hue：允许在 emulated_hue 配置中进行自定义 ([@jackwilsdon] - [#11981]) ([emulated_hue docs])"}),`
`,(0,r.jsx)(t.li,{children:"Flake8 35 ([@scop] - [#11972]) ([feedreader docs]) ([spc docs]) ([media_player.bluesound docs]) ([media_player.clementine docs]) ([sensor.fritzbox_callmonitor docs]) ([sensor.qnap docs]) ([sensor.synologydsm docs])"}),`
`,(0,r.jsx)(t.li,{children:"类型注解修复 ([@scop] - [#12015])"}),`
`,(0,r.jsx)(t.li,{children:"修复带有 API 密码的安装中 DoorBird 推送通知的问题 ([@Klikini] - [#12020]) ([doorbird docs])"}),`
`,(0,r.jsx)(t.li,{children:"提升上游库版本。([@Cinntax] - [#12021]) ([climate.venstar docs])"}),`
`,(0,r.jsx)(t.li,{children:"sensor.deutsche_bahn：添加 only_direct 选项 ([@akloeckner] - [#11999]) ([sensor.deutsche_bahn docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 MQTT 窗帘可用性订阅 ([@OttoWinter] - [#12036]) ([cover.mqtt docs])"}),`
`,(0,r.jsx)(t.li,{children:"拼写修复 ([@OttoWinter] - [#12041]) (breaking change)"}),`
`,(0,r.jsx)(t.li,{children:"samsungtv 在电视空闲时在线状态跳动 ([@kennedyshead] - [#11998]) ([media_player.samsungtv docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 astral 升级到 1.5 ([@fabaff] - [#12042])"}),`
`,(0,r.jsx)(t.li,{children:"重构 alexa smart_home 测试 ([@bitglue] - [#12044])"}),`
`,(0,r.jsx)(t.li,{children:"处理不属于此实体的有效载荷。([@freol35241] - [#11836]) ([binary_sensor.mqtt docs])"}),`
`,(0,r.jsx)(t.li,{children:"重构 Google Assistant query_device ([@philk] - [#12022]) ([google_assistant docs])"}),`
`,(0,r.jsx)(t.li,{children:"实体注册表 ([@balloob] - [#11979]) ([group docs]) ([climate.nest docs])"}),`
`,(0,r.jsx)(t.li,{children:"在基础锁实体类中返回所有非 None 属性 ([@snjoetw] - [#12049]) ([lock docs])"}),`
`,(0,r.jsx)(t.li,{children:"提取依赖要求 ([@balloob] - [#12051])"}),`
`,(0,r.jsx)(t.li,{children:"为记录器清除默认启用做准备 ([@amelchio] - [#11976]) (breaking change)"}),`
`,(0,r.jsx)(t.li,{children:"将 pymochad 依赖提升到 0.2.0 以修复 #11928 ([@aosadchyy] - [#12014]) ([mochad docs])"}),`
`,(0,r.jsx)(t.li,{children:"在事件总线上发布错误 ([@postlund] - [#11964]) ([system_log docs])"}),`
`,(0,r.jsx)(t.li,{children:"LIFX 灯的唯一 ID ([@amelchio] - [#12064]) ([light.lifx docs])"}),`
`,(0,r.jsx)(t.li,{children:"Deconz 使用实体注册表 ([@Kane610] - [#12067]) ([deconz docs]) ([binary_sensor.deconz docs]) ([light.deconz docs]) ([sensor.deconz docs])"}),`
`,(0,r.jsx)(t.li,{children:"Flake8 bugbear 修复 ([@scop] - [#12072]) ([plant docs]) ([rfxtrx docs]) ([zwave docs]) ([climate.heatmiser docs]) ([media_player.plex docs]) ([notify.kodi docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复演示平台支持 ([@ciotlosm] - [#12070])"}),`
`,(0,r.jsx)(t.li,{children:"修复事件通道名称 ([@craigjmidwinter] - [#12077]) ([goalfeed docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 firefox 中的时间戳问题 ([@escoand] - [#12073]) ([weather.openweathermap docs])"}),`
`,(0,r.jsx)(t.li,{children:"使用上下文管理器处理更多文件关闭 ([@scop] - [#11942]) ([light.greenwave docs]) ([notify.gntp docs]) ([sensor.onewire docs])"}),`
`,(0,r.jsx)(t.li,{children:"Influx 导入改进 ([@RePeet13] - [#11988])"}),`
`,(0,r.jsx)(t.li,{children:"将 flux 默认停止时间设置为黄昏 ([@infernix] - [#12062]) ([switch.flux docs])"}),`
`,(0,r.jsx)(t.li,{children:"为预报添加天气状况 ([@escoand] - [#12074]) ([weather.openweathermap docs])"}),`
`,(0,r.jsx)(t.li,{children:"Squeezebox 修复发现导致的重复服务器 ([@mezz64] - [#12063]) ([media_player.squeezebox docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 keyring 升级到 11.0.0 ([@fabaff] - [#12082])"}),`
`,(0,r.jsx)(t.li,{children:"修正中间件异步处理的使用。([@pelson] - [#12078]) ([http docs])"}),`
`,(0,r.jsx)(t.li,{children:"更新了传感器名称 ([@philklei] - [#12084]) ([sensor.tahoma docs]) (breaking change)"}),`
`,(0,r.jsx)(t.li,{children:"修复移动浏览器检测 ([@c727] - [#12075]) ([frontend docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 tahoma api 更新到 0.0.11 版本 ([@philklei] - [#12099]) ([tahoma docs])"}),`
`,(0,r.jsx)(t.li,{children:"添加 media_stop ([@jodur] - [#12100]) ([media_player.vlc docs])"}),`
`,(0,r.jsx)(t.li,{children:"Goalfeed 频道 ([@craigjmidwinter] - [#12086]) ([goalfeed docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 jinja2 更新到 2.10 ([@arsaboo] - [#12118])"}),`
`,(0,r.jsx)(t.li,{children:'将 Sonarr 和 Radarr 的"主机不可用"错误降级为警告 ([@timmo001] - [#12119]) ([sensor.radarr docs]) ([sensor.sonarr docs])'}),`
`,(0,r.jsx)(t.li,{children:"修复启动时的 away_mode 错误 ([@ciotlosm] - [#12121]) ([climate.generic_thermostat docs])"}),`
`,(0,r.jsx)(t.li,{children:"在 Broadlink 中 except vol.MultipleInvalid #11795 ([@danielhiversen] - [#12107]) ([sensor.broadlink docs])"}),`
`,(0,r.jsx)(t.li,{children:"添加 SUPPORT_TARGET_TEMPERATURE_HIGH 和 SUPPORT_TARGET_TEMPERATURE_LOW 支持 ([@hawk259] - [#12110]) ([climate.ecobee docs])"}),`
`,(0,r.jsx)(t.li,{children:"Dark sky 降水量累积 ([@nordlead2005] - [#12127]) ([sensor.darksky docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 'rgb' 值有效范围的错误检查 ([@PaulAnnekov] - [#12132]) ([light.xiaomi_aqara docs])"}),`
`,(0,r.jsx)(t.li,{children:"OpenALPR Cloud API - 在 POST 请求体中传输图像 ([@ReneNulschDE] - [#12112]) ([image_processing.openalpr_cloud docs])"}),`
`,(0,r.jsx)(t.li,{children:'为 iTunes 添加"关闭"功能支持 ([@lexam79] - [#12109]) ([media_player.itunes docs])'}),`
`,(0,r.jsx)(t.li,{children:"移除 asyncio.test_utils 以修复 Docker/Python 3.7 中的测试 ([@ubnt-marc-khouri] - [#12102])"}),`
`,(0,r.jsx)(t.li,{children:"添加 Mercedes me 组件 ([@ReneNulschDE] - [#11743])"}),`
`,(0,r.jsx)(t.li,{children:"拼写修复 ([@scop] - [#12138]) ([plant docs]) ([switch.pulseaudio_loopback docs])"}),`
`,(0,r.jsx)(t.li,{children:"更新 volumio 组件 ([@titilambert] - [#12045]) ([media_player.volumio docs])"}),`
`,(0,r.jsx)(t.li,{children:"向 WebOS 媒体播放器添加当前电视频道信息 ([@led-spb] - [#11339]) ([media_player.webostv docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 #8475 设备跟踪器 ubus 跟踪未认证和未关联的设备 ([@aarnaud] - [#12140]) ([device_tracker.ubus docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 #11875 Ubus 自升级到 0.57 后损坏 ([@aarnaud] - [#12141]) ([device_tracker.ubus docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 flake8-docstrings 更新到 1.0.3 ([@scop] - [#12136])"}),`
`,(0,r.jsx)(t.li,{children:"Tado 修复 ([@NigelRook] - [#11294]) ([tado docs]) ([climate.tado docs])"}),`
`,(0,r.jsx)(t.li,{children:"添加 Melissa（HVAC/空调）组件 ([@kennedyshead] - [#11503]) ([melissa docs]) ([sensor.melissa docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"Mediaroom ([@dgomes] - [#11864]) ([media_player.mediaroom docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"将 mutagen 升级到 1.40.0 ([@fabaff] - [#12152]) ([tts docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 TwitterAPI 升级到 2.4.8 ([@fabaff] - [#12148]) ([notify.twitter docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复从 HA 启动恢复状态时 generic_thermostat 的 bug ([@crhan] - [#12134]) ([climate.generic_thermostat docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 deconz 灯添加 xy_color 属性支持 ([@ErnstEeldert] - [#12106]) ([light.deconz docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 python-openzwave 更新到 4.1.3 ([@perosb] - [#12057]) ([zwave docs])"}),`
`,(0,r.jsx)(t.li,{children:"Panasonic viera 新服务 ([@dgomes] - [#11963]) ([media_player docs]) ([media_player.panasonic_viera docs])"}),`
`,(0,r.jsx)(t.li,{children:"[Mediaroom media_player] 跟进 PR #11864 ([@dgomes] - [#12155]) ([media_player.mediaroom docs])"}),`
`,(0,r.jsx)(t.li,{children:"samsungtv 测试 ([@kennedyshead] - [#11933])"}),`
`,(0,r.jsx)(t.li,{children:"将 influxdb 升级到 5.0.0 ([@fabaff] - [#12156]) ([influxdb docs])"}),`
`,(0,r.jsx)(t.li,{children:"添加 delay_arrival ([@akloeckner] - [#12169]) ([sensor.deutsche_bahn docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 TP-Link 插座 LED 状态设置移至 update() ([@DanNixon] - [#12170]) ([switch.tplink docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 schiene 升级到 0.21 ([@fabaff] - [#12176]) ([sensor.deutsche_bahn docs])"}),`
`,(0,r.jsx)(t.li,{children:"python-miio 版本提升。修复所有 xiaomi_miio 组件。（关闭：#12017，关闭：#11948，关闭：#11200）([@syssi] - [#12188]) ([fan.xiaomi_miio docs]) ([light.xiaomi_miio docs]) ([switch.xiaomi_miio docs]) ([vacuum.xiaomi_miio docs])"}),`
`,(0,r.jsx)(t.li,{children:"服务（small_pr）（修复）：在数据模板错误时添加缺失的返回 ([@tschmidty69] - [#12184])"}),`
`,(0,r.jsx)(t.li,{children:"修复 ecobee 的 is_aux_heat_on 属性 ([@titilambert] - [#12186]) ([climate.ecobee docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 pytouchline 升级到 0.7 ([@tbergo] - [#12179]) ([climate.touchline docs])"}),`
`,(0,r.jsx)(t.li,{children:"Canary 实时流 ([@snjoetw] - [#11949]) ([canary docs]) ([camera.canary docs]) (breaking change)"}),`
`,(0,r.jsx)(t.li,{children:"用 Discord 替换 Gitter ([@fabaff] - [#12199])"}),`
`,(0,r.jsx)(t.li,{children:"将 Sphinx 升级到 1.6.7 ([@fabaff] - [#12200])"}),`
`,(0,r.jsx)(t.li,{children:"更改新 Mercedes Me 组件中的属性 ([@ReneNulschDE] - [#12147]) (mercedesme docs) (binary_sensor.mercedesme docs) (device_tracker.mercedesme docs) (sensor.mercedesme docs)"}),`
`,(0,r.jsx)(t.li,{children:"二进制传感器模板：添加 icon_template 和 entity_picture_template 支持 ([@hawk259] - [#12158]) ([binary_sensor.template docs])"}),`
`,(0,r.jsx)(t.li,{children:"提升 pyeconet 版本以修复 JSONDecodeError ([@w1ll1am23] - [#12204]) ([climate.econet docs])"}),`
`,(0,r.jsx)(t.li,{children:"添加对 Alexa.StepSpeaker 的支持 ([@lucasweb78] - [#12183]) ([alexa docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 wakeonlan 升级到 1.0.0 ([@Tadly] - [#12190]) ([wake_on_lan docs]) ([media_player.panasonic_viera docs]) ([media_player.samsungtv docs]) ([media_player.webostv docs]) ([switch.wake_on_lan docs])"}),`
`,(0,r.jsx)(t.li,{children:"zha：更新到 bellows 0.5.0+zigpy ([@rcloran] - [#12187]) ([zha docs]) ([binary_sensor.zha docs]) ([light.zha docs]) ([sensor.zha docs])"}),`
`,(0,r.jsx)(t.li,{children:"使 waterfurnace 恢复更加健壮 ([@sdague] - [#12202]) ([waterfurnace docs])"}),`
`,(0,r.jsx)(t.li,{children:"更漂亮的图标 ([@lance36] - [#12212]) ([vacuum.xiaomi_miio docs])"}),`
`,(0,r.jsx)(t.li,{children:"正确处理零阈值 ([@DanNixon] - [#12175]) ([binary_sensor.threshold docs])"}),`
`,(0,r.jsx)(t.li,{children:"zha：添加对 XBee 无线电的支持 ([@rcloran] - [#12205]) ([zha docs]) ([binary_sensor.zha docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 Volumio 组件中清除播放列表的问题 ([@titilambert] - [#12173]) ([media_player.volumio docs])"}),`
`,(0,r.jsx)(t.li,{children:"添加小米万能红外遥控器（Chuangmi IR）([@cnrd] - [#11891]) ([remote.xiaomi_miio docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"修复 Xeoma 摄像头平台以允许不同的管理员/查看者凭据 ([@jeradM] - [#12161]) ([camera.xeoma docs])"}),`
`,(0,r.jsx)(t.li,{children:"小米 MiIO 灯：改进亮度映射 ([@syssi] - [#12203]) ([light.xiaomi_miio docs])"}),`
`,(0,r.jsx)(t.li,{children:"根据 @MartinHjelmare 的审查进行修复，谢谢。([@kennedyshead] - [#12171]) ([climate.melissa docs]) ([sensor.melissa docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 Windows 上的日志记录器 bug：路径包含 ''。([@fanthos] - [#12197]) ([system_log docs])"}),`
`,(0,r.jsx)(t.li,{children:"在 websocket 代码中捕获 concurrent.futures.CancelledError。([@pelson] - [#12150]) ([websocket_api docs])"}),`
`,(0,r.jsx)(t.li,{children:"更新 pushsafer.py ([@appzer] - [#11466]) ([notify.pushsafer docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 philips 电视添加网络唤醒功能 ([@frog32] - [#12065]) ([media_player.philips_js docs])"}),`
`,(0,r.jsx)(t.li,{children:"在 setup.py 中指定最低 Python 版本。([@pelson] - [#12144])"}),`
`,(0,r.jsx)(t.li,{children:"在模板平台中返回 entity_id ([@amelchio] - [#12234]) ([binary_sensor.template docs]) ([cover.template docs]) ([light.template docs]) ([sensor.template docs]) ([switch.template docs])"}),`
`,(0,r.jsx)(t.li,{children:"允许将 purge_interval 设为零以禁用记录器清除 ([@amelchio] - [#12220])"}),`
`,(0,r.jsx)(t.li,{children:"将 min js 更新为 latest 版本 ([@andrey-git] - [#12091]) ([frontend docs])"}),`
`,(0,r.jsx)(t.li,{children:"librouteros 版本提升 ([@zabuldon] - [#12227]) ([device_tracker.mikrotik docs])"}),`
`,(0,r.jsx)(t.li,{children:"SQL 传感器 ([@dgomes] - [#12142]) ([sensor.sql docs]) (new-platform)"}),`
`,(0,r.jsx)(t.li,{children:"tesla 修复。新传感器。([@zabuldon] - [#12225]) ([tesla docs]) ([sensor.tesla docs])"}),`
`,(0,r.jsx)(t.li,{children:"实体层清理 ([@balloob] - [#12237]) (breaking change)"}),`
`,(0,r.jsx)(t.li,{children:"[小补丁] SQL 传感器 ([@dgomes] - [#12242]) ([sensor.sql docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 tahoma 窗帘更新间隔设为默认值 ([@thijsdejong] - [#12232]) ([cover.tahoma docs])"}),`
`,(0,r.jsx)(t.li,{children:"避免 influxdb 填满连接池 ([@amelchio] - [#12182]) ([influxdb docs]) (breaking change)"}),`
`,(0,r.jsx)(t.li,{children:"为 MQTT 二进制传感器提供强制更新支持 ([@mkfink] - [#12092]) ([binary_sensor.mqtt docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 input_text 添加密码模式（隐藏文本框内容）([@covrig] - [#11849]) ([input_text docs]) ([sensor.xiaomi_aqara docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复窗帘服务描述 ([@cdce8p] - [#12243])"}),`
`,(0,r.jsx)(t.li,{children:"为新的 purge_keep_days 默认值添加显式首次配置 ([@amelchio] - [#12246])"}),`
`,(0,r.jsx)(t.li,{children:"为 sensor.alpha_vantage 添加更多调试日志 ([@ChristianKuehnel] - [#12249]) ([sensor.alpha_vantage docs])"}),`
`,(0,r.jsx)(t.li,{children:"为 Broadlink 开关添加服务模式 ([@maddox] - [#12253]) ([switch.broadlink docs])"}),`
`,(0,r.jsx)(t.li,{children:"更新 aiohttp 2.3.10 / yarl 1.1.0 ([@pvizeli] - [#12244])"}),`
`,(0,r.jsx)(t.li,{children:"修复使用 Windows 换行符的源代码 ([@OttoWinter] - [#12248])"}),`
`,(0,r.jsx)(t.li,{children:"miflora - 修复异常处理 bug ([@ChristianKuehnel] - [#12149]) ([sensor.miflora docs])"}),`
`,(0,r.jsx)(t.li,{children:"将 pyhomematic 更新到 0.1.39 ([@danielperna84] - [#12265]) ([homematic docs])"}),`
`,(0,r.jsx)(t.li,{children:"更新 owntracks.py ([@luca-angemi] - [#12260]) ([device_tracker.owntracks docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复 iTunes 媒体播放器不更新封面的 bug ([@lexam79] - [#12089]) ([media_player.itunes docs])"}),`
`,(0,r.jsx)(t.li,{children:"修复系统监视器中重复的 entity_ids ([@fanaticDavid] - [#12124]) ([sensor.systemmonitor docs]) (breaking change)"}),`
`,(0,r.jsx)(t.li,{children:"统计传感器的一个 bug 修复和一个改进。([@glance-] - [#12259]) ([sensor.statistics docs])"}),`
`,(0,r.jsx)(t.li,{children:"允许在订阅中使用通配符 ([@escoand] - [#12247]) ([device_tracker.mqtt docs])"}),`
`,(0,r.jsx)(t.li,{children:"重试云端密钥集 ([@balloob] - [#12270]) ([cloud docs])"}),`
`,(0,r.jsxs)(t.li,{children:[`将 limitlessled 依赖更新到 v1.0.9 ([@vaceslav] - [#12275]) ([light.limitlessled docs])
[#11098]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11098",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11098"}),`
[#11294]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11294",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11294"}),`
[#11339]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11339",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11339"}),`
[#11355]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11355",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11355"}),`
[#11466]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11466",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11466"}),`
[#11503]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11503",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11503"}),`
[#11573]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11573",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11573"}),`
[#11743]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11743",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11743"}),`
[#11808]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11808",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11808"}),`
[#11819]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11819",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11819"}),`
[#11832]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11832",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11832"}),`
[#11836]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11836",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11836"}),`
[#11849]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11849",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11849"}),`
[#11864]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11864",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11864"}),`
[#11891]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11891",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11891"}),`
[#11927]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11927",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11927"}),`
[#11933]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11933",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11933"}),`
[#11940]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11940",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11940"}),`
[#11941]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11941",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11941"}),`
[#11942]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11942",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11942"}),`
[#11943]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11943",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11943"}),`
[#11946]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11946",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11946"}),`
[#11949]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11949",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11949"}),`
[#11952]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11952",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11952"}),`
[#11953]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11953",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11953"}),`
[#11954]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11954",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11954"}),`
[#11955]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11955",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11955"}),`
[#11956]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11956",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11956"}),`
[#11961]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11961",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11961"}),`
[#11963]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11963",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11963"}),`
[#11964]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11964",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11964"}),`
[#11969]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11969",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11969"}),`
[#11972]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11972",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11972"}),`
[#11973]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11973",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11973"}),`
[#11976]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11976",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11976"}),`
[#11979]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11979",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11979"}),`
[#11981]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11981",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11981"}),`
[#11984]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11984",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11984"}),`
[#11988]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11988",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11988"}),`
[#11989]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11989",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11989"}),`
[#11990]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11990",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11990"}),`
[#11991]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11991",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11991"}),`
[#11992]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11992",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11992"}),`
[#11996]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11996",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11996"}),`
[#11998]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11998",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11998"}),`
[#11999]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11999",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11999"}),`
[#12014]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12014",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12014"}),`
[#12015]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12015",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12015"}),`
[#12016]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12016",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12016"}),`
[#12020]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12020",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12020"}),`
[#12021]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12021",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12021"}),`
[#12022]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12022",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12022"}),`
[#12036]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12036",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12036"}),`
[#12041]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12041",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12041"}),`
[#12042]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12042",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12042"}),`
[#12044]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12044",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12044"}),`
[#12045]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12045",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12045"}),`
[#12049]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12049",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12049"}),`
[#12051]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12051",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12051"}),`
[#12057]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12057",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12057"}),`
[#12062]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12062",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12062"}),`
[#12063]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12063",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12063"}),`
[#12064]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12064",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12064"}),`
[#12065]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12065",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12065"}),`
[#12067]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12067",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12067"}),`
[#12070]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12070",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12070"}),`
[#12072]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12072",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12072"}),`
[#12073]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12073",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12073"}),`
[#12074]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12074",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12074"}),`
[#12075]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12075",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12075"}),`
[#12077]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12077",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12077"}),`
[#12078]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12078",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12078"}),`
[#12082]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12082",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12082"}),`
[#12084]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12084",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12084"}),`
[#12086]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12086",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12086"}),`
[#12089]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12089",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12089"}),`
[#12091]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12091",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12091"}),`
[#12092]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12092",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12092"}),`
[#12099]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12099",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12099"}),`
[#12100]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12100",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12100"}),`
[#12102]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12102",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12102"}),`
[#12106]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12106",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12106"}),`
[#12107]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12107",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12107"}),`
[#12109]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12109",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12109"}),`
[#12110]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12110",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12110"}),`
[#12112]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12112",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12112"}),`
[#12118]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12118",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12118"}),`
[#12119]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12119",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12119"}),`
[#12121]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12121",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12121"}),`
[#12124]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12124",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12124"}),`
[#12127]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12127",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12127"}),`
[#12132]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12132",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12132"}),`
[#12134]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12134",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12134"}),`
[#12136]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12136",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12136"}),`
[#12138]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12138",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12138"}),`
[#12140]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12140",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12140"}),`
[#12141]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12141",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12141"}),`
[#12142]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12142",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12142"}),`
[#12144]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12144",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12144"}),`
[#12147]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12147",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12147"}),`
[#12148]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12148",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12148"}),`
[#12149]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12149",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12149"}),`
[#12150]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12150",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12150"}),`
[#12152]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12152",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12152"}),`
[#12155]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12155",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12155"}),`
[#12156]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12156",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12156"}),`
[#12158]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12158",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12158"}),`
[#12161]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12161",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12161"}),`
[#12169]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12169",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12169"}),`
[#12170]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12170",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12170"}),`
[#12171]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12171",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12171"}),`
[#12173]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12173",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12173"}),`
[#12175]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12175",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12175"}),`
[#12176]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12176",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12176"}),`
[#12179]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12179",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12179"}),`
[#12182]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12182",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12182"}),`
[#12183]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12183",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12183"}),`
[#12184]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12184",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12184"}),`
[#12186]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12186",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12186"}),`
[#12187]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12187",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12187"}),`
[#12188]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12188",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12188"}),`
[#12190]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12190",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12190"}),`
[#12197]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12197",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12197"}),`
[#12199]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12199",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12199"}),`
[#12200]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12200",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12200"}),`
[#12202]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12202",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12202"}),`
[#12203]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12203",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12203"}),`
[#12204]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12204",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12204"}),`
[#12205]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12205",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12205"}),`
[#12212]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12212",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12212"}),`
[#12220]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12220",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12220"}),`
[#12225]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12225",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12225"}),`
[#12227]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12227",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12227"}),`
[#12232]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12232",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12232"}),`
[#12234]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12234",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12234"}),`
[#12237]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12237",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12237"}),`
[#12242]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12242",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12242"}),`
[#12243]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12243",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12243"}),`
[#12244]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12244",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12244"}),`
[#12246]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12246",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12246"}),`
[#12247]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12247",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12247"}),`
[#12248]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12248",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12248"}),`
[#12249]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12249",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12249"}),`
[#12253]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12253",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12253"}),`
[#12259]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12259",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12259"}),`
[#12260]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12260",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12260"}),`
[#12265]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12265",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12265"}),`
[#12270]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12270",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12270"}),`
[#12275]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12275",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12275"}),`
[@ChristianKuehnel]: `,(0,r.jsx)(t.a,{href:"https://github.com/ChristianKuehnel",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ChristianKuehnel"}),`
[@Cinntax]: `,(0,r.jsx)(t.a,{href:"https://github.com/Cinntax",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Cinntax"}),`
[@DanNixon]: `,(0,r.jsx)(t.a,{href:"https://github.com/DanNixon",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/DanNixon"}),`
[@ErnstEeldert]: `,(0,r.jsx)(t.a,{href:"https://github.com/ErnstEeldert",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ErnstEeldert"}),`
[@Kane610]: `,(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Kane610"}),`
[@Klikini]: `,(0,r.jsx)(t.a,{href:"https://github.com/Klikini",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Klikini"}),`
[@MGWGIT]: `,(0,r.jsx)(t.a,{href:"https://github.com/MGWGIT",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/MGWGIT"}),`
[@NigelRook]: `,(0,r.jsx)(t.a,{href:"https://github.com/NigelRook",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/NigelRook"}),`
[@OttoWinter]: `,(0,r.jsx)(t.a,{href:"https://github.com/OttoWinter",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/OttoWinter"}),`
[@PaulAnnekov]: `,(0,r.jsx)(t.a,{href:"https://github.com/PaulAnnekov",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/PaulAnnekov"}),`
[@RePeet13]: `,(0,r.jsx)(t.a,{href:"https://github.com/RePeet13",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/RePeet13"}),`
[@ReneNulschDE]: `,(0,r.jsx)(t.a,{href:"https://github.com/ReneNulschDE",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ReneNulschDE"}),`
[@Tadly]: `,(0,r.jsx)(t.a,{href:"https://github.com/Tadly",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Tadly"}),`
[@aarnaud]: `,(0,r.jsx)(t.a,{href:"https://github.com/aarnaud",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/aarnaud"}),`
[@akloeckner]: `,(0,r.jsx)(t.a,{href:"https://github.com/akloeckner",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/akloeckner"}),`
[@amelchio]: `,(0,r.jsx)(t.a,{href:"https://github.com/amelchio",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/amelchio"}),`
[@andrey-git]: `,(0,r.jsx)(t.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/andrey-git"}),`
[@aosadchyy]: `,(0,r.jsx)(t.a,{href:"https://github.com/aosadchyy",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/aosadchyy"}),`
[@appzer]: `,(0,r.jsx)(t.a,{href:"https://github.com/appzer",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/appzer"}),`
[@arsaboo]: `,(0,r.jsx)(t.a,{href:"https://github.com/arsaboo",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/arsaboo"}),`
[@bachya]: `,(0,r.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bachya"}),`
[@thijsdejong]: `,(0,r.jsx)(t.a,{href:"https://github.com/thijsdejong",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/thijsdejong"}),`
[@balloob]: `,(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/balloob"}),`
[@bitglue]: `,(0,r.jsx)(t.a,{href:"https://github.com/bitglue",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bitglue"}),`
[@bratanon]: `,(0,r.jsx)(t.a,{href:"https://github.com/bratanon",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bratanon"}),`
[@c727]: `,(0,r.jsx)(t.a,{href:"https://github.com/c727",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/c727"}),`
[@cdce8p]: `,(0,r.jsx)(t.a,{href:"https://github.com/cdce8p",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cdce8p"}),`
[@ciotlosm]: `,(0,r.jsx)(t.a,{href:"https://github.com/ciotlosm",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ciotlosm"}),`
[@cnrd]: `,(0,r.jsx)(t.a,{href:"https://github.com/cnrd",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cnrd"}),`
[@covrig]: `,(0,r.jsx)(t.a,{href:"https://github.com/covrig",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/covrig"}),`
[@crhan]: `,(0,r.jsx)(t.a,{href:"https://github.com/crhan",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/crhan"}),`
[@danielhiversen]: `,(0,r.jsx)(t.a,{href:"https://github.com/danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/danielhiversen"}),`
[@danielperna84]: `,(0,r.jsx)(t.a,{href:"https://github.com/danielperna84",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/danielperna84"}),`
[@dgomes]: `,(0,r.jsx)(t.a,{href:"https://github.com/dgomes",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dgomes"}),`
[@dotlambda]: `,(0,r.jsx)(t.a,{href:"https://github.com/dotlambda",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dotlambda"}),`
[@escoand]: `,(0,r.jsx)(t.a,{href:"https://github.com/escoand",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/escoand"}),`
[@fabaff]: `,(0,r.jsx)(t.a,{href:"https://github.com/fabaff",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/fabaff"}),`
[@fanaticDavid]: `,(0,r.jsx)(t.a,{href:"https://github.com/fanaticDavid",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/fanaticDavid"}),`
[@fanthos]: `,(0,r.jsx)(t.a,{href:"https://github.com/fanthos",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/fanthos"}),`
[@freol35241]: `,(0,r.jsx)(t.a,{href:"https://github.com/freol35241",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/freol35241"}),`
[@frog32]: `,(0,r.jsx)(t.a,{href:"https://github.com/frog32",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/frog32"}),`
[@glance-]: `,(0,r.jsx)(t.a,{href:"https://github.com/glance-",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/glance-"}),`
[@hawk259]: `,(0,r.jsx)(t.a,{href:"https://github.com/hawk259",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/hawk259"}),`
[@infernix]: `,(0,r.jsx)(t.a,{href:"https://github.com/infernix",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/infernix"}),`
[@jackwilsdon]: `,(0,r.jsx)(t.a,{href:"https://github.com/jackwilsdon",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jackwilsdon"}),`
[@jeradM]: `,(0,r.jsx)(t.a,{href:"https://github.com/jeradM",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jeradM"}),`
[@jodur]: `,(0,r.jsx)(t.a,{href:"https://github.com/jodur",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jodur"}),`
[@kennedyshead]: `,(0,r.jsx)(t.a,{href:"https://github.com/kennedyshead",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kennedyshead"}),`
[@kevindgoff]: `,(0,r.jsx)(t.a,{href:"https://github.com/kevindgoff",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kevindgoff"}),`
[@lance36]: `,(0,r.jsx)(t.a,{href:"https://github.com/lance36",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/lance36"}),`
[@led-spb]: `,(0,r.jsx)(t.a,{href:"https://github.com/led-spb",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/led-spb"}),`
[@lexam79]: `,(0,r.jsx)(t.a,{href:"https://github.com/lexam79",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/lexam79"}),`
[@luca-angemi]: `,(0,r.jsx)(t.a,{href:"https://github.com/luca-angemi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/luca-angemi"}),`
[@lucasweb78]: `,(0,r.jsx)(t.a,{href:"https://github.com/lucasweb78",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/lucasweb78"}),`
[@maddox]: `,(0,r.jsx)(t.a,{href:"https://github.com/maddox",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/maddox"}),`
[@mezz64]: `,(0,r.jsx)(t.a,{href:"https://github.com/mezz64",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mezz64"}),`
[@mkfink]: `,(0,r.jsx)(t.a,{href:"https://github.com/mkfink",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mkfink"}),`
[@nordlead2005]: `,(0,r.jsx)(t.a,{href:"https://github.com/nordlead2005",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/nordlead2005"}),`
[@pelson]: `,(0,r.jsx)(t.a,{href:"https://github.com/pelson",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pelson"}),`
[@perosb]: `,(0,r.jsx)(t.a,{href:"https://github.com/perosb",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/perosb"}),`
[@philk]: `,(0,r.jsx)(t.a,{href:"https://github.com/philk",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/philk"}),`
[@philklei]: `,(0,r.jsx)(t.a,{href:"https://github.com/philklei",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/philklei"}),`
[@postlund]: `,(0,r.jsx)(t.a,{href:"https://github.com/postlund",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/postlund"}),`
[@pvizeli]: `,(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pvizeli"}),`
[@rcloran]: `,(0,r.jsx)(t.a,{href:"https://github.com/rcloran",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rcloran"}),`
[@scop]: `,(0,r.jsx)(t.a,{href:"https://github.com/scop",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/scop"}),`
[@sdague]: `,(0,r.jsx)(t.a,{href:"https://github.com/sdague",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/sdague"}),`
[@snjoetw]: `,(0,r.jsx)(t.a,{href:"https://github.com/snjoetw",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/snjoetw"}),`
[@syssi]: `,(0,r.jsx)(t.a,{href:"https://github.com/syssi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/syssi"}),`
[@tbergo]: `,(0,r.jsx)(t.a,{href:"https://github.com/tbergo",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tbergo"}),`
[@timmo001]: `,(0,r.jsx)(t.a,{href:"https://github.com/timmo001",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/timmo001"}),`
[@titilambert]: `,(0,r.jsx)(t.a,{href:"https://github.com/titilambert",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/titilambert"}),`
[@tschmidty69]: `,(0,r.jsx)(t.a,{href:"https://github.com/tschmidty69",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tschmidty69"}),`
[@ubnt-marc-khouri]: `,(0,r.jsx)(t.a,{href:"https://github.com/ubnt-marc-khouri",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ubnt-marc-khouri"}),`
[@vaceslav]: `,(0,r.jsx)(t.a,{href:"https://github.com/vaceslav",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/vaceslav"}),`
[@w1ll1am23]: `,(0,r.jsx)(t.a,{href:"https://github.com/w1ll1am23",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/w1ll1am23"}),`
[@craigjmidwinter]: `,(0,r.jsx)(t.a,{href:"https://github.com/craigjmidwinter",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/craigjmidwinter"}),`
[@zabuldon]: `,(0,r.jsx)(t.a,{href:"https://github.com/zabuldon",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/zabuldon"}),`
[alexa docs]: /integrations/alexa/
[binary_sensor.deconz docs]: /integrations/deconz#binary-sensor
[binary_sensor.mqtt docs]: /integrations/binary_sensor.mqtt/
[binary_sensor.template docs]: /integrations/binary_sensor.template/
[binary_sensor.threshold docs]: /integrations/threshold
[binary_sensor.zha docs]: /integrations/zha
[camera.canary docs]: /integrations/canary#camera
[camera.uvc docs]: /integrations/uvc
[camera.xeoma docs]: /integrations/xeoma
[canary docs]: /integrations/canary/
[climate.demo docs]: /integrations/demo/
[climate.ecobee docs]: /integrations/ecobee
[climate.econet docs]: /integrations/econet
[climate.generic_thermostat docs]: /integrations/generic_thermostat
[climate.heatmiser docs]: /integrations/heatmiser
[climate.melissa docs]: /integrations/melissa
[climate.nest docs]: /integrations/nest#climate
[climate.tado docs]: /integrations/tado
[climate.touchline docs]: /integrations/touchline
[climate.venstar docs]: /integrations/venstar
[cloud docs]: /integrations/cloud/
[coinbase docs]: /integrations/coinbase/
[cover.mqtt docs]: /integrations/cover.mqtt/
[cover.tahoma docs]: /integrations/tahoma
[cover.template docs]: /integrations/cover.template/
[deconz docs]: /integrations/deconz/
[device_tracker.huawei_router docs]: /integrations/huawei_router
[device_tracker.mikrotik docs]: /integrations/mikrotik
[device_tracker.mqtt docs]: /integrations/device_tracker.mqtt/
[device_tracker.owntracks docs]: /integrations/owntracks
[device_tracker.ubus docs]: /integrations/ubus
[doorbird docs]: /integrations/doorbird/
[emulated_hue docs]: /integrations/emulated_hue/
[fan.xiaomi_miio docs]: /integrations/fan.xiaomi_miio/
[feedreader docs]: /integrations/feedreader/
[frontend docs]: /integrations/frontend/
[goalfeed docs]: /integrations/goalfeed/
[google_assistant docs]: /integrations/google_assistant/
[group docs]: /integrations/group/
[homematic docs]: /integrations/homematic/
[http docs]: /integrations/http/
[image_processing.openalpr_cloud docs]: /integrations/openalpr_cloud
[influxdb docs]: /integrations/influxdb/
[input_text docs]: /integrations/input_text/
[ios docs]: /integrations/ios/
[iota docs]: /integrations/iota/
[light.deconz docs]: /integrations/deconz#light
[light.greenwave docs]: /integrations/greenwave
[light.lifx docs]: /integrations/lifx
[light.limitlessled docs]: /integrations/limitlessled
[light.template docs]: /integrations/light.template/
[light.xiaomi_aqara docs]: /integrations/light.xiaomi_aqara/
[light.xiaomi_miio docs]: /integrations/light.xiaomi_miio/
[light.zha docs]: /integrations/zha
[lock docs]: /integrations/lock/
[media_extractor docs]: /integrations/media_extractor/
[media_player docs]: /integrations/media_player/
[media_player.bluesound docs]: /integrations/bluesound
[media_player.clementine docs]: /integrations/clementine
[media_player.itunes docs]: /integrations/itunes
[media_player.mediaroom docs]: /integrations/mediaroom
[media_player.panasonic_viera docs]: /integrations/panasonic_viera
[media_player.philips_js docs]: /integrations/philips_js
[media_player.plex docs]: /integrations/plex#media-player
[media_player.samsungtv docs]: /integrations/samsungtv
[media_player.squeezebox docs]: /integrations/squeezebox
[media_player.vlc docs]: /integrations/vlc
[media_player.volumio docs]: /integrations/volumio
[media_player.webostv docs]: /integrations/webostv#media-player
[melissa docs]: /integrations/melissa/
[mochad docs]: /integrations/mochad/
[notify.gntp docs]: /integrations/gntp
[notify.kodi docs]: /integrations/kodi
[notify.pushsafer docs]: /integrations/pushsafer
[notify.twitter docs]: /integrations/twitter
[panel_iframe docs]: /integrations/panel_iframe/
[plant docs]: /integrations/plant/
[remote.xiaomi_miio docs]: /integrations/remote.xiaomi_miio/
[rfxtrx docs]: /integrations/rfxtrx/
[sensor.alpha_vantage docs]: /integrations/alpha_vantage
[sensor.broadlink docs]: /integrations/broadlink#sensor
[sensor.canary docs]: /integrations/canary#sensor
[sensor.coinbase docs]: /integrations/coinbase
[sensor.coinmarketcap docs]: /integrations/coinmarketcap
[sensor.darksky docs]: /integrations/darksky
[sensor.deconz docs]: /integrations/deconz#sensor
[sensor.deutsche_bahn docs]: /integrations/deutsche_bahn
[sensor.fritzbox_callmonitor docs]: /integrations/fritzbox#sensor_callmonitor/
[sensor.melissa docs]: /integrations/melissa/
[sensor.miflora docs]: /integrations/miflora
[sensor.onewire docs]: /integrations/onewire
[sensor.pollen docs]: /integrations/iqvia
[sensor.qnap docs]: /integrations/qnap
[sensor.radarr docs]: /integrations/radarr
[sensor.sonarr docs]: /integrations/sonarr
[sensor.sql docs]: /integrations/sql
[sensor.statistics docs]: /integrations/statistics
[sensor.synologydsm docs]: /integrations/synologydsm
[sensor.systemmonitor docs]: /integrations/systemmonitor
[sensor.tahoma docs]: /integrations/tahoma
[sensor.template docs]: /integrations/template
[sensor.tesla docs]: /integrations/tesla
[sensor.xiaomi_aqara docs]: /integrations/sensor.xiaomi_aqara/
[sensor.zha docs]: /integrations/zha
[spc docs]: /integrations/spc/
[switch.broadlink docs]: /integrations/broadlink#switch
[switch.flux docs]: /integrations/flux
[switch.pulseaudio_loopback docs]: /integrations/pulseaudio_loopback
[switch.template docs]: /integrations/switch.template/
[switch.tplink docs]: /integrations/tplink
[switch.wake_on_lan docs]: /integrations/wake_on_lan#switch
[switch.xiaomi_miio docs]: /integrations/switch.xiaomi_miio/
[system_log docs]: /integrations/system_log/
[tado docs]: /integrations/tado/
[tahoma docs]: /integrations/tahoma/
[tesla docs]: /integrations/tesla/
[tts docs]: /integrations/tts/
[vacuum.xiaomi_miio docs]: /integrations/vacuum.xiaomi_miio/
[wake_on_lan docs]: /integrations/wake_on_lan/
[waterfurnace docs]: /integrations/waterfurnace/
[weather.openweathermap docs]: /integrations/openweathermap#weather
[websocket_api docs]: /integrations/websocket_api/
[zha docs]: /integrations/zha/
[zha.const docs]: /integrations/zha.const/
[zwave docs]: /integrations/zwave/
[#12292]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12292",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12292"}),`
[#12313]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12313",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12313"}),`
[#12314]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12314",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12314"}),`
[#12317]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12317",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12317"}),`
[#12318]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12318",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12318"}),`
[#12328]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12328",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12328"}),`
[#12330]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12330",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12330"}),`
[@balloob]: `,(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/balloob"}),`
[@lucasweb78]: `,(0,r.jsx)(t.a,{href:"https://github.com/lucasweb78",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/lucasweb78"}),`
[alexa docs]: /integrations/alexa/
[binary_sensor.netatmo docs]: /integrations/netatmo#binary-sensor
[camera.netatmo docs]: /integrations/netatmo#camera
[sensor.netatmo docs]: /integrations/netatmo#sensor
[#12342]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12342",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12342"}),`
[#12346]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12346",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12346"}),`
[#12368]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12368",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12368"}),`
[#12382]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12382",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12382"}),`
[#12403]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12403",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12403"}),`
[@OttoWinter]: `,(0,r.jsx)(t.a,{href:"https://github.com/OttoWinter",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/OttoWinter"}),`
[@ReneNulschDE]: `,(0,r.jsx)(t.a,{href:"https://github.com/ReneNulschDE",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ReneNulschDE"}),`
[@amelchio]: `,(0,r.jsx)(t.a,{href:"https://github.com/amelchio",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/amelchio"}),`
[@citruz]: `,(0,r.jsx)(t.a,{href:"https://github.com/citruz",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/citruz"}),`
[@sdague]: `,(0,r.jsx)(t.a,{href:"https://github.com/sdague",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/sdague"}),`
[light.limitlessled docs]: /integrations/limitlessled
[media_player.yamaha docs]: /integrations/yamaha
[sensor.eddystone_temperature docs]: /integrations/eddystone_temperature
[sensor.wunderground docs]: /integrations/wunderground
[#12392]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12392",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12392"}),`
[#12421]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12421",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12421"}),`
[#12435]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12435",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12435"}),`
[#12445]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12445",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12445"}),`
[#12447]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12447",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12447"}),`
[#12448]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12448",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12448"}),`
[#12452]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12452",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12452"}),`
[@OverloadUT]: `,(0,r.jsx)(t.a,{href:"https://github.com/OverloadUT",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/OverloadUT"}),`
[@amelchio]: `,(0,r.jsx)(t.a,{href:"https://github.com/amelchio",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/amelchio"}),`
[@andrey-git]: `,(0,r.jsx)(t.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/andrey-git"}),`
[@danielhiversen]: `,(0,r.jsx)(t.a,{href:"https://github.com/danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/danielhiversen"}),`
[@dgomes]: `,(0,r.jsx)(t.a,{href:"https://github.com/dgomes",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dgomes"}),`
[@ryanm101]: `,(0,r.jsx)(t.a,{href:"https://github.com/ryanm101",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ryanm101"}),`
[@syssi]: `,(0,r.jsx)(t.a,{href:"https://github.com/syssi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/syssi"}),`
[fan.xiaomi_miio docs]: /integrations/fan.xiaomi_miio/
[isy994 docs]: /integrations/isy994/
[light.template docs]: /integrations/light.template/
[light.xiaomi_miio docs]: /integrations/light.xiaomi_miio/
[media_player.plex docs]: /integrations/plex#media-player
[remote.xiaomi_miio docs]: /integrations/remote.xiaomi_miio/
[sensor.sql docs]: /integrations/sql
[switch.xiaomi_miio docs]: /integrations/switch.xiaomi_miio/
[vacuum.xiaomi_miio docs]: /integrations/vacuum.xiaomi_miio/`]}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:t}={...a.R(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(n,{...e})}):n(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2018-02-10-release-63.md"]={toc:[{id:"移除-python-34-支持的日期已确定",text:"移除 Python 3.4 支持的日期已确定",depth:2},{id:"实体注册表entity-registry",text:"实体注册表（Entity Registry）",depth:2},{id:"新平台",text:"新平台",depth:2},{id:"0631-版本---2-月-12-日",text:"0.63.1 版本 - 2 月 12 日",depth:2},{id:"0632-版本---2-月-14-日",text:"0.63.2 版本 - 2 月 14 日",depth:2},{id:"0633-版本---2-月-17-日",text:"0.63.3 版本 - 2 月 17 日",depth:2},{id:"如果您需要帮助",text:"如果您需要帮助……",depth:2},{id:"报告问题",text:"报告问题",depth:2},{id:"不向后兼容的变更",text:"不向后兼容的变更",depth:2},{id:"所有变更",text:"所有变更",depth:2}],title:"0.63：实体注册表、SQL 传感器、Mercedes 汽车",headingTitle:"0.63：实体注册表、SQL 传感器、Mercedes 汽车",frontmatter:{title:"0.63：实体注册表、SQL 传感器、Mercedes 汽车",description:"使用新的实体注册表为您的设备保留实体 ID，将查询结果显示为传感器，还集成了又一款汽车。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"使用新的实体注册表为您的设备保留实体 ID，将查询结果显示为传感器，还集成了又一款汽车。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},s.d(t,{},{default:o})}}]);