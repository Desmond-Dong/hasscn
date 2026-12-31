"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8qs"],{Zov(e,t,r){r.N(t);var o=r.r("X1"),s=r.r("l");function n(e){let t={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...s.R(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(t.h1,{id:"home-assistant-core-202211-完整更新日志",children:[(0,o.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-core-202211-完整更新日志",children:"#"}),"Home Assistant Core 2022.11 完整更新日志"]}),`
`,(0,o.jsx)(t.p,{children:"以下是 Home Assistant Core 2022.11 版本中包含的所有变更。"}),`
`,(0,o.jsxs)(t.p,{children:[`如需更易读的摘要，请参阅：
`,(0,o.jsx)(t.a,{href:"/home-assistant/blog/2022-11-02-release-202211/index.html",children:"本版本的发布说明博客"}),"。"]}),`
`,(0,o.jsxs)(t.h2,{id:"完整变更日志",children:[(0,o.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#完整变更日志",children:"#"}),"完整变更日志"]}),`
`,(0,o.jsxs)(t.ul,{children:[`
`,(0,o.jsx)(t.li,{children:"将版本号提升至 2022.11.0dev0（[@frenck] - [#79224]）"}),`
`,(0,o.jsx)(t.li,{children:"改进 deCONZ 传感器类（[@Kane610] - [#79137]）（[deconz docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除 here_travel_time 的路线传感器（[@eifinger] - [#79211]）（[here_travel_time docs]）（breaking-change）"}),`
`,(0,o.jsx)(t.li,{children:"清理 forked-daapd 的 Spotify 支持相关代码（[@uvjustin] - [#79213]）（[forked_daapd docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在连接丢失时将 nest 实体设为不可用（[@PeteRager] - [#78773]）（[nest docs]）"}),`
`,(0,o.jsx)(t.li,{children:"forked-daapd 使用 Owntone 名称（[@uvjustin] - [#79214]）（[forked_daapd docs]）（noteworthy）"}),`
`,(0,o.jsx)(t.li,{children:"将 pylutron_caseta 升级至 0.16.0（[@danaues] - [#79243]）（[lutron_caseta docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"修复 #79137 中对 deCONZ 传感器的滞后评论（[@Kane610] - [#79272]）（[deconz docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 ConfigEntry 模板函数（[@engrbm87] - [#78030]）（noteworthy）"}),`
`,(0,o.jsx)(t.li,{children:"为 switchbee 集成添加窗帘平台（[@jafar-atili] - [#78383]）（[switchbee docs]）（new-platform）"}),`
`,(0,o.jsx)(t.li,{children:"重命名 rainmachine 中的选项键（[@epenet] - [#79249]）（[rainmachine docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 Airthings BLE 组件（[@vincegio] - [#77284]）（[airthings_ble docs]）（new-integration）"}),`
`,(0,o.jsx)(t.li,{children:"将 actions/cache 从 3.0.8 升级到 3.0.9（@dependabot - [#79344]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"移除 blebox 的空气质量平台（[@riokuu] - [#77873]）（[blebox docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"处理对 deCONZ 传感器的滞后评论（[@Kane610] - [#79380]）（[deconz docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 lacrosse 温度和湿度传感器添加 state_class MEASUREMENT（[@jplitza] - [#79379]）（[lacrosse docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 fjaraskupan 升级至 2.1.0（[@elupus] - [#79383]）（[fjaraskupan docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"改进可迭代类型标注（1）（[@cdce8p] - [#79295]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"改进可迭代类型标注（2）（[@cdce8p] - [#79296]）（[homekit docs]）（[lifx docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 aioswitcher 升级至 3.0.2（[@thecode] - [#79399]）（[switcher_kis docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiolifx 升级至 0.8.6（[@Djelibeybi] - [#79393]）（[lifx docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"为 waze_travel_time 记录 config_flow 错误（[@eifinger] - [#79352]）（[waze_travel_time docs]）"}),`
`,(0,o.jsx)(t.li,{children:"忽略 MQTT 传感器的空 value_template 结果（[@jbouwh] - [#79417]）（[mqtt docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 Switcher Breeze 支持（[@thecode] - [#78596]）（[switcher_kis docs]）（new-platform）（noteworthy）"}),`
`,(0,o.jsx)(t.li,{children:"将 aioswitcher 升级至 3.0.3（[@thecode] - [#79419]）（[switcher_kis docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"vicare：添加额外的温度传感器（[@oischinger] - [#79426]）（[vicare docs]）"}),`
`,(0,o.jsx)(t.li,{children:"更新 Subaru 集成的传感器（[@G-Two] - [#66996]）（[subaru docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在媒体浏览器中对 motioneye 媒体项目排序（[@StevenLooman] - [#79408]）（[motioneye docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["为 ",(0,o.jsx)(t.code,{children:"mikrotik"})," 添加重新认证功能（[@engrbm87] - [#74454]）（[mikrotik docs]）"]}),`
`,(0,o.jsx)(t.li,{children:"改进 vallox 测试和代码质量（[@yozik04] - [#75787]）（[vallox docs]）"}),`
`,(0,o.jsx)(t.li,{children:"重构 LIFX 多区域设备以使用扩展消息（[@Djelibeybi] - [#79444]）（[lifx docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 nina 警告状态（[@DeerMaximum] - [#76354]）（[nina docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 azure_event_hub 中使用显式返回值（[@cdce8p] - [#79315]）（[azure_event_hub docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 pyoctoprintapi 升级至 1.9 版本（[@rfleming71] - [#79449]）（[octoprint docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"移除 calendar 中的死代码（[@allenporter] - [#79450]）（[calendar docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 octoprint 支持重新认证（[@rfleming71] - [#77213]）（[octoprint docs]）"}),`
`,(0,o.jsx)(t.li,{children:"处理对 nina 的滞后评审意见（[@DeerMaximum] - [#79467]）（[nina docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 BraviaTV 集成添加重新认证流程（[@bieniu] - [#79405]）（[braviatv docs]）"}),`
`,(0,o.jsx)(t.li,{children:"改进 zwave_js 服务错误（[@raman325] - [#79504]）（[zwave_js docs]）"}),`
`,(0,o.jsx)(t.li,{children:"更新 Nest 字符串（[@balloob] - [#79516]）（[nest docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 average 模板函数/过滤器添加可选默认值（[@ehendrix23] - [#77499]）（noteworthy）"}),`
`,(0,o.jsx)(t.li,{children:"处理对 deCONZ 气候实体的滞后评论（[@Kane610] - [#79485]）（[deconz docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 recorder 中添加关于删除列的注释（[@emontnemery] - [#79523]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"重构 devolo Home Network 测试（[@Shutgun] - [#74472]）（[devolo_home_network docs]）"}),`
`,(0,o.jsx)(t.li,{children:"允许在不开启的情况下设置模板风扇的 set_percentage 和 set_preset_mode（[@Petro31] - [#75656]）（[template docs]）（breaking-change）"}),`
`,(0,o.jsx)(t.li,{children:"减少 zwave_js 的测试覆盖缺口（[@raman325] - [#79520]）（[zwave_js docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 switchbee 集成添加气候平台（[@jafar-atili] - [#78385]）（[switchbee docs]）（new-platform）"}),`
`,(0,o.jsx)(t.li,{children:"为 NUT 传感器使用 duration 设备类别（[@mbo18] - [#79353]）（[nut docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 mypy 更新至 0.982（[@cdce8p] - [#79560]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"将 clickatell 纳入严格类型检查（[@yuvalabou] - [#79497]）（[clickatell docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加新的伊斯兰礼拜时间计算方法（[@MrAliFu] - [#79278]）（[islamic_prayer_times docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 actions/cache 从 3.0.9 升级到 3.0.10（@dependabot - [#79574]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"修复 .strict-typing 中的拼写错误（[@ndbroadbent] - [#79584]）"}),`
`,(0,o.jsx)(t.li,{children:"在 fitbit 消息中使用常量（[@ndbroadbent] - [#79586]）（[fitbit docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 fitbit 添加唯一 ID（[@ndbroadbent] - [#79587]）（[fitbit docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 SwitchBee 集成中温控器不显示的问题（[@jafar-atili] - [#79592]）（[switchbee docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在品牌变更时于 pre-commit 中运行 hassfest（[@frenck] - [#79589]）"}),`
`,(0,o.jsx)(t.li,{children:"使用 dataclass 重构 bayesian 观测（[@HarvsG] - [#79590]）（[bayesian docs]）"}),`
`,(0,o.jsx)(t.li,{children:"Shelly - 将协调器移至 coordinator.py（[@thecode] - [#79616]）（[shelly docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 flume 中使用 VOLUME 设备类别（[@epenet] - [#79585]）（[flume docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 actions/checkout 从 3.0.2 升级到 3.1.0（@dependabot - [#79635]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"移除 Lidarr 中多余的字符串（[@tkdrob] - [#79631]）（[lidarr docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["在 BraviaTV 中使用 HA 的 ",(0,o.jsx)(t.code,{children:"uuid"})," 作为 ",(0,o.jsx)(t.code,{children:"client_id"}),"（[@bieniu] - [#79618]）（[braviatv docs]）"]}),`
`,(0,o.jsx)(t.li,{children:"重构 Shelly 测试 - 不再访问 hass.data（[@thecode] - [#79606]）（[shelly docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 at_started 辅助函数（[@emontnemery] - [#79577]）"}),`
`,(0,o.jsx)(t.li,{children:"将 Shelly 包装器重构为协调器（[@thecode] - [#79628]）（[shelly docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 Lidarr 设备名称更改为条目标题（[@tkdrob] - [#79630]）（[lidarr docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 Velbus 实体拆分到独立文件（[@Cereal2nd] - [#79653]）（[velbus docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 clicksend 纳入严格类型检查（[@yuvalabou] - [#79544]）（[clicksend docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 Switcher Breeze 风扇模式和摆动控制（[@thecode] - [#79676]）（[switcher_kis docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级至 1.26.0（[@bdraco] - [#79684]）（[bluetooth docs]）"}),`
`,(0,o.jsx)(t.li,{children:"重构 Shelly 以使用数据类存储 ConfigEntry 数据（[@thecode] - [#79671]）（[shelly docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Nibe 热泵添加默认端口（[@Tommatheussen] - [#79695]）（[nibe_heatpump docs]）"}),`
`,(0,o.jsx)(t.li,{children:"使用开尔文作为首选色温单位（[@emontnemery] - [#79591]）（[light docs]）（noteworthy）"}),`
`,(0,o.jsx)(t.li,{children:"提高气压转换的精度（[@epenet] - [#79362]）"}),`
`,(0,o.jsx)(t.li,{children:"将 pyipp 升级至 0.12.0（[@ctalkington] - [#79687]）（[ipp docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"修复 max_color_temp_kelvin（[@flabbamann] - [#79738]）（[light docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 ultraheat api 更新至 0.5.0（[@vpathuis] - [#79666]）（[landisgyr_heat_meter docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"为 UPB 集成添加支持的品牌（[@gwww] - [#79619]）"}),`
`,(0,o.jsx)(t.li,{children:"微调 LightEntity 中的注释（[@emontnemery] - [#79750]）（[light docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 sensor.recorder.validate_statistics 中仅验证传感器（[@emontnemery] - [#79749]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"使 homekit 适配以开尔文为单位的色温（[@emontnemery] - [#79713]）（[homekit docs]）（noteworthy）"}),`
`,(0,o.jsx)(t.li,{children:"为 Plugwise 调节模式添加翻译（[@frenck] - [#79597]）（[plugwise docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在通用摄像头配置流程中添加可视化图像预览（[@davet2001] - [#71269]）（[generic docs]）（noteworthy）"}),`
`,(0,o.jsx)(t.li,{children:"修复 KNX 服务描述中损坏的 URL（[@slovdahl] - [#79752]）（[knx docs]）"}),`
`,(0,o.jsx)(t.li,{children:"从 devcontainer 中卸载预装的工具（[@cdce8p] - [#79765]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 Flume 二进制传感器（[@jeeftor] - [#77327]）（[flume docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 LaMetric 添加诊断功能（[@frenck] - [#79757]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 LaMetric number 测试（[@frenck] - [#79748]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 kira 测试转换为 pytest（[@taiyeoguns] - [#79747]）（[kira docs]）"}),`
`,(0,o.jsx)(t.li,{children:"去重 MQTT config_flow 代码（[@jbouwh] - [#79369]）（[mqtt docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 Huawei LTE 重新认证流程（[@scop] - [#78005]）（[huawei_lte docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加对小米空气净化器 4 Lite 的支持（[@alexdrl] - [#79758]）（[xiaomi_miio docs]）（noteworthy）"}),`
`,(0,o.jsx)(t.li,{children:"为 xiaomi_miio 添加 Roborock S7 MaxV（[@starkillerOG] - [#79477]）（[xiaomi_miio docs]）（noteworthy）"}),`
`,(0,o.jsx)(t.li,{children:"为 LaMetric 添加开关平台（[@frenck] - [#79759]）（[lametric docs]）（new-platform）"}),`
`,(0,o.jsx)(t.li,{children:"添加 @bachya 作为 LaMetric 代码所有者（[@bachya] - [#79772]）"}),`
`,(0,o.jsx)(t.li,{children:"添加小米 miio 空气净化器 4 的 LED 亮度（[@borky] - [#78793]）（[xiaomi_miio docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Skybell 添加严格类型检查（[@tkdrob] - [#79800]）（[skybell docs]）"}),`
`,(0,o.jsx)(t.li,{children:"IntelliFire 风扇 - 修复关闭功能的 bug（[@jeeftor] - [#79819]）（[intellifire docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Sonarr 添加严格类型检查（[@tkdrob] - [#79802]）（[sonarr docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 radarr 添加严格类型检查（[@cdce8p] - [#79242]）（[radarr docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 lidarr 添加严格类型检查（[@cdce8p] - [#79241]）（[lidarr docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 WLED 添加严格类型检查（[@cdce8p] - [#79822]）（[wled docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 velbusaio 升级至 2022.10.3（[@Cereal2nd] - [#79821]）（[velbus docs]）"}),`
`,(0,o.jsx)(t.li,{children:"改进 beyesian 的类型标注和代码质量（[@HarvsG] - [#79603]）（[bayesian docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级至 1.29.1（[@bdraco] - [#79787]）（[bluetooth docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"为 deCONZ 添加 Lidl Silvercrest 开关的设备触发器（[@jeinwag] - [#79839]）（[deconz docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 Sonarr API 调用移至协调器（[@tkdrob] - [#79826]）（[sonarr docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Google Sheets 添加严格类型检查（[@tkdrob] - [#79801]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 Mazda 品牌（[@bdr99] - [#79683]）"}),`
`,(0,o.jsx)(t.li,{children:"将 shelly trv 精度更改为所支持的值（[@philschenker] - [#79672]）（[shelly docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 Accuweather 集成中使用新的设备类别（[@bieniu] - [#79717]）（[accuweather docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 subaru 设备添加车型/年份（[@G-Two] - [#79484]）（[subaru docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 bosch_shc 能量传感器添加状态类别（[@HennieLP] - [#79470]）（[bosch_shc docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 Sonarr 迁移到新的实体命名风格（[@tkdrob] - [#79844]）（[sonarr docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 WLED number 中使用 value_fn（[@cdce8p] - [#79865]）（[wled docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 pytrafikverket 升级至 0.2.1（[@gjohansson-ST] - [#79872]）（[trafikverket_weatherstation docs]）（[trafikverket_train docs]）（[trafikverket_ferry docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"为 SwitchBot 信号强度传感器添加状态类别 measurement（[@Nardol] - [#79886]）（[switchbot docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 syncthru 活动警报传感器，设置默认制造商（[@scop] - [#79418]）（[syncthru docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修正 Opengarage rssi 传感器的单位（[@Danielhiversen] - [#79403]）（[opengarage docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 Roborock 作为 xiaomi miio 支持的品牌（[@starkillerOG] - [#79312]）（[xiaomi_miio docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Motion Blinds 添加支持的品牌（[@starkillerOG] - [#79301]）（[motion_blinds docs]）"}),`
`,(0,o.jsx)(t.li,{children:"升级 lupupy 以支持 XT2 及以上版本（[@majuss] - [#79289]）（[lupusec docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"将 Shelly 迁移为使用开尔文表示色温（[@thecode] - [#79880]）（[shelly docs]）（noteworthy）"}),`
`,(0,o.jsx)(t.li,{children:"重构 Brother 传感器平台（[@bieniu] - [#79864]）（[brother docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除多余的 OpenUV 测试夹具（[@bachya] - [#79905]）（[openuv docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除多余的 Ridwell 测试夹具（[@bachya] - [#79906]）（[ridwell docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除多余的 ReCollect Waste 测试夹具（[@bachya] - [#79907]）（[recollect_waste docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除多余的 WattTime 测试夹具（[@bachya] - [#79909]）（[watttime docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除多余的 Notion 测试夹具（[@bachya] - [#79910]）（[notion docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除多余的 IQVIA 测试夹具（[@bachya] - [#79911]）（[iqvia docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除多余的 Tile 测试夹具（[@bachya] - [#79912]）（[tile docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["将 AirNow 测试夹具移至 ",(0,o.jsx)(t.code,{children:"conftest.py"}),"（[@bachya] - [#79902]）（[airnow docs]）"]}),`
`,(0,o.jsx)(t.li,{children:"更新配置流程以显示关于不受支持的 Overkiz 硬件的消息（[@iMicknl] - [#79503]）（[overkiz docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级至 1.33.0（[@bdraco] - [#79921]）（[bluetooth docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"在 jellyfin 请求中使用持久设备 ID（[@ctalkington] - [#79840]）（[jellyfin docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修正 MQTT 配置流程代码中 ConfigType 的使用（[@jbouwh] - [#79934]）（[mqtt docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 Brother 集成中将属性迁移为独立传感器（[@bieniu] - [#79932]）（[brother docs]）（breaking-change）"}),`
`,(0,o.jsx)(t.li,{children:"移除 openexchangerates 的 YAML 导入（[@gjohansson-ST] - [#79856]）（[openexchangerates docs]）（breaking-change）"}),`
`,(0,o.jsx)(t.li,{children:"为 ZHA 配置实体添加友好名称（[@TheJulianJES] - [#79926]）（[zha docs]）"}),`
`,(0,o.jsx)(t.li,{children:"从清单中移除不正确的 UpCloud 日志记录器（[@scop] - [#79855]）（[upcloud docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 _TrackTemplateResultInfo 设为非私有（[@HarvsG] - [#79812]）"}),`
`,(0,o.jsx)(t.li,{children:"移除 openexchangerates 中未使用的字符串（[@gjohansson-ST] - [#79937]）（[openexchangerates docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Bayesian 启用严格类型检查（[@HarvsG] - [#79870]）（[bayesian docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 IPP（打印机）添加配置 URL（[@jeeftor] - [#79313]）（[ipp docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加对 parent_device 字段的支持，使实体嵌套在键盘设备内（[@danaues] - [#79513]）（[lutron_caseta docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 LaMetric 添加传感器平台（[@frenck] - [#79935]）（[lametric docs]）（new-platform）"}),`
`,(0,o.jsx)(t.li,{children:"添加对 Homeowner 和 Phantom 键盘的支持（[@danaues] - [#79958]）（[lutron_caseta docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 LIFX 集成迁移为使用开尔文表示色温（[@Djelibeybi] - [#79775]）（[lifx docs]）（noteworthy）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级至 1.38.0（[@bdraco] - [#79962]）（[bluetooth docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"将 jellyfin-apiclient-python 升级至 1.9.2（[@ctalkington] - [#79945]）（[jellyfin docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复拼写错误 SIGNAL_BOOTSTRAP_INTEGRATONS -> SIGNAL_BOOTSTRAP_INTEGRATIONS（[@cgarwood] - [#79970]）（[websocket_api docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 Jellyfin 中使用服务器名称作为条目标题（[@ctalkington] - [#79965]）（[jellyfin docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Jellyfin init 添加测试（[@ctalkington] - [#79968]）（[jellyfin docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 LaMetric 添加 select 平台（[@frenck] - [#79803]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 actions/stale 从 6.0.0 升级到 6.0.1（@dependabot - [#79977]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"为 Sensor 枚举添加 docstring（[@epenet] - [#79983]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 fully_kiosk 集成添加 load_url 服务（[@cgarwood] - [#79969]）（[fully_kiosk docs]）（noteworthy）"}),`
`,(0,o.jsx)(t.li,{children:"清理重复的 nextcloud 传感器（[@flemmingss] - [#79900]）（[nextcloud docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 Switchbot 迁移到新的实体命名风格（[@Nardol] - [#80008]）（[switchbot docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 black 更新至 22.10.0（[@frenck] - [#80006]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"为 SelectEntityDescription 添加选项（[@epenet] - [#78882]）（[select docs]）（breaking-change）"}),`
`,(0,o.jsx)(t.li,{children:"将 apprise 更新至 1.1.0（[@frenck] - [#80009]）（[apprise docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"使 group 适配以开尔文为单位的色温（[@emontnemery] - [#79719]）（[light docs]）（[group docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修正使用开尔文作为色温的灯具的 min/max mireds（[@emontnemery] - [#79998]）（[light docs]）"}),`
`,(0,o.jsx)(t.li,{children:"调整 smartthings 中的设备类别（[@epenet] - [#79283]）（[smartthings docs]）"}),`
`,(0,o.jsx)(t.li,{children:"更新截图（[@wrt54g] - [#79459]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Tile 和 Candle 添加对 Flame 和 Morph 效果的支持（[@Djelibeybi] - [#80014]）（[lifx docs]）"}),`
`,(0,o.jsx)(t.li,{children:"Powerview 为所有帘型重构做准备（[@kingy444] - [#79862]）（[hunterdouglas_powerview docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"使 deCONZ 二进制传感器适配实体描述（[@Kane610] - [#79486]）（[deconz docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 ZHA 传感器添加友好的实体名称（[@dmulcahey] - [#80035]）（[zha docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为非 SQLite 数据库禁用 echo（[@emontnemery] - [#80032]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"更新 upnp 组件的代码所有者（[@StevenLooman] - [#80042]）（[upnp docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 senseme 中将选项移至 SelectEntityDescription（[@epenet] - [#80016]）（[senseme docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 pylitterbot 升级至 2022.10.0（[@natekspencer] - [#80050]）（[litterrobot docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"将 google-cloud-texttospeech 更新至 2.12.3（[@frenck] - [#80051]）（[google_cloud docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"在 lifx 中将选项移至 SelectEntityDescription（[@epenet] - [#80015]）（[lifx docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加对 Snooz BLE 设备的支持（[@AustinBrunkhorst] - [#78790]）（[snooz docs]）（new-integration）"}),`
`,(0,o.jsx)(t.li,{children:"升级至 subarulink v0.6.1（[@G-Two] - [#80056]）（[subaru docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"改进报告给 Jellyfin 的客户端信息（[@ctalkington] - [#79974]）（[jellyfin docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级至 1.41.0（[@bdraco] - [#80062]）（[bluetooth docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"将 actions/setup-python 从 4.1.0 升级到 4.3.0（@dependabot - [#80068]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"将 pyupgrade 更新至 3.1.0（[@cdce8p] - [#80058]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"移除 google_travel_time 的旧导入逻辑（[@eifinger] - [#80018]）（[google_travel_time docs]）"}),`
`,(0,o.jsx)(t.li,{children:"让长期统计知道单位 'rpm' 与 'RPM' 相同（[@emontnemery] - [#80012]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"清理 blockchain 传感器（[@epenet] - [#80077]）（[blockchain docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 MQTT 配置流程中使用选择器配置基本代理和选项（[@jbouwh] - [#79791]）（[mqtt docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 devolo_home_network 添加重新认证流程（[@Shutgun] - [#71051]）（[devolo_home_network docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除 waze_travel_time 的旧导入逻辑（[@eifinger] - [#80079]）（[waze_travel_time docs]）"}),`
`,(0,o.jsx)(t.li,{children:"对传感器统计进行小幅清理（[@emontnemery] - [#80082]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"支持修正传感器体积单位（[@emontnemery] - [#80081]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"使用 setup-python 的 check-latest 选项 [ci]（[@cdce8p] - [#80078]）"}),`
`,(0,o.jsx)(t.li,{children:"连接 MySQL 或 MariaDB 数据库时将字符集设置为 utf8mb4（[@emontnemery] - [#79755]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 vallox 中使用 REVOLUTIONS_PER_MINUTE 常量（[@epenet] - [#79992]）（[vallox docs]）（breaking-change）"}),`
`,(0,o.jsx)(t.li,{children:"在 baf 中使用 REVOLUTIONS_PER_MINUTE 常量（[@epenet] - [#79986]）（[baf docs]）（breaking-change）"}),`
`,(0,o.jsx)(t.li,{children:"在 danfoss_air 中使用 REVOLUTIONS_PER_MINUTE 常量（[@epenet] - [#79987]）（[danfoss_air docs]）（breaking-change）"}),`
`,(0,o.jsx)(t.li,{children:"在 glances 中使用 REVOLUTIONS_PER_MINUTE 常量（[@epenet] - [#79988]）（[glances docs]）（breaking-change）"}),`
`,(0,o.jsx)(t.li,{children:"在 system_bridge 中使用 REVOLUTIONS_PER_MINUTE 常量（[@epenet] - [#79990]）（[system_bridge docs]）（breaking-change）"}),`
`,(0,o.jsx)(t.li,{children:"改进部分传感器统计测试（[@emontnemery] - [#80087]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Supervisor 发现信息添加名称和 slug（[@MartinHjelmare] - [#80094]）（[hassio docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["在 Ambient PWS 诊断中使用 ",(0,o.jsx)(t.code,{children:"entry.as_dict()"}),"（[@bachya] - [#80111]）（[ambient_station docs]）"]}),`
`,(0,o.jsxs)(t.li,{children:["在 AirVisual 诊断中使用 ",(0,o.jsx)(t.code,{children:"entry.as_dict()"}),"（[@bachya] - [#80109]）"]}),`
`,(0,o.jsx)(t.li,{children:"过滤非官方 zwave_js 附加组件的发现（[@MartinHjelmare] - [#80110]）（[zwave_js docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 isy994 中使用 REVOLUTIONS_PER_MINUTE 常量（[@epenet] - [#79989]）（[isy994 docs]）（breaking-change）"}),`
`,(0,o.jsxs)(t.li,{children:["在 Guardian 诊断中使用 ",(0,o.jsx)(t.code,{children:"entry.as_dict()"}),"（[@bachya] - [#80112]）（[guardian docs]）"]}),`
`,(0,o.jsxs)(t.li,{children:["在 IQVIA 诊断中使用 ",(0,o.jsx)(t.code,{children:"entry.as_dict()"}),"（[@bachya] - [#80113]）（[iqvia docs]）"]}),`
`,(0,o.jsxs)(t.li,{children:["在 Notion 诊断中使用 ",(0,o.jsx)(t.code,{children:"entry.as_dict()"}),"（[@bachya] - [#80114]）（[notion docs]）"]}),`
`,(0,o.jsxs)(t.li,{children:["在 OpenUV 诊断中使用 ",(0,o.jsx)(t.code,{children:"entry.as_dict()"}),"（[@bachya] - [#80115]）（[openuv docs]）"]}),`
`,(0,o.jsx)(t.li,{children:"修复 OpenUV 诊断测试中未捕获的错误（[@bachya] - [#80116]）（[openuv docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 mutagen 更新至 1.46.0（[@frenck] - [#80004]）（[tts docs]）（dependency）"}),`
`,(0,o.jsxs)(t.li,{children:["在 RainMachine 诊断中使用 ",(0,o.jsx)(t.code,{children:"entry.as_dict()"}),"（[@bachya] - [#80118]）（[rainmachine docs]）"]}),`
`,(0,o.jsxs)(t.li,{children:["在 WattTime 诊断中使用 ",(0,o.jsx)(t.code,{children:"entry.as_dict()"}),"（[@bachya] - [#80122]）（[watttime docs]）"]}),`
`,(0,o.jsxs)(t.li,{children:["在 SimpliSafe 诊断中使用 ",(0,o.jsx)(t.code,{children:"entry.as_dict()"}),"（[@bachya] - [#80121]）（[simplisafe docs]）"]}),`
`,(0,o.jsx)(t.li,{children:"Powerview 实现其余类型（[@kingy444] - [#80097]）（[hunterdouglas_powerview docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Ridwell 诊断添加配置条目（[@bachya] - [#80120]）（[ridwell docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 ReCollect Waste 诊断中对额外的敏感字段进行脱敏（[@bachya] - [#80119]）（[recollect_waste docs]）"}),`
`,(0,o.jsx)(t.li,{children:"Huawei LTE 日志记录相关微调（[@scop] - [#79854]）（[huawei_lte docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 LaMetric 添加完整测试覆盖（[@frenck] - [#80134]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 HomeKit Controller 迁移为使用稳定标识符（[@bdraco] - [#80064]）（[homekit_controller docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 LaMetric 按钮平台添加错误处理（[@frenck] - [#80136]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 here_travel_time 添加 has_entity_name（[@eifinger] - [#80011]）（[here_travel_time docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Jellyfin 添加传感器平台（[@ctalkington] - [#79966]）（[jellyfin docs]）（new-platform）"}),`
`,(0,o.jsx)(t.li,{children:"将 ibeacon-ble 升级至 0.7.4（[@bdraco] - [#80147]）（[ibeacon docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:'去除 Nut "zero" 序列号的空白字符（[@ollo69] - [#80141]）（[nut docs]）'}),`
`,(0,o.jsx)(t.li,{children:"为 LaMetric 添加亮度控制（[@frenck] - [#79804]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复、改进 ClickSend tts 的输入验证并添加测试（[@CharlieBailly] - [#76669]）（[clicksend_tts docs]）（breaking-change）"}),`
`,(0,o.jsx)(t.li,{children:"为 LaMetric number 平台添加错误处理（[@frenck] - [#80159]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 LaMetric select 平台添加错误处理（[@frenck] - [#80160]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 LaMetric 开关平台添加错误处理（[@frenck] - [#80161]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级至 1.44.0（[@bdraco] - [#80149]）（[bluetooth docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"将 attribution 移至独立属性 [c-d]（[@epenet] - [#80150]）"}),`
`,(0,o.jsx)(t.li,{children:"在 LaMetric 亮度中使用百分比常量作为单位（[@frenck] - [#80162]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"Flume 代码质量改进（[@jeeftor] - [#79815]）（[flume docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 dorny/paths-filter 从 2.10.2 升级到 2.11.0（@dependabot - [#80151]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"为设置日志级别的服务在默认配置中添加 logger（[@mdegat01] - [#80033]）（[default_config docs]）（breaking-change）"}),`
`,(0,o.jsx)(t.li,{children:"将 plugwise 升级至 v0.25.0 并调整相关 plugwise 代码（[@bouwew] - [#80129]）（[plugwise docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"添加我自己为 Alert 的代码所有者（[@frenck] - [#80169]）（[alert docs]）"}),`
`,(0,o.jsx)(t.li,{children:"小幅改进 recorder 类型标注（[@emontnemery] - [#80165]）（[recorder docs]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在组件中使用百分比常量（[@epenet] - [#80173]）（[lyric docs]）（[statistics docs]）（[amberelectric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"Fully Kiosk 代码质量改进（[@frenck] - [#80168]）（[fully_kiosk docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除 bmw 中未使用的 unit_system（[@epenet] - [#80176]）（[bmw_connected_drive docs]）"}),`
`,(0,o.jsx)(t.li,{children:"CI：alert 集成变更不触发完整测试套件（[@frenck] - [#80174]）"}),`
`,(0,o.jsx)(t.li,{children:"将 alert 常量移入 const 模块（[@frenck] - [#80170]）（[alert docs]）"}),`
`,(0,o.jsx)(t.li,{children:"从 Alert 中移除未使用的 is_on 辅助函数（[@frenck] - [#80190]）（[alert docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 Alert 集成的 schema（[@frenck] - [#80189]）（[alert docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除 Alert 对 ToggleEntity 的继承（[@frenck] - [#80185]）（[alert docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Brother 传感器平台中的 CoordinatorEntity 添加缺失的类型（[@bieniu] - [#80197]）（[brother docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在组件中使用 DistanceConverter（[@epenet] - [#80182]）（[nissan_leaf docs]）（[waze_travel_time docs]）（[here_travel_time docs]）（[geonetnz_quakes docs]）（[geonetnz_volcano docs]）（[gdacs docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在组件中使用 DistanceConverter（[@epenet] - [#80207]）（[geonetnz_quakes docs]）（[gdacs docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Lutron Caseta/RA3/HWQSX 添加按钮实体（[@danaues] - [#79963]）（[lutron_caseta docs]）（new-platform）"}),`
`,(0,o.jsx)(t.li,{children:"Powerview 将 blackout 重命名为 opaque（[@kingy444] - [#80163]）（[hunterdouglas_powerview docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加对 pylutron_caseta 区域字段的支持（[@danaues] - [#80221]）（[lutron_caseta docs]）"}),`
`,(0,o.jsx)(t.li,{children:"重构 recorder 迁移（[@emontnemery] - [#80175]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 Alert 服务注册为实体服务（[@frenck] - [#80213]）（[alert docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 Alert 的通知器设为可选（[@frenck] - [#80209]）（[alert docs]）"}),`
`,(0,o.jsx)(t.li,{children:"Plugwise：为非旧版设备实现设备可用性（[@bouwew] - [#80191]）（[plugwise docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 docker/login-action 从 2.0.0 升级到 2.1.0（@dependabot - [#80227]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"将 dorny/paths-filter 从 2.11.0 升级到 2.11.1（@dependabot - [#80228]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"修复与 mysql 相关的 recorder 测试（[@emontnemery] - [#80238]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"避免 recorder 测试中的时间旅行（[@emontnemery] - [#80247]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修正新数据库的初始化（[@emontnemery] - [#80234]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 fibaro 集成中的布防状态（[@rappenze] - [#80218]）（[fibaro docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 AirNow 添加诊断功能（[@bachya] - [#79904]）（[airnow docs]）"}),`
`,(0,o.jsx)(t.li,{children:"调整 rainmachine 中的温度单位检查（[@epenet] - [#80237]）（[rainmachine docs]）"}),`
`,(0,o.jsx)(t.li,{children:"升级 CI 缓存版本（[@cdce8p] - [#80265]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 logbook 测试（[@emontnemery] - [#80264]）（[logbook docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["在 tomorrowio 中停止使用 ",(0,o.jsx)(t.code,{children:"is_metric"}),"（[@epenet] - [#80271]）（[tomorrowio docs]）"]}),`
`,(0,o.jsx)(t.li,{children:"将 Météo-France 升级至 1.1.0（[@Quentame] - [#80255]）（[meteo_france docs]）（dependency）"}),`
`,(0,o.jsx)(t.li,{children:"将 Freebox 升级到 1.0.0（[@Quentame] - [#80256]）（[freebox docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 actions/cache 从 3.0.10 升级到 3.0.11（[@cdce8p] - [#80260]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"IPMA 代码质量改进（[@dgomes] - [#77771]）（[ipma docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Switcher 添加 runner 支持（[@thecode] - [#79430]）（[switcher_kis docs]）（新平台）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级到 1.45.0（[@bdraco] - [#80289]）（[bluetooth docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"替换已弃用的 set-output 命令 [ci]（[@cdce8p] - [#80259]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 edl21 传感器（[@Geliras] - [#80214]）（[edl21 docs]）"}),`
`,(0,o.jsx)(t.li,{children:"允许在导入统计数据时指定目标表（[@emontnemery] - [#80230]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复不稳定的 recorder 测试（[@emontnemery] - [#80246]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"更新安装类型的问题报告链接（[@KevinCathcart] - [#80300]）"}),`
`,(0,o.jsx)(t.li,{children:"将 temperusb 升级到 1.6.0（[@davet2001] - [#80296]）（[temper docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 Heiwa 为受支持的品牌（[@renaiku] - [#80242]）（[gree docs]）（新集成）"}),`
`,(0,o.jsx)(t.li,{children:"从拉取请求模板中移除质量等级复选框（[@thecode] - [#80298]）"}),`
`,(0,o.jsx)(t.li,{children:"弃用单位系统的 name 属性（[@epenet] - [#80257]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"为 Coinbase YAML 添加修复问题（[@TomBrien] - [#80156]）（[coinbase docs]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"为 volvo on call 添加 device_info，以便将实体按每辆车分组为一个设备（[@dala318] - [#79329]）（[volvooncall docs]）"}),`
`,(0,o.jsx)(t.li,{children:"调整 google travel time 中的距离单位检查（[@epenet] - [#80232]）（[google_travel_time docs]）"}),`
`,(0,o.jsx)(t.li,{children:"调整 geonetnz_volcano 中的距离单位检查（[@epenet] - [#80244]）（[geonetnz_volcano docs]）"}),`
`,(0,o.jsx)(t.li,{children:"调整 mazda 集成中的 get_distance_unit（[@epenet] - [#80233]）（[mazda docs]）"}),`
`,(0,o.jsx)(t.li,{children:"调整 gdacs 中的距离单位检查（[@epenet] - [#80235]）（[gdacs docs]）"}),`
`,(0,o.jsx)(t.li,{children:"调整 geonetnz_quakes 中的距离单位检查（[@epenet] - [#80236]）（[geonetnz_quakes docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["将 ",(0,o.jsx)(t.code,{children:"is_metric"})," 替换为 ",(0,o.jsx)(t.code,{children:"is METRIC_SYSTEM"}),"（[@epenet] - [#80262]）"]}),`
`,(0,o.jsx)(t.li,{children:"调整 waze travel time 中的距离单位检查（[@epenet] - [#80241]）（[waze_travel_time docs]）"}),`
`,(0,o.jsx)(t.li,{children:"调整 here travel time 中的距离单位检查（[@epenet] - [#80243]）（[here_travel_time docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 coinbase 传感器中使用属性（[@epenet] - [#80086]）（[coinbase docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["将 ",(0,o.jsx)(t.code,{children:"not is_metric"})," 替换为 ",(0,o.jsx)(t.code,{children:"is IMPERIAL_SYSTEM"}),"（[@epenet] - [#80266]）（[citybikes docs]）（[nissan_leaf docs]）"]}),`
`,(0,o.jsxs)(t.li,{children:["在 ecowitt 中停止使用 ",(0,o.jsx)(t.code,{children:"is_metric"}),"（[@epenet] - [#80267]）（[ecowitt docs]）"]}),`
`,(0,o.jsxs)(t.li,{children:["在 weather 中停止使用 ",(0,o.jsx)(t.code,{children:"is_metric"}),"（[@epenet] - [#80272]）（[weather docs]）"]}),`
`,(0,o.jsxs)(t.li,{children:["在 nws 中停止使用 ",(0,o.jsx)(t.code,{children:"is_metric"}),"（[@epenet] - [#80270]）（[nws docs]）"]}),`
`,(0,o.jsx)(t.li,{children:"清理配置弃用警告（[@epenet] - [#80251]）"}),`
`,(0,o.jsx)(t.li,{children:"修复日出前或日落后的条件（[@janick] - [#76143]）"}),`
`,(0,o.jsx)(t.li,{children:"将 python-typing-update 更新到 0.5.0（[@cdce8p] - [#80315]）（[hue docs]）（[airthings_ble docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"弃用单位系统的 is_metric 属性（[@epenet] - [#80313]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"为 ZHA 添加将 ZCL 模式转换为 vol 模式的能力（[@dmulcahey] - [#79908]）（[zha docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 recorder 中使用 SupportedDialect 枚举（[@emontnemery] - [#80319]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 geonetnz_volcano 中使用本地 UNIT 常量（[@epenet] - [#80323]）（[geonetnz_volcano docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 eafm 传感器标记为 measurement 以收集长期统计（[@jfparis] - [#80312]）（[eafm docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 xknx 更新到 1.2.0（[@marvin-w] - [#80318]）（[knx docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"在 waze_travel_time 中使用本地 UNIT 常量（[@epenet] - [#80325]）（[waze_travel_time docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 here_travel_time 中使用本地 UNIT 常量（[@epenet] - [#80324]）（[here_travel_time docs]）"}),`
`,(0,o.jsx)(t.li,{children:"从 sun 中移除海拔警告（[@frenck] - [#80239]）（[sun docs]）"}),`
`,(0,o.jsx)(t.li,{children:"仅重新加载已修改的自动化（[@emontnemery] - [#80282]）（[automation docs]）（值得关注）"}),`
`,(0,o.jsx)(t.li,{children:'回退"添加 Mazda 品牌"（[@frenck] - [#80314]）'}),`
`,(0,o.jsx)(t.li,{children:"修复蓝图更改时自动化和脚本的重新加载（[@emontnemery] - [#80322]）（[automation docs]）（[script docs]）（[blueprint docs]）"}),`
`,(0,o.jsx)(t.li,{children:"弃用 CONF_UNIT_SYSTEM_*** 常量（[@epenet] - [#80320]）（[config docs]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"对 Alert 测试进行小幅清理（[@frenck] - [#80333]）（[alert docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 graphite 测试转换为 pytest（[@taiyeoguns] - [#79807]）（[graphite docs]）"}),`
`,(0,o.jsx)(t.li,{children:"无条件调用 DomainBlueprints.populate（[@emontnemery] - [#80336]）（[automation docs]）（[script docs]）（[blueprint docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为通用测试辅助工具添加一些类型注解（[@frenck] - [#80337]）"}),`
`,(0,o.jsx)(t.li,{children:"为 fully_kiosk 集成添加 start_application 服务（[@cgarwood] - [#80226]）（[fully_kiosk docs]）"}),`
`,(0,o.jsx)(t.li,{children:"自动确定蓝牙设备的广播间隔（[@bdraco] - [#79669]）（[esphome docs]）（[bluetooth docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 demetriek 升级到 0.3.0（[@frenck] - [#80350]）（[lametric docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"添加对恢复 HomeKit IIDs 的支持（[@bdraco] - [#79913]）（[homekit docs]）（破坏性变更）"}),`
`,(0,o.jsx)(t.li,{children:"为 LaMetric 添加重新认证支持（[@frenck] - [#80355]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 LaMetric 标记为白金级集成（[@frenck] - [#80360]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加对 Shelly Plus Addon 传感器的支持（[@thecode] - [#79954]）（[shelly docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 aqualogic 添加类型注解（[@epenet] - [#80328]）（[aqualogic docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 bleak 升级到 0.19.0（[@bdraco] - [#80349]）（[bluetooth docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"使 Home Assistant 可通过 UPnP/SSDP 被发现（[@StevenLooman] - [#79820]）（[ssdp docs]）（依赖项）（值得关注）"}),`
`,(0,o.jsx)(t.li,{children:"Intellifire - 数字实体 - 火焰高度控制（[@jeeftor] - [#79901]）（[intellifire docs]）（破坏性变更）（新平台）"}),`
`,(0,o.jsx)(t.li,{children:"将 fjaråskupan 升级到 2.2.0（[@elupus] - [#80401]）（[fjaraskupan docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 bleak-retry-connector 升级到 2.3.0（[@bdraco] - [#80397]）（[bluetooth docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"允许将 fints 配置作为账户类型的回退（[@kilrogg] - [#75680]）（[fints docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 pip 约束更新到 22.4（[@cdce8p] - [#80383]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"为 bleak 0.19.0 将 yalexs_ble 升级到 1.9.4（[@bdraco] - [#80406]）（[yalexs_ble docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"为 bleak 0.19 将 led-ble 更新到 1.0.0（[@bdraco] - [#80403]）（[led_ble docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"为适配 bleak 0.19 的变更将 pySwitchbot 升级到 0.20.0（[@bdraco] - [#80389]）（[switchbot docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"Powerview 传感器更新（[@kingy444] - [#80417]）（[hunterdouglas_powerview docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为适配 bleak 0.19.0 将 aiohomekit 升级到 2.1.0（[@bdraco] - [#80426]）（[homekit_controller docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 pyotgw 升级到 2.1.1（[@mvn23] - [#80421]）（[opentherm_gw docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"避免 philips js 中认证失败时记录回溯（[@elupus] - [#80381]）（[philips_js docs]）"}),`
`,(0,o.jsx)(t.li,{children:"显示并记录 google_travel_time 错误（[@eifinger] - [#77604]）（[google_travel_time docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 gcal_sync 升级到 1.1.0（[@allenporter] - [#80431]）（[google docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 plugwise 升级到 v0.25.2 并调整 climate（[@bouwew] - [#80347]）（[plugwise docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"修复 Google 日历事件透明度过滤器（[@allenporter] - [#80438]）（[google docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 Google 日历测试以匹配 API 行为（[@allenporter] - [#80436]）（[google docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为所有匹配的设备触发蓝牙监听器（[@elupus] - [#80440]）（[fjaraskupan docs]）（[bluetooth docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 ZHA 识别按钮添加友好名称（[@TheJulianJES] - [#80446]）（[zha docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 androidtv 依赖升级到 0.0.69（[@grimpy] - [#80407]）（[androidtv docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 pySwitchbot 升级到 0.20.2（[@bdraco] - [#80435]）（[switchbot docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 google-cloud-pubsub 升级到 2.13.10（[@allenporter] - [#80433]）（[google_pubsub docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 nibe_heatpump 中于建立连接前停止协调器（[@elupus] - [#80396]）（[nibe_heatpump docs]）"}),`
`,(0,o.jsx)(t.li,{children:"重构核心配置存储（[@epenet] - [#80457]）"}),`
`,(0,o.jsx)(t.li,{children:"更新到 iaqualink 0.5.0（[@flz] - [#80304]）（[iaqualink docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 qingping-ble 升级到 0.8.0（[@bdraco] - [#80443]）（[qingping docs]）"}),`
`,(0,o.jsx)(t.li,{children:"简化脚本和自动化配置的解析（[@emontnemery] - [#80465]）（[automation docs]）（[script docs]）"}),`
`,(0,o.jsx)(t.li,{children:"清理传感器私有属性（[@epenet] - [#80463]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"重构对 ConfigStore 的访问（[@epenet] - [#80467]）"}),`
`,(0,o.jsx)(t.li,{children:"将 pychannels 更新到 1.2.3（[@marcusrbrown] - [#80409]）（[channels docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 darksky 的 unittest 测试转换为 pytest（[@jramirez857] - [#79868]）（[darksky docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 LaMetric 添加消息服务（[@frenck] - [#80448]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"Powerview 添加电池选项选择（[@kingy444] - [#80166]）（[hunterdouglas_powerview docs]）（新平台）"}),`
`,(0,o.jsx)(t.li,{children:"精简 Enphase Envoy 配置流程测试（[@bachya] - [#79914]）（[enphase_envoy docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 LED BLE 文档 URL 中的拼写错误（[@pattyland] - [#80479]）（[led_ble docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 qingping-ble 升级到 0.8.1（[@bdraco] - [#80473]）（[qingping docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"从 (async_)add_entities 调用中移除不必要的保护（[@frenck] - [#80471]）"}),`
`,(0,o.jsx)(t.li,{children:"在 recorder 测试中不再模拟迁移（[@emontnemery] - [#80480]）"}),`
`,(0,o.jsx)(t.li,{children:"将 deconz 依赖升级到 v105（[@Kane610] - [#80492]）（[deconz docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"修复当最近的扫描器不可连接时可连接蓝牙设备不可见的问题（[@bdraco] - [#80388]）（[bluetooth docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 sqlalchemy 更新到 1.4.42（[@frenck] - [#80495]）（[recorder docs]）（[sql docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 attribution 移至独立属性 [e-g]（[@epenet] - [#80513]）"}),`
`,(0,o.jsx)(t.li,{children:"减少 zwave_js 中未覆盖的测试（[@raman325] - [#79571]）（[zwave_js docs]）"}),`
`,(0,o.jsx)(t.li,{children:"Modbus：为二进制传感器添加对保持寄存器的支持（[@Nippey] - [#80460]）（[modbus docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 sentry-sdk 更新到 1.9.10（[@frenck] - [#80474]）（[sentry docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 freezegun 更新到 1.2.2（[@frenck] - [#80498]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 yamllint 更新到 1.28.0（[@frenck] - [#80497]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 pyunifiprotect 升级到 4.3.4（[@AngellusMortis] - [#80496]）（[unifiprotect docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 attribution 移至独立属性 [h-l]（[@epenet] - [#80516]）"}),`
`,(0,o.jsx)(t.li,{children:"修复有多个可用服务器时的 Plex 重新认证（[@jjlawren] - [#80508]）（[plex docs]）"}),`
`,(0,o.jsx)(t.li,{children:"更新 bsblan 集成（[@liudger] - [#67399]）（[bsblan docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 attribution 移至独立属性 [m-q]（[@epenet] - [#80518]）"}),`
`,(0,o.jsx)(t.li,{children:"回退 BSBLAN 名称变更以修复 hassfest（[@cdce8p] - [#80525]）（[bsblan docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 attribution 移至独立属性 [r-s]（[@epenet] - [#80520]）"}),`
`,(0,o.jsx)(t.li,{children:"将 attribution 移至独立属性 [t-z]（[@epenet] - [#80521]）"}),`
`,(0,o.jsx)(t.li,{children:"在 suez_water 中使用 _attr_attribution（[@epenet] - [#80527]）（[suez_water docs]）"}),`
`,(0,o.jsx)(t.li,{children:"改进 websocket 命令中的 msg 类型提示（[@epenet] - [#80530]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 rest 中的 payload（[@epenet] - [#80544]）（[rest docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 velbus-aio 升级到 2022.10.4（[@niobos] - [#80510]）（[velbus docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"从多个测试夹具中移除不必要的会话作用域（[@bachya] - [#80500]）"}),`
`,(0,o.jsx)(t.li,{children:"降低适配器停止响应时蓝牙设备变为不可用的概率（[@bdraco] - [#80545]）（[bluetooth docs]）"}),`
`,(0,o.jsx)(t.li,{children:"确保 Enphase Envoy 测试夹具不是会话作用域的（[@bachya] - [#80499]）（[enphase_envoy docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Enphase Envoy 添加诊断（[@bachya] - [#79950]）（[enphase_envoy docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 bleak-retry-connector 升级到 2.3.1（[@bdraco] - [#80549]）（[bluetooth docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 aioswitcher 升级到 3.1.0（[@thecode] - [#80534]）（[switcher_kis docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"添加对休眠的 Gen2 Shelly 设备的支持（[@thecode] - [#79889]）（[shelly docs]）（依赖项）（值得关注）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiohomekit 升级到 2.1.1（[@bdraco] - [#80560]）（[homekit_controller docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 Broadlink 迁移到新的实体命名风格（[@Nardol] - [#80187]）（[broadlink docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 demetriek 更新到 0.4.0（[@frenck] - [#80567]）（[lametric docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"为 scrape 添加新的代码所有者（[@epenet] - [#80569]）（[scrape docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 LaMetric 添加图表服务（[@frenck] - [#80554]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 conversation 中添加 websocket 类型提示（[@epenet] - [#80535]）（[conversation docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在组件中添加 websocket 类型提示（[@epenet] - [#80533]）（[mqtt docs]）（[cloud docs]）（[webhook docs]）（[mobile_app docs]）（[trace docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 config 中添加 websocket 类型提示（[@epenet] - [#80532]）（[config docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 blueprint 中添加 websocket 类型提示（[@epenet] - [#80531]）（[blueprint docs]）"}),`
`,(0,o.jsx)(t.li,{children:"确保 recorder 测试夹具在 hass 夹具之前设置（[@emontnemery] - [#80528]）"}),`
`,(0,o.jsx)(t.li,{children:"在 recorder 重试函数中添加保护（[@emontnemery] - [#80585]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 recorder 数据库中所有 datetime 列设为微秒精度（[@emontnemery] - [#80584]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Plugwise Anna + Loria 组合添加传感器、选择器和开关（[@bouwew] - [#80558]）（[plugwise docs]）"}),`
`,(0,o.jsx)(t.li,{children:"集成 v2.1：区分集线器、设备和服务（[@frenck] - [#80524]）（[config docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加在 MariaDB 上运行 recorder 测试的 CI 任务（[@emontnemery] - [#80586]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 IMPERIAL_SYSTEM 重命名为 US_CUSTOMARY_SYSTEM（[@epenet] - [#80253]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"修复 scrape 中无效的类型提示（[@epenet] - [#80543]）（[scrape docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 rest 集成添加类型提示（[@epenet] - [#80546]）（[rest docs]）"}),`
`,(0,o.jsx)(t.li,{children:"调整降水单位（[@epenet] - [#79780]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"调整组件中的降水单位（[@epenet] - [#79783]）"}),`
`,(0,o.jsx)(t.li,{children:"添加降水强度传感器设备类别（[@epenet] - [#79779]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 LaMetric 添加关闭通知的按钮（[@frenck] - [#80605]）（[lametric docs]）"}),`
`,(0,o.jsx)(t.li,{children:"改进 blebox 中的类型提示（[@epenet] - [#80511]）（[blebox docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在组件中使用 US_CUSTOMARY_SYSTEM（[@epenet] - [#80623]）"}),`
`,(0,o.jsx)(t.li,{children:"将 UniFi PoE 端口公开为独立开关（[@Kane610] - [#80566]）（[unifi docs]）"}),`
`,(0,o.jsx)(t.li,{children:"限制 recorder pytest 任务 [ci]（[@cdce8p] - [#80625]）"}),`
`,(0,o.jsx)(t.li,{children:"微调 MariaDB CI 任务（[@emontnemery] - [#80631]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Axis、deCONZ 和 UniFi 的 manifest 添加 integration_type（[@Kane610] - [#80630]）（[axis docs]）（[deconz docs]）（[unifi docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 scrape 中的无效警告（[@epenet] - [#80599]）（[scrape docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 ha-av 升级到 v10.0.0（[@uvjustin] - [#80514]）（[stream docs]）（[generic docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"在 UniFi 中用枚举替换常量（[@Kane610] - [#80637]）（[unifi docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级到 1.47.0（[@bdraco] - [#80633]）（[bluetooth docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"处理 jellyfin 传感器反馈（[@ctalkington] - [#80222]）（[jellyfin docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 pylint 更新到 2.15.4（[@cdce8p] - [#80612]）（[zha docs]）（[forked_daapd docs]）（[repairs docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"在单位系统初始化中强制使用 kwargs（[@epenet] - [#80620]）"}),`
`,(0,o.jsx)(t.li,{children:"在 Sonarr 中使用自定义属性描述（[@tkdrob] - [#79845]）（[sonarr docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 entity_registry 中添加 websocket 类型提示（[@epenet] - [#80657]）（[config docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将前端更新到 20221020.0（[@bramkragten] - [#80661]）（[frontend docs]）"}),`
`,(0,o.jsx)(t.li,{children:"改进 entity_component 中的类型提示（[@epenet] - [#80596]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Modbus climate 实体添加模式控制（[@avishorp] - [#73906]）（[modbus docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在组件中添加 websocket 类型提示（[@epenet] - [#80654]）"}),`
`,(0,o.jsx)(t.li,{children:"将 aioshelly 升级到 4.0.0（[@thecode] - [#80423]）（[shelly docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"添加 blebox binary_sensor 平台（[@riokuu] - [#79535]）（[blebox docs]）（新平台）"}),`
`,(0,o.jsx)(t.li,{children:"在测试中使用 US_CUSTOMARY_SYSTEM（[@epenet] - [#80658]）"}),`
`,(0,o.jsx)(t.li,{children:"重构 blebox 传感器（[@riokuu] - [#80671]）（[blebox docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 lovelace 中添加 websocket 类型提示（[@epenet] - [#80537]）（[lovelace docs]）"}),`
`,(0,o.jsx)(t.li,{children:"调整 tasmota 中的设备类别（[@epenet] - [#79282]）（[tasmota docs]）"}),`
`,(0,o.jsx)(t.li,{children:"当蓝牙适配器处于失败状态时加快重启速度（[@bdraco] - [#80640]）（[bluetooth docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除 waze_travel_time 已弃用的 YAML 导入（[@eifinger] - [#80669]）（[waze_travel_time docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 balloob 从 Ring 的代码所有者中移除（[@balloob] - [#80680]）（[ring docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复自定义组件无法与集成描述一起使用的问题（[@balloob] - [#80686]）"}),`
`,(0,o.jsx)(t.li,{children:"简化 UniFi websocket 的模拟（[@Kane610] - [#80652]）（[unifi docs]）"}),`
`,(0,o.jsx)(t.li,{children:"如果蓝牙扫描器看门狗重启已在进行中，则推迟该重启（[@bdraco] - [#80679]）（[bluetooth docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 snapcast 升级到 2.3.0（[@luar123] - [#80688]）（[snapcast docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 zeroconf 升级到 0.39.2（[@bdraco] - [#80699]）（[zeroconf docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"为 jellyfin 添加诊断（[@ctalkington] - [#80651]）（[jellyfin docs]）"}),`
`,(0,o.jsx)(t.li,{children:"用协调器替换自定义 OpenUV 数据对象（[@bachya] - [#80705]）（[openuv docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将默认选项处理移至 google_travel_time 的 config_flow（[@eifinger] - [#80607]）（[google_travel_time docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 pyatmo 升级到 7.2.0（[@cgtobi] - [#80698]）（[netatmo docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复设置 Netatmo climate 预设时的错误（[@cgtobi] - [#80700]）"}),`
`,(0,o.jsx)(t.li,{children:"集成 v2.1：虚拟集成（[@frenck] - [#80613]）（破坏性变更）"}),`
`,(0,o.jsx)(t.li,{children:"在 Plugwise 中添加 entity_registry_enabled_default 和缺失的 EntityCategories（[@bouwew] - [#80629]）（[plugwise docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 Fritz!Smarthome 电流传感器的 ZeroDivisionError（[@renegaderyu] - [#80682]）（[fritzbox docs]）"}),`
`,(0,o.jsx)(t.li,{children:"提高日历触发器测试质量（[@allenporter] - [#79451]）（[calendar docs]）"}),`
`,(0,o.jsx)(t.li,{children:"精简日历 dataclass API/属性转换（[@allenporter] - [#79598]）（[calendar docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 devolo 品牌添加 iot_standards（[@Shutgun] - [#80332]）"}),`
`,(0,o.jsxs)(t.li,{children:["改进 MQTT ",(0,o.jsx)(t.strong,{children:"init"})," 的类型提示（[@jbouwh] - [#80674]）（[mqtt docs]）"]}),`
`,(0,o.jsx)(t.li,{children:"添加 Bluesound 唯一 ID（[@fredrike] - [#80559]）（[bluesound docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 home-assistant/wheels 更新到 2022.10.1（[@frenck] - [#80723]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 sentry-sdk 更新到 1.10.0（[@frenck] - [#80721]）（[sentry docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"移除人脸检测的 wheel 构建（[@pvizeli] - [#80728]）"}),`
`,(0,o.jsx)(t.li,{children:"将 simplepush 升级到 2.1.1（[@tymm] - [#80608]）（[simplepush docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"对 Plugwise 进行小幅类型改进（[@frenck] - [#80722]）（[plugwise docs]）"}),`
`,(0,o.jsx)(t.li,{children:"减少不必要的警报触发以加快日历触发器测试（[@allenporter] - [#80732]）（[calendar docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 system_log 中记录无效消息而不是抛出异常（[@bdraco] - [#80645]）（[system_log docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将默认选项移至 waze_travel_time 的 config_flow（[@eifinger] - [#80681]）（[waze_travel_time docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除 Xiaomi Miio YAML 导入（[@starkillerOG] - [#78995]）（[xiaomi_miio docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 zha LogEntry 调用（[@bdraco] - [#80737]）（[zha docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除 system_log 缺失 format 参数的测试（[@bdraco] - [#80739]）（[system_log docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["为 ZHA ",(0,o.jsx)(t.code,{children:"ZONNSMARTThermostat"})," 添加 ",(0,o.jsx)(t.code,{children:"_TZE200_kds0pmmv"}),"（[@javicalle] - [#80746]）（[zha docs]）"]}),`
`,(0,o.jsx)(t.li,{children:"将 homekit 通知添加到允许的 Apple 蓝牙起始字节列表中（[@bdraco] - [#80733]）（[bluetooth docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["移除 OpenUV 实体多余的 ",(0,o.jsx)(t.code,{children:"async_update"}),"（[@bachya] - [#80735]）（[openuv docs]）"]}),`
`,(0,o.jsx)(t.li,{children:"将 qingping-ble 升级到 0.8.2 以处理门未关的情况（[@bdraco] - [#80748]）（[qingping docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 pysma 升级到 0.7.1（[@rklomp] - [#80601]）（[sma docs]）"}),`
`,(0,o.jsx)(t.li,{children:"通过发现加载 ecobee 通知平台（[@kevdliu] - [#78558]）（[ecobee docs]）（破坏性变更）"}),`
`,(0,o.jsx)(t.li,{children:"将 pylint 更新到 2.15.5（[@cdce8p] - [#80759]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"在相关时条件性地包含 config flow 和 iot_class（[@balloob] - [#80756]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 ultraloq 虚拟集成（[@balloob] - [#80755]）（[ultraloq docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将前端更新到 20221021.0（[@bramkragten] - [#80751]）（[frontend docs]）"}),`
`,(0,o.jsx)(t.li,{children:"从 ultraloq 中移除未使用的键（[@balloob] - [#80762]）"}),`
`,(0,o.jsx)(t.li,{children:'为 ZHA 添加 Tuya 插座的"上电状态"配置实体（[@TheJulianJES] - [#80486]）（[zha docs]）'}),`
`,(0,o.jsx)(t.li,{children:'为 ZHA 添加 Xiaomi EU 插座的"断电记忆"配置实体（[@TheJulianJES] - [#80444]）（[zha docs]）'}),`
`,(0,o.jsx)(t.li,{children:"将 Philips Hue 运动传感器配置实体添加到 ZHA（[@TheJulianJES] - [#79923]）（[zha docs]）"}),`
`,(0,o.jsx)(t.li,{children:"更新待处理消息错误（[@balloob] - [#80763]）（[websocket_api docs]）"}),`
`,(0,o.jsx)(t.li,{children:"更新 zwave_js.refresh_value 服务示例（[@kpine] - [#80764]）（[zwave_js docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 Shelly 条目卸载并为 init 添加测试（[@thecode] - [#80760]）（[shelly docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将我自己从 Xiaomi Miio 代码所有者列表中移除（[@bieniu] - [#80768]）（[xiaomi_miio docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["为少数集成添加 ",(0,o.jsx)(t.code,{children:"integration_type"})," 字段（[@bieniu] - [#80767]）"]}),`
`,(0,o.jsx)(t.li,{children:"将我自己添加为 util 和 const 的代码所有者（[@epenet] - [#80664]）"}),`
`,(0,o.jsx)(t.li,{children:"为 devolo 集成添加 integration_type（[@Shutgun] - [#80695]）（[devolo_home_control docs]）（[devolo_home_network docs]）"}),`
`,(0,o.jsx)(t.li,{children:"升级 owntone 依赖（[@uvjustin] - [#80552]）（[forked_daapd docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"在 manifest 中扩展 roomba 的 MAC 地址范围（[@onpremcloudguy] - [#80714]）（[roomba docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 bleak-retry-connector 升级到 2.3.2（[@bdraco] - [#80790]）（[bluetooth docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 soco 升级到 0.28.1（[@jjlawren] - [#80792]）（[sonos docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 aioshelly 升级到 4.1.0（[@thecode] - [#80795]）（[shelly docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiohomekit 升级到 2.2.0（[@bdraco] - [#80798]）（[homekit_controller docs]）（破坏性变更）（依赖项）（值得关注）"}),`
`,(0,o.jsx)(t.li,{children:"在触发 bleak 回调之前记录蓝牙广播（[@bdraco] - [#80800]）（[bluetooth docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 psutil 更新到 5.9.3（[@frenck] - [#80775]）（[systemmonitor docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 plugwise 升级到 v0.25.3（[@bouwew] - [#80782]）（[plugwise docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将 Powerview 传感器重构为 dataclass（[@kingy444] - [#80536]）（[hunterdouglas_powerview docs]）"}),`
`,(0,o.jsx)(t.li,{children:"通过新的选择器实体为 LIFX 多区域设备添加主题（[@Djelibeybi] - [#80067]）（[lifx docs]）"}),`
`,(0,o.jsx)(t.li,{children:"重构 UniFi 升级实体（[@Kane610] - [#80752]）（[unifi docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 pydaikin 升级到 2.8.0（[@fredrike] - [#80823]）（[daikin docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"重构 UniFi 插座开关（[@Kane610] - [#80738]）（[unifi docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 ipp 和 roku 添加 integration_type（[@ctalkington] - [#80831]）（[roku docs]）"}),`
`,(0,o.jsx)(t.li,{children:"改进 UniFi PoE 唯一 ID（[@Kane610] - [#80740]）（[unifi docs]）"}),`
`,(0,o.jsx)(t.li,{children:"防止 HomeKit Controller BLE 连接重试阻塞启动（[@bdraco] - [#80827]）（[homekit_controller docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 jellyfin 添加 integration_type（[@ctalkington] - [#80832]）（[jellyfin docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 @frenck 拥有的集成设置集成类型（[@frenck] - [#80830]）"}),`
`,(0,o.jsx)(t.li,{children:"添加实体服务 - 为 Sensibo 设置完整空调状态（[@gjohansson-ST] - [#80820]）（[sensibo docs]）"}),`
`,(0,o.jsx)(t.li,{children:"Sensibo 小幅清理（[@gjohansson-ST] - [#80835]）（[sensibo docs]）"}),`
`,(0,o.jsx)(t.li,{children:"LIFX 小幅修复（[@bdraco] - [#80828]）（[lifx docs]）"}),`
`,(0,o.jsx)(t.li,{children:"从键盘按钮动态生成设备触发器（[@danaues] - [#80797]）（[lutron_caseta docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 pylitterbot 升级到 2022.10.2（[@natekspencer] - [#80836]）（[litterrobot docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"添加 Sensibo Climate React（[@gjohansson-ST] - [#78221]）（[sensibo docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 Sensibo 传感器中的温度单位（[@gjohansson-ST] - [#80843]）（[sensibo docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加在场持续时间数字实体（[@Kane610] - [#79498]）（[deconz docs]）"}),`
`,(0,o.jsx)(t.li,{children:"重构 UniFi DPI 开关实体（[@Kane610] - [#80761]）（[unifi docs]）"}),`
`,(0,o.jsx)(t.li,{children:"通过在获取区域名称时忽略根区域来修复 Lutron Caseta 区域名称（[@danaues] - [#80576]）（[lutron_caseta docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 ZHA StartUpColorTemperature 配置实体（[@jloehr] - [#80853]）（[zha docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 genset 断开时 oncue 数据不可用的问题（[@PeteRager] - [#80668]）（[oncue docs]）"}),`
`,(0,o.jsx)(t.li,{children:"启动后再次尝试填充 HKC BLE 配件状态（[@bdraco] - [#80854]）（[homekit_controller docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 RA3/HWQSX 添加 Lutron Caseta zeroconf 发现（[@danaues] - [#80852]）（[lutron_caseta docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 oncue manifest 中的空白字符（[@bdraco] - [#80859]）（[oncue docs]）"}),`
`,(0,o.jsx)(t.li,{children:"Subaru 传感器代码质量更新（[@G-Two] - [#79482]）（[subaru docs]）"}),`
`,(0,o.jsx)(t.li,{children:"支持将 Nobø Switch 作为温度传感器（[@oyvindwe] - [#78480]）（[nobo_hub docs]）（新平台）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiohomekit 升级到 2.2.2（[@bdraco] - [#80857]）（[homekit_controller docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 denonavr 更新到 0.10.12 版本（[@ol-iver] - [#80861]）（[denonavr docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"为 LIFX 集成添加设备专属诊断（[@Djelibeybi] - [#79964]）（[lifx docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 gcal_sync 升级到 2.2.0（[@allenporter] - [#80863]）（[google docs]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"添加 Freebox 按钮，用于将通话标记为已读（[@Quentame] - [#80609]）（[freebox docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 actions/upload-artifact 从 3.1.0 升级到 3.1.1（@dependabot - [#80867]）（依赖项）"}),`
`,(0,o.jsx)(t.li,{children:"将高级 MQTT 选项移至条目（[@jbouwh] - [#79351]）（[mqtt docs]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"从长度单位中移除降水说明（[@epenet] - [#80677]）"}),`
`,(0,o.jsxs)(t.li,{children:["为 MQTT 集成添加 ",(0,o.jsx)(t.code,{children:"update"})," 平台（[@bieniu] - [#80659]）（[mqtt docs]）（新平台）（值得关注）"]}),`
`,(0,o.jsx)(t.li,{children:"CI：修复部分覆盖率（[@epenet] - [#80877]）"}),`
`,(0,o.jsx)(t.li,{children:"允许 nibe heatpump 使用主机名（[@elupus] - [#80793]）（[nibe_heatpump docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 scrape 中使用 DataUpdateCoordinator（[@epenet] - [#80593]）（[scrape docs]）（破坏性变更）"}),`
`,(0,o.jsx)(t.li,{children:"为 MQTT 混入类添加类型提示（[@jbouwh] - [#80702]）（[mqtt docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 scrape 添加 unique_id（[@epenet] - [#80581]）（[scrape docs]）（值得注意）"}),`
`,(0,o.jsx)(t.li,{children:"调整 pylint 以处理 IMPERIAL_SYSTEM 弃用（[@epenet] - [#80874]）"}),`
`,(0,o.jsx)(t.li,{children:"为传感器添加 suggested_unit_of_measurement 属性（[@emontnemery] - [#80638]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 bleak-retry-connector 升级到 2.4.0（[@bdraco] - [#80887]）（[bluetooth docs]）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"修复 BLE 启动期间 HKC 异常未被捕获的问题（[@bdraco] - [#80882]）（[homekit_controller docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiohomekit 升级到 2.2.3（[@bdraco] - [#80891]）（[homekit_controller docs]）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"为 homekit_controller 添加对 Netatmo 噪声传感器的支持（[@Jc2k] - [#80889]）（[homekit_controller docs]）"}),`
`,(0,o.jsx)(t.li,{children:"重构 zwave_js 附加组件管理器（[@MartinHjelmare] - [#80883]）（[zwave_js docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 BMW Connected Drive 添加 EMISSION_CHECK（[@rikroe] - [#80819]）（[bmw_connected_drive docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiohomekit 升级到 2.2.4（[@bdraco] - [#80899]）（[homekit_controller docs]）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"仅重新加载已修改的脚本（[@emontnemery] - [#80470]）（[automation docs]）（[script docs]）（值得注意）"}),`
`,(0,o.jsx)(t.li,{children:"为 ISY994 清单添加 integration_type 并将 pyisy 升级到 3.0.8（[@shbatm] - [#80906]）（[isy994 docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在运行期间 esphome BLE 客户端断开连接时抛出异常（[@bdraco] - [#80885]）（[esphome docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加新的 WATER 设备类别（[@epenet] - [#80886]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 XMPP 房间通知（[@Socalix] - [#80794]）（[xmpp docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 bleak-retry-connector 升级到 2.4.2（[@bdraco] - [#80908]）（[bluetooth docs]）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:'为 RainMachine 添加"推送流量计数据"服务，并将 regenmaschine 升级到 2022.10.0（[@shbatm] - [#80890]）（[rainmachine docs]）'}),`
`,(0,o.jsx)(t.li,{children:"测试后修复 SSDP/UPnP 服务器（[@StevenLooman] - [#80815]）（[ssdp docs]）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"为 iss 添加 integration_type（[@DurgNomis-drol] - [#80909]）（[iss docs]）"}),`
`,(0,o.jsx)(t.li,{children:"清理 Shelly 更新平台（[@thecode] - [#80845]）（[shelly docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 launchlibrary 添加 integration_type（[@DurgNomis-drol] - [#80907]）（[launch_library docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Jellyfin 添加 media_player 平台（[@Ongy] - [#76801]）（[jellyfin docs]）（新平台）（值得注意）"}),`
`,(0,o.jsx)(t.li,{children:"添加 oralb 集成（[@bdraco] - [#80918]）（[oralb docs]）（新集成）"}),`
`,(0,o.jsx)(t.li,{children:"添加 apcupsd laststest 传感器（[@definitio] - [#80773]）（[apcupsd docs]）（破坏性变更）"}),`
`,(0,o.jsx)(t.li,{children:"在 Freebox 开关中使用 EntityDescription（[@Quentame] - [#80858]）（[freebox docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 velbus 组件添加 integration_type（[@Cereal2nd] - [#80924]）（[velbus docs]）"}),`
`,(0,o.jsx)(t.li,{children:"使用设备提供的 ESPHome 制造商名称（如有）（[@jesserockz] - [#80928]）（[esphome docs]）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"当传感器单位等价时不触发统计问题（[@emontnemery] - [#80099]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"允许覆盖燃气单位（[@epenet] - [#80884]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在通用摄像头选项流程中添加可视化图像预览（[@davet2001] - [#80392]）（[generic docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 tuya 门禁控制设备（锁的二进制状态）（[@osono-design] - [#79793]）（[tuya docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 recorder 中使用 start 辅助元素（[@emontnemery] - [#79559]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 IKEA SYMFONISK 添加为虚拟集成（[@frenck] - [#80833]）（[symfonisk docs]）"}),`
`,(0,o.jsx)(t.li,{children:"默认从 themes 文件夹加载主题（[@frenck] - [#80937]）"}),`
`,(0,o.jsx)(t.li,{children:"将 entry_id 模板方法重命名为 config_entry_id（[@frenck] - [#80935]）"}),`
`,(0,o.jsx)(t.li,{children:"将 aioshelly 升级到 4.1.1（[@thecode] - [#80939]）（[shelly docs]）（依赖）"}),`
`,(0,o.jsxs)(t.li,{children:["Bayesian - 支持 ",(0,o.jsx)(t.code,{children:"unique_id:"}),"（[@HarvsG] - [#79879]）（[bayesian docs]）（值得注意）"]}),`
`,(0,o.jsx)(t.li,{children:"添加用于距离转换的额外规则（[@emontnemery] - [#80940]）"}),`
`,(0,o.jsx)(t.li,{children:"为 aws 集成添加对 EventBridge 的支持（[@pghazanfari] - [#77573]）（[aws docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 water 设备类别设置为 flo、homewizard、p1_monitor、toon（[@frenck] - [#80944]）（[toon docs]）（[flo docs]）（[p1_monitor docs]）（[homewizard docs]）（值得注意）"}),`
`,(0,o.jsx)(t.li,{children:"为 EP25 型号添加 tplink DHCP 条目（[@hackerESQ] - [#80650]）（[tplink docs]）"}),`
`,(0,o.jsx)(t.li,{children:"延长 Sonos 队列操作超时时间（[@jjlawren] - [#80804]）（[sonos docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除 Pushover 中已弃用的 YAML（[@engrbm87] - [#80876]）（[pushover docs]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"为 Risco 集成添加报警二进制传感器（[@OnFreund] - [#77315]）（[risco docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["修复 ",(0,o.jsx)(t.code,{children:"integrations.json"})," 的创建，将 ",(0,o.jsx)(t.code,{children:"iot_standards"})," 改为列表（[@bramkragten] - [#80945]）（[ultraloq docs]）"]}),`
`,(0,o.jsx)(t.li,{children:"更新 Fritz! 灯光以使用开尔文（[@flabbamann] - [#79733]）（[light docs]）（[fritzbox docs]）（值得注意）"}),`
`,(0,o.jsx)(t.li,{children:"将自己从 edl21 代码所有者中移除（[@mtdcr] - [#80947]）（[edl21 docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加用于速度转换的规则（[@emontnemery] - [#80943]）"}),`
`,(0,o.jsx)(t.li,{children:"将一些集成标记为系统集成（[@emontnemery] - [#80948]）（[persistent_notification docs]）（[cloud docs]）（[map docs]）（[system_log docs]）（[zone docs]）（[stream docs]）（[homeassistant_alerts docs]）"}),`
`,(0,o.jsx)(t.li,{children:"调整 unit_system 类型提示（[@epenet] - [#80946]）"}),`
`,(0,o.jsx)(t.li,{children:"为 RainMachine 添加更多传感器（[@shbatm] - [#80914]）（[rainmachine docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为能量传感器添加 GJ 作为支持单位（[@emontnemery] - [#80870]）（[sensor docs]）（[energy docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将新的 PRECIPITATION_INTENSITY 替换为枚举（[@epenet] - [#80653]）"}),`
`,(0,o.jsx)(t.li,{children:"为 statistics 组件添加和差特征（[@ThomDietrich] - [#79439]）（[statistics docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加风速传感器设备类别（[@epenet] - [#79789]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"调整单位系统测试中的格式（[@epenet] - [#80958]）"}),`
`,(0,o.jsx)(t.li,{children:"改进 UniFi 开关实体的加载（[@Kane610] - [#80910]）（[unifi docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["移除 ",(0,o.jsx)(t.code,{children:"speedtestdotnet"})," 中已弃用的服务（[@engrbm87] - [#80938]）（[speedtestdotnet docs]）（弃用）"]}),`
`,(0,o.jsx)(t.li,{children:"将 states 和 state_attr 添加为过滤器，将 is_state 和 is_state_attr 添加为测试。（[@Petro31] - [#79473]）（值得注意）"}),`
`,(0,o.jsx)(t.li,{children:"添加 Octoprint 摄像头实体（[@rfleming71] - [#79689]）（[octoprint docs]）（新平台）"}),`
`,(0,o.jsx)(t.li,{children:"为 recorder 统计 API 添加周周期（[@mib1185] - [#80784]）（[recorder docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiogithubapi 从 22.2.4 升级到 22.10.1（[@ludeeus] - [#80968]）（[github docs]）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"为 statistics 集成默认 buffer_size 添加弃用警告（[@ThomDietrich] - [#69700]）（[statistics docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除 hardware 并修复 integrations.json 中的 Raspberry Pi 品牌（[@frenck] - [#80970]）（[remote_rpi_gpio docs]）"}),`
`,(0,o.jsx)(t.li,{children:"更新 devcontainer appPort 以允许来自外部 IP 的连接（[@thecode] - [#79730]）"}),`
`,(0,o.jsx)(t.li,{children:"清理 Shelly 旧版更新实体（[@thecode] - [#80961]）（[shelly docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 @bachya 拥有的集成设置集成类型（[@bachya] - [#80974]）"}),`
`,(0,o.jsx)(t.li,{children:"重写 UniFi 屏蔽客户端开关（[@Kane610] - [#80969]）（[unifi docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 vizio、tomorrowio、zwave_js 添加 integration_type（[@raman325] - [#80975]）（[vizio docs]）（[zwave_js docs]）（[tomorrowio docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["移除 ",(0,o.jsx)(t.code,{children:"android_ip_webcam"})," 中已弃用的 YAML（[@engrbm87] - [#80875]）（[android_ip_webcam docs]）（破坏性变更）"]}),`
`,(0,o.jsx)(t.li,{children:"处理 jellyfin 的评审反馈（[@ctalkington] - [#80987]）（[jellyfin docs]）"}),`
`,(0,o.jsx)(t.li,{children:"添加 Velbus 窗帘开启/关闭（[@niobos] - [#79851]）（[velbus docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiolifx_effects 依赖升级到 0.3.0（[@Djelibeybi] - [#80994]）（[lifx docs]）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"为 HomeKit 诊断添加更多数据（[@bdraco] - [#80980]）（[homekit docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 ibeacon-ble 更新到 1.0.1（[@bdraco] - [#80785]）（[ibeacon docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["为 monoprice 集成使用 ",(0,o.jsx)(t.code,{children:"._attr_*"})," 属性（[@flacjacket] - [#80505]）（[monoprice docs]）"]}),`
`,(0,o.jsx)(t.li,{children:"添加用于体积转换的规则（[@emontnemery] - [#80951]）"}),`
`,(0,o.jsx)(t.li,{children:"为 min_max 添加唯一 ID（[@gjohansson-ST] - [#81007]）（[min_max docs]）（值得注意）"}),`
`,(0,o.jsx)(t.li,{children:"修复 darksky 中的降水单位（[@epenet] - [#80611]）（[darksky docs]）（破坏性变更）"}),`
`,(0,o.jsx)(t.li,{children:"修复集成描述（[@bramkragten] - [#81008]）"}),`
`,(0,o.jsx)(t.li,{children:"将 orjson 更新到 3.8.1（[@frenck] - [#81000]）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"Tibber 严格类型检查（[@Danielhiversen] - [#79407]）（[tibber docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除 anthemav 的 YAML 导入（[@gjohansson-ST] - [#79931]）（[anthemav docs]）（破坏性变更）"}),`
`,(0,o.jsx)(t.li,{children:"在 set_humidity 期间不强制设置布尔值（[@nkgilley] - [#80269]）（[generic_hygrostat docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Comfoconnect 风扇添加自动预设（[@kneirinck] - [#80697]）（[comfoconnect docs]）"}),`
`,(0,o.jsx)(t.li,{children:"调整 Octoprint 摄像头实体的唯一 ID（[@frenck] - [#80996]）（[octoprint docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在集成中使用 precipitation_intensity 类（[@epenet] - [#80615]）（[tellduslive docs]）（[rfxtrx docs]）（[ambient_station docs]）（[buienradar docs]）（[aemet docs]）（[ecowitt docs]）"}),`
`,(0,o.jsx)(t.li,{children:"默认禁用 Powerview 信号传感器（[@kingy444] - [#81014]）（[hunterdouglas_powerview docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["在 Accuweather 中使用 ",(0,o.jsx)(t.code,{children:"wind_speed"})," 设备类别代替 ",(0,o.jsx)(t.code,{children:"speed"}),"（[@bieniu] - [#81016]）（[accuweather docs]）"]}),`
`,(0,o.jsx)(t.li,{children:"共享 MQTT 模块的严格类型检查（[@jbouwh] - [#80913]）（[mqtt docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为每个 Velbus 配置条目使用唯一的缓存文件夹（[@Cereal2nd] - [#79792]）（[velbus docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在 goodwe 中将选项迁移到 SelectEntityDescription（[@epenet] - [#80017]）（[goodwe docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将能量单位迁移为枚举（[@epenet] - [#80998]）（[energy docs]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"将长度单位迁移为枚举（[@epenet] - [#81011]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"将压强单位迁移为枚举（[@epenet] - [#81009]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"将速度单位迁移为枚举（[@epenet] - [#81004]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"将温度单位迁移为枚举（[@epenet] - [#81006]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"将 ZHA quirks 升级到 0.0.84（[@dmulcahey] - [#81015]）（[zha docs]）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"移除硬接线的 Powerview 电池传感器（[@kingy444] - [#81013]）（[hunterdouglas_powerview docs]）（破坏性变更）"}),`
`,(0,o.jsx)(t.li,{children:"为 KNX 集成添加集成类型（[@marvin-w] - [#81003]）（[knx docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 hvv_departures 设备条目类型设置为服务（[@vigonotion] - [#80964]）（[hvv_departures docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 hvv_departures 添加 has_entity_name 支持（[@vigonotion] - [#80963]）（[hvv_departures docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 LIFX 集成添加 RSSI 传感器（[@Djelibeybi] - [#80993]）（[lifx docs]）（新平台）"}),`
`,(0,o.jsx)(t.li,{children:"将质量单位迁移为枚举（[@epenet] - [#81021]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"为 velbus 集成添加新的清除缓存服务（[@Cereal2nd] - [#79995]）（[velbus docs]）"}),`
`,(0,o.jsxs)(t.li,{children:["在 ",(0,o.jsx)(t.code,{children:"netdata"})," 中使用 scan_interval（[@Xeevis] - [#80959]）（[netdata docs]）"]}),`
`,(0,o.jsx)(t.li,{children:"更新 Google 日历以高效同步日历事件（[@allenporter] - [#80925]）（[google docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 zeroconf 启动晚于预期的问题（[@bdraco] - [#81023]）（[zeroconf docs]）"}),`
`,(0,o.jsx)(t.li,{children:"修复 zwave_js 端口枚举（[@MartinHjelmare] - [#81020]）（[zwave_js docs]）"}),`
`,(0,o.jsx)(t.li,{children:"移除 coinbase 的 YAML 导入（[@epenet] - [#80084]）（[coinbase docs]）（破坏性变更）"}),`
`,(0,o.jsx)(t.li,{children:"将功率单位迁移为枚举（[@epenet] - [#81026]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"修复位置名称包含句点时的 zeroconf 问题（[@bdraco] - [#81022]）（[zeroconf docs]）"}),`
`,(0,o.jsx)(t.li,{children:"仅在移除配置条目时清理 velbus 缓存文件夹（[@Cereal2nd] - [#81031]）"}),`
`,(0,o.jsx)(t.li,{children:"将体积单位迁移为枚举（[@epenet] - [#81028]）（弃用）"}),`
`,(0,o.jsx)(t.li,{children:"为 fritzbox_callmointor 集成添加集成类型（[@cdce8p] - [#81032]）（[fritzbox_callmonitor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"Blebox 二进制传感器测试中的类型提示（[@riokuu] - [#80676]）（[blebox docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 zamg 添加配置流程（[@killer0071234] - [#66469]）（[zamg docs]）（配置流程）"}),`
`,(0,o.jsx)(t.li,{children:"修正 ReceivePayloadType 的导入（[@jbouwh] - [#81035]）（[mqtt docs]）（[mysensors docs]）"}),`
`,(0,o.jsx)(t.li,{children:"使用 WebRTC 时允许以 HLS 格式投屏（[@felipecrs] - [#80646]）（[camera docs]）"}),`
`,(0,o.jsx)(t.li,{children:"在单位工具中使用单位枚举（[@epenet] - [#81030]）"}),`
`,(0,o.jsx)(t.li,{children:"允许在 knx 中设置开关的设备类别（[@elupus] - [#81039]）（[knx docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 Flume 添加用水量支持（[@frenck] - [#81041]）（[flume docs]）"}),`
`,(0,o.jsx)(t.li,{children:"允许集成放弃自定义单位转换（[@emontnemery] - [#81005]）（[sensor docs]）"}),`
`,(0,o.jsx)(t.li,{children:"为 energy 集成添加用水量跟踪支持（[@emontnemery] - [#80888]）（[energy docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将前端升级到 20221026.0（[@balloob] - [#81042]）（[frontend docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 upnp 派生传感器移至库中，并在获取部分数据失败时更加健壮（[@StevenLooman] - [#79955]）（[upnp docs]）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"通过减少缩进提高可读性（[@kneirinck] - [#81040]）（[comfoconnect docs]）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级到 1.49.0（[@bdraco] - [#81043]）（[bluetooth docs]）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"添加 WS API recorder/statistic_during_period（[@emontnemery] - [#80663]）（[recorder docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiohomekit 升级到 2.2.5（[@bdraco] - [#81048]）（[homekit_controller docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 zeroconf 升级到 0.39.3（[@bdraco] - [#81049]）（[zeroconf docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 zigpy 升级到 0.51.4（[@puddly] - [#81050]）（[zha docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"处理发送带空位图选项的 ZCL 命令（[@puddly] - [#81051]）（[zha docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"Eight Sleep 捕获缺失的键（[@mezz64] - [#81058]）（[eight_sleep docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiolifx-themes 升级到 0.2.0（[@Djelibeybi] - [#81059]）（[lifx docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 nexia 升级到 2.0.5（[@bdraco] - [#81061]）（[nexia docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 blebox_uniapi 更新到 2.1.3（[@riokuu] - [#81071]）（[blebox docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"清理多余的 Netatmo API 调用（[@cgtobi] - [#81095]）（[netatmo docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"恢复 Netatmo 强制更新代码（[@cgtobi] - [#81098]）（[netatmo docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级到 1.51.0（[@bdraco] - [#81109]）（[bluetooth docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"添加对 oralb IO Series 4 的支持（[@bdraco] - [#81110]）（[oralb docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 KNX 迁移为使用开尔文表示色温（[@farmio] - [#81112]）（[knx docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将前端更新到 20221027.0（[@bramkragten] - [#81114]）（[frontend docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"允许 waze_travel_time 的过滤器为空字符串（[@eifinger] - [#80953]）（[waze_travel_time docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"修复 Shelly Plus H&T 在外部电源状态变化时的休眠周期（[@thecode] - [#81121]）（[shelly docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 oralb-ble 升级到 0.8.0（[@bdraco] - [#81123]）（[oralb docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 pyoverkiz 升级到 1.5.6（[@tetienne] - [#81129]）（[overkiz docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiohomekit 升级到 2.2.6（[@bdraco] - [#81144]）（[homekit_controller docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"为 Switcher 添加诊断（[@thecode] - [#81146]）（[switcher_kis docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级到 1.54.0（[@bdraco] - [#81148]）（[bluetooth docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiopyarr 升级到 22.10.0（[@tkdrob] - [#81153]）（[sonarr docs]）（[radarr docs]）（[lidarr docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"Growatt 版本升级 - 修复 #80950（[@muppet3000] - [#81161]）（[growatt_server docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiohomekit 升级到 2.2.7（[@bdraco] - [#81163]）（[homekit_controller docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 zigpy 升级到 0.51.5（[@puddly] - [#81164]）（[zha docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 oralb-ble 升级到 0.9.0（[@bdraco] - [#81166]）（[oralb docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"为 webostv 添加诊断（[@thecode] - [#81133]）（[webostv docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"SSDP 允许更多 URL（[@balloob] - [#81171]）（[ssdp docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 pyEight 升级到 0.3.2（[@mezz64] - [#81172]）（[eight_sleep docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将测试中的日期设置为固定日期（[@balloob] - [#81175]）（[history_stats docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级到 1.56.0（[@bdraco] - [#81177]）（[bluetooth docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 pysma 升级到 0.7.2（[@rklomp] - [#81188]）（[sma docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级到 1.58.0（[@bdraco] - [#81195]）（[bluetooth docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"更新到 bleak 0.19.1 和 bleak-retry-connector 2.5.0（[@bdraco] - [#81198]）（[bluetooth docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"今日用电量在增加（[@macmenco] - [#81204]）（[enphase_envoy docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"从磁盘恢复 homekit_controller BLE broadcast_key（[@bdraco] - [#81211]）（[homekit_controller docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级到 1.59.0（[@bdraco] - [#81215]）（[bluetooth docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"修复 Squeezebox 媒体浏览（[@rajlaud] - [#81197]）（[squeezebox docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"修复 devolo Home Control 中 Danfoss 恒温器的支持（[@Shutgun] - [#81200]）（[devolo_home_control docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"为 google_travel_time 的选项 traffic_mode 添加缺失的字符串（[@eifinger] - [#81213]）（[google_travel_time docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"在没有要丢弃的 Netatmo webhook 时屏蔽多余的异常（[@cgtobi] - [#81221]）（[netatmo docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级到 1.59.1（[@bdraco] - [#81229]）（测试版修复）"}),`
`,(0,o.jsxs)(t.li,{children:["在 NAM 集成中检查凭据时捕获 ",(0,o.jsx)(t.code,{children:"ApiError"}),"（[@bieniu] - [#81243]）（[nam docs]）（测试版修复）"]}),`
`,(0,o.jsx)(t.li,{children:"使 Netatmo/Legrande/BTicino 的灯光和开关采用乐观模式（[@cgtobi] - [#81246]）（[netatmo docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiohomekit 升级到 2.2.9（[@bdraco] - [#81254]）（[homekit_controller docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"为 homekit_controller 中的 Eve Energy 设置正确的状态类别（[@Jc2k] - [#81255]）（[homekit_controller docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"在 vdso 损坏的平台上显著减少 clock_gettime 系统调用（[@bdraco] - [#81257]）（[esphome docs]）（[bluetooth docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 esphome gatt 服务缓存改为按设备存储（[@bdraco] - [#81265]）（[esphome docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"当 esphome BLE 代理连接失败时提供人类可读的错误信息（[@bdraco] - [#81266]）（[esphome docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"在连接时槽位用尽时尝试切换到另一个 esphome BLE 代理（[@bdraco] - [#81268]）（[bluetooth docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 bleak-retry-connector 升级到 2.6.0（[@bdraco] - [#81270]）（[bluetooth docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 aioesphomeapi 升级到 11.4.0（[@bdraco] - [#81277]）（[esphome docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 bleak-retry-connector 升级到 2.7.0（[@bdraco] - [#81280]）（[bluetooth docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 aioesphomeapi 升级到 11.4.1（[@bdraco] - [#81282]）（[esphome docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 bleak-retry-connector 升级到 2.8.0（[@bdraco] - [#81283]）（[bluetooth docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"如果我们未连接过，则不触发 esphome BLE 断开连接回调（[@bdraco] - [#81286]）（[esphome docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"在 BLE 日志中包含 esphome 设备名称（[@bdraco] - [#81284]）（[esphome docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 bleak-retry-connector 升级到 2.8.1（[@bdraco] - [#81285]）（[bluetooth docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"如果我们未连接过，则不触发 esphome BLE 断开连接回调（[@bdraco] - [#81286]）（[esphome docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 pyipp 升级到 0.12.1（[@ctalkington] - [#81287]）（[ipp docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 pyatmo 升级到 7.3.0（[@cgtobi] - [#81290]）（[netatmo docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级到 1.60.0（[@bdraco] - [#81296]）（[bluetooth docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"为不受支持和不健康的情况创建修复（[@mdegat01] - [#80747]）（[hassio docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"仅在使用 ZHA 时尝试在端点 2 上初始化 Hue 动作 LED（[@TheJulianJES] - [#81205]）（[zha docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiohomekit 升级到 2.2.10（[@bdraco] - [#81312]）（[homekit_controller docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 zeroconf 升级到 0.39.4（[@bdraco] - [#81313]）（[zeroconf docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 oralb-ble 升级到 0.10.0（[@bdraco] - [#81315]）（[oralb docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将基础镜像更新到 2022.10.0（[@frenck] - [#81317]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"修复 Yale Access Bluetooth 不可用后无法恢复可用的问题（[@bdraco] - [#81320]）（[yalexs_ble docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将前端更新到 20221031.0（[@bramkragten] - [#81324]）（[frontend docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"改进 esphome 蓝牙错误报告（[@bdraco] - [#81326]）（[esphome docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"挑选 Supervisor 的翻译更新（[@frenck] - [#81341]）（[hassio docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"在 Shelly 集成中始终使用摄氏度（[@bieniu] - [#80842]）（[shelly docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"修复版本变化时 homekit 诊断测试的问题（[@bdraco] - [#81046]）（[homekit docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"改进 MQTT 更新平台（[@bieniu] - [#81131]）（[mqtt docs]）（测试版修复）"}),`
`,(0,o.jsxs)(t.li,{children:[(0,o.jsx)(t.code,{children:"tuya_manufacturer"})," 集群的 Tuya 配置（[@javicalle] - [#81311]）（[zha docs]）（测试版修复）"]}),`
`,(0,o.jsx)(t.li,{children:"为 fireservicerota 传感器添加任务 ID 属性（[@cyberjunky] - [#81323]）（[fireservicerota docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 gcal_sync 升级到 2.2.2 并修复重复事件缺陷（[@allenporter] - [#81339]）（[google docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 aioshelly 升级到 4.1.2（[@thecode] - [#81342]）（[shelly docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"修复 Youless 中功率/能量的混淆（[@frenck] - [#81345]）（[youless docs]）（测试版修复）"}),`
`,(0,o.jsxs)(t.li,{children:['对 MQTT 传感器回退"如果载荷为 ',(0,o.jsx)(t.code,{children:"''"}),' 则不写入状态"（[@jbouwh] - [#81347]）（[mqtt docs]）（测试版修复）']}),`
`,(0,o.jsx)(t.li,{children:"降低 MQTT 更新中非 JSON 载荷的日志级别（[@bieniu] - [#81348]）（[mqtt docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"修复 ZHA 设备动作中单个 LED 的范围（[@dmulcahey] - [#81351]）（[zha docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"调整 esphome ble 移除过期可连接设备的时间，以更接近 bluez（[@bdraco] - [#81356]）（[esphome docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"当扫描器消失时立即优先使用来自其他来源的广播（[@bdraco] - [#81357]）（[bluetooth docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiohomekit 升级到 2.2.11（[@bdraco] - [#81358]）（[homekit_controller docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"改进 WebSocket API 的错误日志（[@frenck] - [#81360]）（[websocket_api docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 zigpy-zigate 升级到 0.10.3（[@puddly] - [#81363]）（[zha docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 bleak-retry-connector 升级到 2.8.2（[@bdraco] - [#81370]）（[bluetooth docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiohomekit 升级到 2.2.12（[@bdraco] - [#81372]）（[homekit_controller docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"为能源成本添加单位转换（[@balloob] - [#81379]）（[energy docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 dbus-fast 升级到 1.61.1（[@bdraco] - [#81386]）（[bluetooth docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"改进 Supervisor 修复（[@mdegat01] - [#81387]）（[hassio docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 aiohomekit 升级到 2.2.13（[@bdraco] - [#81398]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将前端更新到 20221102.0（[@bramkragten] - [#81405]）（[frontend docs]）（测试版修复）"}),`
`,(0,o.jsx)(t.li,{children:"将 adax 库更新到 0.1.5（[@Danielhiversen] - [#81407]）（[adax docs]）（测试版修复）（依赖）"}),`
`,(0,o.jsx)(t.li,{children:"将 gcal_sync 升级到 2.2.3（[@allenporter] - [#81414]）（[google docs]）（测试版修复）"}),`
`,(0,o.jsxs)(t.li,{children:[`将前端更新到 20221102.1（[@bramkragten] - [#81422]）（[frontend docs]）（测试版修复）
[#66469]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/66469",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/66469"}),`
[#66996]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/66996",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/66996"}),`
[#67399]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/67399",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/67399"}),`
[#69700]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/69700",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/69700"}),`
[#71051]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/71051",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/71051"}),`
[#71269]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/71269",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/71269"}),`
[#73906]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/73906",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/73906"}),`
[#74454]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/74454",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/74454"}),`
[#74472]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/74472",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/74472"}),`
[#75656]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/75656",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/75656"}),`
[#75680]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/75680",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/75680"}),`
[#75787]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/75787",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/75787"}),`
[#76143]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/76143",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/76143"}),`
[#76354]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/76354",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/76354"}),`
[#76669]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/76669",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/76669"}),`
[#76801]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/76801",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/76801"}),`
[#77213]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/77213",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/77213"}),`
[#77284]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/77284",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/77284"}),`
[#77315]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/77315",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/77315"}),`
[#77327]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/77327",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/77327"}),`
[#77499]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/77499",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/77499"}),`
[#77573]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/77573",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/77573"}),`
[#77604]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/77604",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/77604"}),`
[#77771]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/77771",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/77771"}),`
[#77873]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/77873",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/77873"}),`
[#78005]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/78005",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/78005"}),`
[#78030]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/78030",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/78030"}),`
[#78221]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/78221",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/78221"}),`
[#78383]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/78383",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/78383"}),`
[#78385]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/78385",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/78385"}),`
[#78480]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/78480",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/78480"}),`
[#78558]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/78558",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/78558"}),`
[#78596]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/78596",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/78596"}),`
[#78773]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/78773",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/78773"}),`
[#78790]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/78790",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/78790"}),`
[#78793]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/78793",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/78793"}),`
[#78882]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/78882",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/78882"}),`
[#78995]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/78995",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/78995"}),`
[#79137]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79137",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79137"}),`
[#79211]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79211",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79211"}),`
[#79213]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79213",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79213"}),`
[#79214]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79214",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79214"}),`
[#79224]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79224",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79224"}),`
[#79241]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79241",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79241"}),`
[#79242]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79242",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79242"}),`
[#79243]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79243",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79243"}),`
[#79249]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79249",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79249"}),`
[#79272]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79272",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79272"}),`
[#79278]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79278",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79278"}),`
[#79282]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79282",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79282"}),`
[#79283]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79283",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79283"}),`
[#79289]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79289",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79289"}),`
[#79295]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79295",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79295"}),`
[#79296]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79296",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79296"}),`
[#79301]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79301",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79301"}),`
[#79312]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79312",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79312"}),`
[#79313]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79313",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79313"}),`
[#79315]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79315",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79315"}),`
[#79329]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79329",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79329"}),`
[#79344]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79344",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79344"}),`
[#79351]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79351",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79351"}),`
[#79352]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79352",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79352"}),`
[#79353]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79353",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79353"}),`
[#79362]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79362",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79362"}),`
[#79369]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79369",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79369"}),`
[#79379]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79379",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79379"}),`
[#79380]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79380",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79380"}),`
[#79383]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79383",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79383"}),`
[#79393]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79393",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79393"}),`
[#79399]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79399",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79399"}),`
[#79403]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79403",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79403"}),`
[#79405]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79405",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79405"}),`
[#79407]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79407",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79407"}),`
[#79408]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79408",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79408"}),`
[#79417]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79417",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79417"}),`
[#79418]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79418",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79418"}),`
[#79419]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79419",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79419"}),`
[#79426]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79426",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79426"}),`
[#79430]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79430",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79430"}),`
[#79439]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79439",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79439"}),`
[#79444]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79444",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79444"}),`
[#79449]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79449",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79449"}),`
[#79450]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79450",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79450"}),`
[#79451]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79451",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79451"}),`
[#79459]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79459",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79459"}),`
[#79467]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79467",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79467"}),`
[#79470]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79470",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79470"}),`
[#79473]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79473",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79473"}),`
[#79477]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79477",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79477"}),`
[#79482]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79482",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79482"}),`
[#79484]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79484",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79484"}),`
[#79485]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79485",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79485"}),`
[#79486]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79486",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79486"}),`
[#79497]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79497",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79497"}),`
[#79498]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79498",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79498"}),`
[#79503]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79503",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79503"}),`
[#79504]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79504",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79504"}),`
[#79513]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79513",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79513"}),`
[#79516]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79516",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79516"}),`
[#79520]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79520",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79520"}),`
[#79523]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79523",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79523"}),`
[#79535]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79535",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79535"}),`
[#79544]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79544",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79544"}),`
[#79559]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79559",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79559"}),`
[#79560]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79560",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79560"}),`
[#79571]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79571",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79571"}),`
[#79574]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79574",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79574"}),`
[#79577]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79577",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79577"}),`
[#79584]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79584",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79584"}),`
[#79585]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79585",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79585"}),`
[#79586]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79586",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79586"}),`
[#79587]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79587",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79587"}),`
[#79589]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79589",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79589"}),`
[#79590]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79590",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79590"}),`
[#79591]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79591",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79591"}),`
[#79592]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79592",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79592"}),`
[#79597]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79597",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79597"}),`
[#79598]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79598",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79598"}),`
[#79603]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79603",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79603"}),`
[#79606]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79606",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79606"}),`
[#79616]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79616",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79616"}),`
[#79618]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79618",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79618"}),`
[#79619]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79619",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79619"}),`
[#79628]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79628",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79628"}),`
[#79630]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79630",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79630"}),`
[#79631]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79631",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79631"}),`
[#79635]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79635",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79635"}),`
[#79653]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79653",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79653"}),`
[#79666]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79666",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79666"}),`
[#79669]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79669",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79669"}),`
[#79671]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79671",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79671"}),`
[#79672]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79672",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79672"}),`
[#79676]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79676",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79676"}),`
[#79683]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79683",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79683"}),`
[#79684]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79684",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79684"}),`
[#79687]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79687",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79687"}),`
[#79689]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79689",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79689"}),`
[#79695]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79695",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79695"}),`
[#79713]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79713",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79713"}),`
[#79717]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79717",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79717"}),`
[#79719]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79719",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79719"}),`
[#79730]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79730",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79730"}),`
[#79733]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79733",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79733"}),`
[#79738]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79738",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79738"}),`
[#79747]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79747",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79747"}),`
[#79748]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79748",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79748"}),`
[#79749]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79749",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79749"}),`
[#79750]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79750",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79750"}),`
[#79752]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79752",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79752"}),`
[#79755]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79755",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79755"}),`
[#79757]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79757",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79757"}),`
[#79758]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79758",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79758"}),`
[#79759]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79759",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79759"}),`
[#79765]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79765",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79765"}),`
[#79772]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79772",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79772"}),`
[#79775]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79775",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79775"}),`
[#79779]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79779",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79779"}),`
[#79780]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79780",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79780"}),`
[#79783]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79783",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79783"}),`
[#79787]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79787",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79787"}),`
[#79789]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79789",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79789"}),`
[#79791]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79791",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79791"}),`
[#79792]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79792",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79792"}),`
[#79793]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79793",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79793"}),`
[#79800]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79800",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79800"}),`
[#79801]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79801",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79801"}),`
[#79802]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79802",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79802"}),`
[#79803]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79803",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79803"}),`
[#79804]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79804",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79804"}),`
[#79807]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79807",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79807"}),`
[#79812]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79812",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79812"}),`
[#79815]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79815",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79815"}),`
[#79819]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79819",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79819"}),`
[#79820]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79820",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79820"}),`
[#79821]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79821",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79821"}),`
[#79822]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79822",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79822"}),`
[#79826]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79826",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79826"}),`
[#79839]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79839",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79839"}),`
[#79840]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79840",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79840"}),`
[#79844]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79844",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79844"}),`
[#79845]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79845",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79845"}),`
[#79851]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79851",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79851"}),`
[#79854]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79854",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79854"}),`
[#79855]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79855",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79855"}),`
[#79856]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79856",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79856"}),`
[#79862]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79862",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79862"}),`
[#79864]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79864",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79864"}),`
[#79865]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79865",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79865"}),`
[#79868]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79868",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79868"}),`
[#79870]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79870",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79870"}),`
[#79872]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79872",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79872"}),`
[#79879]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79879",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79879"}),`
[#79880]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79880",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79880"}),`
[#79886]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79886",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79886"}),`
[#79889]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79889",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79889"}),`
[#79900]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79900",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79900"}),`
[#79901]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79901",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79901"}),`
[#79902]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79902",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79902"}),`
[#79904]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79904",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79904"}),`
[#79905]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79905",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79905"}),`
[#79906]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79906",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79906"}),`
[#79907]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79907",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79907"}),`
[#79908]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79908",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79908"}),`
[#79909]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79909",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79909"}),`
[#79910]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79910",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79910"}),`
[#79911]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79911",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79911"}),`
[#79912]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79912",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79912"}),`
[#79913]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79913",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79913"}),`
[#79914]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79914",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79914"}),`
[#79921]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79921",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79921"}),`
[#79923]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79923",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79923"}),`
[#79926]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79926",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79926"}),`
[#79931]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79931",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79931"}),`
[#79932]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79932",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79932"}),`
[#79934]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79934",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79934"}),`
[#79935]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79935",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79935"}),`
[#79937]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79937",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79937"}),`
[#79945]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79945",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79945"}),`
[#79950]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79950",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79950"}),`
[#79954]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79954",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79954"}),`
[#79955]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79955",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79955"}),`
[#79958]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79958",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79958"}),`
[#79962]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79962",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79962"}),`
[#79963]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79963",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79963"}),`
[#79964]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79964",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79964"}),`
[#79965]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79965",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79965"}),`
[#79966]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79966",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79966"}),`
[#79968]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79968",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79968"}),`
[#79969]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79969",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79969"}),`
[#79970]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79970",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79970"}),`
[#79974]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79974",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79974"}),`
[#79977]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79977",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79977"}),`
[#79983]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79983",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79983"}),`
[#79986]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79986",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79986"}),`
[#79987]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79987",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79987"}),`
[#79988]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79988",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79988"}),`
[#79989]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79989",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79989"}),`
[#79990]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79990",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79990"}),`
[#79992]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79992",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79992"}),`
[#79995]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79995",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79995"}),`
[#79998]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79998",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79998"}),`
[#80004]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80004",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80004"}),`
[#80006]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80006",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80006"}),`
[#80008]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80008",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80008"}),`
[#80009]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80009",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80009"}),`
[#80011]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80011",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80011"}),`
[#80012]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80012",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80012"}),`
[#80014]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80014",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80014"}),`
[#80015]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80015",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80015"}),`
[#80016]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80016",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80016"}),`
[#80017]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80017",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80017"}),`
[#80018]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80018",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80018"}),`
[#80032]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80032",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80032"}),`
[#80033]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80033",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80033"}),`
[#80035]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80035",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80035"}),`
[#80042]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80042",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80042"}),`
[#80050]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80050",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80050"}),`
[#80051]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80051",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80051"}),`
[#80056]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80056",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80056"}),`
[#80058]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80058",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80058"}),`
[#80062]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80062",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80062"}),`
[#80064]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80064",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80064"}),`
[#80067]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80067",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80067"}),`
[#80068]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80068",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80068"}),`
[#80077]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80077",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80077"}),`
[#80078]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80078",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80078"}),`
[#80079]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80079",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80079"}),`
[#80081]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80081",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80081"}),`
[#80082]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80082",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80082"}),`
[#80084]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80084",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80084"}),`
[#80086]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80086",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80086"}),`
[#80087]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80087",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80087"}),`
[#80094]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80094",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80094"}),`
[#80097]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80097",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80097"}),`
[#80099]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80099",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80099"}),`
[#80109]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80109",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80109"}),`
[#80110]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80110",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80110"}),`
[#80111]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80111",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80111"}),`
[#80112]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80112",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80112"}),`
[#80113]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80113",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80113"}),`
[#80114]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80114",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80114"}),`
[#80115]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80115",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80115"}),`
[#80116]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80116",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80116"}),`
[#80118]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80118",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80118"}),`
[#80119]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80119",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80119"}),`
[#80120]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80120",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80120"}),`
[#80121]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80121",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80121"}),`
[#80122]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80122",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80122"}),`
[#80129]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80129",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80129"}),`
[#80134]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80134",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80134"}),`
[#80136]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80136",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80136"}),`
[#80141]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80141",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80141"}),`
[#80147]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80147",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80147"}),`
[#80149]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80149",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80149"}),`
[#80150]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80150",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80150"}),`
[#80151]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80151",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80151"}),`
[#80156]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80156",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80156"}),`
[#80159]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80159",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80159"}),`
[#80160]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80160",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80160"}),`
[#80161]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80161",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80161"}),`
[#80162]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80162",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80162"}),`
[#80163]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80163",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80163"}),`
[#80165]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80165",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80165"}),`
[#80166]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80166",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80166"}),`
[#80168]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80168",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80168"}),`
[#80169]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80169",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80169"}),`
[#80170]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80170",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80170"}),`
[#80173]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80173",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80173"}),`
[#80174]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80174",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80174"}),`
[#80175]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80175",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80175"}),`
[#80176]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80176",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80176"}),`
[#80182]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80182",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80182"}),`
[#80185]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80185",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80185"}),`
[#80187]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80187",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80187"}),`
[#80189]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80189",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80189"}),`
[#80190]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80190",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80190"}),`
[#80191]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80191",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80191"}),`
[#80197]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80197",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80197"}),`
[#80207]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80207",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80207"}),`
[#80209]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80209",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80209"}),`
[#80213]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80213",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80213"}),`
[#80214]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80214",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80214"}),`
[#80218]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80218",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80218"}),`
[#80221]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80221",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80221"}),`
[#80222]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80222",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80222"}),`
[#80226]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80226",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80226"}),`
[#80227]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80227",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80227"}),`
[#80228]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80228",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80228"}),`
[#80230]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80230",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80230"}),`
[#80232]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80232",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80232"}),`
[#80233]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80233",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80233"}),`
[#80234]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80234",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80234"}),`
[#80235]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80235",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80235"}),`
[#80236]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80236",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80236"}),`
[#80237]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80237",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80237"}),`
[#80238]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80238",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80238"}),`
[#80239]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80239",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80239"}),`
[#80241]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80241",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80241"}),`
[#80242]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80242",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80242"}),`
[#80243]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80243",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80243"}),`
[#80244]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80244",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80244"}),`
[#80246]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80246",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80246"}),`
[#80247]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80247",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80247"}),`
[#80251]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80251",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80251"}),`
[#80253]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80253",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80253"}),`
[#80255]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80255",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80255"}),`
[#80256]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80256",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80256"}),`
[#80257]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80257",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80257"}),`
[#80259]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80259",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80259"}),`
[#80260]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80260",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80260"}),`
[#80262]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80262",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80262"}),`
[#80264]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80264",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80264"}),`
[#80265]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80265",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80265"}),`
[#80266]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80266",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80266"}),`
[#80267]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80267",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80267"}),`
[#80269]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80269",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80269"}),`
[#80270]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80270",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80270"}),`
[#80271]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80271",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80271"}),`
[#80272]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80272",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80272"}),`
[#80282]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80282",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80282"}),`
[#80289]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80289",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80289"}),`
[#80296]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80296",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80296"}),`
[#80298]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80298",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80298"}),`
[#80300]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80300",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80300"}),`
[#80304]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80304",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80304"}),`
[#80312]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80312",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80312"}),`
[#80313]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80313",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80313"}),`
[#80314]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80314",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80314"}),`
[#80315]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80315",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80315"}),`
[#80318]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80318",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80318"}),`
[#80319]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80319",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80319"}),`
[#80320]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80320",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80320"}),`
[#80322]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80322",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80322"}),`
[#80323]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80323",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80323"}),`
[#80324]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80324",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80324"}),`
[#80325]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80325",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80325"}),`
[#80328]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80328",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80328"}),`
[#80332]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80332",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80332"}),`
[#80333]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80333",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80333"}),`
[#80336]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80336",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80336"}),`
[#80337]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80337",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80337"}),`
[#80347]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80347",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80347"}),`
[#80349]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80349",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80349"}),`
[#80350]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80350",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80350"}),`
[#80355]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80355",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80355"}),`
[#80360]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80360",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80360"}),`
[#80381]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80381",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80381"}),`
[#80383]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80383",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80383"}),`
[#80388]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80388",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80388"}),`
[#80389]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80389",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80389"}),`
[#80392]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80392",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80392"}),`
[#80396]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80396",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80396"}),`
[#80397]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80397",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80397"}),`
[#80401]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80401",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80401"}),`
[#80403]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80403",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80403"}),`
[#80406]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80406",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80406"}),`
[#80407]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80407",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80407"}),`
[#80409]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80409",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80409"}),`
[#80417]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80417",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80417"}),`
[#80421]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80421",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80421"}),`
[#80423]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80423",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80423"}),`
[#80426]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80426",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80426"}),`
[#80431]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80431",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80431"}),`
[#80433]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80433",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80433"}),`
[#80435]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80435",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80435"}),`
[#80436]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80436",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80436"}),`
[#80438]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80438",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80438"}),`
[#80440]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80440",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80440"}),`
[#80443]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80443",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80443"}),`
[#80444]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80444",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80444"}),`
[#80446]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80446",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80446"}),`
[#80448]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80448",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80448"}),`
[#80457]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80457",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80457"}),`
[#80460]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80460",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80460"}),`
[#80463]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80463",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80463"}),`
[#80465]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80465",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80465"}),`
[#80467]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80467",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80467"}),`
[#80470]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80470",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80470"}),`
[#80471]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80471",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80471"}),`
[#80473]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80473",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80473"}),`
[#80474]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80474",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80474"}),`
[#80479]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80479",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80479"}),`
[#80480]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80480",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80480"}),`
[#80486]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80486",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80486"}),`
[#80492]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80492",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80492"}),`
[#80495]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80495",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80495"}),`
[#80496]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80496",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80496"}),`
[#80497]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80497",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80497"}),`
[#80498]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80498",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80498"}),`
[#80499]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80499",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80499"}),`
[#80500]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80500",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80500"}),`
[#80505]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80505",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80505"}),`
[#80508]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80508",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80508"}),`
[#80510]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80510",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80510"}),`
[#80511]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80511",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80511"}),`
[#80513]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80513",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80513"}),`
[#80514]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80514",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80514"}),`
[#80516]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80516",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80516"}),`
[#80518]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80518",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80518"}),`
[#80520]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80520",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80520"}),`
[#80521]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80521",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80521"}),`
[#80524]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80524",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80524"}),`
[#80525]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80525",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80525"}),`
[#80527]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80527",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80527"}),`
[#80528]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80528",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80528"}),`
[#80530]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80530",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80530"}),`
[#80531]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80531",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80531"}),`
[#80532]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80532",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80532"}),`
[#80533]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80533",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80533"}),`
[#80534]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80534",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80534"}),`
[#80535]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80535",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80535"}),`
[#80536]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80536",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80536"}),`
[#80537]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80537",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80537"}),`
[#80543]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80543",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80543"}),`
[#80544]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80544",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80544"}),`
[#80545]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80545",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80545"}),`
[#80546]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80546",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80546"}),`
[#80549]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80549",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80549"}),`
[#80552]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80552",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80552"}),`
[#80554]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80554",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80554"}),`
[#80558]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80558",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80558"}),`
[#80559]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80559",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80559"}),`
[#80560]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80560",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80560"}),`
[#80566]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80566",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80566"}),`
[#80567]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80567",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80567"}),`
[#80569]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80569",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80569"}),`
[#80576]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80576",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80576"}),`
[#80581]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80581",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80581"}),`
[#80584]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80584",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80584"}),`
[#80585]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80585",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80585"}),`
[#80586]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80586",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80586"}),`
[#80593]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80593",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80593"}),`
[#80596]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80596",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80596"}),`
[#80599]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80599",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80599"}),`
[#80601]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80601",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80601"}),`
[#80605]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80605",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80605"}),`
[#80607]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80607",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80607"}),`
[#80608]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80608",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80608"}),`
[#80609]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80609",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80609"}),`
[#80611]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80611",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80611"}),`
[#80612]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80612",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80612"}),`
[#80613]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80613",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80613"}),`
[#80615]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80615",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80615"}),`
[#80620]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80620",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80620"}),`
[#80623]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80623",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80623"}),`
[#80625]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80625",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80625"}),`
[#80629]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80629",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80629"}),`
[#80630]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80630",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80630"}),`
[#80631]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80631",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80631"}),`
[#80633]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80633",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80633"}),`
[#80637]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80637",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80637"}),`
[#80638]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80638",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80638"}),`
[#80640]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80640",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80640"}),`
[#80645]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80645",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80645"}),`
[#80646]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80646",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80646"}),`
[#80650]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80650",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80650"}),`
[#80651]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80651",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80651"}),`
[#80652]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80652",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80652"}),`
[#80653]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80653",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80653"}),`
[#80654]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80654",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80654"}),`
[#80657]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80657",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80657"}),`
[#80658]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80658",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80658"}),`
[#80659]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80659",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80659"}),`
[#80661]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80661",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80661"}),`
[#80663]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80663",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80663"}),`
[#80664]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80664",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80664"}),`
[#80668]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80668",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80668"}),`
[#80669]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80669",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80669"}),`
[#80671]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80671",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80671"}),`
[#80674]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80674",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80674"}),`
[#80676]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80676",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80676"}),`
[#80677]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80677",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80677"}),`
[#80679]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80679",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80679"}),`
[#80680]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80680",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80680"}),`
[#80681]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80681",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80681"}),`
[#80682]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80682",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80682"}),`
[#80686]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80686",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80686"}),`
[#80688]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80688",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80688"}),`
[#80695]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80695",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80695"}),`
[#80697]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80697",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80697"}),`
[#80698]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80698",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80698"}),`
[#80699]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80699",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80699"}),`
[#80700]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80700",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80700"}),`
[#80702]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80702",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80702"}),`
[#80705]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80705",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80705"}),`
[#80714]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80714",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80714"}),`
[#80721]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80721",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80721"}),`
[#80722]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80722",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80722"}),`
[#80723]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80723",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80723"}),`
[#80728]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80728",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80728"}),`
[#80732]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80732",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80732"}),`
[#80733]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80733",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80733"}),`
[#80735]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80735",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80735"}),`
[#80737]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80737",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80737"}),`
[#80738]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80738",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80738"}),`
[#80739]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80739",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80739"}),`
[#80740]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80740",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80740"}),`
[#80746]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80746",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80746"}),`
[#80747]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80747",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80747"}),`
[#80748]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80748",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80748"}),`
[#80751]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80751",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80751"}),`
[#80752]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80752",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80752"}),`
[#80755]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80755",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80755"}),`
[#80756]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80756",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80756"}),`
[#80759]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80759",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80759"}),`
[#80760]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80760",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80760"}),`
[#80761]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80761",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80761"}),`
[#80762]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80762",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80762"}),`
[#80763]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80763",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80763"}),`
[#80764]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80764",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80764"}),`
[#80767]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80767",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80767"}),`
[#80768]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80768",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80768"}),`
[#80773]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80773",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80773"}),`
[#80775]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80775",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80775"}),`
[#80782]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80782",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80782"}),`
[#80784]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80784",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80784"}),`
[#80785]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80785",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80785"}),`
[#80790]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80790",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80790"}),`
[#80792]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80792",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80792"}),`
[#80793]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80793",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80793"}),`
[#80794]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80794",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80794"}),`
[#80795]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80795",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80795"}),`
[#80797]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80797",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80797"}),`
[#80798]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80798",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80798"}),`
[#80800]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80800",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80800"}),`
[#80804]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80804",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80804"}),`
[#80815]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80815",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80815"}),`
[#80819]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80819",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80819"}),`
[#80820]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80820",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80820"}),`
[#80823]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80823",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80823"}),`
[#80827]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80827",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80827"}),`
[#80828]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80828",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80828"}),`
[#80830]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80830",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80830"}),`
[#80831]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80831",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80831"}),`
[#80832]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80832",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80832"}),`
[#80833]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80833",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80833"}),`
[#80835]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80835",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80835"}),`
[#80836]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80836",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80836"}),`
[#80842]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80842",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80842"}),`
[#80843]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80843",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80843"}),`
[#80845]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80845",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80845"}),`
[#80852]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80852",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80852"}),`
[#80853]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80853",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80853"}),`
[#80854]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80854",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80854"}),`
[#80857]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80857",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80857"}),`
[#80858]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80858",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80858"}),`
[#80859]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80859",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80859"}),`
[#80861]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80861",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80861"}),`
[#80863]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80863",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80863"}),`
[#80867]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80867",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80867"}),`
[#80870]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80870",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80870"}),`
[#80874]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80874",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80874"}),`
[#80875]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80875",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80875"}),`
[#80876]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80876",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80876"}),`
[#80877]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80877",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80877"}),`
[#80882]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80882",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80882"}),`
[#80883]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80883",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80883"}),`
[#80884]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80884",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80884"}),`
[#80885]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80885",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80885"}),`
[#80886]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80886",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80886"}),`
[#80887]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80887",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80887"}),`
[#80888]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80888",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80888"}),`
[#80889]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80889",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80889"}),`
[#80890]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80890",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80890"}),`
[#80891]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80891",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80891"}),`
[#80899]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80899",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80899"}),`
[#80906]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80906",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80906"}),`
[#80907]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80907",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80907"}),`
[#80908]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80908",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80908"}),`
[#80909]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80909",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80909"}),`
[#80910]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80910",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80910"}),`
[#80913]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80913",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80913"}),`
[#80914]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80914",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80914"}),`
[#80918]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80918",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80918"}),`
[#80924]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80924",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80924"}),`
[#80925]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80925",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80925"}),`
[#80928]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80928",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80928"}),`
[#80935]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80935",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80935"}),`
[#80937]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80937",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80937"}),`
[#80938]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80938",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80938"}),`
[#80939]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80939",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80939"}),`
[#80940]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80940",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80940"}),`
[#80943]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80943",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80943"}),`
[#80944]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80944",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80944"}),`
[#80945]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80945",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80945"}),`
[#80946]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80946",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80946"}),`
[#80947]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80947",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80947"}),`
[#80948]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80948",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80948"}),`
[#80951]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80951",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80951"}),`
[#80953]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80953",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80953"}),`
[#80958]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80958",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80958"}),`
[#80959]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80959",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80959"}),`
[#80961]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80961",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80961"}),`
[#80963]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80963",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80963"}),`
[#80964]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80964",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80964"}),`
[#80968]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80968",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80968"}),`
[#80969]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80969",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80969"}),`
[#80970]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80970",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80970"}),`
[#80974]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80974",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80974"}),`
[#80975]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80975",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80975"}),`
[#80980]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80980",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80980"}),`
[#80987]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80987",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80987"}),`
[#80993]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80993",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80993"}),`
[#80994]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80994",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80994"}),`
[#80996]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80996",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80996"}),`
[#80998]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/80998",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/80998"}),`
[#81000]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81000",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81000"}),`
[#81003]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81003",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81003"}),`
[#81004]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81004",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81004"}),`
[#81005]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81005",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81005"}),`
[#81006]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81006",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81006"}),`
[#81007]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81007",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81007"}),`
[#81008]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81008",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81008"}),`
[#81009]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81009",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81009"}),`
[#81011]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81011",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81011"}),`
[#81013]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81013",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81013"}),`
[#81014]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81014",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81014"}),`
[#81015]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81015",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81015"}),`
[#81016]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81016",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81016"}),`
[#81020]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81020",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81020"}),`
[#81021]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81021",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81021"}),`
[#81022]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81022",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81022"}),`
[#81023]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81023",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81023"}),`
[#81026]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81026",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81026"}),`
[#81028]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81028",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81028"}),`
[#81030]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81030",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81030"}),`
[#81031]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81031",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81031"}),`
[#81032]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81032",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81032"}),`
[#81035]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81035",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81035"}),`
[#81039]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81039",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81039"}),`
[#81040]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81040",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81040"}),`
[#81041]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81041",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81041"}),`
[#81042]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81042",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81042"}),`
[#81043]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81043",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81043"}),`
[#81046]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81046",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81046"}),`
[#81048]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81048",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81048"}),`
[#81049]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81049",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81049"}),`
[#81050]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81050",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81050"}),`
[#81051]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81051",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81051"}),`
[#81058]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81058",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81058"}),`
[#81059]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81059",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81059"}),`
[#81061]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81061",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81061"}),`
[#81071]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81071",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81071"}),`
[#81095]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81095",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81095"}),`
[#81098]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81098",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81098"}),`
[#81109]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81109",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81109"}),`
[#81110]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81110",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81110"}),`
[#81112]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81112",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81112"}),`
[#81114]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81114",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81114"}),`
[#81121]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81121",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81121"}),`
[#81123]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81123",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81123"}),`
[#81129]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81129",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81129"}),`
[#81131]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81131",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81131"}),`
[#81133]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81133",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81133"}),`
[#81144]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81144",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81144"}),`
[#81146]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81146",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81146"}),`
[#81148]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81148",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81148"}),`
[#81153]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81153",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81153"}),`
[#81161]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81161",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81161"}),`
[#81163]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81163",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81163"}),`
[#81164]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81164",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81164"}),`
[#81166]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81166",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81166"}),`
[#81171]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81171",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81171"}),`
[#81172]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81172",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81172"}),`
[#81175]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81175",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81175"}),`
[#81177]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81177",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81177"}),`
[#81188]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81188",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81188"}),`
[#81195]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81195",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81195"}),`
[#81197]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81197",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81197"}),`
[#81198]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81198",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81198"}),`
[#81200]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81200",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81200"}),`
[#81204]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81204",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81204"}),`
[#81205]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81205",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81205"}),`
[#81211]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81211",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81211"}),`
[#81213]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81213",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81213"}),`
[#81215]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81215",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81215"}),`
[#81221]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81221",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81221"}),`
[#81229]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81229",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81229"}),`
[#81243]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81243",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81243"}),`
[#81246]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81246",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81246"}),`
[#81254]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81254",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81254"}),`
[#81255]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81255",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81255"}),`
[#81257]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81257",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81257"}),`
[#81265]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81265",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81265"}),`
[#81266]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81266",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81266"}),`
[#81268]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81268",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81268"}),`
[#81270]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81270",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81270"}),`
[#81277]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81277",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81277"}),`
[#81280]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81280",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81280"}),`
[#81282]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81282",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81282"}),`
[#81283]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81283",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81283"}),`
[#81284]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81284",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81284"}),`
[#81285]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81285",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81285"}),`
[#81286]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81286",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81286"}),`
[#81287]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81287",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81287"}),`
[#81290]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81290",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81290"}),`
[#81296]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81296",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81296"}),`
[#81311]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81311",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81311"}),`
[#81312]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81312",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81312"}),`
[#81313]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81313",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81313"}),`
[#81315]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81315",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81315"}),`
[#81317]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81317",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81317"}),`
[#81320]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81320",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81320"}),`
[#81323]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81323",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81323"}),`
[#81324]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81324",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81324"}),`
[#81326]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81326",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81326"}),`
[#81339]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81339",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81339"}),`
[#81341]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81341",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81341"}),`
[#81342]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81342",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81342"}),`
[#81345]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81345",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81345"}),`
[#81347]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81347",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81347"}),`
[#81348]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81348",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81348"}),`
[#81351]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81351",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81351"}),`
[#81356]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81356",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81356"}),`
[#81357]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81357",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81357"}),`
[#81358]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81358",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81358"}),`
[#81360]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81360",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81360"}),`
[#81363]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81363",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81363"}),`
[#81370]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81370",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81370"}),`
[#81372]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81372",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81372"}),`
[#81379]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81379",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81379"}),`
[#81386]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81386",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81386"}),`
[#81387]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81387",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81387"}),`
[#81398]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81398",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81398"}),`
[#81405]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81405",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81405"}),`
[#81407]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81407",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81407"}),`
[#81414]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81414",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81414"}),`
[#81422]: `,(0,o.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/81422",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/81422"}),`
[@AngellusMortis]: `,(0,o.jsx)(t.a,{href:"https://github.com/AngellusMortis",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/AngellusMortis"}),`
[@AustinBrunkhorst]: `,(0,o.jsx)(t.a,{href:"https://github.com/AustinBrunkhorst",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/AustinBrunkhorst"}),`
[@Cereal2nd]: `,(0,o.jsx)(t.a,{href:"https://github.com/Cereal2nd",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Cereal2nd"}),`
[@CharlieBailly]: `,(0,o.jsx)(t.a,{href:"https://github.com/CharlieBailly",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/CharlieBailly"}),`
[@Danielhiversen]: `,(0,o.jsx)(t.a,{href:"https://github.com/Danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Danielhiversen"}),`
[@DeerMaximum]: `,(0,o.jsx)(t.a,{href:"https://github.com/DeerMaximum",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/DeerMaximum"}),`
[@Djelibeybi]: `,(0,o.jsx)(t.a,{href:"https://github.com/Djelibeybi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Djelibeybi"}),`
[@DurgNomis-drol]: `,(0,o.jsx)(t.a,{href:"https://github.com/DurgNomis-drol",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/DurgNomis-drol"}),`
[@G-Two]: `,(0,o.jsx)(t.a,{href:"https://github.com/G-Two",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/G-Two"}),`
[@Geliras]: `,(0,o.jsx)(t.a,{href:"https://github.com/Geliras",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Geliras"}),`
[@HarvsG]: `,(0,o.jsx)(t.a,{href:"https://github.com/HarvsG",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/HarvsG"}),`
[@HennieLP]: `,(0,o.jsx)(t.a,{href:"https://github.com/HennieLP",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/HennieLP"}),`
[@Jc2k]: `,(0,o.jsx)(t.a,{href:"https://github.com/Jc2k",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Jc2k"}),`
[@Kane610]: `,(0,o.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Kane610"}),`
[@KevinCathcart]: `,(0,o.jsx)(t.a,{href:"https://github.com/KevinCathcart",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/KevinCathcart"}),`
[@MartinHjelmare]: `,(0,o.jsx)(t.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/MartinHjelmare"}),`
[@MrAliFu]: `,(0,o.jsx)(t.a,{href:"https://github.com/MrAliFu",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/MrAliFu"}),`
[@Nardol]: `,(0,o.jsx)(t.a,{href:"https://github.com/Nardol",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Nardol"}),`
[@Nippey]: `,(0,o.jsx)(t.a,{href:"https://github.com/Nippey",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Nippey"}),`
[@OnFreund]: `,(0,o.jsx)(t.a,{href:"https://github.com/OnFreund",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/OnFreund"}),`
[@Ongy]: `,(0,o.jsx)(t.a,{href:"https://github.com/Ongy",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Ongy"}),`
[@PeteRager]: `,(0,o.jsx)(t.a,{href:"https://github.com/PeteRager",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/PeteRager"}),`
[@Petro31]: `,(0,o.jsx)(t.a,{href:"https://github.com/Petro31",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Petro31"}),`
[@Quentame]: `,(0,o.jsx)(t.a,{href:"https://github.com/Quentame",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Quentame"}),`
[@Shutgun]: `,(0,o.jsx)(t.a,{href:"https://github.com/Shutgun",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Shutgun"}),`
[@Socalix]: `,(0,o.jsx)(t.a,{href:"https://github.com/Socalix",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Socalix"}),`
[@StevenLooman]: `,(0,o.jsx)(t.a,{href:"https://github.com/StevenLooman",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/StevenLooman"}),`
[@TheJulianJES]: `,(0,o.jsx)(t.a,{href:"https://github.com/TheJulianJES",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/TheJulianJES"}),`
[@ThomDietrich]: `,(0,o.jsx)(t.a,{href:"https://github.com/ThomDietrich",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ThomDietrich"}),`
[@TomBrien]: `,(0,o.jsx)(t.a,{href:"https://github.com/TomBrien",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/TomBrien"}),`
[@Tommatheussen]: `,(0,o.jsx)(t.a,{href:"https://github.com/Tommatheussen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Tommatheussen"}),`
[@Xeevis]: `,(0,o.jsx)(t.a,{href:"https://github.com/Xeevis",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Xeevis"}),`
[@alexdrl]: `,(0,o.jsx)(t.a,{href:"https://github.com/alexdrl",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/alexdrl"}),`
[@allenporter]: `,(0,o.jsx)(t.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/allenporter"}),`
[@avishorp]: `,(0,o.jsx)(t.a,{href:"https://github.com/avishorp",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/avishorp"}),`
[@bachya]: `,(0,o.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bachya"}),`
[@balloob]: `,(0,o.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/balloob"}),`
[@bdr99]: `,(0,o.jsx)(t.a,{href:"https://github.com/bdr99",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bdr99"}),`
[@bdraco]: `,(0,o.jsx)(t.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bdraco"}),`
[@bieniu]: `,(0,o.jsx)(t.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bieniu"}),`
[@borky]: `,(0,o.jsx)(t.a,{href:"https://github.com/borky",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/borky"}),`
[@bouwew]: `,(0,o.jsx)(t.a,{href:"https://github.com/bouwew",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bouwew"}),`
[@bramkragten]: `,(0,o.jsx)(t.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bramkragten"}),`
[@cdce8p]: `,(0,o.jsx)(t.a,{href:"https://github.com/cdce8p",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cdce8p"}),`
[@cgarwood]: `,(0,o.jsx)(t.a,{href:"https://github.com/cgarwood",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cgarwood"}),`
[@cgtobi]: `,(0,o.jsx)(t.a,{href:"https://github.com/cgtobi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cgtobi"}),`
[@ctalkington]: `,(0,o.jsx)(t.a,{href:"https://github.com/ctalkington",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ctalkington"}),`
[@cyberjunky]: `,(0,o.jsx)(t.a,{href:"https://github.com/cyberjunky",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cyberjunky"}),`
[@dala318]: `,(0,o.jsx)(t.a,{href:"https://github.com/dala318",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dala318"}),`
[@danaues]: `,(0,o.jsx)(t.a,{href:"https://github.com/danaues",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/danaues"}),`
[@davet2001]: `,(0,o.jsx)(t.a,{href:"https://github.com/davet2001",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/davet2001"}),`
[@definitio]: `,(0,o.jsx)(t.a,{href:"https://github.com/definitio",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/definitio"}),`
[@dgomes]: `,(0,o.jsx)(t.a,{href:"https://github.com/dgomes",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dgomes"}),`
[@dmulcahey]: `,(0,o.jsx)(t.a,{href:"https://github.com/dmulcahey",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dmulcahey"}),`
[@ehendrix23]: `,(0,o.jsx)(t.a,{href:"https://github.com/ehendrix23",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ehendrix23"}),`
[@eifinger]: `,(0,o.jsx)(t.a,{href:"https://github.com/eifinger",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/eifinger"}),`
[@elupus]: `,(0,o.jsx)(t.a,{href:"https://github.com/elupus",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/elupus"}),`
[@emontnemery]: `,(0,o.jsx)(t.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/emontnemery"}),`
[@engrbm87]: `,(0,o.jsx)(t.a,{href:"https://github.com/engrbm87",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/engrbm87"}),`
[@epenet]: `,(0,o.jsx)(t.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/epenet"}),`
[@farmio]: `,(0,o.jsx)(t.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/farmio"}),`
[@felipecrs]: `,(0,o.jsx)(t.a,{href:"https://github.com/felipecrs",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/felipecrs"}),`
[@flabbamann]: `,(0,o.jsx)(t.a,{href:"https://github.com/flabbamann",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/flabbamann"}),`
[@flacjacket]: `,(0,o.jsx)(t.a,{href:"https://github.com/flacjacket",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/flacjacket"}),`
[@flemmingss]: `,(0,o.jsx)(t.a,{href:"https://github.com/flemmingss",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/flemmingss"}),`
[@flz]: `,(0,o.jsx)(t.a,{href:"https://github.com/flz",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/flz"}),`
[@fredrike]: `,(0,o.jsx)(t.a,{href:"https://github.com/fredrike",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/fredrike"}),`
[@frenck]: `,(0,o.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/frenck"}),`
[@gjohansson-ST]: `,(0,o.jsx)(t.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/gjohansson-ST"}),`
[@grimpy]: `,(0,o.jsx)(t.a,{href:"https://github.com/grimpy",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/grimpy"}),`
[@gwww]: `,(0,o.jsx)(t.a,{href:"https://github.com/gwww",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/gwww"}),`
[@hackerESQ]: `,(0,o.jsx)(t.a,{href:"https://github.com/hackerESQ",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/hackerESQ"}),`
[@iMicknl]: `,(0,o.jsx)(t.a,{href:"https://github.com/iMicknl",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/iMicknl"}),`
[@jafar-atili]: `,(0,o.jsx)(t.a,{href:"https://github.com/jafar-atili",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jafar-atili"}),`
[@janick]: `,(0,o.jsx)(t.a,{href:"https://github.com/janick",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/janick"}),`
[@javicalle]: `,(0,o.jsx)(t.a,{href:"https://github.com/javicalle",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/javicalle"}),`
[@jbouwh]: `,(0,o.jsx)(t.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jbouwh"}),`
[@jeeftor]: `,(0,o.jsx)(t.a,{href:"https://github.com/jeeftor",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jeeftor"}),`
[@jeinwag]: `,(0,o.jsx)(t.a,{href:"https://github.com/jeinwag",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jeinwag"}),`
[@jesserockz]: `,(0,o.jsx)(t.a,{href:"https://github.com/jesserockz",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jesserockz"}),`
[@jfparis]: `,(0,o.jsx)(t.a,{href:"https://github.com/jfparis",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jfparis"}),`
[@jjlawren]: `,(0,o.jsx)(t.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jjlawren"}),`
[@jloehr]: `,(0,o.jsx)(t.a,{href:"https://github.com/jloehr",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jloehr"}),`
[@jplitza]: `,(0,o.jsx)(t.a,{href:"https://github.com/jplitza",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jplitza"}),`
[@jramirez857]: `,(0,o.jsx)(t.a,{href:"https://github.com/jramirez857",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jramirez857"}),`
[@kevdliu]: `,(0,o.jsx)(t.a,{href:"https://github.com/kevdliu",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kevdliu"}),`
[@killer0071234]: `,(0,o.jsx)(t.a,{href:"https://github.com/killer0071234",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/killer0071234"}),`
[@kilrogg]: `,(0,o.jsx)(t.a,{href:"https://github.com/kilrogg",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kilrogg"}),`
[@kingy444]: `,(0,o.jsx)(t.a,{href:"https://github.com/kingy444",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kingy444"}),`
[@kneirinck]: `,(0,o.jsx)(t.a,{href:"https://github.com/kneirinck",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kneirinck"}),`
[@kpine]: `,(0,o.jsx)(t.a,{href:"https://github.com/kpine",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kpine"}),`
[@liudger]: `,(0,o.jsx)(t.a,{href:"https://github.com/liudger",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/liudger"}),`
[@luar123]: `,(0,o.jsx)(t.a,{href:"https://github.com/luar123",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/luar123"}),`
[@ludeeus]: `,(0,o.jsx)(t.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ludeeus"}),`
[@macmenco]: `,(0,o.jsx)(t.a,{href:"https://github.com/macmenco",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/macmenco"}),`
[@majuss]: `,(0,o.jsx)(t.a,{href:"https://github.com/majuss",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/majuss"}),`
[@marcusrbrown]: `,(0,o.jsx)(t.a,{href:"https://github.com/marcusrbrown",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/marcusrbrown"}),`
[@marvin-w]: `,(0,o.jsx)(t.a,{href:"https://github.com/marvin-w",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/marvin-w"}),`
[@mbo18]: `,(0,o.jsx)(t.a,{href:"https://github.com/mbo18",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mbo18"}),`
[@mdegat01]: `,(0,o.jsx)(t.a,{href:"https://github.com/mdegat01",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mdegat01"}),`
[@mezz64]: `,(0,o.jsx)(t.a,{href:"https://github.com/mezz64",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mezz64"}),`
[@mib1185]: `,(0,o.jsx)(t.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mib1185"}),`
[@mtdcr]: `,(0,o.jsx)(t.a,{href:"https://github.com/mtdcr",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mtdcr"}),`
[@muppet3000]: `,(0,o.jsx)(t.a,{href:"https://github.com/muppet3000",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/muppet3000"}),`
[@mvn23]: `,(0,o.jsx)(t.a,{href:"https://github.com/mvn23",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mvn23"}),`
[@natekspencer]: `,(0,o.jsx)(t.a,{href:"https://github.com/natekspencer",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/natekspencer"}),`
[@ndbroadbent]: `,(0,o.jsx)(t.a,{href:"https://github.com/ndbroadbent",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ndbroadbent"}),`
[@niobos]: `,(0,o.jsx)(t.a,{href:"https://github.com/niobos",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/niobos"}),`
[@nkgilley]: `,(0,o.jsx)(t.a,{href:"https://github.com/nkgilley",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/nkgilley"}),`
[@oischinger]: `,(0,o.jsx)(t.a,{href:"https://github.com/oischinger",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/oischinger"}),`
[@ol-iver]: `,(0,o.jsx)(t.a,{href:"https://github.com/ol-iver",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ol-iver"}),`
[@ollo69]: `,(0,o.jsx)(t.a,{href:"https://github.com/ollo69",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ollo69"}),`
[@onpremcloudguy]: `,(0,o.jsx)(t.a,{href:"https://github.com/onpremcloudguy",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/onpremcloudguy"}),`
[@osono-design]: `,(0,o.jsx)(t.a,{href:"https://github.com/osono-design",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/osono-design"}),`
[@oyvindwe]: `,(0,o.jsx)(t.a,{href:"https://github.com/oyvindwe",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/oyvindwe"}),`
[@pattyland]: `,(0,o.jsx)(t.a,{href:"https://github.com/pattyland",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pattyland"}),`
[@pghazanfari]: `,(0,o.jsx)(t.a,{href:"https://github.com/pghazanfari",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pghazanfari"}),`
[@philschenker]: `,(0,o.jsx)(t.a,{href:"https://github.com/philschenker",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/philschenker"}),`
[@puddly]: `,(0,o.jsx)(t.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/puddly"}),`
[@pvizeli]: `,(0,o.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pvizeli"}),`
[@rajlaud]: `,(0,o.jsx)(t.a,{href:"https://github.com/rajlaud",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rajlaud"}),`
[@raman325]: `,(0,o.jsx)(t.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/raman325"}),`
[@rappenze]: `,(0,o.jsx)(t.a,{href:"https://github.com/rappenze",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rappenze"}),`
[@renaiku]: `,(0,o.jsx)(t.a,{href:"https://github.com/renaiku",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/renaiku"}),`
[@renegaderyu]: `,(0,o.jsx)(t.a,{href:"https://github.com/renegaderyu",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/renegaderyu"}),`
[@rfleming71]: `,(0,o.jsx)(t.a,{href:"https://github.com/rfleming71",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rfleming71"}),`
[@rikroe]: `,(0,o.jsx)(t.a,{href:"https://github.com/rikroe",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rikroe"}),`
[@riokuu]: `,(0,o.jsx)(t.a,{href:"https://github.com/riokuu",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/riokuu"}),`
[@rklomp]: `,(0,o.jsx)(t.a,{href:"https://github.com/rklomp",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rklomp"}),`
[@scop]: `,(0,o.jsx)(t.a,{href:"https://github.com/scop",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/scop"}),`
[@shbatm]: `,(0,o.jsx)(t.a,{href:"https://github.com/shbatm",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/shbatm"}),`
[@slovdahl]: `,(0,o.jsx)(t.a,{href:"https://github.com/slovdahl",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/slovdahl"}),`
[@starkillerOG]: `,(0,o.jsx)(t.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/starkillerOG"}),`
[@taiyeoguns]: `,(0,o.jsx)(t.a,{href:"https://github.com/taiyeoguns",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/taiyeoguns"}),`
[@tetienne]: `,(0,o.jsx)(t.a,{href:"https://github.com/tetienne",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tetienne"}),`
[@thecode]: `,(0,o.jsx)(t.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/thecode"}),`
[@tkdrob]: `,(0,o.jsx)(t.a,{href:"https://github.com/tkdrob",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tkdrob"}),`
[@tymm]: `,(0,o.jsx)(t.a,{href:"https://github.com/tymm",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tymm"}),`
[@uvjustin]: `,(0,o.jsx)(t.a,{href:"https://github.com/uvjustin",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/uvjustin"}),`
[@vigonotion]: `,(0,o.jsx)(t.a,{href:"https://github.com/vigonotion",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/vigonotion"}),`
[@vincegio]: `,(0,o.jsx)(t.a,{href:"https://github.com/vincegio",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/vincegio"}),`
[@vpathuis]: `,(0,o.jsx)(t.a,{href:"https://github.com/vpathuis",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/vpathuis"}),`
[@wrt54g]: `,(0,o.jsx)(t.a,{href:"https://github.com/wrt54g",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/wrt54g"}),`
[@yozik04]: `,(0,o.jsx)(t.a,{href:"https://github.com/yozik04",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/yozik04"}),`
[@yuvalabou]: `,(0,o.jsx)(t.a,{href:"https://github.com/yuvalabou",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/yuvalabou"}),`
[accuweather docs]: /integrations/accuweather/
[adax docs]: /integrations/adax/
[aemet docs]: /integrations/aemet/
[airnow docs]: /integrations/airnow/
[airthings_ble docs]: /integrations/airthings_ble/
[alert docs]: /integrations/alert/
[amberelectric docs]: /integrations/amberelectric/
[ambient_station docs]: /integrations/ambient_station/
[android_ip_webcam docs]: /integrations/android_ip_webcam/
[androidtv docs]: /integrations/androidtv/
[anthemav docs]: /integrations/anthemav/
[apcupsd docs]: /integrations/apcupsd/
[apprise docs]: /integrations/apprise/
[aqualogic docs]: /integrations/aqualogic/
[automation docs]: /integrations/automation/
[aws docs]: /integrations/aws/
[axis docs]: /integrations/axis/
[azure_event_hub docs]: /integrations/azure_event_hub/
[baf docs]: /integrations/baf/
[bayesian docs]: /integrations/bayesian/
[blebox docs]: /integrations/blebox/
[blockchain docs]: /integrations/blockchain/
[blueprint docs]: /integrations/blueprint/
[bluesound docs]: /integrations/bluesound/
[bluetooth docs]: /integrations/bluetooth/
[bmw_connected_drive docs]: /integrations/bmw_connected_drive/
[bosch_shc docs]: /integrations/bosch_shc/
[braviatv docs]: /integrations/braviatv/
[broadlink docs]: /integrations/broadlink/
[brother docs]: /integrations/brother/
[bsblan docs]: /integrations/bsblan/
[buienradar docs]: /integrations/buienradar/
[calendar docs]: /integrations/calendar/
[camera docs]: /integrations/camera/
[channels docs]: /integrations/channels/
[citybikes docs]: /integrations/citybikes/
[clickatell docs]: /integrations/clickatell/
[clicksend docs]: /integrations/clicksend/
[clicksend_tts docs]: /integrations/clicksend_tts/
[cloud docs]: /integrations/cloud/
[coinbase docs]: /integrations/coinbase/
[comfoconnect docs]: /integrations/comfoconnect/
[config docs]: /integrations/config/
[conversation docs]: /integrations/conversation/
[daikin docs]: /integrations/daikin/
[danfoss_air docs]: /integrations/danfoss_air/
[darksky docs]: /integrations/darksky/
[deconz docs]: /integrations/deconz/
[default_config docs]: /integrations/default_config/
[denonavr docs]: /integrations/denonavr/
[devolo_home_control docs]: /integrations/devolo_home_control/
[devolo_home_network docs]: /integrations/devolo_home_network/
[eafm docs]: /integrations/eafm/
[ecobee docs]: /integrations/ecobee/
[ecowitt docs]: /integrations/ecowitt/
[edl21 docs]: /integrations/edl21/
[eight_sleep docs]: /integrations/eight_sleep/
[energy docs]: /integrations/energy/
[enphase_envoy docs]: /integrations/enphase_envoy/
[esphome docs]: /integrations/esphome/
[fibaro docs]: /integrations/fibaro/
[fints docs]: /integrations/fints/
[fireservicerota docs]: /integrations/fireservicerota/
[fitbit docs]: /integrations/fitbit/
[fjaraskupan docs]: /integrations/fjaraskupan/
[flo docs]: /integrations/flo/
[flume docs]: /integrations/flume/
[forked_daapd docs]: /integrations/forked_daapd/
[freebox docs]: /integrations/freebox/
[fritzbox docs]: /integrations/fritzbox/
[fritzbox_callmonitor docs]: /integrations/fritzbox_callmonitor/
[frontend docs]: /integrations/frontend/
[fully_kiosk docs]: /integrations/fully_kiosk/
[gdacs docs]: /integrations/gdacs/
[generic docs]: /integrations/generic/
[generic_hygrostat docs]: /integrations/generic_hygrostat/
[geonetnz_quakes docs]: /integrations/geonetnz_quakes/
[geonetnz_volcano docs]: /integrations/geonetnz_volcano/
[github docs]: /integrations/github/
[glances docs]: /integrations/glances/
[goodwe docs]: /integrations/goodwe/
[google docs]: /integrations/google/
[google_cloud docs]: /integrations/google_cloud/
[google_pubsub docs]: /integrations/google_pubsub/
[google_travel_time docs]: /integrations/google_travel_time/
[graphite docs]: /integrations/graphite/
[gree docs]: /integrations/gree/
[group docs]: /integrations/group/
[growatt_server docs]: /integrations/growatt_server/
[guardian docs]: /integrations/guardian/
[hassio docs]: /integrations/hassio/
[here_travel_time docs]: /integrations/here_travel_time/
[history_stats docs]: /integrations/history_stats/
[homeassistant_alerts docs]: /integrations/homeassistant_alerts/
[homekit docs]: /integrations/homekit/
[homekit_controller docs]: /integrations/homekit_controller/
[homewizard docs]: /integrations/homewizard/
[huawei_lte docs]: /integrations/huawei_lte/
[hue docs]: /integrations/hue/
[hunterdouglas_powerview docs]: /integrations/hunterdouglas_powerview/
[hvv_departures docs]: /integrations/hvv_departures/
[iaqualink docs]: /integrations/iaqualink/
[ibeacon docs]: /integrations/ibeacon/
[intellifire docs]: /integrations/intellifire/
[ipma docs]: /integrations/ipma/
[ipp docs]: /integrations/ipp/
[iqvia docs]: /integrations/iqvia/
[islamic_prayer_times docs]: /integrations/islamic_prayer_times/
[iss docs]: /integrations/iss/
[isy994 docs]: /integrations/isy994/
[jellyfin docs]: /integrations/jellyfin/
[kira docs]: /integrations/kira/
[knx docs]: /integrations/knx/
[lacrosse docs]: /integrations/lacrosse/
[lametric docs]: /integrations/lametric/
[landisgyr_heat_meter docs]: /integrations/landisgyr_heat_meter/
[launch_library docs]: /integrations/launch_library/
[led_ble docs]: /integrations/led_ble/
[lidarr docs]: /integrations/lidarr/
[lifx docs]: /integrations/lifx/
[light docs]: /integrations/light/
[litterrobot docs]: /integrations/litterrobot/
[logbook docs]: /integrations/logbook/
[lovelace docs]: /integrations/lovelace/
[lupusec docs]: /integrations/lupusec/
[lutron_caseta docs]: /integrations/lutron_caseta/
[lyric docs]: /integrations/lyric/
[map docs]: /integrations/map/
[mazda docs]: /integrations/mazda/
[meteo_france docs]: /integrations/meteo_france/
[mikrotik docs]: /integrations/mikrotik/
[min_max docs]: /integrations/min_max/
[mobile_app docs]: /integrations/mobile_app/
[modbus docs]: /integrations/modbus/
[monoprice docs]: /integrations/monoprice/
[motion_blinds docs]: /integrations/motion_blinds/
[motioneye docs]: /integrations/motioneye/
[mqtt docs]: /integrations/mqtt/
[mysensors docs]: /integrations/mysensors/
[nam docs]: /integrations/nam/
[nest docs]: /integrations/nest/
[netatmo docs]: /integrations/netatmo/
[netdata docs]: /integrations/netdata/
[nexia docs]: /integrations/nexia/
[nextcloud docs]: /integrations/nextcloud/
[nibe_heatpump docs]: /integrations/nibe_heatpump/
[nina docs]: /integrations/nina/
[nissan_leaf docs]: /integrations/nissan_leaf/
[nobo_hub docs]: /integrations/nobo_hub/
[notion docs]: /integrations/notion/
[nut docs]: /integrations/nut/
[nws docs]: /integrations/nws/
[octoprint docs]: /integrations/octoprint/
[oncue docs]: /integrations/oncue/
[openexchangerates docs]: /integrations/openexchangerates/
[opengarage docs]: /integrations/opengarage/
[opentherm_gw docs]: /integrations/opentherm_gw/
[openuv docs]: /integrations/openuv/
[oralb docs]: /integrations/oralb/
[overkiz docs]: /integrations/overkiz/
[p1_monitor docs]: /integrations/p1_monitor/
[persistent_notification docs]: /integrations/persistent_notification/
[philips_js docs]: /integrations/philips_js/
[plex docs]: /integrations/plex/
[plugwise docs]: /integrations/plugwise/
[pushover docs]: /integrations/pushover/
[qingping docs]: /integrations/qingping/
[radarr docs]: /integrations/radarr/
[rainmachine docs]: /integrations/rainmachine/
[recollect_waste docs]: /integrations/recollect_waste/
[recorder docs]: /integrations/recorder/
[remote_rpi_gpio docs]: /integrations/remote_rpi_gpio/
[repairs docs]: /integrations/repairs/
[rest docs]: /integrations/rest/
[rfxtrx docs]: /integrations/rfxtrx/
[ridwell docs]: /integrations/ridwell/
[ring docs]: /integrations/ring/
[risco docs]: /integrations/risco/
[roku docs]: /integrations/roku/
[roomba docs]: /integrations/roomba/
[scrape docs]: /integrations/scrape/
[script docs]: /integrations/script/
[select docs]: /integrations/select/
[senseme docs]: /integrations/senseme/
[sensibo docs]: /integrations/sensibo/
[sensor docs]: /integrations/sensor/
[sentry docs]: /integrations/sentry/
[shelly docs]: /integrations/shelly/
[simplepush docs]: /integrations/simplepush/
[simplisafe docs]: /integrations/simplisafe/
[skybell docs]: /integrations/skybell/
[sma docs]: /integrations/sma/
[smartthings docs]: /integrations/smartthings/
[snapcast docs]: /integrations/snapcast/
[snooz docs]: /integrations/snooz/
[sonarr docs]: /integrations/sonarr/
[sonos docs]: /integrations/sonos/
[speedtestdotnet docs]: /integrations/speedtestdotnet/
[sql docs]: /integrations/sql/
[squeezebox docs]: /integrations/squeezebox/
[ssdp docs]: /integrations/ssdp/
[statistics docs]: /integrations/statistics/
[stream docs]: /integrations/stream/
[subaru docs]: /integrations/subaru/
[suez_water docs]: /integrations/suez_water/
[sun docs]: /integrations/sun/
[switchbee docs]: /integrations/switchbee/
[switchbot docs]: /integrations/switchbot/
[switcher_kis docs]: /integrations/switcher_kis/
[symfonisk docs]: /integrations/symfonisk/
[syncthru docs]: /integrations/syncthru/
[system_bridge docs]: /integrations/system_bridge/
[system_log docs]: /integrations/system_log/
[systemmonitor docs]: /integrations/systemmonitor/
[tasmota docs]: /integrations/tasmota/
[tellduslive docs]: /integrations/tellduslive/
[temper docs]: /integrations/temper/
[template docs]: /integrations/template/
[tibber docs]: /integrations/tibber/
[tile docs]: /integrations/tile/
[tomorrowio docs]: /integrations/tomorrowio/
[toon docs]: /integrations/toon/
[tplink docs]: /integrations/tplink/
[trace docs]: /integrations/trace/
[trafikverket_ferry docs]: /integrations/trafikverket_ferry/
[trafikverket_train docs]: /integrations/trafikverket_train/
[trafikverket_weatherstation docs]: /integrations/trafikverket_weatherstation/
[tts docs]: /integrations/tts/
[tuya docs]: /integrations/tuya/
[ultraloq docs]: /integrations/ultraloq/
[unifi docs]: /integrations/unifi/
[unifiprotect docs]: /integrations/unifiprotect/
[upcloud docs]: /integrations/upcloud/
[upnp docs]: /integrations/upnp/
[vallox docs]: /integrations/vallox/
[velbus docs]: /integrations/velbus/
[vicare docs]: /integrations/vicare/
[vizio docs]: /integrations/vizio/
[volvooncall docs]: /integrations/volvooncall/
[watttime docs]: /integrations/watttime/
[waze_travel_time docs]: /integrations/waze_travel_time/
[weather docs]: /integrations/weather/
[webhook docs]: /integrations/webhook/
[webostv docs]: /integrations/webostv/
[websocket_api docs]: /integrations/websocket_api/
[wled docs]: /integrations/wled/
[xiaomi_miio docs]: /integrations/xiaomi_miio/
[xmpp docs]: /integrations/xmpp/
[yalexs_ble docs]: /integrations/yalexs_ble/
[youless docs]: /integrations/youless/
[zamg docs]: /integrations/zamg/
[zeroconf docs]: /integrations/zeroconf/
[zha docs]: /integrations/zha/
[zone docs]: /integrations/zone/
[zwave_js docs]: /integrations/zwave_js/`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:t}={...s.R(),...e.components};return t?(0,o.jsx)(t,{...e,children:(0,o.jsx)(n,{...e})}):n(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fchangelogs%2Fcore-2022.11.md"]={toc:[{id:"完整变更日志",text:"完整变更日志",depth:2}],title:"Home Assistant Core 2022.11 完整更新日志",headingTitle:"Home Assistant Core 2022.11 完整更新日志",frontmatter:{title:"Home Assistant Core 2022.11 完整更新日志",description:"Home Assistant Core 2022.11 版本的详细更新日志 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Home Assistant Core 2022.11 版本的详细更新日志 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(t,{},{default:l})}}]);