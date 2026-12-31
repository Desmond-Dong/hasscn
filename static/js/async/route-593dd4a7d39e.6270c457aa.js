"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["3sd"],{IGb(e,t,s){s.N(t);var r=s.r("X1"),o=s.r("l");function a(e){let t={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",ul:"ul",...o.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.h1,{id:"066vesync-开关homematicip-和群组窗帘",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#066vesync-开关homematicip-和群组窗帘",children:"#"}),"0.66：VeSync 开关、HomematicIP 和群组窗帘。"]}),`
`,(0,r.jsx)(t.p,{children:(0,r.jsx)(t.a,{href:"/home-assistant/integrations/#version/0.66",children:(0,r.jsx)(t.img,{src:"/home-assistant/images/blog/2018-03-0.66/components.png",style:{border:"0",boxShadow:"none"}})})}),`
`,(0,r.jsxs)(t.p,{children:["这是采用新发布周期后的第一个版本。在多出的这一周里，我们共发布了 4 个 beta 版本，总计包含 ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/milestone/128?closed=1",rel:"noopener noreferrer",target:"_blank",children:"26 项修复"}),"。所以这应该是有史以来最稳定的版本！"]}),`
`,(0,r.jsx)(t.p,{children:"这也是一个充满惊喜的版本。在本次发布周期的最后两周里，80 位贡献者提交了超过 223 项修复、改进和新集成 😎 我想特别表扬两位表现出色的人：[@NovapaX] 在前端分类和修复各种奇怪的缺陷和 bug 方面做得非常出色。我还要向 [@armills] 致敬，他实现了后端翻译。这意味着许多此前没有翻译的内容，很快就可以被翻译了。我们正计划借此做一些很酷的事情！"}),`
`,(0,r.jsx)(t.p,{children:"如果您正在使用 Philips Hue 和 Hue 自定义组件，请注意：由于 Hue 平台的内部变更，该自定义组件将无法继续工作。请移除该自定义组件，以确保您的 Hue 灯具继续正常工作。"}),`
`,(0,r.jsxs)(t.h2,{id:"新平台",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新平台",children:"#"}),"新平台"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"为 VeSync 开关添加新平台（[@markperdue] - [#13000]）（[switch.vesync docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"HomeKit 重构（新增配置选项）（[@cdce8p] - [#12997]）（[homekit docs]）（breaking change）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"新增 cover.group 平台（替代 #12303）（[@cdce8p] - [#12692]）（[cover.group docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"为 BMW ConnectedDrive 添加更多传感器（[@gerard33] - [#12591]）（[bmw_connected_drive docs]）（[binary_sensor.bmw_connected_drive docs]）（[lock.bmw_connected_drive docs]）（[sensor.bmw_connected_drive docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"Homekit：新增支持的设备（[@cdce8p] - [#13244]）（[homekit docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"添加 Foobot 设备传感器（[@reefab] - [#12417]）（[sensor.foobot docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"新增 Stride 通知组件（[@BioSehnsucht] - [#13221]）（[notify docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"Xiaomi MiIO 传感器：小米空气质量监测仪（PM2.5）集成（[@syssi] - [#13264]）（[sensor.xiaomi_miio docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"为 HomematicIP 组件添加初始支持（[@mxworm] - [#12761]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"支持由 IFTTT 控制的安防系统（[@maxclaey] - [#12975]）（[alarm_control_panel.ifttt docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"Zigbee 风扇（[@igorbernstein2] - [#12289]）（[zha docs]）（[fan.zha docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"添加可被发现的 Samsung Syncthru 打印机传感器平台（[@nielstron] - [#13134]）（[sensor.syncthru docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"添加 trafikverket_weatherstation 传感器平台（[@Qxlkdr] - [#12115]）（[sensor.trafikverket_weatherstation docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"HomeMatic 的安全修复与锁支持（[@PH89] - [#11980]）（[homematic docs]）（[lock docs]）（[lock.homematic docs]）（breaking change）（new-platform）"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"0661-版本---4-月-1-日",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#0661-版本---4-月-1-日",children:"#"}),"0.66.1 版本 - 4 月 1 日"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"更新前端以修复气候和图表问题（[@NovapaX] & [@c727]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 mqtt_json 颜色命令（[@armills] - [#13617]）（[light.mqtt_json docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加 pincode 回退机制（[@cdce8p] - [#13587]）（[homekit docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 mysensors 传感器类型查找（[@MartinHjelmare] - [#13574]）（[sensor.mysensors docs]）"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"如果您需要帮助",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如果您需要帮助",children:"#"}),"如果您需要帮助……"]}),`
`,(0,r.jsxs)(t.p,{children:["……请随时使用我们非常活跃的",(0,r.jsx)(t.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"，或加入我们的",(0,r.jsx)(t.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"聊天"}),"。发布说明已启用评论功能，但我们更建议您使用上述沟通渠道。谢谢。"]}),`
`,(0,r.jsxs)(t.h2,{id:"报告问题",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告问题",children:"#"}),"报告问题"]}),`
`,(0,r.jsxs)(t.p,{children:["遇到了本版本引入的问题？请在我们的",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/issues",rel:"noopener noreferrer",target:"_blank",children:"问题跟踪器"}),"中报告。请务必填写问题模板中的所有字段。"]}),`
`,`
`,(0,r.jsxs)(t.h2,{id:"向后不兼容的变更",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向后不兼容的变更",children:"#"}),"向后不兼容的变更"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["重构 Hue：如果您在配置中指定了网桥，则现在必须提供 ",(0,r.jsx)(t.code,{children:"host"})," 键，并且它需要是一个有效的 IP 地址。选项 ",(0,r.jsx)(t.code,{children:"allow_in_emulated_hue"})," 已被移除。请通过模拟 Hue 配置来排除灯具。由于 Hue 集成工作方式的内部变更，任何 Hue 自定义组件都将无法继续工作。（[@balloob] - [#13043]）（[hue docs]）（[light.hue docs]）（breaking change）"]}),`
`,(0,r.jsxs)(t.li,{children:["Z-Wave：在 0.47 版本中，Z-Wave 添加了可选的 ",(0,r.jsx)(t.code,{children:"new_entity_ids"})," 配置，以平滑过渡此次变更。对旧实体 ID 的支持现已被移除，该配置也不再必要。如果您是从 0.63 或更高版本迁移，您的实体 ID 已经存储在实体注册表中，无需任何更改。如果不是，则现在可以在必要时通过实体注册表手动配置实体 ID。（[@armills] - [#12652]）（[zwave docs]）（breaking change）"]}),`
`,(0,r.jsx)(t.li,{children:"Spotcrime 传感器：此更新要求传感器必须使用用户提供的 API 密钥作为配置项。默认密钥已从 Spotcrime 包中移除，并且该包也已修改为接受用户提供的 API 密钥。（[@jcconnell] - [#12926]）（[sensor.spotcrime docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"Smappee 传感器：修复了当前消耗的 SI 单位。总消耗应以 kWh 为单位，而不是 kW。（[@vandenberghev] - [#13190]）（[sensor.smappee docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"系统监控传感器：系统监控组件报告的已用和可用交换空间现在以 MiB 而非 GiB 为单位。（[@DanNixon] - [#13148]）（[sensor.systemmonitor docs]）（breaking change）"}),`
`,(0,r.jsxs)(t.li,{children:["HomeKit：",(0,r.jsx)(t.code,{children:"pincode"})," 参数已被弃用，因为 ",(0,r.jsx)(t.code,{children:"HomeKit"})," 组件现在会自动生成一个，并在设置过程中以持久通知的形式显示。此外，默认的 ",(0,r.jsx)(t.code,{children:"port"})," 已更改为 ",(0,r.jsx)(t.code,{children:"51827"}),"，以避免与 ",(0,r.jsx)(t.code,{children:"homebridge"})," 产生潜在冲突。最后，为了修复一个重大 bug，我们需要更改配件 ID 的生成方式。这意味着所有之前的配件设置都需要重新配置。为避免未来的冲突，强烈建议从 ",(0,r.jsx)(t.code,{children:"Home"})," 应用中移除 ",(0,r.jsx)(t.code,{children:"Home Assistant Bridge"})," 并重新执行设置流程。（",(0,r.jsx)(t.a,{href:"/home-assistant/integrations/homekit/index.html#setup",children:"HomeKit Setup"}),"）（[@cdce8p] - [#12997]）（[homekit docs]）（breaking change）（new-platform）"]}),`
`,(0,r.jsx)(t.li,{children:"Tibber：Tibber 传感器的名称和实体 ID 现在将与应用中的昵称相同。默认昵称是地址。因此，如果您没有在应用中更改昵称，一切应与之前相同。（[@clementhk] - [#13231]）（[sensor.tibber docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:'Darksky 传感器：根据 dark sky api 文档，修复了 IS 单位下"Precip Intensity"和"Daily Max Precip Intensity"错误的测量单位。（[@cgtobi] - [#13415]）（[sensor.darksky docs]）（breaking change）'}),`
`,(0,r.jsx)(t.li,{children:"HomeMatic：锁现在归入锁组件（[@PH89] - [#11980]）（[homematic docs]）（[lock docs]）（[lock.homematic docs]）（breaking change）（new-platform）"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"所有变更",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有变更",children:"#"}),"所有变更"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"新增 lazytox.py 脚本（[@kellerza] - [#12862]）"}),`
`,(0,r.jsx)(t.li,{children:"将 netdisco 更新至 1.3.0（[@balloob] - [#13007]）"}),`
`,(0,r.jsx)(t.li,{children:"移除温度读数的四舍五入（[@hthiery] - [#13018]）（[sensor.lacrosse docs]）"}),`
`,(0,r.jsx)(t.li,{children:"使 lazytox 脚本可执行（[@OttoWinter] - [#13040]）"}),`
`,(0,r.jsx)(t.li,{children:"python-miio 版本升级。（[@syssi] - [#13055]）（[fan.xiaomi_miio docs]）（[light.xiaomi_miio docs]）（[remote.xiaomi_miio docs]）（[switch.xiaomi_miio docs]）（[vacuum.xiaomi_miio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Glances Docker 传感器（[@timmo001] - [#13026]）（[sensor.glances docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Script/lint、Lazytox：修复忽略已删除文件的问题（[@cdce8p] - [#13051]）"}),`
`,(0,r.jsx)(t.li,{children:"传感器模板在 TemplateError 时不再提前退出（[@OttoWinter] - [#13041]）（[sensor.template docs]）"}),`
`,(0,r.jsx)(t.li,{children:"改进未知密钥的错误提示（[@kellerza] - [#13072]）"}),`
`,(0,r.jsx)(t.li,{children:"移除 Z-Wave 旧/新 entity_id 属性（[@armills] - [#12652]）（[zwave docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"使 Sensibo 气候组件符合 registry_entity 规范（[@andrey-git] - [#13086]）（[climate.sensibo docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 homeassistant.util.async 重命名为 .async_（[@smurfix] - [#13088]）"}),`
`,(0,r.jsx)(t.li,{children:"配置流程翻译（[@armills] - [#13066]）"}),`
`,(0,r.jsx)(t.li,{children:"Lint 脚本微调（[@armills] - [#13093]）"}),`
`,(0,r.jsx)(t.li,{children:"asyncio.ensure_future Python 3.5（[@OttoWinter] - [#13141]）（[spc docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 aiohttp 升级至 3.0.7（[@fabaff] - [#13119]）"}),`
`,(0,r.jsx)(t.li,{children:"将 astral 升级至 1.6（[@fabaff] - [#13120]）"}),`
`,(0,r.jsx)(t.li,{children:"fix：支持不同的 JointSpace API 版本（[@FezVrasta] - [#13084]）（[media_player.philips_js docs]）"}),`
`,(0,r.jsx)(t.li,{children:"更新为 async/await（[@perosb] - [#13137]）（[zha docs]）（[light.zha docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 mypy 升级至 0.570（[@fabaff] - [#13128]）"}),`
`,(0,r.jsx)(t.li,{children:"将 TwitterAPI 升级至 2.4.10（[@fabaff] - [#13126]）（[notify docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 youtube_dl 升级至 2018.03.10（[@fabaff] - [#13124]）（[media_extractor docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 zeroconf 升级至 0.20.0（[@fabaff] - [#13123]）（[zeroconf docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 schiene 升级至 0.22（[@fabaff] - [#13121]）（[sensor.deutsche_bahn docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移除不再使用的疯狂 JSON 编码处理（[@balloob] - [#13029]）（[http docs]）（[websocket_api docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 3.6.3+ 禁用 Monkey Patch（[@OttoWinter] - [#13150]）"}),`
`,(0,r.jsx)(t.li,{children:"将 Sphinx 升级至 1.7.1（[@fabaff] - [#13127]）"}),`
`,(0,r.jsx)(t.li,{children:"将 tibber 库升级至 0.4.0 以使用 aiohttp 3.0（[@danielhiversen] - [#13164]）（[sensor.tibber docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 iglo 端口更改为 cv.port 验证器（[@jesserockz] - [#13163]）（[light.iglo docs]）"}),`
`,(0,r.jsx)(t.li,{children:"deConz 重写为使用 async await 语法（[@Kane610] - [#13151]）（[deconz docs]）（[binary_sensor.deconz docs]）（[light.deconz docs]）（[scene.deconz docs]）（[sensor.deconz docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 holidays 升级至 0.9.4（[@OttoWinter] - [#13167]）（[binary_sensor.workday docs]）"}),`
`,(0,r.jsx)(t.li,{children:"upcloud：为服务器实体提供唯一 ID（[@scop] - [#13181]）（[upcloud docs]）"}),`
`,(0,r.jsx)(t.li,{children:"新增 IPAreaThermostat 以及 HM_IGNORE_DISCOVERY_NODE 的例外列表（[@a-wolter] - [#13171]）（[homematic docs]）（[sensor.homematic docs]）"}),`
`,(0,r.jsx)(t.li,{children:"改进 MQTT 连接失败的错误消息（[@OttoWinter] - [#13184]）（[mqtt docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 pytest 升级至 3.4.2（[@OttoWinter] - [#13169]）"}),`
`,(0,r.jsx)(t.li,{children:"频道清理（[@maddox] - [#12967]）（[media_player.channels docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 freegeoip（[@pvizeli] - [#13193]）"}),`
`,(0,r.jsx)(t.li,{children:"Python Spotcrime 传感器需要 API 密钥，修复 include/exclude（[@jcconnell] - [#12926]）（[sensor.spotcrime docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"为 VeSync 开关添加新平台（[@markperdue] - [#13000]）（[switch.vesync docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"修复当前消耗的 SI 单位（[@vandenberghev] - [#13190]）（[sensor.smappee docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"以 MiB 报告交换空间（[@DanNixon] - [#13148]）（[sensor.systemmonitor docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"修复历史记录 API（[@balloob] - [#13214]）（[history docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 downloader.py 添加通知（[@engrbm87] - [#12961]）（[downloader docs]）"}),`
`,(0,r.jsx)(t.li,{children:"HomeKit 重构（新增配置选项）（[@cdce8p] - [#12997]）（[homekit docs]）（breaking change）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"deCONZ - 添加对能耗和功率传感器的支持（[@Kane610] - [#13218]）（[deconz docs]）（[binary_sensor.deconz docs]）（[sensor.deconz docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 Hass.io 图标更改为 home-assistant（[@c727] - [#13230]）（[hassio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加 docstring（[@fabaff] - [#13232]）（[sensor.crimereports docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Python 3.5 调整（[@OttoWinter] - [#13173]）（[mysensors docs]）"}),`
`,(0,r.jsx)(t.li,{children:"新增 cover.group 平台（替代 #12303）（[@cdce8p] - [#12692]）（[cover.group docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"Tibber 使用 appNickname 作为名称（[@clementhk] - [#13231]）（[sensor.tibber docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"media_content_type 属性显示修复（[@kuzin2006] - [#13204]）（[media_player.kodi docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Edimax 组件报告错误的功率值（[@andreipop2005] - [#13011]）（[switch.edimax docs]）"}),`
`,(0,r.jsx)(t.li,{children:"myStrom：为 Wifi 灯泡添加 RGB 支持（[@the-glu] - [#13194]）（[light.mystrom docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 logbook JSON 序列化问题（[@balloob] - [#13229]）（[logbook docs]）"}),`
`,(0,r.jsx)(t.li,{children:"尝试修复 caldav（[@maxlaverse] - [#13236]）（[calendar.caldav docs]）"}),`
`,(0,r.jsx)(t.li,{children:"清理 Sonos 平台设置（[@amelchio] - [#13225]）（[media_player.sonos docs]）"}),`
`,(0,r.jsx)(t.li,{children:'修复"dict"对象没有"strftime"属性的问题（[@Juggels] - [#13215]）（[calendar.todoist docs]）'}),`
`,(0,r.jsx)(t.li,{children:"修复 aiohttp 弃用警告（[@balloob] - [#13240]）"}),`
`,(0,r.jsx)(t.li,{children:"为 BMW ConnectedDrive 添加更多传感器（[@gerard33] - [#12591]）（[bmw_connected_drive docs]）（[binary_sensor.bmw_connected_drive docs]）（[lock.bmw_connected_drive docs]）（[sensor.bmw_connected_drive docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"Homekit：新增支持的设备（[@cdce8p] - [#13244]）（[homekit docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"添加 Foobot 设备传感器（[@reefab] - [#12417]）（[sensor.foobot docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"修复在设置阶段摄像头离线时不进行设置的问题（[@karlkar] - [#13082]）（[camera.onvif docs]）"}),`
`,(0,r.jsx)(t.li,{children:"新增 Stride 通知组件（[@BioSehnsucht] - [#13221]）（[notify docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"Homekit：使用工具函数进行单位转换（[@cdce8p] - [#13253]）（[homekit docs]）"}),`
`,(0,r.jsx)(t.li,{children:"当 songpal 上有多个音量控制器时，使用第一个而非最后一个（[@rytilahti] - [#13222]）（[media_player.songpal docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Xiaomi MiIO 开关：改进插线板支持（[@syssi] - [#12917]）（[switch.xiaomi_miio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Xiaomi MiIO 灯：飞利浦 Eyecare 智能台灯 2 集成（[@syssi] - [#12883]）（[light.xiaomi_miio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 CONTRIBUTING.md 中的指南链接（[@JensTimmerman] - [#13272]）"}),`
`,(0,r.jsx)(t.li,{children:"Xiaomi MiIO 遥控器：添加唯一 ID（[@syssi] - [#13266]）（[remote.xiaomi_miio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Xiaomi MiIO 传感器：小米空气质量监测仪（PM2.5）集成（[@syssi] - [#13264]）（[sensor.xiaomi_miio docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"重构 Hue：phue -> aiohue（[@balloob] - [#13043]）（[hue docs]）（[light.hue docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"移除未使用的 xiaomi miio 传感器方法（[@syssi] - [#13281]）（[sensor.xiaomi_miio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"更改为 async/await（[@thrawnarn] - [#13246]）（[media_player.bluesound docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Python 3.5 async with（[@OttoWinter] - [#13283]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 WUnderground 重复的实体 ID（[@OttoWinter] - [#13285]）（[sensor.wunderground docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 aiohttp 升级至 3.0.9（[@fabaff] - [#13288]）"}),`
`,(0,r.jsx)(t.li,{children:"将 aiohttp_cors 升级至 0.7.0（[@fabaff] - [#13289]）（[http docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 sqlalchemy 升级至 1.2.5（[@fabaff] - [#13292]）（[sensor.sql docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 TwitterAPI 升级至 2.5.0（[@fabaff] - [#13287]）（[notify docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 numpy 升级至 1.14.2（[@fabaff] - [#13291]）（[binary_sensor.trend docs]）（[image_processing.opencv docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 python-telegram-bot 升级至 10.0.1（[@fabaff] - [#13294]）（[telegram_bot docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 python-forecastio 升级至 1.4.0（[@cgtobi] - [#13282]）（[weather.darksky docs]）"}),`
`,(0,r.jsx)(t.li,{children:"删除 .gitmodules（[@pvizeli] - [#13295]）"}),`
`,(0,r.jsx)(t.li,{children:"更新至最新的 python-nest（[@cburgess] - [#12590]）（[nest docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 async_timeout 升级至 2.0.1（[@fabaff] - [#13290]）"}),`
`,(0,r.jsx)(t.li,{children:"为 HomematicIP 组件添加初始支持（[@mxworm] - [#12761]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"为过滤传感器添加基于时间的 SMA（[@dgomes] - [#13104]）（[sensor.filter docs]）"}),`
`,(0,r.jsx)(t.li,{children:"支持由 IFTTT 控制的安防系统（[@maxclaey] - [#12975]）（[alarm_control_panel.ifttt docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"添加 ecobee 风扇模式（[@uchagani] - [#12732]）（[ecobee docs]）（[climate.ecobee docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Zigbee 风扇（[@igorbernstein2] - [#12289]）（[zha docs]）（[fan.zha docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"更新 plex.py（[@kraddatz] - [#12157]）（[sensor.plex docs]）"}),`
`,(0,r.jsx)(t.li,{children:"支持 MQTT 锁发现（[@molobrakos] - [#13303]）（[mqtt docs]）（[lock.mqtt docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加可被发现的 Samsung Syncthru 打印机传感器平台（[@nielstron] - [#13134]）（[sensor.syncthru docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"使用 hue/sat 作为内部灯光颜色接口（[@armills] - [#11288]）（[light docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移除多余的 None（[@dgomes] - [#13326]）（[sensor.filter docs]）"}),`
`,(0,r.jsx)(t.li,{children:"pytest 3.4.0 缓存 gitignore（[@OttoWinter] - [#13308]）"}),`
`,(0,r.jsx)(t.li,{children:"添加 trafikverket_weatherstation 传感器平台（[@Qxlkdr] - [#12115]）（[sensor.trafikverket_weatherstation docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"zha：当设备不可用时捕获来自 bellows 的异常。（[@perosb] - [#13314]）（[light.zha docs]）（[switch.zha docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Plex 不可用客户端清理（[@ryanm101] - [#13156]）（[media_player.plex docs]）"}),`
`,(0,r.jsx)(t.li,{children:"在当前进程中执行 check_config 服务（[@kellerza] - [#13017]）"}),`
`,(0,r.jsx)(t.li,{children:"为 DoorBird 第二继电器添加开关（[@sjvc] - [#13339]）（[doorbird docs]）（[switch.doorbird docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Tibber 传感器添加最低和最高价格属性（[@danielhiversen] - [#13313]）（[sensor.tibber docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Bugfix：修复 Zwave set_config_parameter 在配置列表包含 int 时失败的问题（[@turbokongen] - [#13301]）（[zwave docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 pyhomematic 更新至 0.1.40（[@danielperna84] - [#13354]）（[homematic docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 mysensors 灯开启 hs 颜色的问题（[@MartinHjelmare] - [#13349]）（[light.mysensors docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Sonos 添加轮询回退（[@amelchio] - [#13310]）（[media_player.sonos docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复曲目 URL 到 medi_content_id 的获取（[@ih8gates] - [#13333]）（[media_player.spotify docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Homekit Bugfix：使用 get 而非索引（[@maxclaey] - [#13353]）（[homekit docs]）"}),`
`,(0,r.jsx)(t.li,{children:"IFTTT 安防控制面板的配置选项（[@maxclaey] - [#13352]）（[alarm_control_panel.ifttt docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Västtrafik 公共交通传感器添加按线路过滤的功能（[@ThomasSvedberg] - [#13317]）（[sensor.vasttrafik docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 mysensors RGBW（[@MartinHjelmare] - [#13364]）（[light.mysensors docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 mysensors 开关属性添加瓦特（[@MartinHjelmare] - [#13370]）"}),`
`,(0,r.jsx)(t.li,{children:"Mediaroom 异步化（[@dgomes] - [#13321]）（[media_player.mediaroom docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 darksky 传感器添加语言参数（[@cgtobi] - [#13297]）（[sensor.darksky docs]）（[weather.darksky docs]）"}),`
`,(0,r.jsx)(t.li,{children:'修复 Egardia"home armed"状态显示不正确的问题。（[@jeroenterheerdt] - [#13335]）'}),`
`,(0,r.jsx)(t.li,{children:"在后端翻译中包含所有配置流程翻译（[@balloob] - [#13394]）"}),`
`,(0,r.jsx)(t.li,{children:"避免 #12591 中 BMW ConnectedDrive 传感器的破坏性变更（[@gerard33] - [#13380]）（[binary_sensor.bmw_connected_drive docs]）（[lock.bmw_connected_drive docs]）（[sensor.bmw_connected_drive docs]）"}),`
`,(0,r.jsx)(t.li,{children:"支持在配置 MQTT 实体时设置图标（[@molobrakos] - [#13304]）（[sensor.mqtt docs]）（[switch.mqtt docs]）"}),`
`,(0,r.jsx)(t.li,{children:"增强 mysensors 传感器单位和图标（[@MartinHjelmare] - [#13365]）（[sensor.mysensors docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 precip_intensity 错误的测量单位。（[@cgtobi] - [#13415]）（[sensor.darksky docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"修复 Sonos 播放 Sveriges Radio 的问题（[@amelchio] - [#13401]）（[media_player.sonos docs]）"}),`
`,(0,r.jsx)(t.li,{children:"缓存 LaMetric 设备以供离线使用（[@PhilRW] - [#13379]）"}),`
`,(0,r.jsx)(t.li,{children:"增强 mysensors 二进制传感器设备类别（[@MartinHjelmare] - [#13367]）（[binary_sensor.mysensors docs]）"}),`
`,(0,r.jsx)(t.li,{children:"切换为 async/await。升级 pyxeoma 版本（[@jeradM] - [#13404]）（[camera.xeoma docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 HS_Color 添加默认返回值（[@cdce8p] - [#13395]）（[homekit docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Hue：使用当前激活的颜色模式（[@armills] - [#13376]）（[light docs]）（[light.hue docs]）"}),`
`,(0,r.jsx)(t.li,{children:"清理 homematicip_cloud（[@mxworm] - [#13356]）（[homematicip_cloud docs]）（[sensor.homematicip_cloud docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Telegram 机器人添加发送贴纸服务（[@syssi] - [#13387]）（[telegram_bot docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Google 助手同步（[@balloob] - [#13392]）（[cloud docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 current_cover_position（[@cdce8p] - [#13135]）（[cover.template docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将值切换为小写。（[@diminishedprime] - [#13406]）"}),`
`,(0,r.jsx)(t.li,{children:"Cast 集成清理（[@OttoWinter] - [#13275]）（[media_player.cast docs]）"}),`
`,(0,r.jsx)(t.li,{children:"HomeMatic 的安全修复与锁支持（[@PH89] - [#11980]）（[homematic docs]）（[lock docs]）（[lock.homematic docs]）（breaking change）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"在脚本延迟中记录无效模板（[@amelchio] - [#13423]）"}),`
`,(0,r.jsx)(t.li,{children:"LimitlessLED hs_color 修复（[@amelchio] - [#13425]）（[light.limitlessled docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Hyperion：修复拼写错误（[@a-andre] - [#13429]）（[light.hyperion docs]）"}),`
`,(0,r.jsx)(t.li,{children:"HomeKit：Bug 修复与日志改进（[@cdce8p] - [#13431]）（[homekit docs]）"}),`
`,(0,r.jsx)(t.li,{children:"改进模板中实体名称的检测（[@amelchio] - [#13432]）"}),`
`,(0,r.jsx)(t.li,{children:"添加版本号提升脚本（[@balloob] - [#13447]）"}),`
`,(0,r.jsx)(t.li,{children:"为 ESSID 字段添加额外检查，以应对有线连接的情况（[@Zepheus] - [#13459]）（[device_tracker docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 mikrotik 设备跟踪器中的编码错误（[@bdurrer] - [#13464]）（[device_tracker docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Hue：在 HS 不存在时将 XY 转换为 HS 颜色（[@balloob] - [#13465]）（[light.hue docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 ID（修复 #13444）（[@fabaff] - [#13471]）（[media_player.mpchc docs]）"}),`
`,(0,r.jsx)(t.li,{children:"升级 aiohue 并修复竞态条件（[@balloob] - [#13475]）（[hue docs]）"}),`
`,(0,r.jsx)(t.li,{children:'版本号应只包含"b"而非"beta"（[@balloob] - [#13476]）'}),`
`,(0,r.jsx)(t.li,{children:"修复离线时 Google 日历的缓存问题（[@PhilRW] - [#13375]）（[calendar.google docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Homekit：修复恒温器的华氏度支持（[@cdce8p] - [#13477]）（[homekit docs]）"}),`
`,(0,r.jsx)(t.li,{children:"验证基本的 customize 条目（[@cdce8p] - [#13478]）"}),`
`,(0,r.jsx)(t.li,{children:"Homekit：修复安防系统（[@cdce8p] - [#13499]）（[homekit docs]）"}),`
`,(0,r.jsx)(t.li,{children:"python-miio 版本升级（关闭：13449）（[@syssi] - [#13511]）（[fan.xiaomi_miio docs]）（[light.xiaomi_miio docs]）（[remote.xiaomi_miio docs]）（[sensor.xiaomi_miio docs]）（[switch.xiaomi_miio docs]）（[vacuum.xiaomi_miio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 mysensors 灯支持的功能（[@MartinHjelmare] - [#13512]）（[light.mysensors docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 Insteon 漏水传感器（[@teharris1] - [#13515]）"}),`
`,(0,r.jsx)(t.li,{children:"HomeKit：修复灯光亮度设置（[@cdce8p] - [#13518]）（[homekit docs]）"}),`
`,(0,r.jsx)(t.li,{children:"固定 construct 版本（[@syssi] - [#13528]）（[climate.eq3btsmart docs]）（[fan.xiaomi_miio docs]）（[light.xiaomi_miio docs]）（[remote.xiaomi_miio docs]）（[sensor.eddystone_temperature docs]）（[sensor.xiaomi_miio docs]）（[switch.xiaomi_miio docs]）（[vacuum.xiaomi_miio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"不向列表添加假值项 #13412（[@kellerza] - [#13536]）"}),`
`,(0,r.jsx)(t.li,{children:"检查白名单路径 #13107（[@kellerza] - [#13154]）"}),`
`,(0,r.jsxs)(t.li,{children:[`修复未设置颜色时 FLUX_LED 的错误（[@dramamoose] - [#13527]）（[light.flux_led docs]）
[#11288]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11288",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11288"}),`
[#11980]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/11980",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/11980"}),`
[#12115]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12115",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12115"}),`
[#12157]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12157",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12157"}),`
[#12289]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12289",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12289"}),`
[#12417]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12417",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12417"}),`
[#12590]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12590",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12590"}),`
[#12591]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12591",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12591"}),`
[#12652]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12652",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12652"}),`
[#12692]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12692",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12692"}),`
[#12732]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12732",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12732"}),`
[#12761]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12761",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12761"}),`
[#12862]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12862",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12862"}),`
[#12883]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12883",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12883"}),`
[#12917]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12917",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12917"}),`
[#12926]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12926",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12926"}),`
[#12961]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12961",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12961"}),`
[#12967]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12967",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12967"}),`
[#12975]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12975",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12975"}),`
[#12997]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/12997",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/12997"}),`
[#13000]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13000",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13000"}),`
[#13007]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13007",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13007"}),`
[#13011]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13011",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13011"}),`
[#13017]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13017",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13017"}),`
[#13018]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13018",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13018"}),`
[#13026]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13026",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13026"}),`
[#13029]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13029",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13029"}),`
[#13040]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13040",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13040"}),`
[#13041]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13041",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13041"}),`
[#13043]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13043",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13043"}),`
[#13051]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13051",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13051"}),`
[#13055]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13055",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13055"}),`
[#13066]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13066",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13066"}),`
[#13072]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13072",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13072"}),`
[#13082]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13082",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13082"}),`
[#13084]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13084",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13084"}),`
[#13086]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13086",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13086"}),`
[#13088]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13088",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13088"}),`
[#13093]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13093",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13093"}),`
[#13104]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13104",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13104"}),`
[#13119]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13119",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13119"}),`
[#13120]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13120",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13120"}),`
[#13121]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13121",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13121"}),`
[#13123]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13123",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13123"}),`
[#13124]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13124",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13124"}),`
[#13126]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13126",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13126"}),`
[#13127]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13127",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13127"}),`
[#13128]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13128",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13128"}),`
[#13134]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13134",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13134"}),`
[#13135]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13135",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13135"}),`
[#13137]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13137",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13137"}),`
[#13141]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13141",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13141"}),`
[#13148]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13148",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13148"}),`
[#13150]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13150",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13150"}),`
[#13151]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13151",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13151"}),`
[#13154]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13154",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13154"}),`
[#13156]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13156",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13156"}),`
[#13163]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13163",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13163"}),`
[#13164]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13164",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13164"}),`
[#13167]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13167",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13167"}),`
[#13169]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13169",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13169"}),`
[#13171]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13171",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13171"}),`
[#13173]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13173",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13173"}),`
[#13181]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13181",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13181"}),`
[#13184]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13184",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13184"}),`
[#13190]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13190",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13190"}),`
[#13193]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13193",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13193"}),`
[#13194]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13194",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13194"}),`
[#13204]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13204",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13204"}),`
[#13214]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13214",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13214"}),`
[#13215]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13215",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13215"}),`
[#13218]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13218",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13218"}),`
[#13221]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13221",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13221"}),`
[#13222]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13222",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13222"}),`
[#13225]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13225",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13225"}),`
[#13229]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13229",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13229"}),`
[#13230]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13230",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13230"}),`
[#13231]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13231",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13231"}),`
[#13232]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13232",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13232"}),`
[#13236]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13236",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13236"}),`
[#13240]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13240",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13240"}),`
[#13244]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13244",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13244"}),`
[#13246]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13246",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13246"}),`
[#13253]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13253",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13253"}),`
[#13264]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13264",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13264"}),`
[#13266]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13266",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13266"}),`
[#13272]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13272",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13272"}),`
[#13275]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13275",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13275"}),`
[#13281]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13281",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13281"}),`
[#13282]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13282",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13282"}),`
[#13283]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13283",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13283"}),`
[#13285]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13285",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13285"}),`
[#13287]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13287",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13287"}),`
[#13288]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13288",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13288"}),`
[#13289]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13289",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13289"}),`
[#13290]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13290",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13290"}),`
[#13291]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13291",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13291"}),`
[#13292]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13292",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13292"}),`
[#13294]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13294",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13294"}),`
[#13295]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13295",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13295"}),`
[#13297]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13297",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13297"}),`
[#13301]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13301",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13301"}),`
[#13303]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13303",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13303"}),`
[#13304]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13304",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13304"}),`
[#13308]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13308",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13308"}),`
[#13310]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13310",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13310"}),`
[#13313]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13313",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13313"}),`
[#13314]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13314",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13314"}),`
[#13317]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13317",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13317"}),`
[#13321]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13321",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13321"}),`
[#13326]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13326",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13326"}),`
[#13333]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13333",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13333"}),`
[#13335]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13335",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13335"}),`
[#13339]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13339",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13339"}),`
[#13349]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13349",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13349"}),`
[#13352]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13352",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13352"}),`
[#13353]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13353",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13353"}),`
[#13354]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13354",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13354"}),`
[#13356]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13356",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13356"}),`
[#13364]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13364",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13364"}),`
[#13365]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13365",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13365"}),`
[#13367]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13367",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13367"}),`
[#13370]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13370",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13370"}),`
[#13375]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13375",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13375"}),`
[#13376]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13376",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13376"}),`
[#13379]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13379",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13379"}),`
[#13380]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13380",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13380"}),`
[#13387]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13387",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13387"}),`
[#13392]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13392",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13392"}),`
[#13394]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13394",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13394"}),`
[#13395]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13395",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13395"}),`
[#13401]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13401",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13401"}),`
[#13404]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13404",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13404"}),`
[#13406]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13406",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13406"}),`
[#13415]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13415",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13415"}),`
[#13423]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13423",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13423"}),`
[#13425]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13425",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13425"}),`
[#13429]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13429",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13429"}),`
[#13431]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13431",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13431"}),`
[#13432]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13432",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13432"}),`
[#13447]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13447",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13447"}),`
[#13459]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13459",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13459"}),`
[#13464]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13464",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13464"}),`
[#13465]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13465",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13465"}),`
[#13471]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13471",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13471"}),`
[#13475]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13475",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13475"}),`
[#13476]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13476",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13476"}),`
[#13477]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13477",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13477"}),`
[#13478]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13478",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13478"}),`
[#13499]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13499",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13499"}),`
[#13511]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13511",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13511"}),`
[#13512]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13512",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13512"}),`
[#13515]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13515",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13515"}),`
[#13518]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13518",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13518"}),`
[#13527]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13527",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13527"}),`
[#13528]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13528",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13528"}),`
[#13536]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13536",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13536"}),`
[@BioSehnsucht]: `,(0,r.jsx)(t.a,{href:"https://github.com/BioSehnsucht",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/BioSehnsucht"}),`
[@DanNixon]: `,(0,r.jsx)(t.a,{href:"https://github.com/DanNixon",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/DanNixon"}),`
[@FezVrasta]: `,(0,r.jsx)(t.a,{href:"https://github.com/FezVrasta",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/FezVrasta"}),`
[@JensTimmerman]: `,(0,r.jsx)(t.a,{href:"https://github.com/JensTimmerman",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/JensTimmerman"}),`
[@Juggels]: `,(0,r.jsx)(t.a,{href:"https://github.com/Juggels",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Juggels"}),`
[@Kane610]: `,(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Kane610"}),`
[@MartinHjelmare]: `,(0,r.jsx)(t.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/MartinHjelmare"}),`
[@OttoWinter]: `,(0,r.jsx)(t.a,{href:"https://github.com/OttoWinter",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/OttoWinter"}),`
[@PH89]: `,(0,r.jsx)(t.a,{href:"https://github.com/PH89",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/PH89"}),`
[@PhilRW]: `,(0,r.jsx)(t.a,{href:"https://github.com/PhilRW",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/PhilRW"}),`
[@Qxlkdr]: `,(0,r.jsx)(t.a,{href:"https://github.com/Qxlkdr",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Qxlkdr"}),`
[@ThomasSvedberg]: `,(0,r.jsx)(t.a,{href:"https://github.com/ThomasSvedberg",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ThomasSvedberg"}),`
[@Zepheus]: `,(0,r.jsx)(t.a,{href:"https://github.com/Zepheus",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Zepheus"}),`
[@a-andre]: `,(0,r.jsx)(t.a,{href:"https://github.com/a-andre",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/a-andre"}),`
[@a-wolter]: `,(0,r.jsx)(t.a,{href:"https://github.com/a-wolter",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/a-wolter"}),`
[@amelchio]: `,(0,r.jsx)(t.a,{href:"https://github.com/amelchio",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/amelchio"}),`
[@andreipop2005]: `,(0,r.jsx)(t.a,{href:"https://github.com/andreipop2005",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/andreipop2005"}),`
[@andrey-git]: `,(0,r.jsx)(t.a,{href:"https://github.com/andrey-git",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/andrey-git"}),`
[@armills]: `,(0,r.jsx)(t.a,{href:"https://github.com/armills",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/armills"}),`
[@balloob]: `,(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/balloob"}),`
[@bdurrer]: `,(0,r.jsx)(t.a,{href:"https://github.com/bdurrer",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bdurrer"}),`
[@c727]: `,(0,r.jsx)(t.a,{href:"https://github.com/c727",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/c727"}),`
[@cburgess]: `,(0,r.jsx)(t.a,{href:"https://github.com/cburgess",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cburgess"}),`
[@cdce8p]: `,(0,r.jsx)(t.a,{href:"https://github.com/cdce8p",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cdce8p"}),`
[@cgtobi]: `,(0,r.jsx)(t.a,{href:"https://github.com/cgtobi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cgtobi"}),`
[@kraddatz]: `,(0,r.jsx)(t.a,{href:"https://github.com/kraddatz",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kraddatz"}),`
[@clementhk]: `,(0,r.jsx)(t.a,{href:"https://github.com/clementhk",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/clementhk"}),`
[@danielhiversen]: `,(0,r.jsx)(t.a,{href:"https://github.com/danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/danielhiversen"}),`
[@danielperna84]: `,(0,r.jsx)(t.a,{href:"https://github.com/danielperna84",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/danielperna84"}),`
[@dgomes]: `,(0,r.jsx)(t.a,{href:"https://github.com/dgomes",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dgomes"}),`
[@diminishedprime]: `,(0,r.jsx)(t.a,{href:"https://github.com/diminishedprime",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/diminishedprime"}),`
[@dramamoose]: `,(0,r.jsx)(t.a,{href:"https://github.com/dramamoose",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dramamoose"}),`
[@engrbm87]: `,(0,r.jsx)(t.a,{href:"https://github.com/engrbm87",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/engrbm87"}),`
[@fabaff]: `,(0,r.jsx)(t.a,{href:"https://github.com/fabaff",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/fabaff"}),`
[@gerard33]: `,(0,r.jsx)(t.a,{href:"https://github.com/gerard33",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/gerard33"}),`
[@hthiery]: `,(0,r.jsx)(t.a,{href:"https://github.com/hthiery",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/hthiery"}),`
[@igorbernstein2]: `,(0,r.jsx)(t.a,{href:"https://github.com/igorbernstein2",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/igorbernstein2"}),`
[@ih8gates]: `,(0,r.jsx)(t.a,{href:"https://github.com/ih8gates",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ih8gates"}),`
[@jcconnell]: `,(0,r.jsx)(t.a,{href:"https://github.com/jcconnell",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jcconnell"}),`
[@jeradM]: `,(0,r.jsx)(t.a,{href:"https://github.com/jeradM",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jeradM"}),`
[@jeroenterheerdt]: `,(0,r.jsx)(t.a,{href:"https://github.com/jeroenterheerdt",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jeroenterheerdt"}),`
[@jesserockz]: `,(0,r.jsx)(t.a,{href:"https://github.com/jesserockz",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jesserockz"}),`
[@karlkar]: `,(0,r.jsx)(t.a,{href:"https://github.com/karlkar",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/karlkar"}),`
[@kellerza]: `,(0,r.jsx)(t.a,{href:"https://github.com/kellerza",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kellerza"}),`
[@kuzin2006]: `,(0,r.jsx)(t.a,{href:"https://github.com/kuzin2006",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kuzin2006"}),`
[@maddox]: `,(0,r.jsx)(t.a,{href:"https://github.com/maddox",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/maddox"}),`
[@markperdue]: `,(0,r.jsx)(t.a,{href:"https://github.com/markperdue",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/markperdue"}),`
[@maxclaey]: `,(0,r.jsx)(t.a,{href:"https://github.com/maxclaey",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/maxclaey"}),`
[@maxlaverse]: `,(0,r.jsx)(t.a,{href:"https://github.com/maxlaverse",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/maxlaverse"}),`
[@molobrakos]: `,(0,r.jsx)(t.a,{href:"https://github.com/molobrakos",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/molobrakos"}),`
[@mxworm]: `,(0,r.jsx)(t.a,{href:"https://github.com/mxworm",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mxworm"}),`
[@nielstron]: `,(0,r.jsx)(t.a,{href:"https://github.com/nielstron",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/nielstron"}),`
[@perosb]: `,(0,r.jsx)(t.a,{href:"https://github.com/perosb",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/perosb"}),`
[@pvizeli]: `,(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pvizeli"}),`
[@reefab]: `,(0,r.jsx)(t.a,{href:"https://github.com/reefab",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/reefab"}),`
[@ryanm101]: `,(0,r.jsx)(t.a,{href:"https://github.com/ryanm101",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ryanm101"}),`
[@rytilahti]: `,(0,r.jsx)(t.a,{href:"https://github.com/rytilahti",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rytilahti"}),`
[@scop]: `,(0,r.jsx)(t.a,{href:"https://github.com/scop",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/scop"}),`
[@sjvc]: `,(0,r.jsx)(t.a,{href:"https://github.com/sjvc",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/sjvc"}),`
[@smurfix]: `,(0,r.jsx)(t.a,{href:"https://github.com/smurfix",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/smurfix"}),`
[@syssi]: `,(0,r.jsx)(t.a,{href:"https://github.com/syssi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/syssi"}),`
[@teharris1]: `,(0,r.jsx)(t.a,{href:"https://github.com/teharris1",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/teharris1"}),`
[@the-glu]: `,(0,r.jsx)(t.a,{href:"https://github.com/the-glu",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/the-glu"}),`
[@thrawnarn]: `,(0,r.jsx)(t.a,{href:"https://github.com/thrawnarn",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/thrawnarn"}),`
[@timmo001]: `,(0,r.jsx)(t.a,{href:"https://github.com/timmo001",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/timmo001"}),`
[@turbokongen]: `,(0,r.jsx)(t.a,{href:"https://github.com/turbokongen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/turbokongen"}),`
[@uchagani]: `,(0,r.jsx)(t.a,{href:"https://github.com/uchagani",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/uchagani"}),`
[@vandenberghev]: `,(0,r.jsx)(t.a,{href:"https://github.com/vandenberghev",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/vandenberghev"}),`
[alarm_control_panel.ifttt docs]: /integrations/alarm_control_panel.ifttt/
[binary_sensor.bmw_connected_drive docs]: /integrations/bmw_connected_drive
[binary_sensor.deconz docs]: /integrations/deconz#binary-sensor
[binary_sensor.mysensors docs]: /integrations/binary_sensor.mysensors/
[binary_sensor.trend docs]: /integrations/trend
[binary_sensor.workday docs]: /integrations/workday
[bmw_connected_drive docs]: /integrations/bmw_connected_drive/
[calendar.caldav docs]: /integrations/caldav
[calendar.google docs]: /integrations/calendar.google/
[calendar.todoist docs]: /integrations/todoist
[camera.onvif docs]: /integrations/onvif
[camera.xeoma docs]: /integrations/xeoma
[climate.ecobee docs]: /integrations/ecobee
[climate.eq3btsmart docs]: /integrations/eq3btsmart
[climate.sensibo docs]: /integrations/sensibo
[cloud docs]: /integrations/cloud/
[cover.group docs]: /integrations/cover.group/
[cover.template docs]: /integrations/cover.template/
[deconz docs]: /integrations/deconz/
[device_tracker docs]: /integrations/device_tracker/
[doorbird docs]: /integrations/doorbird/
[downloader docs]: /integrations/downloader/
[ecobee docs]: /integrations/ecobee/
[fan.xiaomi_miio docs]: /integrations/fan.xiaomi_miio/
[fan.zha docs]: /integrations/zha
[hassio docs]: /integrations/hassio/
[history docs]: /integrations/history/
[homekit docs]: /integrations/homekit/
[homematic docs]: /integrations/homematic/
[homematicip_cloud docs]: /integrations/homematicip_cloud/
[http docs]: /integrations/http/
[hue docs]: /integrations/hue/
[image_processing.opencv docs]: /integrations/opencv
[light docs]: /integrations/light/
[light.deconz docs]: /integrations/deconz#light
[light.flux_led docs]: /integrations/flux_led
[light.hue docs]: /integrations/hue
[light.hyperion docs]: /integrations/hyperion
[light.iglo docs]: /integrations/iglo
[light.limitlessled docs]: /integrations/limitlessled
[light.mysensors docs]: /integrations/light.mysensors/
[light.mystrom docs]: /integrations/mystrom#light
[light.xiaomi_miio docs]: /integrations/light.xiaomi_miio/
[light.zha docs]: /integrations/zha
[lock docs]: /integrations/lock/
[lock.bmw_connected_drive docs]: /integrations/bmw_connected_drive
[lock.homematic docs]: /integrations/homematic
[lock.mqtt docs]: /integrations/lock.mqtt/
[logbook docs]: /integrations/logbook/
[media_extractor docs]: /integrations/media_extractor/
[media_player.bluesound docs]: /integrations/bluesound
[media_player.cast docs]: /integrations/cast
[media_player.channels docs]: /integrations/channels
[media_player.kodi docs]: /integrations/kodi
[@NovapaX]: `,(0,r.jsx)(t.a,{href:"https://github.com/NovapaX",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/NovapaX"}),`
[media_player.mediaroom docs]: /integrations/mediaroom
[media_player.mpchc docs]: /integrations/mpchc
[media_player.philips_js docs]: /integrations/philips_js
[media_player.plex docs]: /integrations/plex#media-player
[media_player.songpal docs]: /integrations/songpal
[media_player.sonos docs]: /integrations/sonos
[media_player.spotify docs]: /integrations/spotify
[mqtt docs]: /integrations/mqtt/
[mysensors docs]: /integrations/mysensors/
[nest docs]: /integrations/nest/
[notify docs]: /integrations/notify/
[remote.xiaomi_miio docs]: /integrations/remote.xiaomi_miio/
[scene.deconz docs]: /integrations/deconz#scene
[sensor.bmw_connected_drive docs]: /integrations/bmw_connected_drive
[sensor.crimereports docs]: /integrations/crimereports
[sensor.darksky docs]: /integrations/darksky
[sensor.deconz docs]: /integrations/deconz#sensor
[sensor.deutsche_bahn docs]: /integrations/deutsche_bahn
[sensor.eddystone_temperature docs]: /integrations/eddystone_temperature
[sensor.filter docs]: /integrations/filter
[sensor.foobot docs]: /integrations/foobot
[sensor.glances docs]: /integrations/glances
[sensor.homematic docs]: /integrations/homematic
[sensor.homematicip_cloud docs]: /integrations/homematicip_cloud/
[sensor.lacrosse docs]: /integrations/lacrosse
[sensor.mqtt docs]: /integrations/sensor.mqtt/
[sensor.mysensors docs]: /integrations/sensor.mysensors/
[sensor.plex docs]: /integrations/plex#sensor
[sensor.smappee docs]: /integrations/sma#sensorsppee/
[sensor.spotcrime docs]: /integrations/spotcrime
[sensor.sql docs]: /integrations/sql
[sensor.syncthru docs]: /integrations/syncthru
[sensor.systemmonitor docs]: /integrations/systemmonitor
[sensor.template docs]: /integrations/template
[sensor.tibber docs]: /integrations/tibber#sensor
[sensor.trafikverket_weatherstation docs]: /integrations/trafikverket_weatherstation
[sensor.vasttrafik docs]: /integrations/vasttrafik
[sensor.wunderground docs]: /integrations/wunderground
[sensor.xiaomi_miio docs]: /integrations/sensor.xiaomi_miio/
[spc docs]: /integrations/spc/
[switch.doorbird docs]: /integrations/doorbird#switch
[switch.edimax docs]: /integrations/edimax
[switch.mqtt docs]: /integrations/switch.mqtt/
[switch.vesync docs]: /integrations/vesync#switches
[switch.xiaomi_miio docs]: /integrations/switch.xiaomi_miio/
[switch.zha docs]: /integrations/zha
[telegram_bot docs]: /integrations/telegram_bot/
[upcloud docs]: /integrations/upcloud/
[vacuum.xiaomi_miio docs]: /integrations/vacuum.xiaomi_miio/
[weather.darksky docs]: /integrations/weather.darksky/
[websocket_api docs]: /integrations/websocket_api/
[zeroconf docs]: /integrations/zeroconf/
[zha docs]: /integrations/zha/
[zwave docs]: /integrations/zwave/
[#13574]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13574",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13574"}),`
[#13587]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13587",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13587"}),`
[#13617]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/13617",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/13617"}),`
[@MartinHjelmare]: `,(0,r.jsx)(t.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/MartinHjelmare"}),`
[@armills]: `,(0,r.jsx)(t.a,{href:"https://github.com/armills",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/armills"}),`
[@cdce8p]: `,(0,r.jsx)(t.a,{href:"https://github.com/cdce8p",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cdce8p"}),`
[homekit docs]: /integrations/homekit/
[light.mqtt_json docs]: /integrations/light.mqtt
[sensor.mysensors docs]: /integrations/sensor.mysensors/`]}),`
`]})]})}function n(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:t}={...o.R(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}n.__RSPRESS_PAGE_META={},n.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2018-03-30-release-66.md"]={toc:[{id:"新平台",text:"新平台",depth:2},{id:"0661-版本---4-月-1-日",text:"0.66.1 版本 - 4 月 1 日",depth:2},{id:"如果您需要帮助",text:"如果您需要帮助……",depth:2},{id:"报告问题",text:"报告问题",depth:2},{id:"向后不兼容的变更",text:"向后不兼容的变更",depth:2},{id:"所有变更",text:"所有变更",depth:2}],title:"0.66：VeSync 开关、HomematicIP 和群组窗帘。",headingTitle:"0.66：VeSync 开关、HomematicIP 和群组窗帘。",frontmatter:{title:"0.66：VeSync 开关、HomematicIP 和群组窗帘。",description:"精彩的 0.66 版本已经发布！大量修复、改进与喜悦。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"精彩的 0.66 版本已经发布！大量修复、改进与喜悦。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},s.d(t,{},{default:n})}}]);