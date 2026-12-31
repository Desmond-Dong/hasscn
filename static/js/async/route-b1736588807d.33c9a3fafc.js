"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4r5"],{PZ2(e,t,r){r.N(t);var s=r.r("X1"),o=r.r("l");function n(e){let t={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...o.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(t.h1,{id:"home-assistant-core-20239-完整更新日志",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-core-20239-完整更新日志",children:"#"}),"Home Assistant Core 2023.9 完整更新日志"]}),`
`,(0,s.jsx)(t.p,{children:"以下是 Home Assistant Core 2023.9 版本中包含的所有更改。"}),`
`,(0,s.jsxs)(t.p,{children:[`如需更易读的摘要格式，请参阅：
`,(0,s.jsx)(t.a,{href:"/home-assistant/blog/2023-09-06-release-20239/index.html",children:"本版本的发布说明博客"}),"。"]}),`
`,(0,s.jsxs)(t.h2,{id:"beta-修复",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#beta-修复",children:"#"}),"Beta 修复"]}),`
`,(0,s.jsxs)(t.ul,{children:[`
`,(0,s.jsx)(t.li,{children:"更新 Mill 库，改进错误处理（[@Danielhiversen] - [#99296]）（[mill docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Aussie Broadband 中的服务验证（[@Bre77] - [#99077]）（[aussie_broadband docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"Opower MFA 修复（[@tronikos] - [#99317]）（[opower docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"为 homeassistant_yellow 添加文档 URL（[@emontnemery] - [#99336]）（[homeassistant_yellow docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"升级 ZHA 依赖（[@puddly] - [#99341]）（[zha docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 pysnooz 更新至 0.8.6（[@AustinBrunkhorst] - [#99368]）（[snooz docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"改进模板传感器配置流程验证（[@emontnemery] - [#99373]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 orjson 回退至 3.9.2（[@bdraco] - [#99374]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"为 homeassistant_sky_connect 添加文档 URL（[@emontnemery] - [#99377]）（[homeassistant_sky_connect docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:'回退"Sonos 添加 yaml 配置问题"（[@gjohansson-ST] - [#99379]）（[sonos docs]）（beta 修复）'}),`
`,(0,s.jsx)(t.li,{children:"为热水器离开模式属性添加实体组件翻译（[@piitaya] - [#99394]）（[water_heater docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将前端更新至 20230831.0（[@bramkragten] - [#99405]）（[frontend docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"在连接信息响应中添加远程别名（[@ludeeus] - [#99410]）（[cloud docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"在连接无线电之前初始化 ZHA 设备数据库（[@puddly] - [#98082]）（[zha docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"当使用 multi-PAN 固件直接访问无线电时创建 ZHA 修复（[@puddly] - [#98275]）（[zha docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"处理 Nextcloud 的后期审查意见（[@mib1185] - [#99226]）（[nextcloud docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"显著降低过滤事件触发器的开销（[@bdraco] - [#99376]）（[homeassistant docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 AEMET-OpenData 更新至 v0.4.4（[@Noltari] - [#99418]）（[aemet docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"为离开模式状态翻译使用通用键（[@piitaya] - [#99425]）（[water_heater docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 asynsleepiq 库更新至 1.3.7（[@kbickar] - [#99431]）（[sleepiq docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复模板辅助元素字符串（[@emontnemery] - [#99456]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将前端更新至 20230901.0（[@bramkragten] - [#99464]）（[frontend docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"在 Prometheus 集成中处理时间戳传感器（[@rcloran] - [#98001]）（[prometheus docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 Tibber 库更新至 0.28.2（[@Danielhiversen] - [#99115]）（[tibber docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"从 DHCP 检查 Reolink 摄像头的新 IP（[@starkillerOG] - [#99381]）（[reolink docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 zwave_js 修复流程中的设备名称（[@raman325] - [#99414]）（[zwave_js docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"记录导致记录器关闭的意外异常（[@emontnemery] - [#99445]）（[recorder docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Renson 传感器翻译错误（[@jimmyd-be] - [#99461]）（[renson docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Workday 中的默认语言（[@gjohansson-ST] - [#99463]）（[workday docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 aiotractive 更新至 0.5.6（[@oandrew] - [#99477]）（[tractive docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 zeroconf 升级至 0.91.1（[@bdraco] - [#99490]）（[zeroconf docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"为模板实体扩展脚本部分（[@allenporter] - [#96175]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 AVM Fritz!Smarthome 标记为金牌集成（[@mib1185] - [#97086]）（[fritzbox docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"在 Prometheus 启动时枚举可用状态（[@rcloran] - [#97993]）（[prometheus docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"不在窗帘组中设置 assumed_state（[@emontnemery] - [#99391]）（[group docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"不在风扇组中设置 assumed_state（[@emontnemery] - [#99399]）（[group docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 SOMA API 中的电池读数（[@ratsept] - [#99403]）（[soma docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 recollect_waste 月度时间边界问题（[@mikeodr] - [#99429]）（[recollect_waste docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将状态无效的实体状态设置为 unknown（[@emontnemery] - [#99452]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"在模板辅助元素预览中验证状态（[@emontnemery] - [#99455]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 _async_get_flow_handler 中的模块检查（[@bdraco] - [#99509]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 aiohomekit 升级至 3.0.2（[@bdraco] - [#99514]）（[homekit_controller docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 bleak 升级至 0.21.0（[@bdraco] - [#99520]）（[bluetooth docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:'Modbus 开关，允许恢复"unknown"（[@janiversen] - [#99533]）（[modbus docs]）（beta 修复）'}),`
`,(0,s.jsx)(t.li,{children:"将 bleak-retry-connector 升级至 3.1.2（[@bdraco] - [#99540]）（[bluetooth docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 bluetooth-data-tools 更新至 1.11.0（[@Jc2k] - [#99485]）（[esphome docs]）（[bluetooth docs]）（[led_ble docs]）（[ld2410_ble docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复从错误位置加载 filesize 协调器的问题（[@gjohansson-ST] - [#99547]）（[filesize docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 aiounifi 升级至 v60（[@Kane610] - [#99548]）（[unifi docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"升级 ZHA 依赖（[@puddly] - [#99561]）（[zha docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"对 WS 命令 render_template 进行小幅清理（[@emontnemery] - [#99562]）（[websocket_api docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 pyenphase 升级至 1.9.1（[@joostlek] - [#99574]）（[enphase_envoy docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"从 Logi Circle 中移除不需要的 name 属性（[@joostlek] - [#99604]）（[logi_circle docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:'回退"弃用计时器启动的可选时长参数"（[@emontnemery] - [#99613]）（[timer docs]）（beta 修复）'}),`
`,(0,s.jsx)(t.li,{children:"将前端更新至 20230904.0（[@bramkragten] - [#99636]）（[frontend docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 gardena_bluetooth 升级至 1.4.0（[@elupus] - [#99530]）（[gardena_bluetooth docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 aioesphomeapi 升级至 16.0.4（[@bdraco] - [#99541]）（[esphome docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"对 TemplateEnvironment 进行小幅清理（[@emontnemery] - [#99571]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复模板辅助元素二进制传感器中未剥离无设备类的问题（[@gjohansson-ST] - [#99640]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 SQL 中缺失唯一 ID 的问题（[@gjohansson-ST] - [#99641]）（[sql docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 aioairzone 更新至 v0.6.8（[@Noltari] - [#99644]）（[airzone docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Matter 通用开关的长按事件（[@itpeters] - [#99645]）（[matter docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复移动应用调度器性能（[@bdraco] - [#99647]）（[mobile_app docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 zwave-js-server-python 升级至 0.51.1（[@raman325] - [#99652]）（[zwave_js docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将前端更新至 20230905.0（[@bramkragten] - [#99677]）（[frontend docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"允许为模板渲染指定自定义日志函数（[@emontnemery] - [#99572]）（[websocket_api docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"在模板预览中包含模板监听器信息（[@emontnemery] - [#99669]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 ZHA 启动时创建非唯一 ID 实体的问题（[@puddly] - [#99679]）（[zha docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 reolink_aio 升级至 0.7.9（[@starkillerOG] - [#99680]）（[reolink docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 zamg 升级至 0.3.0（[@killer0071234] - [#99685]）（[zamg docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 aiounifi 升级至 v61（[@Kane610] - [#99686]）（[unifi docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 aioesphomeapi 升级至 16.0.5（[@bdraco] - [#99698]）（[esphome docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复燃气费用传感器的单位转换（[@emontnemery] - [#99708]）（[energy docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将前端更新至 20230906.0（[@bramkragten] - [#99715]）（[frontend docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Reolink 不支持 onvif 的问题（[@starkillerOG] - [#99714]）（[reolink docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将模板渲染错误发送到模板辅助元素预览（[@emontnemery] - [#99716]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"不允许在模板二进制传感器选项中更改设备类（[@emontnemery] - [#99720]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修正模板辅助元素预览中的状态属性（[@emontnemery] - [#99722]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修正分组辅助元素预览中的状态属性（[@emontnemery] - [#99723]）（[group docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将前端更新至 20230906.1（[@bramkragten] - [#99733]）（[frontend docs]）（beta 修复）"}),`
`]}),`
`,(0,s.jsxs)(t.h2,{id:"所有更改",children:[(0,s.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有更改",children:"#"}),"所有更改"]}),`
`,(0,s.jsxs)(t.ul,{children:[`
`,(0,s.jsx)(t.li,{children:"将版本号提升至 2023.9.0dev0（[@frenck] - [#97265]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 Schlage 集成（[@dknowles2] - [#93777]）（[schlage docs]）（新集成）"}),`
`,(0,s.jsx)(t.li,{children:"将 async_client_device_info_fn 移至 entity.py（[@dougiteixeira] - [#97270]）（[unifi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 AirNow 报告站作为传感器（[@asymworks] - [#97273]）（[airnow docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Dynalite YAML 导入添加 breaks_in_ha_version（[@gjohansson-ST] - [#97359]）（[dynalite docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Netatmo 添加 yaml 弃用问题（[@gjohansson-ST] - [#97360]）（[netatmo docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Plum Lightpad yaml 配置弃用问题（[@gjohansson-ST] - [#97362]）（[plum_lightpad docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Sure Petcare yaml 配置弃用问题（[@gjohansson-ST] - [#97363]）（[surepetcare docs]）"}),`
`,(0,s.jsx)(t.li,{children:"弃用 Freebox YAML（[@joostlek] - [#97345]）（[freebox docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Sonos 添加 yaml 配置问题（[@gjohansson-ST] - [#97365]）（[sonos docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Home Connect yaml 配置弃用问题（[@gjohansson-ST] - [#97361]）（[home_connect docs]）"}),`
`,(0,s.jsx)(t.li,{children:"避免在没有任何变化时触发更新协调器回调（[@bdraco] - [#97268]）"}),`
`,(0,s.jsx)(t.li,{children:"在 rainmachine 协调器中禁用 always_update（[@bdraco] - [#97410]）（[rainmachine docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 steamist 协调器中禁用 always_update（[@bdraco] - [#97411]）（[steamist docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 flux_led 协调器中禁用 always_update（[@bdraco] - [#97412]）（[flux_led docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 nut 协调器中禁用 always_update（[@bdraco] - [#97413]）（[nut docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 emonitor 协调器中禁用 always_update（[@bdraco] - [#97414]）（[emonitor docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 lookin 协调器中禁用 always_update（[@bdraco] - [#97415]）（[lookin docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 powerwall 协调器中禁用 always_update（[@bdraco] - [#97416]）（[powerwall docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 cert_expiry 协调器中禁用 always_update（[@bdraco] - [#97417]）（[cert_expiry docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 filesize 协调器中禁用 always_update（[@bdraco] - [#97418]）（[filesize docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 esphome 仪表盘协调器中禁用 always_update（[@bdraco] - [#97419]）（[esphome docs]）"}),`
`,(0,s.jsx)(t.li,{children:"meteo_france 添加 yaml 配置移除问题（[@gjohansson-ST] - [#97428]）（[meteo_france docs]）"}),`
`,(0,s.jsx)(t.li,{children:"OctoPrint 添加 yaml 配置移除问题（[@gjohansson-ST] - [#97431]）（[octoprint docs]）"}),`
`,(0,s.jsx)(t.li,{children:"MELCloud 添加 yaml 配置移除问题（[@gjohansson-ST] - [#97430]）（[melcloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"LiteJet 添加 yaml 配置移除问题（[@gjohansson-ST] - [#97429]）（[litejet docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 oncue 协调器中禁用 always_update（[@bdraco] - [#97434]）（[oncue docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 enphase_envoy 协调器中禁用 always_update（[@bdraco] - [#97425]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 yale_smart_alarm 协调器中禁用 always_update（[@gjohansson-ST] - [#97426]）（[yale_smart_alarm docs]）"}),`
`,(0,s.jsx)(t.li,{children:"对 ambient station 进行小幅清理（[@bdraco] - [#97421]）（[ambient_station docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 nexia 协调器中禁用 always_update（[@bdraco] - [#97436]）（[nexia docs]）"}),`
`,(0,s.jsx)(t.li,{children:"GDACS 添加 yaml 配置问题（[@gjohansson-ST] - [#97424]）（[gdacs docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Schlage 添加电池传感器（[@dknowles2] - [#97369]）（[schlage docs]）（新平台）"}),`
`,(0,s.jsx)(t.li,{children:"bmw_connected_drive：将 WASHING_FLUID 添加到正确的二进制传感器属性（[@rikroe] - [#97448]）（[bmw_connected_drive docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 PEGELONLINE 添加更多传感器（[@mib1185] - [#97295]）（[pegel_online docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 EZVIZ SwitchEntity 添加实体描述（[@RenierM26] - [#95672]）（[ezviz docs]）（破坏性更改）"}),`
`,(0,s.jsx)(t.li,{children:"为湿度传感器添加设备和状态类（[@mbo18] - [#97331]）（[meteo_france docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 AccuWeather 添加实体翻译（[@bieniu] - [#95940]）（[accuweather docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 aiopvpc 更新至 4.2.2（[@cdce8p] - [#97482]）（[pvpc_hourly_pricing docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pydantic 更新至 1.10.12（[@cdce8p] - [#97479]）"}),`
`,(0,s.jsx)(t.li,{children:"将 ToD 的 IoT 类别更改为 calculated（[@jpbede] - [#97422]）（[tod docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Moon 的 IoT 类别更改为 calculated（[@joostlek] - [#97405]）（[moon docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Moon 添加实体翻译（[@joostlek] - [#97404]）（[moon docs]）"}),`
`,(0,s.jsx)(t.li,{children:"重构已弃用的 RESULT_TYPE_*（[@GrumpyMeow] - [#97367]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 PassiveBluetoothDataProcessor 中的拼写错误（[@bdraco] - [#97508]）（[bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 bthome 未记住设备为休眠设备的问题（[@bdraco] - [#97517]）（[bthome docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 xiaomi_ble 未记住设备为休眠设备的问题（[@bdraco] - [#97518]）（[xiaomi_ble docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在蓝牙更新协调器中使用内部导入以避免未来的循环导入（[@bdraco] - [#97506]）（[bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"合并蓝牙更新协调器订阅以减少代码重复（[@bdraco] - [#97503]）（[bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将我自己从 scrape 代码所有者中移除（[@epenet] - [#97524]）（[scrape docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Renault 测试中未使用的变量（[@epenet] - [#97529]）（[renault docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将我自己从 rest 代码所有者中移除（[@epenet] - [#97528]）（[rest docs]）"}),`
`,(0,s.jsx)(t.li,{children:"使用其 json 加载器加载 homekit_controller 测试数据（[@bdraco] - [#97534]）（[homekit_controller docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将我自己从 const 和 util 代码所有者中移除（[@epenet] - [#97527]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pydiscovergy 更新至 2.0.3（[@cdce8p] - [#97509]）（[discovergy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 python-typing-update 更新至 0.6.0（[@cdce8p] - [#97531]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pyschlage 升级至 2023.7.0（[@dknowles2] - [#97366]）（[schlage docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复在存储中保存子类化 datetime 对象的问题（[@bdraco] - [#97502]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Nibe 添加频率传感器（[@janmolemans] - [#89072]）（[nibe_heatpump docs]）"}),`
`,(0,s.jsx)(t.li,{children:"清理蓝牙处理器协调器（[@bdraco] - [#97546]）（[bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Starlink 添加到 .strict-typing（[@boswelja] - [#97598]）"}),`
`,(0,s.jsx)(t.li,{children:"在首次协调器刷新之前不设置 hass 数据（[@mib1185] - [#97343]）（[volvooncall docs]）（[hassio docs]）（[juicenet docs]）（[syncthru docs]）（[fritz docs]）（[mill docs]）（[pi_hole docs]）（[nextcloud docs]）（[dexcom docs]）（[devolo_home_network docs]）（[loqed docs]）（[landisgyr_heat_meter docs]）（[nextdns docs]）"}),`
`,(0,s.jsx)(t.li,{children:"目标温度也使用 write_registers（[@brunoenten] - [#97475]）（[modbus docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 aiohttp 代码的 DeprecationWarnings（[@cdce8p] - [#97621]）（[netatmo docs]）（[bond docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 async_timeout 的 DeprecationWarnings（[@cdce8p] - [#97622]）（[media_player docs]）（[webostv docs]）（[upb docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 httpx 的 DeprecationWarning（[@cdce8p] - [#97625]）（[rest docs]）"}),`
`,(0,s.jsx)(t.li,{children:"替换已弃用的 aiohttp_unused_port fixture（[@cdce8p] - [#97626]）（[image_processing docs]）（[http docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 pylint 的 DeprecationWarnings（[@cdce8p] - [#97627]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 abode 的 DeprecationWarnings（[@cdce8p] - [#97620]）（[abode docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 ssl 的 DeprecationWarnings（[@cdce8p] - [#97623]）（[webostv docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 deluge 的 DeprecationWarning（[@cdce8p] - [#97624]）（[deluge docs]）"}),`
`,(0,s.jsx)(t.li,{children:"用 importlib.metadata 替换已弃用的 pkg_resources（[@cdce8p] - [#97628]）"}),`
`,(0,s.jsx)(t.li,{children:'回退"OctoPrint 添加 yaml 配置移除问题"（[@gjohansson-ST] - [#97674]）（[octoprint docs]）'}),`
`,(0,s.jsx)(t.li,{children:"为 Electric Kiwi 添加免费电力时段选择器（[@mikey0000] - [#97515]）（[electric_kiwi docs]）（新平台）"}),`
`,(0,s.jsxs)(t.li,{children:["使用镜像通过 pre-commit 运行 ",(0,s.jsx)(t.code,{children:"black"}),"（[@cdce8p] - [#95605]）"]}),`
`,(0,s.jsx)(t.li,{children:"将 pymodbus 升级至 v3.4.1。（[@janiversen] - [#97612]）（[modbus docs]）"}),`
`,(0,s.jsx)(t.li,{children:"重构已弃用的 UNITS（[@GrumpyMeow] - [#97368]）（[homekit_controller docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 python-opensky 升级至 0.2.0（[@joostlek] - [#97687]）（[opensky docs]）"}),`
`,(0,s.jsx)(t.li,{children:"允许在选择选择器中对选项进行排序（[@piitaya] - [#97680]）"}),`
`,(0,s.jsx)(t.li,{children:"处理代码注释/整理（[@mikey0000] - [#97716]）（[electric_kiwi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 yalex_ble 测试的 RuntimeWarning（[@cdce8p] - [#97732]）（[yalexs_ble docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 schema 的 hassfest 检查（[@bdraco] - [#97713]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 zha 测试的 RuntimeWarnings（[@cdce8p] - [#97733]）（[zha docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 airvisual 的 RuntimeWarning（[@cdce8p] - [#97739]）（[airvisual docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 OUI 添加到 tplink 诊断（[@bdraco] - [#97646]）（[tplink docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加在集成不再提供时移除 Litter-Robot 的功能（[@natekspencer] - [#97702]）（[litterrobot docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 mqtt 测试的 DeprecationWarnings（[@cdce8p] - [#97734]）（[mqtt docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Roborock 添加电池传感器（[@Lash-L] - [#97715]）（[roborock docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 command_line 测试的 RuntimeWarnings（[@cdce8p] - [#97731]）（[command_line docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复核心测试的 RuntimeWarnings（[@cdce8p] - [#97730]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 jinja2 的 DeprecationWarnings（[@cdce8p] - [#97728]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 http 测试的 DeprecationWarnings（[@cdce8p] - [#97737]）（[http docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 recorder 的 DeprecationWarnings（[@cdce8p] - [#97738]）（[recorder docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 packaging 作为默认依赖（[@cdce8p] - [#97712]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 mailbox 的 PytestCollectionWarning（[@cdce8p] - [#97740]）（[mailbox docs]）"}),`
`,(0,s.jsx)(t.li,{children:"从 OpenSky 中移除未使用的翻译键（[@joostlek] - [#97699]）（[opensky docs]）"}),`
`,(0,s.jsx)(t.li,{children:"拆分 Axis 集成中的长字符串（[@Kane610] - [#97254]）（[axis docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为检查配置 API 添加 is_admin 检查（[@frenck] - [#97788]）（[config docs]）"}),`
`,(0,s.jsx)(t.li,{children:"modbus：统一使用 pb 而非 pymodbus 作为名称。（[@janiversen] - [#97780]）（[modbus docs]）"}),`
`,(0,s.jsx)(t.li,{children:"更新 strings.json 以修正语法。（[@JasonCook599] - [#97790]）（[mqtt docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 telegram_bot 翻译中的拼写错误（[@jbouwh] - [#97793]）（[telegram_bot docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 pymodbus 中 Flexit 的 mypy 错误（[@janiversen] - [#97799]）（[flexit docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Subaru 集成添加设备追踪器（[@G-Two] - [#79492]）（[subaru docs]）（新平台）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Melcloud 导入问题（[@gjohansson-ST] - [#97673]）（[melcloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Duotecno 添加灯光平台（[@Cereal2nd] - [#97582]）（[duotecno docs]）（新平台）"}),`
`,(0,s.jsx)(t.li,{children:"将 starlink-grpc-tools 更新至 1.1.2（[@boswelja] - [#97824]）（[starlink docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将未测试的 Starlink 组件添加到 .coveragerc（[@boswelja] - [#97825]）"}),`
`,(0,s.jsx)(t.li,{children:"为 UniFi 按钮平台添加重启设备（[@Kane610] - [#97642]）（[unifi docs]）（新平台）"}),`
`,(0,s.jsx)(t.li,{children:"改进 CalDav 的代码质量（[@lindhe] - [#97570]）（[caldav docs]）"}),`
`,(0,s.jsx)(t.li,{children:"重构 alexa 模块以避免循环依赖（[@jbouwh] - [#97618]）（[alexa docs]）"}),`
`,(0,s.jsx)(t.li,{children:"实现 Elmax 窗帘平台（[@albertogeniola] - [#79409]）（[elmax docs]）（新平台）"}),`
`,(0,s.jsx)(t.li,{children:"将 bluetooth-data-tools 升级至 1.7.0（[@bdraco] - [#97821]）（[esphome docs]）（[bluetooth docs]）（[led_ble docs]）（[ld2410_ble docs]）"}),`
`,(0,s.jsx)(t.li,{children:"BMW：从云端按钮中移除已弃用的刷新（[@rikroe] - [#97864]）（[bmw_connected_drive docs]）（破坏性更改）"}),`
`,(0,s.jsx)(t.li,{children:"使用新的 Mill API（[@Danielhiversen] - [#97497]）（[mill docs]）（破坏性更改）"}),`
`,(0,s.jsx)(t.li,{children:"更改 discovergy 集成类型（[@jpbede] - [#97391]）（[discovergy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Trafikverket Train 迁移到 SensorEntityDescriptions（[@gjohansson-ST] - [#97318]）（[trafikverket_train docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 xiaomi-ble 添加电动牙刷支持（[@Ernst79] - [#97276]）（[xiaomi_ble docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为翻译键使用常量，并将 latency time 重命名为 latency（[@elmurato] - [#97866]）（[minecraft_server docs]）"}),`
`,(0,s.jsx)(t.li,{children:"从 Hive 中移除早已弃用的服务 boost_heating（[@gjohansson-ST] - [#97444]）（[hive docs]）（破坏性更改）"}),`
`,(0,s.jsx)(t.li,{children:"为 Mill 本地集成使用 PRECISION_TENTHS（[@LaStrada] - [#97874]）（[mill docs]）"}),`
`,(0,s.jsx)(t.li,{children:"重构 enphase_envoy 以使用 pyenphase 库（[@bdraco] - [#97862]）（[enphase_envoy docs]）（破坏性更改）"}),`
`,(0,s.jsx)(t.li,{children:"为 Enphase Envoy 添加实体翻译（[@joostlek] - [#97876]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pyschlage 升级至 2023.8.0（[@dknowles2] - [#97875]）（[schlage docs]）"}),`
`,(0,s.jsx)(t.li,{children:"缓存 envoy 认证令牌，以确保在云端离线时集成仍可工作（[@bdraco] - [#97872]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Schlage：将电池传感器的 state_class 设置为 measurement（[@dknowles2] - [#97879]）（[schlage docs]）"}),`
`,(0,s.jsx)(t.li,{children:"处理 Modbus 的显式 NaN 值（[@joanwa] - [#90800]）（[modbus docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Modbus 浮点数的 Float 'nan' 替换为 None（[@String-656] - [#93832]）（[modbus docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Trafikverket Train 传感器和属性迁移为新传感器（[@gjohansson-ST] - [#71432]）（[trafikverket_train docs]）（破坏性更改）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Trafikverket Train 发车状态（[@gjohansson-ST] - [#97917]）（[trafikverket_train docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Trafivkerket Train 协调器异常（[@gjohansson-ST] - [#97919]）（[trafikverket_train docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Velbus 代码清理（[@Cereal2nd] - [#97584]）（[velbus docs]）"}),`
`,(0,s.jsx)(t.li,{children:"完成 OpenSky 的测试覆盖（[@joostlek] - [#97863]）（[opensky docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pytrafikverket 升级至 0.3.4（[@gjohansson-ST] - [#97921]）（[trafikverket_weatherstation docs]）（[trafikverket_train docs]）（[trafikverket_ferry docs]）"}),`
`,(0,s.jsx)(t.li,{children:"主动刷新 enphase envoy 令牌以应对云服务停机（[@bdraco] - [#97880]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pytrafikverket 升级至 0.3.5（[@gjohansson-ST] - [#97923]）（[trafikverket_weatherstation docs]）（[trafikverket_train docs]）（[trafikverket_ferry docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pyenphase 升级至 0.11.0（[@bdraco] - [#97926]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pyschlage 升级至 2023.8.1（[@dknowles2] - [#97927]）（[schlage docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 orjson 更新至 3.9.3（[@cdce8p] - [#97930]）"}),`
`,(0,s.jsx)(t.li,{children:"移除 DWD 代码所有者（[@joostlek] - [#97938]）（[dwd_weather_warnings docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 whirlpool 测试冻结时间以避免失败（[@jbouwh] - [#97935]）（[whirlpool docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 enphase_envoy 型号/部件号数据（[@bdraco] - [#97942]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 web 服务器响应添加默认标头（[@frenck] - [#97784]）（[http docs]）（破坏性更改）"}),`
`,(0,s.jsx)(t.li,{children:"通过优化处理程序获取来降低启动配置条目流程的开销（[@bdraco] - [#97883]）"}),`
`,(0,s.jsx)(t.li,{children:"在启动时恢复被动蓝牙实体数据（[@bdraco] - [#97462]）（[bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复使用 update_before_add 的天气实体（[@gjohansson-ST] - [#97950]）（[weather docs]）"}),`
`,(0,s.jsx)(t.li,{children:"当 Reolink 与不兼容的全局 ssl 证书一起使用时添加修复问题（[@starkillerOG] - [#91597]）（[reolink docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 devolo_plc_api 升级至 1.4.0（[@Shutgun] - [#97951]）（[devolo_home_network docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pyoverkiz 升级至 1.10.1（[@iMicknl] - [#97916]）（[overkiz docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 alexa 测试的 RuntimeWarning（[@cdce8p] - [#97956]）（[alexa docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Neato 添加 yaml 配置移除问题（[@gjohansson-ST] - [#97447]）（[neato docs]）"}),`
`,(0,s.jsx)(t.li,{children:"更新 enphase_envoy 代码所有者（[@cgarwood] - [#97947]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加获取天气预报的服务（[@emontnemery] - [#97078]）（[weather docs]）"}),`
`,(0,s.jsx)(t.li,{children:"现代化 met.no 天气（[@emontnemery] - [#97952]）（[met docs]）"}),`
`,(0,s.jsx)(t.li,{children:"现代化 SMHI 天气（[@gjohansson-ST] - [#97275]）（[smhi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"重构 Trafikverket Train 以改进配置流程（[@gjohansson-ST] - [#97929]）（[trafikverket_train docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Schlage：基于日志消息设置锁的 changed by 属性（[@dknowles2] - [#97469]）（[schlage docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复移动应用设备追踪器中的文档字符串（[@joostlek] - [#97963]）（[mobile_app docs]）"}),`
`,(0,s.jsx)(t.li,{children:"当设备在范围内或处于休眠状态时，在启动时恢复 bthome 状态（[@bdraco] - [#97949]）（[bthome docs]）"}),`
`,(0,s.jsx)(t.li,{children:"改进 airthings ble（[@LaStrada] - [#97905]）（[airthings_ble docs]）"}),`
`,(0,s.jsx)(t.li,{children:"当设备在范围内或处于休眠状态时，在启动时恢复 xiaomi_ble 状态（[@bdraco] - [#97979]）（[xiaomi_ble docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Alexa 类型标注第 1 部分（[@jbouwh] - [#97909]）（[alexa docs]）"}),`
`,(0,s.jsx)(t.li,{children:"当网关设备变为可用时恢复 govee_ble 状态（[@bdraco] - [#97984]）（[govee_ble docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在启动时恢复休眠的 oralb 设备状态（[@bdraco] - [#97983]）（[oralb docs]）"}),`
`,(0,s.jsx)(t.li,{children:"当设备变为可用时恢复 qingping 状态（[@bdraco] - [#97980]）（[qingping docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 yalexs 升级至 1.5.2（[@bdraco] - [#97991]）（[august docs]）"}),`
`,(0,s.jsx)(t.li,{children:"优化 august 时序，为 Yale Doorman 支持做准备（[@bdraco] - [#97940]）（[august docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Alexa 类型标注第 2 部分（[@jbouwh] - [#97911]）（[alexa docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 august 添加 Yale Doorman 支持（[@bdraco] - [#97997]）（[august docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 KNX 钥匙串验证和存储移至辅助模块（[@farmio] - [#97931]）（[knx docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Alexa 类型标注第 3 部分（处理程序）（[@jbouwh] - [#97912]）（[alexa docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 enphase 令牌使用全局常量（[@joostlek] - [#98002]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加唤醒词集成（[@synesthesiam] - [#96380]）（[assist_pipeline docs]）（[wyoming docs]）（[wake docs]）（新集成）"}),`
`,(0,s.jsx)(t.li,{children:"为 Enphase Encharge 电池添加初始传感器（[@cgarwood] - [#97946]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"清理 enphase_envoy 传感器继承（[@bdraco] - [#98012]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 prometheus-client 更新至 0.17.1（[@rcloran] - [#97998]）（[prometheus docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在引导过程中设置购物清单（[@frenck] - [#97974]）（[shopping_list docs]）（[onboarding docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加用于正有功瞬时功率的 edl21 传感器（[@StephanU] - [#94736]）（[edl21 docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为云 API 添加 is_admin 检查（[@frenck] - [#97804]）（[cloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Alexa 类型标注第 4 部分（capabilities）（[@jbouwh] - [#97915]）（[alexa docs]）"}),`
`,(0,s.jsx)(t.li,{children:"改进 OTBR 恢复出厂设置（[@emontnemery] - [#98017]）（[otbr docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Alexa 类型标注第 5 部分（smart_home）（[@jbouwh] - [#97918]）（[alexa docs]）"}),`
`,(0,s.jsx)(t.li,{children:"现代化 ecobee 天气（[@emontnemery] - [#98023]）（[ecobee docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为场景/脚本/自动化 API 添加 is_admin 检查（[@frenck] - [#98025]）（[config docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 prometheus 添加 requires_auth 参数（[@gtjadsonsantos] - [#92964]）（[prometheus docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 check_config 权限使用 require_admin 装饰器（[@frenck] - [#98028]）（[config docs]）"}),`
`,(0,s.jsx)(t.li,{children:"现代化 met_eireann 天气（[@emontnemery] - [#98030]）（[met_eireann docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 neato 添加解除警报按钮（[@maxcanna] - [#97572]）（[neato docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Alexa 类型标注第 6 部分（state_report）（[@jbouwh] - [#97920]）（[alexa docs]）（[cloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 plugwise 升级到 v0.31.9（[@CoMPaTech] - [#97203]）（[plugwise docs]）（重大变更）"}),`
`,(0,s.jsx)(t.li,{children:"modbus：移除未使用的常量并达到 100% 覆盖率。（[@janiversen] - [#97779]）（[modbus docs]）"}),`
`,(0,s.jsxs)(t.li,{children:["为 Shelly 3EM 添加 ",(0,s.jsx)(t.code,{children:"neutral current"})," 传感器（[@bieniu] - [#97981]）（[shelly docs]）"]}),`
`,(0,s.jsx)(t.li,{children:"Alexa 严格类型提示（[@jbouwh] - [#97485]）（[alexa docs]）（[cloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将所有已使用的 modbus 常量移至 Stiebel（[@joostlek] - [#98044]）（[stiebel_eltron docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将一些曾用于 Flexit 和 Stiebel 的常量加回来（[@joostlek] - [#98042]）（[stiebel_eltron docs]）（[flexit docs]）"}),`
`,(0,s.jsx)(t.li,{children:"让 modbus 的更改触发完整的 CI 运行（[@emontnemery] - [#98055]）"}),`
`,(0,s.jsx)(t.li,{children:'在 LIFX 服务描述中为 "human-readable" 添加连字符（[@reedy] - [#98058]）（[lifx docs]）'}),`
`,(0,s.jsxs)(t.li,{children:["添加 WeatherEntity.",(0,s.jsx)(t.strong,{children:"post_init"}),"（[@emontnemery] - [#98034]）（[weather docs]）"]}),`
`,(0,s.jsx)(t.li,{children:"修复 Reolink SSL 问题描述中的地址拼写错误（[@reedy] - [#98060]）（[reolink docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Sensibo 添加状态属性翻译和可用模式（[@gjohansson-ST] - [#85234]）（[sensibo docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 imap_email_content 弃用问题描述中重复的单词（[@reedy] - [#98051]）（[imap_email_content docs]）"}),`
`,(0,s.jsx)(t.li,{children:"更早地修补 dt_util.utcnow（[@emontnemery] - [#98050]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Scrape 添加 DeviceInfo（[@gjohansson-ST] - [#97399]）（[scrape docs]）"}),`
`,(0,s.jsx)(t.li,{children:'在灯服务描述中为 "human-readable" 添加连字符（[@reedy] - [#98057]）（[light docs]）'}),`
`,(0,s.jsx)(t.li,{children:"为 Enphase 集成添加 Encharge 二进制传感器（[@cgarwood] - [#98039]）（[enphase_envoy docs]）（新平台）"}),`
`,(0,s.jsx)(t.li,{children:"更新 silabs_multiprotocol_hardware 更改信道选项流程描述（[@reedy] - [#98047]）（[homeassistant_hardware docs]）"}),`
`,(0,s.jsx)(t.li,{children:"移除 accuweather 中令人困惑的注释（[@emontnemery] - [#98063]）（[accuweather docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Neato 添加实体翻译（[@joostlek] - [#98067]）（[neato docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pyenphase 升级到 1.1.1（[@cgarwood] - [#98065]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"允许 MQTT 空调初始温度使用浮点数（[@jbouwh] - [#97995]）（[mqtt docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pyenphase 升级到 1.1.3（[@bdraco] - [#98074]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Ambient station 添加实体翻译（[@joostlek] - [#98075]）（[ambient_station docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 Envoy enpower 传感器（[@cgarwood] - [#98086]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pyenphase 升级到 1.3.0（[@bdraco] - [#98090]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"zha：修复 strings.json 中的双空格（[@reedy] - [#98097]）（[zha docs]）"}),`
`,(0,s.jsx)(t.li,{children:"重构 enphase_envoy 以使用共享基类（[@bdraco] - [#98088]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"使用 math.isfinite 代替显式检查 nan 和 inf（[@emontnemery] - [#98103]）（[sensor docs]）（[generic_thermostat docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Schlage 添加开关平台（[@dknowles2] - [#98004]）（[schlage docs]）（新平台）"}),`
`,(0,s.jsx)(t.li,{children:"修复 mock_integration 和 mock_platform 测试辅助工具（[@emontnemery] - [#98109]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Trafikverket Train 添加车次筛选功能（[@gjohansson-ST] - [#86343]）（[trafikverket_train docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 EAFM 迁移到 has entity name（[@joostlek] - [#98121]）（[eafm docs]）"}),`
`,(0,s.jsx)(t.li,{children:"UniFi WLAN 可用性受 WLAN 启用状态影响（[@Kane610] - [#98020]）（[unifi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Roborock 添加非高峰时段功率控制（[@Lash-L] - [#97307]）（[roborock docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 zwave-js-server-python 升级到 0.50.1（[@raman325] - [#94760]）（[zwave_js docs]）"}),`
`,(0,s.jsx)(t.li,{children:"更新 zwave_js 实体命名逻辑（[@raman325] - [#98140]）（[zwave_js docs]）（重大变更）"}),`
`,(0,s.jsx)(t.li,{children:"将 dbus-fast 升级到 1.91.2（[@bdraco] - [#98105]）（[bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 orjson 更新到 3.9.4（[@cdce8p] - [#98108]）"}),`
`,(0,s.jsx)(t.li,{children:"为 frontier_silicon 媒体播放器实体添加 unique_id（[@wlcrs] - [#97955]）（[frontier_silicon docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Rova 常量移至单独文件（[@joostlek] - [#97566]）（[rova docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 alexa 的残留测试（[@jbouwh] - [#98128]）（[alexa docs]）"}),`
`,(0,s.jsx)(t.li,{children:"使用 ManualTriggerEntity 重构 Rest 二进制传感器（[@gjohansson-ST] - [#97400]）（[rest docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 cert expiry 添加设备（[@joostlek] - [#98152]）（[cert_expiry docs]）"}),`
`,(0,s.jsx)(t.li,{children:"处理 #97955 的后续评论（[@wlcrs] - [#98165]）（[frontier_silicon docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Ruff：isort 不再根据尾随逗号拆分导入（[@frenck] - [#98162]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 Home Assistant Green（[@agners] - [#98171]）（[version docs]）"}),`
`,(0,s.jsx)(t.li,{children:"实现 opensky 数据更新协调器（[@joostlek] - [#97925]）（[opensky docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 opensky 的 ruff 检查（[@joostlek] - [#98176]）（[opensky docs]）"}),`
`,(0,s.jsx)(t.li,{children:"仅在请求 return_response 时处理 shell 命令输出（[@RoboMagus] - [#97777]）（[shell_command docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 asuswrt 测试（[@emontnemery] - [#98182]）（[asuswrt docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 config 测试（[@emontnemery] - [#98184]）（[config docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 conversation 测试（[@emontnemery] - [#98185]）（[conversation docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 device_tracker 测试（[@emontnemery] - [#98188]）（[device_tracker docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 fibaro 测试（[@emontnemery] - [#98189]）（[fibaro docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 freebox 测试（[@emontnemery] - [#98190]）（[freebox docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 google_assistant 测试（[@emontnemery] - [#98191]）（[google_assistant docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 google_generative_ai_conversation 测试（[@emontnemery] - [#98192]）（[google_generative_ai_conversation docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 homekit 测试（[@emontnemery] - [#98193]）（[homekit docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 integration 测试（[@emontnemery] - [#98196]）（[integration docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 kraken 测试（[@emontnemery] - [#98197]）（[kraken docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 matter 测试（[@emontnemery] - [#98198]）（[matter docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 mazda 测试（[@emontnemery] - [#98199]）（[mazda docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 mikrotik 测试（[@emontnemery] - [#98200]）（[mikrotik docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 motioneye 测试（[@emontnemery] - [#98201]）（[motioneye docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 mqtt 测试（[@emontnemery] - [#98202]）（[mqtt docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 openai_conversation 测试（[@emontnemery] - [#98203]）（[openai_conversation docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 plex 测试（[@emontnemery] - [#98204]）（[plex docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 ps4 测试（[@emontnemery] - [#98205]）（[ps4 docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 threshold 测试（[@emontnemery] - [#98208]）（[threshold docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 switch_as_x 测试（[@emontnemery] - [#98210]）（[switch_as_x docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 unifi 测试（[@emontnemery] - [#98211]）（[unifi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 utility_meter 测试（[@emontnemery] - [#98212]）（[utility_meter docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 unifi PDU 插座添加功率统计（[@Cisien] - [#98081]）（[unifi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 derivative 测试（[@emontnemery] - [#98186]）（[derivative docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 device_automation 测试（[@emontnemery] - [#98187]）（[device_automation docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 homekit_controller 测试（[@emontnemery] - [#98194]）（[homekit_controller docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 ruckus_unleashed 测试（[@emontnemery] - [#98206]）（[ruckus_unleashed docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 smartthings 测试（[@emontnemery] - [#98207]）（[smartthings docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 bond 测试（[@emontnemery] - [#98183]）（[bond docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 hue 测试（[@emontnemery] - [#98195]）（[hue docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 zwave_js 测试（[@emontnemery] - [#98213]）（[zwave_js docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 helpers 测试（[@emontnemery] - [#98214]）"}),`
`,(0,s.jsx)(t.li,{children:"调整会创建设备的 device_registry 测试（[@emontnemery] - [#98215]）"}),`
`,(0,s.jsx)(t.li,{children:"将 WAQI 迁移到 aiowaqi 库（[@joostlek] - [#98000]）（[waqi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"使用 ManualTriggerEntity 重构 Rest 传感器（[@gjohansson-ST] - [#97396]）（[rest docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 EZVIZ 添加实体翻译（[@joostlek] - [#98123]）（[ezviz docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Enphase 干接点二进制传感器的状态更新（[@cgarwood] - [#98225]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复问题注册表发送不必要的更新事件（[@frenck] - [#98230]）"}),`
`,(0,s.jsx)(t.li,{children:"为 ESPHome 蓝牙扫描器添加缺失的发射功率（[@bdraco] - [#98175]）（[esphome docs]）（[bluetooth docs]）（[led_ble docs]）（[ld2410_ble docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 DeviceInfo 从实体移至设备注册表（[@emontnemery] - [#98149]）"}),`
`,(0,s.jsx)(t.li,{children:"配置条目不存在时不允许创建设备（[@emontnemery] - [#98157]）"}),`
`,(0,s.jsx)(t.li,{children:"将 DirecTV 迁移到 has entity name（[@joostlek] - [#98159]）（[directv docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Doorbird 迁移到 has entity name（[@joostlek] - [#98161]）（[doorbird docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 DWD 添加设备（[@joostlek] - [#98120]）（[dwd_weather_warnings docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 CI mypy 问题（[@gjohansson-ST] - [#98241]）（[opensky docs]）（[dwd_weather_warnings docs]）"}),`
`,(0,s.jsx)(t.li,{children:"重构 rest 中的 JSON 属性解析（[@epenet] - [#97526]）（[rest docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 DenonAVR 迁移到 has entity name（[@joostlek] - [#98155]）（[denonavr docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 nest 温控器强制执行最小温度范围（[@allenporter] - [#98238]）（[nest docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 mypy 更新到 1.5.0（[@cdce8p] - [#98179]）（[litterrobot docs]）（[bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Keymitt ble 添加实体翻译（[@joostlek] - [#98236]）（[keymitt_ble docs]）"}),`
`,(0,s.jsx)(t.li,{children:"不添加设备信息无效的实体（[@emontnemery] - [#98150]）"}),`
`,(0,s.jsx)(t.li,{children:"将 iZone 迁移到 has entity name（[@joostlek] - [#98234]）（[izone docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Buienradar 添加设备类（[@joostlek] - [#98151]）（[buienradar docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Garages Amsterdam 添加基础实体（[@joostlek] - [#98172]）（[garages_amsterdam docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Wallbox 集成更改开关可用性（[@hesselonline] - [#98111]）（[wallbox docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 types-xmltodict 依赖（[@cdce8p] - [#98268]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 types-psutil 依赖（[@cdce8p] - [#98267]）（[systemmonitor docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Enphase 集成添加开关平台和电网启用开关（[@cgarwood] - [#98261]）（[enphase_envoy docs]）（新平台）"}),`
`,(0,s.jsx)(t.li,{children:"修复 deque 导入（[@cdce8p] - [#98269]）（[stream docs]）"}),`
`,(0,s.jsx)(t.li,{children:"改进 met_eireann 泛型类型标注（[@cdce8p] - [#98278]）（[met_eireann docs]）"}),`
`,(0,s.jsx)(t.li,{children:"改进 wake_word 泛型类型标注（[@cdce8p] - [#98279]）（[wake_word docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 Enphase Encharge 聚合传感器（[@cgarwood] - [#98276]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修正 ESPHome 中非有限数字的检查（[@emontnemery] - [#98102]）（[esphome docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Plugwise 空调：移除 extra_state_attributes 属性（[@bouwew] - [#98153]）（[plugwise docs]）（重大变更）"}),`
`,(0,s.jsx)(t.li,{children:"修复 fanSpeed 问题（[@erwindouna] - [#98293]）（[tado docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 DWD 添加实体翻译（[@joostlek] - [#98254]）（[dwd_weather_warnings docs]）"}),`
`,(0,s.jsx)(t.li,{children:"现代化 ipma 天气（[@emontnemery] - [#98062]）（[ipma docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 UniFi PDU 整体交流插座指标添加功率统计（[@Cisien] - [#98217]）（[unifi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Minecraft Server 数据添加 dataclass（[@elmurato] - [#98297]）（[minecraft_server docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 todoist-api-python 更新到 2.1.1（[@cdce8p] - [#98263]）（[todoist docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Google Assistant SDK：允许 send_text_command 返回响应（[@tronikos] - [#95966]）（[google_assistant_sdk docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 opower 库添加缺失的日志记录（[@tronikos] - [#98325]）（[opower docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Plugwise 空调：为 set_temperature() 添加 HVAC_Mode 处理（[@bouwew] - [#98273]）（[plugwise docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Plugwise 添加 domestic_hot_water_setpoint 数值实体（[@bouwew] - [#98092]）（[plugwise docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 Ezviz 警笛实体（[@RenierM26] - [#93612]）（[ezviz docs]）（新平台）"}),`
`,(0,s.jsx)(t.li,{children:"清理 EZVIZ 数值实体（[@RenierM26] - [#98333]）（[ezviz docs]）"}),`
`,(0,s.jsx)(t.li,{children:"更新 homekit 实体特性常量（[@jbouwh] - [#98337]）（[homekit docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Alexa 测试更新吸尘器实体常量（[@jbouwh] - [#98336]）（[alexa docs]）"}),`
`,(0,s.jsx)(t.li,{children:"更新 google_assistant 实体特性常量（[@jbouwh] - [#98335]）（[google_assistant docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 types-Pillow 依赖（[@cdce8p] - [#98266]）（[generic docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 coverage 更新到 7.3.0（[@cdce8p] - [#98327]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 types-caldav 依赖（[@cdce8p] - [#98265]）（[caldav docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 attrs 更新到 23.1.0（[@cdce8p] - [#97095]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Unifi PDU 设备添加插座开关（[@Cisien] - [#98320]）（[unifi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加对 Bosch 第二代门窗传感器的支持（[@Mr-Ker] - [#98331]）（[bosch_shc docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 zeroconf 升级到 0.75.0（[@bdraco] - [#98360]）（[zeroconf docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 todoist-api-python 降级到 2.0.2，attrs 降级到 22.2.0（[@cdce8p] - [#98354]）（[todoist docs]）"}),`
`,(0,s.jsx)(t.li,{children:"通过将 time.monotonic 直接绑定到 loop.time 来降低事件循环延迟（[@bdraco] - [#98288]）"}),`
`,(0,s.jsx)(t.li,{children:"将 zeroconf 升级到 0.76.0（[@bdraco] - [#98366]）（[zeroconf docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 waze_travel_time 中用 pywaze 替换 WazeRouteCalculator（[@eifinger] - [#98169]）（[waze_travel_time docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 beautifulsoup 更新到 4.12.2（[@cdce8p] - [#98372]）（[scrape docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 async-timeout 更新到 4.0.3（[@cdce8p] - [#98370]）"}),`
`,(0,s.jsx)(t.li,{children:"将 tqdm 更新到 4.66.1（[@cdce8p] - [#98328]）"}),`
`,(0,s.jsx)(t.li,{children:"将 caldav 更新到 1.3.6（[@cdce8p] - [#98371]）（[caldav docs]）"}),`
`,(0,s.jsx)(t.li,{children:"创建 pytest 输出工件 [ci]（[@cdce8p] - [#98106]）"}),`
`,(0,s.jsx)(t.li,{children:"在设置 AVM Fritz!Smarthome 无法连接时抛出 ConfigEntryNotReady（[@mib1185] - [#97985]）（[fritzbox docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 thread 数据集存储中存储首选边界代理 ID（[@emontnemery] - [#98375]）（[thread docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 python-otbr-api 升级到 2.4.0（[@emontnemery] - [#98376]）（[thread docs]）（[otbr docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 types-beautifulsoup4 依赖（[@cdce8p] - [#98377]）（[scrape docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Aseko 添加实体翻译（[@joostlek] - [#98117]）（[aseko_pool_live docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 justnimbus 添加实体翻译（[@joostlek] - [#98235]）（[justnimbus docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Aurora 添加实体翻译（[@joostlek] - [#98079]）（[aurora docs]）"}),`
`,(0,s.jsx)(t.li,{children:"改进 rainbird 错误处理（[@allenporter] - [#98239]）"}),`
`,(0,s.jsx)(t.li,{children:"导入 OTBR 数据集时设置首选路由器（[@emontnemery] - [#98379]）（[otbr docs]）"}),`
`,(0,s.jsx)(t.li,{children:"移除 Verisure 默认锁代码（[@gjohansson-ST] - [#94676]）（[verisure docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 todoist-api-python 更新到 2.1.2（[@cdce8p] - [#98383]）（[todoist docs]）"}),`
`,(0,s.jsx)(t.li,{children:"使用 @require_admin 装饰器（[@edenhaus] - [#98061]）（[api docs]）（[media_source docs]）（[zwave_js docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为每个 thread 数据集存储首选边界代理 ID（[@emontnemery] - [#98384]）（[thread docs]）"}),`
`,(0,s.jsx)(t.li,{children:"重命名一些命名不正确的 assist_pipeline 测试（[@emontnemery] - [#98389]）（[assist_pipeline docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 attrs 更新到 23.1.0（[@cdce8p] - [#98385]）"}),`
`,(0,s.jsx)(t.li,{children:"改进 picotts（[@MartinHjelmare] - [#98391]）（[picotts docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 thread 路由器发现中包含边界代理 ID（[@emontnemery] - [#98378]）（[thread docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 August 添加实体翻译（[@joostlek] - [#98077]）（[august docs]）"}),`
`,(0,s.jsx)(t.li,{children:"启用 Alexa 解锁指令（[@marcheologo] - [#97127]）（[alexa docs]）"}),`
`,(0,s.jsx)(t.li,{children:"确保头信息中间件也能处理错误（[@frenck] - [#98397]）（[http docs]）"}),`
`,(0,s.jsx)(t.li,{children:"避免 arcam 连接丢失时泄露回溯信息（[@elupus] - [#98277]）（[arcam_fmj docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 aioairzone 更新到 v0.6.6（[@Noltari] - [#98399]）（[airzone docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Goodwe 添加实体翻译（[@joostlek] - [#98224]）（[goodwe docs]）"}),`
`,(0,s.jsx)(t.li,{children:"ipma：从代码所有者中移除 abmantis（[@abmantis] - [#98304]）"}),`
`,(0,s.jsx)(t.li,{children:"将 python-otbr-api 升级到 2.5.0（[@emontnemery] - [#98403]）（[thread docs]）（[otbr docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 zeroconf 升级到 0.78.0（[@bdraco] - [#98405]）（[zeroconf docs]）"}),`
`,(0,s.jsx)(t.li,{children:"当电表最后一次发送数据时为 Discovergy 添加传感器（[@jpbede] - [#97223]）（[discovergy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 hunterdouglas powerview 添加实体翻译（[@joostlek] - [#98232]）（[hunterdouglas_powerview docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Enphase 集成添加选择平台（[@cgarwood] - [#98368]）（[enphase_envoy docs]）（新平台）"}),`
`,(0,s.jsx)(t.li,{children:"全新安装时忽略 smartthings 存储（[@balloob] - [#98418]）（[smartthings docs]）"}),`
`,(0,s.jsx)(t.li,{children:"简化 otbr async_setup_entry 中的错误处理（[@emontnemery] - [#98395]）（[otbr docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 WS otbr/info 的响应中包含边界代理 ID（[@emontnemery] - [#98394]）（[otbr docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整 thread 路由器发现的类型标注（[@emontnemery] - [#98439]）（[thread docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 WS otbr/info 的响应中包含扩展地址（[@emontnemery] - [#98440]）（[otbr docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 async_timeout 替换为 asyncio.timeout A-B（[@bdraco] - [#98415]）"}),`
`,(0,s.jsx)(t.li,{children:"为组件加载器添加设置函数（[@emontnemery] - [#98148]）"}),`
`,(0,s.jsx)(t.li,{children:"使用 ManualTriggerEntity 重构 Rest 开关（[@gjohansson-ST] - [#97403]）（[rest docs]）"}),`
`,(0,s.jsx)(t.li,{children:"让图片上传的 MIME 类型与前端匹配（[@frenck] - [#98411]）（[image_upload docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 buienradar 天气实体中禁用轮询（[@emontnemery] - [#98443]）（[buienradar docs]）"}),`
`,(0,s.jsx)(t.li,{children:"使用 asyncio.timeout [i-n]（[@cdce8p] - [#98450]）"}),`
`,(0,s.jsx)(t.li,{children:"使用 asyncio.timeout [s-z]（[@cdce8p] - [#98452]）"}),`
`,(0,s.jsx)(t.li,{children:"更新 Enphase 干接点继电器的 DeviceInfo 和名称（[@cgarwood] - [#98429]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"使用 asyncio.timeout [b-e]（[@cdce8p] - [#98448]）"}),`
`,(0,s.jsx)(t.li,{children:"使用 asyncio.timeout [core]（[@cdce8p] - [#98447]）"}),`
`,(0,s.jsx)(t.li,{children:"使用 asyncio.timeout [f-h]（[@cdce8p] - [#98449]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 AiohttpClientMockResponse.release（[@emontnemery] - [#98458]）"}),`
`,(0,s.jsx)(t.li,{children:"当设备变为可用时恢复 sensorpush 状态（[@bdraco] - [#98420]）（[sensorpush docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Reolink 100% 测试覆盖率（[@starkillerOG] - [#94763]）（[reolink docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 WeatherEntity 中设置 _attr_condition（[@emontnemery] - [#98459]）（[weather docs]）（[smhi docs]）（[buienradar docs]）"}),`
`,(0,s.jsx)(t.li,{children:"使用 asyncio.timeout [o-s]（[@cdce8p] - [#98451]）"}),`
`,(0,s.jsx)(t.li,{children:'在 flux_led 选项流程中将 "percents" 替换为 "percentage"（[@reedy] - [#98059]）（[flux_led docs]）'}),`
`,(0,s.jsx)(t.li,{children:"在添加实体之前更新 buienweather 数据（[@emontnemery] - [#98455]）（[buienradar docs]）"}),`
`,(0,s.jsx)(t.li,{children:"移除 enphase_envoy 中未使用的代码（[@bdraco] - [#98474]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Enphase 集成添加数值平台和电池设定点实体（[@cgarwood] - [#98427]）（[enphase_envoy docs]）（新平台）"}),`
`,(0,s.jsx)(t.li,{children:"对 enphase_envoy 选择平台进行小幅清理（[@bdraco] - [#98476]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"从 enphase_envoy 二进制传感器中移除一些绑定属性（[@bdraco] - [#98477]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"从 enphase_envoy 传感器中移除一些绑定属性（[@bdraco] - [#98479]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"现代化 aemet 天气（[@emontnemery] - [#97969]）（[aemet docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为新的 met_eireann 配置条目创建单一实体（[@emontnemery] - [#98100]）（[met_eireann docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 protobuf 升级到 4.24.0（[@bdraco] - [#98468]）"}),`
`,(0,s.jsx)(t.li,{children:"将 aiolyric 升级到 1.1.0（[@dalinicus] - [#98113]）（[lyric docs]）"}),`
`,(0,s.jsx)(t.li,{children:"改进 MQTT 证书文件的测试恢复（[@jbouwh] - [#98223]）（[mqtt docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Renault 充电剩余时间添加 device_class（[@emmaguy] - [#98393]）（[renault docs]）"}),`
`,(0,s.jsx)(t.li,{children:"更新灯光闪烁描述（[@apbarratt] - [#98252]）（[light docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 doorbird 添加一些类型标注（[@bdraco] - [#98483]）（[doorbird docs]）"}),`
`,(0,s.jsx)(t.li,{children:"跳过写入 pyc 文件 [ci]（[@cdce8p] - [#98423]）"}),`
`,(0,s.jsx)(t.li,{children:"一次性映射 meteo_france 天气状况代码（[@emontnemery] - [#98513]）（[meteo_france docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将更新后的 ecobee 天气预报推送到监听器（[@emontnemery] - [#98511]）（[ecobee docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 zeroconf 升级到 0.80.0（[@bdraco] - [#98416]）（[zeroconf docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 IPMA 中重复配置条目的检查（[@dgomes] - [#98319]）（[ipma docs]）"}),`
`,(0,s.jsx)(t.li,{children:"不允许 hass.config.config_dir 为 None（[@emontnemery] - [#98442]）（[zha docs]）（[verisure docs]）（[cloud docs]）（[system_log docs]）（[homematicip_cloud docs]）（[file docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 PoE 交换机测试（[@mheath] - [#95087]）（[tplink_omada docs]）"}),`
`,(0,s.jsx)(t.li,{children:"一次性映射 ipma 天气状况代码（[@emontnemery] - [#98512]）（[ipma docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 EnOceanSensor 变为 RestoreSensor（[@emontnemery] - [#98527]）（[enocean docs]）"}),`
`,(0,s.jsx)(t.li,{children:"让 ESPHome 深度睡眠测试更健壮（[@bdraco] - [#98535]）（[esphome docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Dexcom 添加基础实体（[@joostlek] - [#98158]）（[dexcom docs]）"}),`
`,(0,s.jsx)(t.li,{children:"记录没有监听器的事件（[@emontnemery] - [#98540]）"}),`
`,(0,s.jsx)(t.li,{children:"让 eufylife_ble 传感器继承 RestoreSensor（[@emontnemery] - [#98528]）（[eufylife_ble docs]）"}),`
`,(0,s.jsx)(t.li,{children:"不为无限套餐创建某些 start.ca 传感器（[@emontnemery] - [#98525]）（[startca docs]）（重大变更）"}),`
`,(0,s.jsx)(t.li,{children:"一次性映射 accuweather 天气状况代码（[@emontnemery] - [#98509]）（[accuweather docs]）"}),`
`,(0,s.jsx)(t.li,{children:"改进 nws 的类型标注（[@emontnemery] - [#98485]）（[nws docs]）"}),`
`,(0,s.jsx)(t.li,{children:"现代化 tomorrowio 天气（[@emontnemery] - [#98466]）（[tomorrowio docs]）"}),`
`,(0,s.jsx)(t.li,{children:"一次性映射 SMHI 天气状况代码（[@emontnemery] - [#98517]）（[smhi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"一次性映射 openweathermap 天气状况代码（[@emontnemery] - [#98516]）（[openweathermap docs]）"}),`
`,(0,s.jsx)(t.li,{children:"一次性映射 metoffice 天气状况代码（[@emontnemery] - [#98515]）（[metoffice docs]）"}),`
`,(0,s.jsx)(t.li,{children:"现代化 environment_canada 天气（[@emontnemery] - [#98502]）（[environment_canada docs]）"}),`
`,(0,s.jsx)(t.li,{children:"一次性映射 meteoclimatic 天气状况代码（[@emontnemery] - [#98514]）（[meteoclimatic docs]）"}),`
`,(0,s.jsx)(t.li,{children:"一次性映射 demo 和 kitchen_sink 天气状况代码（[@emontnemery] - [#98510]）（[demo docs]）（[kitchen_sink docs]）"}),`
`,(0,s.jsx)(t.li,{children:"现代化 buienradar 天气（[@emontnemery] - [#98473]）（[buienradar docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 mypy 更新到 1.5.1（[@cdce8p] - [#98554]）"}),`
`,(0,s.jsx)(t.li,{children:"在 ZHA 中将 IKEA 风扇传感器设为诊断类（[@puddly] - [#97747]）（[zha docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 Met.no 中公开露点（[@slovdahl] - [#98543]）（[norway_air docs]）（[met docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Verisure 配置条目迁移（[@gjohansson-ST] - [#98546]）（[verisure docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 odp-amsterdam 升级到 v5.3.0（[@klaasnicolaas] - [#98555]）（[garages_amsterdam docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 tomorrowio UV 指数添加 state_class（[@dirrgang] - [#98541]）（[tomorrowio docs]）"}),`
`,(0,s.jsx)(t.li,{children:"改进 Tractive 实体的可用性（[@bieniu] - [#97091]）（[tractive docs]）"}),`
`,(0,s.jsx)(t.li,{children:'回滚"修复 Tado 中的 fanSpeed 问题"（[@erwindouna] - [#98506]）（[tado docs]）'}),`
`,(0,s.jsx)(t.li,{children:"将 IPMA 迁移到 has entity name（[@joostlek] - [#98572]）（[ipma docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为事件实体做准备的额外 doorbird 清理（[@bdraco] - [#98542]）（[doorbird docs]）"}),`
`,(0,s.jsx)(t.li,{children:"以调试级别记录 Tractive 事件（[@bieniu] - [#98539]）（[tractive docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 aiohttp 测试 RuntimeWarning（[@cdce8p] - [#98568]）（[buienradar docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 aioesphomeapi 升级到 16.0.1（[@bdraco] - [#98536]）（[esphome docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Prometheus 中的设备跟踪器添加测试（[@rcloran] - [#98054]）（[prometheus docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 renault-api 升级到 0.2.0（[@epenet] - [#98587]）（[renault docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Cert Expiry 迁移到 has entity name（[@joostlek] - [#98160]）（[cert_expiry docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Tado 配置流程添加测试和类型标注（[@erwindouna] - [#98281]）（[tado docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为新的 met.no 配置条目创建单一实体（[@emontnemery] - [#98098]）（[met docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加管道 VAD 事件（[@synesthesiam] - [#98603]）（[assist_pipeline docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 tomorrow.io 集成添加湿度和露点（[@lymanepp] - [#98496]）（[tomorrowio docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加禁用 MQTT 防盗控制器支持特性的选项（[@paravoid] - [#98363]）（[mqtt docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Comelit SimpleHome 的新集成（[@chemelli74] - [#96552]）（[comelit docs]）（新集成）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Flume 检测到漏水传感器（[@tronikos] - [#98560]）（[flume docs]）（重大变更）"}),`
`,(0,s.jsx)(t.li,{children:"将 dbus-fast 升级到 1.91.4（[@bdraco] - [#98600]）（[bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"移除图片上传内容检查中不必要的 startswith（[@frenck] - [#98599]）（[image_upload docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Modbus：在从站中设置 state_class 等。（[@janiversen] - [#98332]）（[modbus docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复数值测试注释中的复制粘贴错误（[@edenhaus] - [#98615]）（[number docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Garage Amsterdam 实体添加设备（[@joostlek] - [#98573]）（[garages_amsterdam docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 MQTT 值模板错误时记录 entity_id 载荷和模板（[@jbouwh] - [#98353]）（[mqtt docs]）"}),`
`,(0,s.jsx)(t.li,{children:"允许控制 nibe 的泵模式（[@elupus] - [#98499]）（[nibe_heatpump docs]）"}),`
`,(0,s.jsx)(t.li,{children:"按设备类型为未命名的更新实体命名（[@edenhaus] - [#98579]）（[rainmachine docs]）（[ezviz docs]）（[litterrobot docs]）（[update docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Yale Smart Living 添加诊断测试（[@gjohansson-ST] - [#98590]）（[yale_smart_alarm docs]）"}),`
`,(0,s.jsx)(t.li,{children:"移除 Yale Smart Living 中的默认代码（[@gjohansson-ST] - [#94675]）（[yale_smart_alarm docs]）"}),`
`,(0,s.jsx)(t.li,{children:"使用 zoneinfo 代替 pytz，并在 ruff 中将 pytz 标记为禁用（[@scop] - [#98613]）（[unifiprotect docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 hatasmota 升级到 0.7.0（[@emontnemery] - [#98636]）（[tasmota docs]）"}),`
`,(0,s.jsx)(t.li,{children:"使 check_config 脚本以只读方式打开 issue_registry（[@emontnemery] - [#98545]）"}),`
`,(0,s.jsx)(t.li,{children:"清理 ManualTriggerSensorEntity（[@gjohansson-ST] - [#98629]）（[rest docs]）（[sql docs]）（[command_line docs]）（[scrape docs]）"}),`
`,(0,s.jsx)(t.li,{children:"清理 integration 传感器（[@dgomes] - [#98552]）（[integration docs]）"}),`
`,(0,s.jsxs)(t.li,{children:["更新国家 ",(0,s.jsx)(t.code,{children:"province"})," 验证（[@arkid15r] - [#84463]）（[workday docs]）"]}),`
`,(0,s.jsx)(t.li,{children:"UniFi 使用站点数据进行重构（[@Kane610] - [#98549]）（[unifi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 rest 调试日志（[@jbouwh] - [#98649]）（[rest docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 aiohttp DeprecationWarning（[@cdce8p] - [#98626]）（[cloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Shelly 实体的命名改为符合 HA 指南（[@bieniu] - [#97533]）（[shelly docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 Starlink 设备追踪器（[@boswelja] - [#91445]）（[starlink docs]）（new-platform）"}),`
`,(0,s.jsxs)(t.li,{children:["添加 Tractive ",(0,s.jsx)(t.code,{children:"sleep"})," 和 ",(0,s.jsx)(t.code,{children:"activity"})," 传感器（[@bieniu] - [#98575]）（[tractive docs]）"]}),`
`,(0,s.jsx)(t.li,{children:"Reolink 添加云台位置传感器（[@starkillerOG] - [#98592]）（[reolink docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 dbus-fast 升级到 1.92.0（[@bdraco] - [#98656]）（[bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 ruff 升级到 0.0.285（[@scop] - [#98647]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Nexia 添加风扇速度数字实体（[@Ongion] - [#98642]）（[nexia docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Enphase 移除 operating（[@cgarwood] - [#98682]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 Climate 中支持 Eco Mode 预设（[@hahn-th] - [#98359]）（[homematicip_cloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Duotecno 代码清理（[@Cereal2nd] - [#98675]）（[duotecno docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 vicare 添加传感器 gas_summary_consumption_heating_lastsevendays（[@andresb5555] - [#95280]）（[vicare docs]）"}),`
`,(0,s.jsx)(t.li,{children:"去重 Tasmota 传感器测试（[@emontnemery] - [#98628]）（[tasmota docs]）"}),`
`,(0,s.jsxs)(t.li,{children:["从 ",(0,s.jsx)(t.strong,{children:"main"}),".py 中移除无用代码（[@emontnemery] - [#98694]）"]}),`
`,(0,s.jsx)(t.li,{children:"Verisure 改进解包（[@niro1987] - [#98696]）（[verisure docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加更多 tasmota 测试（[@emontnemery] - [#98695]）（[tasmota docs]）"}),`
`,(0,s.jsx)(t.li,{children:"重构 doorbird 以避免在内部使用事件（[@bdraco] - [#98585]）（[doorbird docs]）（breaking-change）"}),`
`,(0,s.jsx)(t.li,{children:"过滤部分 pytest 警告（[@cdce8p] - [#98689]）"}),`
`,(0,s.jsx)(t.li,{children:"移除不再使用的 nest 二进制传感器（[@scop] - [#98714]）（[nest docs]）"}),`
`,(0,s.jsxs)(t.li,{children:["将 Workday 的失败处理移至 ",(0,s.jsx)(t.strong,{children:"init"}),"（[@gjohansson-ST] - [#98651]）（[workday docs]）"]}),`
`,(0,s.jsx)(t.li,{children:"忽略 gardena 的 BLE 名称（[@elupus] - [#98126]）（[gardena_bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Accuweather 诊断使用快照断言（[@joostlek] - [#98725]）（[accuweather docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 aioshelly 升级到 6.0.0（[@thecode] - [#98719]）（[shelly docs]）"}),`
`,(0,s.jsx)(t.li,{children:"降低更新 august 活动的开销（[@bdraco] - [#98730]）（[august docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 yalexs 升级到 1.7.0（[@bdraco] - [#98720]）（[august docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 aioqsw 更新到 v0.3.3（[@Noltari] - [#98737]）（[qnap_qsw docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Jellyfin 诊断使用快照断言（[@ctalkington] - [#98732]）（[jellyfin docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Airvisual 诊断使用快照断言（[@joostlek] - [#98728]）（[airvisual docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Forecast solar 诊断使用快照断言（[@joostlek] - [#98723]）（[forecast_solar docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Roku 诊断使用快照断言（[@ctalkington] - [#98731]）（[roku docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 KNX 诊断使用快照断言（[@joostlek] - [#98724]）（[knx docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pyspcwebgw 升级到 0.7.0（[@jschlyter] - [#98593]）（[spc docs]）"}),`
`,(0,s.jsx)(t.li,{children:"清除 Workday 中不必要的 logger（[@gjohansson-ST] - [#98741]）（[workday docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Neato 引入基类（[@joostlek] - [#98071]）（[neato docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加割草机实体（[@mikey0000] - [#93623]）（[lawn_mower docs]）（new-integration）"}),`
`,(0,s.jsx)(t.li,{children:"修复 LiteJet 导入配置问题（[@gjohansson-ST] - [#97679]）（[litejet docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 GDACS 中使用简写属性（[@joostlek] - [#98173]）（[gdacs docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 aioairzone 更新到 v0.6.7（[@Noltari] - [#98744]）（[airzone docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Airnow 诊断使用快照断言（[@joostlek] - [#98727]）（[airnow docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 yalexs 升级到 1.8.0（[@bdraco] - [#98751]）（[august docs]）"}),`
`,(0,s.jsxs)(t.li,{children:["为 Scrape 配置流程添加 ",(0,s.jsx)(t.code,{children:"payload"}),"（[@gjohansson-ST] - [#98412]）（[scrape docs]）"]}),`
`,(0,s.jsx)(t.li,{children:"现代化 template 天气（[@gjohansson-ST] - [#98064]）（[template docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 homekit controller 中将 heatercooler 转速映射为三档风扇速度（[@freedreamer82] - [#98291]）（[homekit_controller docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 ZigStar UZG-01 ZHA zeroconf 自动发现（[@mercenaruss] - [#98657]）（[zha docs]）"}),`
`,(0,s.jsx)(t.li,{children:"ESPHome 唤醒词支持（[@jesserockz] - [#98544]）（[esphome docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 feedreader 中使用存储辅助元素（[@MartinHjelmare] - [#98754]）（[feedreader docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 dbus-fast 升级到 1.93.0（[@bdraco] - [#98758]）（[bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Kraken 添加实体翻译（[@joostlek] - [#98765]）（[kraken docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Scrape 中的默认值（[@gjohansson-ST] - [#98755]）（[scrape docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Python 3.10 支持清理（[@scop] - [#98640]）"}),`
`,(0,s.jsx)(t.li,{children:"更新 aws boto 依赖（[@cdce8p] - [#98619]）（[route53 docs]）（[amazon_polly docs]）（[aws docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Ambient Station 添加快照断言（[@joostlek] - [#98764]）（[ambient_station docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 LG Soundbar 添加设备信息（[@joostlek] - [#98771]）（[lg_soundbar docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 devolo Home Network 添加更新平台（[@Shutgun] - [#86003]）（[devolo_home_network docs]）（new-platform）"}),`
`,(0,s.jsx)(t.li,{children:"在 Logi Circle 中设置电池设备类型（[@joostlek] - [#98774]）（[logi_circle docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Hyperion 添加实体翻译（[@joostlek] - [#98635]）（[hyperion docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Forecast solar 添加早晚衰减（[@joostlek] - [#98721]）（[forecast_solar docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 gardena bluetooth 更新到 1.3.0（[@elupus] - [#98776]）（[gardena_bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加/修改 tomorrow.io 传感器实体图标（[@dirrgang] - [#98648]）（[tomorrowio docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Unifi 为交换平台添加端口转发控制（[@Kane610] - [#98309]）（[unifi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 doorbird 启用严格类型检查（[@bdraco] - [#98778]）（[doorbird docs]）"}),`
`,(0,s.jsx)(t.li,{children:"移除 doorbird 中未使用的代码（[@bdraco] - [#98779]）（[doorbird docs]）"}),`
`,(0,s.jsx)(t.li,{children:"对于 Shelly gen1 设备，仅当推送更新连续失败 5 次时才创建问题（[@bieniu] - [#98747]）（[shelly docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Honeywell Lyric 添加实体翻译（[@joostlek] - [#98775]）（[lyric docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 LG Soundbar 迁移为使用实体名称（[@joostlek] - [#98773]）（[lg_soundbar docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 LastFM 迁移为使用实体名称（[@joostlek] - [#98766]）（[lastfm docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 Garages Amsterdam 集成中使用 VehicleType 枚举（[@klaasnicolaas] - [#98780]）（[garages_amsterdam docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加时，若未设置，则将线程数据集的首选路由器设置为该路由器（[@emontnemery] - [#98639]）（[thread docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 CoordinatorWeatherEntity（[@emontnemery] - [#98777]）（[weather docs]）（[environment_canada docs]）（[met docs]）（[aemet docs]）（[met_eireann docs]）（[tomorrowio docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pyipp 更新到 0.14.4（[@ctalkington] - [#98791]）（[ipp docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Dexcom 添加设备（[@joostlek] - [#98574]）（[dexcom docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Roku 实体要求设备 ID（[@ctalkington] - [#98734]）（[roku docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Bosch SHC 添加实体翻译（[@joostlek] - [#98750]）（[bosch_shc docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Life360 添加设备信息（[@joostlek] - [#98772]）（[life360 docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Airzone cloud 添加快照断言（[@joostlek] - [#98761]）（[airzone_cloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Airvisual Pro 添加快照断言（[@joostlek] - [#98759]）（[airvisual_pro docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 Reolink 变焦/缩小按钮（[@starkillerOG] - [#97638]）（[reolink docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 FOSCAM 添加设备信息（[@joostlek] - [#98167]）（[foscam docs]）"}),`
`,(0,s.jsx)(t.li,{children:"现代化 open_meteo 天气（[@emontnemery] - [#98504]）（[open_meteo docs]）"}),`
`,(0,s.jsx)(t.li,{children:"现代化 nws 天气（[@emontnemery] - [#98748]）（[weather docs]）（[nws docs]）"}),`
`,(0,s.jsx)(t.li,{children:"允许 Supervisor 通过 X-Remote-User 请求头向附加组件发送会话用户（[@baflo] - [#88472]）（[hassio docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 openweathermap 天气迁移到 CoordinatorEntity（[@emontnemery] - [#98799]）（[openweathermap docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为传感器组配置和选项流程添加预览（[@emontnemery] - [#83638]）（[min_max docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Modem callerID 添加实体翻译（[@joostlek] - [#98798]）（[modem_callerid docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加对 Shelly 燃气阀扩展模块的支持（[@bieniu] - [#98705]）（[shelly docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Airly 诊断使用快照断言（[@joostlek] - [#98726]）（[airly docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Logi circle 添加实体翻译（[@joostlek] - [#98797]）（[logi_circle docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 BTHome 添加文本传感器（[@Ernst79] - [#98355]）（[bthome docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Oncue 迁移为使用实体名称（[@joostlek] - [#98812]）（[oncue docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Nexia 添加实体翻译（[@joostlek] - [#98803]）（[nexia docs]）"}),`
`,(0,s.jsx)(t.li,{children:"当 MAC 地址不匹配时中止 Shelly 的设置（[@thecode] - [#98807]）（[shelly docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Roku 添加实体翻译（[@joostlek] - [#96083]）（[roku docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整 hassfest 以要求核心服务提供翻译（[@edenhaus] - [#98814]）"}),`
`,(0,s.jsx)(t.li,{children:"如果设备序列号异常，稍后重试 lifx 设置（[@bdraco] - [#98783]）（[lifx docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 hassio 发现中检测唤醒词服务（[@synesthesiam] - [#98827]）（[wyoming docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 zeroconf 升级到 0.81.0（[@bdraco] - [#98826]）（[zeroconf docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 Reolink AI 检测延迟时间（[@starkillerOG] - [#98398]）（[reolink docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 OpenSky 添加选项流程（[@joostlek] - [#98177]）（[opensky docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 Honeywell 中将 aiosomecomfort 升级到 0.0.16（[@mkmer] - [#98824]）（[honeywell docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加跳过覆盖率检查的输入选项 [ci]（[@cdce8p] - [#98821]）"}),`
`,(0,s.jsx)(t.li,{children:"为 OpenGarage 添加实体翻译（[@joostlek] - [#98834]）（[opengarage docs]）"}),`
`,(0,s.jsx)(t.li,{children:"降低 Debouncer 调用被忽略的日志级别（[@thecode] - [#98840]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Powerwall 添加实体翻译（[@joostlek] - [#98843]）（[powerwall docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 zeroconf 升级到 0.82.1（[@bdraco] - [#98839]）（[zeroconf docs]）"}),`
`,(0,s.jsx)(t.li,{children:"仅在收到 stt-start 时才将 assist pipeline 二进制传感器设为 true（[@jesserockz] - [#98844]）（[esphome docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Dexcom 添加实体翻译（[@joostlek] - [#98795]）（[dexcom docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 peco 添加设备信息（[@joostlek] - [#98836]）（[peco docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 OVO Energy 添加实体翻译（[@joostlek] - [#98835]）（[ovo_energy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 NINA 警报添加受影响区域的过滤器（[@DeerMaximum] - [#97053]）（[nina docs]）"}),`
`,(0,s.jsx)(t.li,{children:"弃用 mqtt climate 的辅助加热（[@jbouwh] - [#98666]）（[mqtt docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 Airzone Cloud 系统二进制传感器（[@Noltari] - [#95121]）（[airzone_cloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Airzone 添加生活热水传感器支持（[@Noltari] - [#98500]）（[airzone docs]）"}),`
`,(0,s.jsx)(t.li,{children:"当名称和 MAC 地址均不匹配时中止 ESPHome 连接（[@bdraco] - [#98787]）（[esphome docs]）（breaking-change）"}),`
`,(0,s.jsx)(t.li,{children:"为 Reolink 添加实体名称翻译（[@starkillerOG] - [#98589]）（[reolink docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Prosegur 迁移为使用实体名称（[@joostlek] - [#98845]）（[prosegur docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 PECO 添加实体翻译（[@joostlek] - [#98847]）（[peco docs]）"}),`
`,(0,s.jsx)(t.li,{children:"从核心中移除不必要的 pylint 配置（[@scop] - [#98704]）"}),`
`,(0,s.jsx)(t.li,{children:"将 AEMET-OpenData 更新到 v0.3.0（[@Noltari] - [#98810]）（[aemet docs]）"}),`
`,(0,s.jsx)(t.li,{children:"从 NZBGet 中移除数据速率转换代码（[@joostlek] - [#98806]）（[nzbget docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Enphase 干接点继电器 binary_sensor 改为 switch（[@cgarwood] - [#98467]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"从 Open Exchange Rates 中移除 YAML 方案（[@joostlek] - [#98815]）（[openexchangerates docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Airzone Cloud 诊断（[@Noltari] - [#98857]）（[airzone_cloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 imap 测试的 RuntimeWarning（[@cdce8p] - [#98865]）（[imap docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 metoffice 传感器 + 天气启用代码覆盖率（[@emontnemery] - [#98863]）"}),`
`,(0,s.jsx)(t.li,{children:"重构 openhome 媒体播放器的 getter 和属性（[@bazwilliams] - [#98690]）（[openhome docs]）"}),`
`,(0,s.jsx)(t.li,{children:"从 IPMA 配置流程中移除配置名称（[@joostlek] - [#98576]）（[ipma docs]）"}),`
`,(0,s.jsx)(t.li,{children:"清理 Freebox 配置流程（[@joostlek] - [#97347]）（[freebox docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 Freebox 配置流程中使用构造函数（[@joostlek] - [#98870]）（[freebox docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 forked_daapd 测试的 RuntimeWarning（[@cdce8p] - [#98864]）（[forked_daapd docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 binary_sensor 组中的小型类型问题（[@emontnemery] - [#98874]）（[group docs]）"}),`
`,(0,s.jsx)(t.li,{children:"不允许数值传感器状态为 NaN 或 inf（[@emontnemery] - [#98110]）（[sensor docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为二进制传感器组添加预览支持（[@emontnemery] - [#98872]）（[group docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 adguard 传感器添加状态类别（[@dirrgang] - [#98577]）（[adguard docs]）"}),`
`,(0,s.jsx)(t.li,{children:'回退"为 adguard 传感器添加状态类别"（[@frenck] - [#98880]）（[adguard docs]）'}),`
`,(0,s.jsx)(t.li,{children:"为 IPP 使用实体描述（[@ctalkington] - [#93888]）（[ipp docs]）"}),`
`,(0,s.jsx)(t.li,{children:"如果发现错误的设备，稍后重试 enphase_envoy 设置（[@bdraco] - [#98882]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"如果发现错误的设备，稍后重试 lookin 设置（[@bdraco] - [#98881]）（[lookin docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复唤醒词实体的状态/类别（[@synesthesiam] - [#98886]）（[wake_word docs]）"}),`
`,(0,s.jsx)(t.li,{children:"去重组预览测试（[@emontnemery] - [#98883]）（[group docs]）"}),`
`,(0,s.jsx)(t.li,{children:"去重从 GroupEntity 派生的实体（[@emontnemery] - [#98893]）（[group docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 ipp 启用严格类型检查（[@ctalkington] - [#98792]）（[ipp docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 BSB-Lan 诊断测试迁移到快照断言（[@jpbede] - [#98899]）（[bsblan docs]）"}),`
`,(0,s.jsx)(t.li,{children:"baf：当设备 UUID 不匹配时抛出 ConfigEntryNotReady（[@jfroy] - [#98898]）（[baf docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Discovergy 诊断测试使用快照断言（[@jpbede] - [#98871]）（[discovergy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"如果发现错误的设备，稍后重试 rainmachine 设置（[@bdraco] - [#98888]）（[rainmachine docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Axis 诊断测试使用快照断言（[@joostlek] - [#98902]）（[axis docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Deconz 诊断测试使用快照断言（[@joostlek] - [#98908]）（[deconz docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Environment Canada 诊断测试使用快照断言（[@joostlek] - [#98912]）（[environment_canada docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 energyzero 升级到 v0.5.0（[@klaasnicolaas] - [#98914]）（[energyzero docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 gardena 添加湿度传感器实体（[@elupus] - [#98282]）（[gardena_bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Energyzero - 添加用于选择最佳时段的传感器实体（[@klaasnicolaas] - [#98916]）（[energyzero docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 August 诊断测试使用快照断言（[@joostlek] - [#98901]）（[august docs]）"}),`
`,(0,s.jsx)(t.li,{children:"从 components/[a-d]* 中移除不必要的 pylint 配置（[@scop] - [#98911]）"}),`
`,(0,s.jsx)(t.li,{children:"从 components [m-r]* 中移除不必要的 pylint 配置（[@scop] - [#98924]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Cpuspeed 诊断测试使用快照断言（[@joostlek] - [#98907]）（[cpuspeed docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Enphase Envoy 诊断测试使用快照断言（[@joostlek] - [#98910]）（[enphase_envoy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 ESPHome 诊断测试使用快照断言（[@joostlek] - [#98913]）（[esphome docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 imap 添加更多调试日志（[@jbouwh] - [#98877]）（[imap docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Co2signal 诊断测试使用快照断言（[@joostlek] - [#98905]）（[co2signal docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Coinbase 诊断测试使用快照断言（[@joostlek] - [#98906]）（[coinbase docs]）"}),`
`,(0,s.jsx)(t.li,{children:"从 components [s-z]* 中移除不必要的 pylint 配置（[@scop] - [#98925]）"}),`
`,(0,s.jsx)(t.li,{children:"将 bluetooth-data-tools 升级到 1.9.0（[@bdraco] - [#98927]）（[esphome docs]）（[bluetooth docs]）（[led_ble docs]）（[ld2410_ble docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Ridwell 诊断测试使用快照断言（[@joostlek] - [#98919]）（[ridwell docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 hass-nabucasa 从 0.69.0 升级到 0.70.0（[@ludeeus] - [#98935]）（[cloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 EasyEnergy 诊断测试使用快照断言（[@joostlek] - [#98909]）（[easyenergy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Sabnzbd 添加实体翻译（[@joostlek] - [#98923]）（[sabnzbd docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 MQTT 发现的项目添加来源信息支持（[@jbouwh] - [#98782]）（[mqtt docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加关于 home plus control 弃用的修复问题（[@edenhaus] - [#98828]）（[home_plus_control docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 Trafikverket Camera 集成（[@gjohansson-ST] - [#79873]）（[trafikverket_camera docs]）（new-integration）"}),`
`,(0,s.jsx)(t.li,{children:"为 Ridwell 添加实体翻译（[@joostlek] - [#98918]）（[ridwell docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Brother 诊断测试使用快照断言（[@joostlek] - [#98904]）（[brother docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将平台特定内容从 Solaredge const 中移出（[@joostlek] - [#98941]）（[solaredge docs]）"}),`
`,(0,s.jsx)(t.li,{children:"让 CoordinatorWeatherEntity 支持多个协调器（[@emontnemery] - [#98830]）（[weather docs]）（[environment_canada docs]）（[met docs]）（[aemet docs]）（[nws docs]）（[met_eireann docs]）（[tomorrowio docs]）（[open_meteo docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Rachio 添加实体翻译（[@joostlek] - [#98917]）（[rachio docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Yale Smart Living 添加协调器测试（[@gjohansson-ST] - [#98638]）（[yale_smart_alarm docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 SNMP 传感器重构为 ManualTriggerSensorEntity（[@gjohansson-ST] - [#98630]）（[snmp docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为组预览使用单个 WS 命令（[@emontnemery] - [#98903]）（[group docs]）"}),`
`,(0,s.jsx)(t.li,{children:"如果发现错误的设备，稍后重试 yeelight 设置（[@bdraco] - [#98884]）（[yeelight docs]）"}),`
`,(0,s.jsxs)(t.li,{children:["从 ",(0,s.jsx)(t.code,{children:"template_entity"})," 辅助元素中移除 ",(0,s.jsx)(t.code,{children:"TemplateSensor"}),"（[@gjohansson-ST] - [#98945]）（[template docs]）"]}),`
`,(0,s.jsx)(t.li,{children:"移除 SQL 中过时的 yaml 检查（[@joostlek] - [#98950]）（[sql docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加对事件组的支持（[@frenck] - [#98463]）（[group docs]）"}),`
`,(0,s.jsx)(t.li,{children:"现代化 meteo_france 天气（[@emontnemery] - [#98022]）（[meteo_france docs]）（breaking-change）"}),`
`,(0,s.jsx)(t.li,{children:"提升 abort_entries_match 的性能（[@bdraco] - [#98932]）"}),`
`,(0,s.jsx)(t.li,{children:"将 TemplateEntity 移至 template（[@gjohansson-ST] - [#98957]）（[template docs]）"}),`
`,(0,s.jsxs)(t.li,{children:["避免使用在 Python 3.12 中已弃用的 ",(0,s.jsx)(t.code,{children:"datetime.utc*"})," 方法（[@scop] - [#93684]）"]}),`
`,(0,s.jsx)(t.li,{children:"从 upcloud 中移除默认型号（[@joostlek] - [#98972]）（[upcloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 Tile 诊断测试中使用快照断言（[@joostlek] - [#98965]）（[tile docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 dbus-fast 升级到 1.94.0（[@bdraco] - [#98973]）（[bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"使 Sabnzbd 实体翻译更清晰（[@joostlek] - [#98938]）（[sabnzbd docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 stream 测试的 aiohttp DeprecationWarning（[@cdce8p] - [#98962]）（[stream docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 TPLink Omada 更新实体中使用设备类型（[@joostlek] - [#98971]）（[tplink_omada docs]）"}),`
`,(0,s.jsxs)(t.li,{children:["从组预览事件中移除 ",(0,s.jsx)(t.code,{children:"group_type"}),"（[@emontnemery] - [#98952]）（[group docs]）"]}),`
`,(0,s.jsx)(t.li,{children:"为 SRP Energy 使用简写属性（[@joostlek] - [#98953]）（[srp_energy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Risco 添加实体翻译（[@joostlek] - [#98921]）（[risco docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Squeezebox 迁移为使用实体名称（[@joostlek] - [#98948]）（[squeezebox docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Tankerkoenig 添加实体翻译（[@joostlek] - [#98961]）（[tankerkoenig docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Tile 添加设备（[@joostlek] - [#98964]）（[tile docs]）"}),`
`,(0,s.jsx)(t.li,{children:"不强制更新 mqtt device_tracker（[@jbouwh] - [#98838]）（[mqtt docs]）（breaking-change）"}),`
`,(0,s.jsx)(t.li,{children:"将 Snooz 迁移为使用实体名称（[@joostlek] - [#98940]）（[snooz docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 aiosomecomfort 升级到 0.0.17（[@mkmer] - [#98978]）（[honeywell docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Electric Kiwi：修复 UTC 安装的时间（[@mikey0000] - [#97881]）（[electric_kiwi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Life360 迁移为使用实体名称（[@joostlek] - [#98796]）（[life360 docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 1-wire 使用设备类型翻译（[@joostlek] - [#98813]）（[onewire docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 onvif 诊断测试使用快照断言（[@jpbede] - [#98982]）（[onvif docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 iqvia 诊断测试使用快照断言（[@jpbede] - [#98983]）（[iqvia docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加新集成 Yardian（[@h3l1o5] - [#97326]）（[yardian docs]）（new-integration）"}),`
`,(0,s.jsx)(t.li,{children:"替换剩余的 utcnow 调用并添加 ruff 检查（[@cdce8p] - [#97964]）"}),`
`,(0,s.jsxs)(t.li,{children:["将 ",(0,s.jsx)(t.code,{children:"simplisafe-python"})," 升级到 2023.08.0（[@bachya] - [#98991]）（[simplisafe docs]）"]}),`
`,(0,s.jsx)(t.li,{children:"为所有组添加预览支持（[@emontnemery] - [#98951]）（[group docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 ical 升级到 5.0.1（[@allenporter] - [#98998]）（[local_calendar docs]）"}),`
`,(0,s.jsx)(t.li,{children:"从 components [e-l]* 中移除不必要的 pylint 配置（[@scop] - [#99004]）"}),`
`,(0,s.jsx)(t.li,{children:"现代化 openweathermap 天气（[@emontnemery] - [#99002]）（[openweathermap docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Verisure 升级到 2.6.6（[@niro1987] - [#98258]）（[verisure docs]）"}),`
`,(0,s.jsx)(t.li,{children:"提升蓝牙协调器的性能（[@bdraco] - [#98997]）（[bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 SRP Energy 协调器提取到单独文件（[@joostlek] - [#98956]）（[srp_energy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 srp energy 实体添加唯一 ID（[@joostlek] - [#99008]）（[srp_energy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"改进 SRP Energy 协调器（[@joostlek] - [#99010]）（[srp_energy docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Reolink 修复 select 枚举中的未知值（[@starkillerOG] - [#99012]）（[reolink docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 asyncio DeprecationWarning [3.12]（[@cdce8p] - [#98989]）（[ffmpeg docs]）（[minecraft_server docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 AEMET-OpenData 更新到 v0.4.0（[@Noltari] - [#99015]）（[aemet docs]）"}),`
`,(0,s.jsx)(t.li,{children:"避免 hkc icon 多次获取状态和充电状态（[@bdraco] - [#98995]）（[homekit_controller docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 rdw 诊断测试使用快照断言（[@jpbede] - [#99027]）（[rdw docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 opensky 测试中使用 freezegun（[@emontnemery] - [#99039]）（[opensky docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 solaredge 测试中使用 freezegun（[@emontnemery] - [#99043]）（[solaredge docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 qnap_qsw 测试中使用 freezegun（[@emontnemery] - [#99041]）（[qnap_qsw docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 wled 测试中使用 freezegun（[@emontnemery] - [#99048]）（[wled docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 devolo_home_network 测试中使用 freezegun（[@emontnemery] - [#99029]）（[devolo_home_network docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 motioneye 测试中使用 freezegun（[@emontnemery] - [#99038]）（[motioneye docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 lacrosse_view 测试中使用 freezegun（[@emontnemery] - [#99036]）（[lacrosse_view docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 ws66i 测试中使用 freezegun（[@emontnemery] - [#99049]）（[ws66i docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 tomorrowio 测试中使用 freezegun（[@emontnemery] - [#99044]）（[tomorrowio docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 version 测试中使用 freezegun（[@emontnemery] - [#99047]）（[version docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 trafikverket_ferry 测试中使用 freezegun（[@emontnemery] - [#99045]）（[trafikverket_ferry docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 here_travel_time 测试中使用 freezegun（[@emontnemery] - [#99032]）（[here_travel_time docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 landisgyr_heat_meter 测试中使用 freezegun（[@emontnemery] - [#99037]）（[landisgyr_heat_meter docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 kraken 测试中使用 freezegun（[@emontnemery] - [#99035]）（[kraken docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 iotawatt 测试中使用 freezegun（[@emontnemery] - [#99034]）（[iotawatt docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 fully_kiosk 测试中使用 freezegun（[@emontnemery] - [#99031]）（[fully_kiosk docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 hue 测试中使用 freezegun（[@emontnemery] - [#99033]）（[hue docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 airly 测试中使用 freezegun（[@emontnemery] - [#99028]）（[airly docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 fronius 测试中使用 freezegun（[@emontnemery] - [#99030]）（[fronius docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 uptimerobot 测试中使用 freezegun（[@emontnemery] - [#99046]）（[uptimerobot docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 pvpc_hourly_pricing 测试中使用 freezegun（[@emontnemery] - [#99040]）（[pvpc_hourly_pricing docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 shelly 测试中使用 freezegun（[@emontnemery] - [#99042]）（[shelly docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 gios 诊断测试使用快照断言（[@jpbede] - [#98984]）（[gios docs]）"}),`
`,(0,s.jsx)(t.li,{children:"现代化 accuweather 天气（[@emontnemery] - [#99001]）（[accuweather docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 MQTT 添加 lawn_mower 平台（[@jbouwh] - [#98831]）（[mqtt docs]）（new-platform）"}),`
`,(0,s.jsx)(t.li,{children:"唤醒词清理（[@synesthesiam] - [#98652]）（[assist_pipeline docs]）（[wake_word docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加并改进关于事件监听器错开安排的注释（[@emontnemery] - [#99058]）"}),`
`,(0,s.jsx)(t.li,{children:"在 Switcher 中使用实体描述（[@joostlek] - [#98958]）（[switcher_kis docs]）"}),`
`,(0,s.jsx)(t.li,{children:"用 AsyncMock 替换 mock_coro（[@cdce8p] - [#99014]）"}),`
`,(0,s.jsx)(t.li,{children:"更新日历以在活动/即将到来的事件开始/结束时处理状态更新（[@allenporter] - [#98037]）（[google docs]）（[calendar docs]）（[local_calendar docs]）"}),`
`,(0,s.jsx)(t.li,{children:"调整 netatmo 测试（[@cdce8p] - [#99071]）（[netatmo docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在更多 fronius 测试中使用 freezegun（[@emontnemery] - [#99066]）（[fronius docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 opower 升级到 0.0.32（[@tronikos] - [#99079]）（[opower docs]）"}),`
`,(0,s.jsx)(t.li,{children:"移除被 useless-suppression 标记的 pylint 配置（[@scop] - [#99081]）"}),`
`,(0,s.jsx)(t.li,{children:"将 zeroconf 升级到 0.83.0（[@bdraco] - [#99091]）（[zeroconf docs]）"}),`
`,(0,s.jsx)(t.li,{children:"使用下一个关键帧生成流快照（[@uvjustin] - [#96991]）（[camera docs]）（[nest docs]）（[stream docs]）（[onvif docs]）（[generic docs]）（breaking-change）"}),`
`,(0,s.jsx)(t.li,{children:"从 Airthings BLE 中移除未使用的变量（[@joostlek] - [#99085]）（[airthings_ble docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 python bsblan 升级到 0.5.14（[@liudger] - [#99089]）（[bsblan docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 aiounifi 升级到 v58（[@Kane610] - [#99103]）（[unifi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"移除 switchbot 代码所有者（[@bdraco] - [#99108]）（[switchbot docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 isy994 添加一些缺失的类型注解（[@bdraco] - [#99110]）（[isy994 docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 transmission 添加类型提示（[@engrbm87] - [#99117]）（[transmission docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 nest 空调使用内置属性的气候实体（[@allenporter] - [#99093]）（[nest docs]）"}),`
`,(0,s.jsx)(t.li,{children:'回退"升级 python bsblan 0.5.14"（[@bdraco] - [#99130]）（[bsblan docs]）'}),`
`,(0,s.jsx)(t.li,{children:"为 Venstar 配置流程添加类型注解（[@joostlek] - [#99016]）（[venstar docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Withings 添加设备信息（[@joostlek] - [#99052]）（[withings docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 async-upnp-client 升级到 0.35.0（[@StevenLooman] - [#99129]）（[upnp docs]）（[yeelight docs]）（[dlna_dmr docs]）（[samsungtv docs]）（[ssdp docs]）（[dlna_dms docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Somfy mylink 迁移为使用实体名称（[@joostlek] - [#98947]）（[somfy_mylink docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 airtouch4 使用简写属性（[@joostlek] - [#99086]）（[airtouch4 docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 Watttime 诊断测试中使用快照断言（[@joostlek] - [#99023]）（[watttime docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 dbus-fast 升级到 1.94.1（[@bdraco] - [#99132]）（[bluetooth docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 zeroconf 升级到 0.83.1（[@bdraco] - [#99134]）（[zeroconf docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 home-assistant-bluetooth 升级到 1.10.3（[@bdraco] - [#99133]）"}),`
`,(0,s.jsx)(t.li,{children:"通过将命令排队一起执行来改进 UniFi PoE 控制（[@Kane610] - [#99114]）（[unifi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"重构 UniFi Network 控制器设备并添加软件版本（[@Kane610] - [#99136]）（[unifi docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 fnv-hash-fast 升级到 0.4.1（[@bdraco] - [#99135]）（[recorder docs]）（[homekit docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 bluetooth-data-tools 升级到 1.9.1（[@bdraco] - [#99131]）（[esphome docs]）（[bluetooth docs]）（[led_ble docs]）（[ld2410_ble docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 ulid-transform 升级到 0.8.1（[@bdraco] - [#99139]）"}),`
`,(0,s.jsx)(t.li,{children:"扩展 Nextcloud 集成（[@escoand] - [#94066]）（[nextcloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"如果设备 MAC 地址异常，则稍后重试 tplink 设置（[@bdraco] - [#98784]）（[tplink docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Owncloud CPU 负载拆分为独立的传感器（[@mib1185] - [#99141]）（[nextcloud docs]）（破坏性变更）"}),`
`,(0,s.jsx)(t.li,{children:"修复 AnthemAV 常量中的拼写错误（[@joostlek] - [#99149]）（[anthemav docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Watttime 添加设备信息（[@joostlek] - [#99022]）（[watttime docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 zeroconf 升级到 0.84.0（[@bdraco] - [#99138]）（[zeroconf docs]）"}),`
`,(0,s.jsx)(t.li,{children:"从 airtouch4 中移除代码所有者（[@joostlek] - [#99145]）（[airtouch4 docs]）"}),`
`,(0,s.jsx)(t.li,{children:"改进 Anova 类型注解（[@joostlek] - [#99146]）（[anova docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Ambient Station 基础实体提取到单独文件（[@joostlek] - [#99142]）（[ambient_station docs]）"}),`
`,(0,s.jsx)(t.li,{children:"公开 Anova 设备唯一 ID（[@joostlek] - [#99147]）（[anova docs]）"}),`
`,(0,s.jsx)(t.li,{children:"重构 Nextcloud 集成以使用实体描述列表（[@mib1185] - [#99150]）（[nextcloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Nextcloud 引入更多传感器（[@mib1185] - [#99155]）（[nextcloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 zeroconf 升级到 0.85.0（[@bdraco] - [#99165]）（[zeroconf docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Watttime 添加实体翻译（[@joostlek] - [#99151]）（[watttime docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Media Extractor 添加代码所有者（[@joostlek] - [#99153]）（[media_extractor docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 bimmer_connected 升级到 0.14.0（[@rikroe] - [#99161]）（[bmw_connected_drive docs]）"}),`
`,(0,s.jsxs)(t.li,{children:["为 ",(0,s.jsx)(t.code,{children:"ENUM"})," Tractive 传感器添加缺失的 ",(0,s.jsx)(t.code,{children:"low"})," 状态（[@bieniu] - [#99057]）（[tractive docs]）"]}),`
`,(0,s.jsx)(t.li,{children:"修复 trafikverket_camera 录制器平台的设置（[@emontnemery] - [#99080]）（[trafikverket_camera docs]）"}),`
`,(0,s.jsx)(t.li,{children:"处理 modbus 的后期审查意见（[@janiversen] - [#99123]）（[modbus docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 trafikverket_camera 测试中使用 freezegun（[@emontnemery] - [#99067]）（[trafikverket_camera docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 zeroconf 升级到 0.86.0（[@bdraco] - [#99177]）（[zeroconf docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pywemo 升级到 1.3.0（[@esev] - [#99172]）（[wemo docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 aioqsw 更新到 v0.3.4（[@Noltari] - [#99183]）（[qnap_qsw docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 home_plus_controls 中的拼写错误（[@edenhaus] - [#99188]）（[home_plus_control docs]）"}),`
`,(0,s.jsx)(t.li,{children:'回退"更改 Shelly 实体的命名以符合 HA 指南"（[@thecode] - [#99059]）（[shelly docs]）'}),`
`,(0,s.jsx)(t.li,{children:"为 Transmission 添加更多类型提示（[@engrbm87] - [#99190]）（[transmission docs]）"}),`
`,(0,s.jsx)(t.li,{children:"移除 BleBox 开关构造函数（[@joostlek] - [#99204]）（[blebox docs]）"}),`
`,(0,s.jsx)(t.li,{children:"重组 Transmission 条目设置（[@engrbm87] - [#99195]）（[transmission docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为媒体提取器添加类型注解（[@joostlek] - [#99207]）（[media_extractor docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 BAF 在构造函数之外初始化静态简写属性（[@joostlek] - [#99202]）（[baf docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 devolo_home_network 添加 image 平台（[@Shutgun] - [#98036]）（[devolo_home_network docs]）（新平台）"}),`
`,(0,s.jsx)(t.li,{children:"Vodafone Station 设备追踪器（[@chemelli74] - [#94032]）（[vodafone_station docs]）（新集成）"}),`
`,(0,s.jsx)(t.li,{children:"在 August 中使用简写属性（[@joostlek] - [#99196]）（[august docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 System bridge 添加实体翻译（[@joostlek] - [#98959]）（[system_bridge docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Honeywell 集成添加室内传感器（[@jakecolman] - [#98609]）（[honeywell docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 alarmdecoder 中将 async_track_point_in_time 切换为 async_call_later（[@bdraco] - [#99213]）（[alarmdecoder docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 w800rf32 切换为使用 async_call_later（[@bdraco] - [#99214]）（[w800rf32 docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 aiohomekit 升级到 3.0.1（[@bdraco] - [#99210]）（[homekit_controller docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 DataUpdateCoordinator 中使用 loop.time（[@emontnemery] - [#98937]）"}),`
`,(0,s.jsx)(t.li,{children:"将 axis 切换为使用 async_call_later（[@bdraco] - [#99215]）（[axis docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 lifx 切换为使用 async_call_later（[@bdraco] - [#99217]）（[lifx docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 hassio 切换为使用 async_call_later（[@bdraco] - [#99216]）（[hassio docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 ruckus_unleashed 在 Python 3.11 上的兼容性（[@lanrat] - [#94835]）（[ruckus_unleashed docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 System Bridge 集成添加电源服务（[@timmo001] - [#95719]）（[system_bridge docs]）"}),`
`,(0,s.jsx)(t.li,{children:"改进 aurora 数据模式（[@joostlek] - [#99200]）（[aurora docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Coolmaster 使用简写属性（[@joostlek] - [#99211]）（[coolmaster docs]）"}),`
`,(0,s.jsx)(t.li,{children:"清理 Balboa 实体（[@joostlek] - [#99203]）（[balboa docs]）"}),`
`,(0,s.jsx)(t.li,{children:"从 Aurora 中移除轮询间隔属性（[@joostlek] - [#99198]）（[aurora docs]）"}),`
`,(0,s.jsx)(t.li,{children:"增强 Androidtv 遥控配置流程的类型注解（[@joostlek] - [#99144]）（[androidtv_remote docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Switcher kis 添加实体翻译（[@joostlek] - [#99223]）（[switcher_kis docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 async_track_time_interval 在内部切换为使用 async_call_later（[@bdraco] - [#99220]）"}),`
`,(0,s.jsx)(t.li,{children:"Renson 二进制传感器（[@jimmyd-be] - [#94490]）（[renson docs]）（新平台）"}),`
`,(0,s.jsx)(t.li,{children:"添加选项流程以在初始配置后更改半径（[@asymworks] - [#97285]）（[airnow docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 async_track_same_state 切换为使用 async_call_later（[@bdraco] - [#99219]）"}),`
`,(0,s.jsx)(t.li,{children:"将 syrupy 升级到 4.2.1（[@jpbede] - [#99156]）"}),`
`,(0,s.jsxs)(t.li,{children:["将大多数 ZHA 异常包装在 ",(0,s.jsx)(t.code,{children:"HomeAssistantError"})," 中（[@puddly] - [#98421]）（[zha docs]）"]}),`
`,(0,s.jsx)(t.li,{children:"从 multi-PAN 固件自动迁移回 Zigbee 固件（[@puddly] - [#93831]）（[zha docs]）（[homeassistant_yellow docs]）（[homeassistant_sky_connect docs]）（[homeassistant_hardware docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 zeroconf 升级到 0.88.0（[@bdraco] - [#99248]）（[zeroconf docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Venstar 迁移为使用实体名称（[@joostlek] - [#99013]）（[venstar docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Vilfo 迁移为使用实体名称（[@joostlek] - [#99018]）（[vilfo docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 zwave-js-server-python 升级到 0.51.0（[@raman325] - [#99250]）（[zwave_js docs]）（破坏性变更）"}),`
`,(0,s.jsx)(t.li,{children:"为 Vilfo 添加实体翻译（[@joostlek] - [#99019]）（[vilfo docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Renault AssertionError（[@epenet] - [#99189]）（[renault docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 deconz 添加新的 Zigbee 按钮 SONOFF_SNZB_01P（[@liangjia2019] - [#99205]）（[deconz docs]）"}),`
`,(0,s.jsx)(t.li,{children:"如果用户没有订阅，则中止 YouTube 配置（[@joostlek] - [#99140]）（[youtube docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 trafikverket_camera 测试中过时的文档字符串（[@emontnemery] - [#99260]）（[trafikverket_camera docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为天气的旧版预报添加弃用标记（[@gjohansson-ST] - [#97294]）（[weather docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为每个 modbus 空调模式添加支持多个值的可能性（[@escoand] - [#98829]）（[modbus docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 light group 中的小型类型问题（[@emontnemery] - [#99259]）（[group docs]）"}),`
`,(0,s.jsx)(t.li,{children:"清理天气中已弃用方法的兼容性代码（[@gjohansson-ST] - [#99263]）（[weather docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 Freebox Home 电池传感器（[@Quentame] - [#99222]）（[freebox docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将自己从 Dune HD 代码所有者中移除（[@bieniu] - [#99268]）（[dunehd docs]）"}),`
`,(0,s.jsx)(t.li,{children:"重构 Freebox Home 分类（[@Quentame] - [#99224]）（[freebox docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 DuneHD 使用简写属性（[@joostlek] - [#99237]）（[dunehd docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 AEMET-OpenData 更新到 v0.4.1（[@Noltari] - [#99261]）（[aemet docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Elkm1 使用简写属性（[@joostlek] - [#99275]）（[elkm1 docs]）"}),`
`,(0,s.jsx)(t.li,{children:"简化并改进 AEMET 协调器更新（[@Noltari] - [#99273]）（[aemet docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pydrawise 升级到 2023.8.0（[@dknowles2] - [#99270]）（[hydrawise docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 TrackTemplateResultInfo 中的拼写错误（[@emontnemery] - [#99276]）"}),`
`,(0,s.jsx)(t.li,{children:'添加 ws 端点"auth/delete_all_refresh_tokens"（[@edenhaus] - [#98976]）（[auth docs]）'}),`
`,(0,s.jsx)(t.li,{children:"将 PVPC 迁移为使用实体名称（[@joostlek] - [#98894]）（[pvpc_hourly_pricing docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 aioesphomeapi 升级到 16.0.3（[@bdraco] - [#99282]）（[esphome docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 AEMET 测试中使用 freezegun（[@Noltari] - [#99253]）（[aemet docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Life360 重新授权配置流程（[@pnbruckner] - [#99227]）（[life360 docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 Abode 中使用函数获取数值和单位（[@joostlek] - [#99084]）（[abode docs]）"}),`
`,(0,s.jsx)(t.li,{children:"不假设 Tractive 事件中始终存在活动/睡眠标签（[@bieniu] - [#99197]）（[tractive docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 NZBGet 添加实体翻译（[@joostlek] - [#98805]）（[nzbget docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在附加组件服务中验证 slug（[@mdegat01] - [#99232]）（[hassio docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 AEMET-OpenData 更新到 v0.4.2（[@Noltari] - [#99286]）（[aemet docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pydaikin 版本升级到 2.11.1（[@kel30a] - [#99288]）（[daikin docs]）"}),`
`,(0,s.jsx)(t.li,{children:"允许在 manifest.json 中定义从历史记录中排除的属性列表（[@emontnemery] - [#99283]）（[recorder docs]）（[automation docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Home Assistant 基础镜像更新到 2023.08.0（[@agners] - [#99281]）"}),`
`,(0,s.jsx)(t.li,{children:"为 AEMET 每小时预报添加阵风（[@Noltari] - [#99289]）（[aemet docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 bmw_connected_drive 在引发 ConfigEntryAuthFailed 之前允许一次重试（[@rikroe] - [#99168]）（[bmw_connected_drive docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Verisure：立即传播锁码位数配置（[@oyvindwe] - [#99241]）（[verisure docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加保存 Assist 管道音频的选项（[@synesthesiam] - [#98928]）（[assist_pipeline docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 python-bsblan 升级到 0.5.16（[@liudger] - [#99238]）（[bsblan docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Opower 添加新的虚拟集成 ConEd 和 ORU（[@rct] - [#99230]）（[coned docs]）（[oru_opower docs]）（新集成）"}),`
`,(0,s.jsx)(t.li,{children:"在 opower 中添加对 MFA 认证的支持（[@Sebmaster] - [#97878]）（[opower docs]）"}),`
`,(0,s.jsx)(t.li,{children:"Switchbot 夜间锁舌功能（[@Michal4K] - [#98620]）（[switchbot docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将更多 Oral-B 实体移为诊断类（[@balloob] - [#99297]）（[oralb docs]）"}),`
`,(0,s.jsx)(t.li,{children:"更新 Mill 库，改进错误处理（[@Danielhiversen] - [#99296]）（[mill docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:'回退"允许在 manifest.json 中定义从历史记录中排除的属性列表"（[@emontnemery] - [#99300]）（[recorder docs]）（[automation docs]）'}),`
`,(0,s.jsx)(t.li,{children:"为 Garages Amsterdam 添加实体翻译（[@joostlek] - [#98584]）（[garages_amsterdam docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Blebox 添加额外传感器（[@riokuu] - [#90516]）（[blebox docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Daikin 使用简写属性（[@joostlek] - [#99225]）（[daikin docs]）"}),`
`,(0,s.jsx)(t.li,{children:"AVM Fritz!Smarthome 中温度传感器实体的条件分类（[@mib1185] - [#98981]）（[fritzbox docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 Melcloud 迁移为使用实体名称（[@ollo69] - [#99025]）（[melcloud docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 QNAP QSW 添加实体翻译（[@joostlek] - [#98915]）（[qnap_qsw docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 zwave_js 控制器识别事件（[@raman325] - [#99254]）（[zwave_js docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修复 assist_pipeline 模式（[@emontnemery] - [#99318]）（[assist_pipeline docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加针对配置错误的 modbus 测试（[@janiversen] - [#98697]）（[modbus docs]）"}),`
`,(0,s.jsx)(t.li,{children:"重构并增强 BMW 测试（[@rikroe] - [#97895]）（[bmw_connected_drive docs]）"}),`
`,(0,s.jsx)(t.li,{children:"弃用计时器启动的可选时长参数（[@gjohansson-ST] - [#93471]）（[timer docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Blink 配置流程添加类型注解（[@joostlek] - [#98873]）（[blink docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 ezviz 中使用设备信息对象（[@joostlek] - [#99280]）（[ezviz docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 EnOcean 使用简写属性（[@joostlek] - [#99278]）（[enocean docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Elmax 使用简写属性（[@joostlek] - [#99277]）（[elmax docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Ecobee 使用简写属性（[@joostlek] - [#99239]）（[ecobee docs]）"}),`
`,(0,s.jsx)(t.li,{children:"如果 assist_pipeline 被修改则触发完整 CI 运行（[@emontnemery] - [#99319]）"}),`
`,(0,s.jsx)(t.li,{children:"在 nextdns 诊断测试中使用快照断言（[@jpbede] - [#99157]）（[nextdns docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 Google 助手诊断测试中使用快照断言（[@jpbede] - [#99167]）（[google_assistant docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 zwave_js 控制器状态传感器（[@raman325] - [#99252]）（[zwave_js docs]）"}),`
`,(0,s.jsx)(t.li,{children:"拆分 bsblan 协调器并随机化更新间隔（[@jpbede] - [#99269]）（[bsblan docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 AEMET-OpenData 更新到 v0.4.3（[@Noltari] - [#99312]）（[aemet docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 pyduotecno 升级到 2023.8.4（[@Cereal2nd] - [#99328]）（[duotecno docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 Google Travel Time 中使用简写属性（[@joostlek] - [#99331]）（[google_travel_time docs]）"}),`
`,(0,s.jsx)(t.li,{children:"在 Gree 中使用简写属性（[@joostlek] - [#99332]）（[gree docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Freebox 使用简写属性（[@joostlek] - [#99327]）（[freebox docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 abode 单位映射到 HA 单位（[@joostlek] - [#99323]）（[abode docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Telldus live 添加气压设备类别（[@joostlek] - [#99337]）（[tellduslive docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Tellduslive 添加实体翻译（[@joostlek] - [#98963]）（[tellduslive docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将 loqed 令牌 URL 更正为生产服务器（[@mikewoudenberg] - [#99316]）（[loqed docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为模板传感器添加配置流程（[@emontnemery] - [#98970]）（[template docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加新的开发板类型（[@emontnemery] - [#99334]）（[hassio docs]）（[homeassistant_green docs]）（新集成）"}),`
`,(0,s.jsx)(t.li,{children:"移除 Flo 中不需要的变量（[@joostlek] - [#99322]）（[flo docs]）"}),`
`,(0,s.jsx)(t.li,{children:"将前端更新到 20230830.0（[@bramkragten] - [#99340]）（[frontend docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为 Airzone 添加快照断言（[@joostlek] - [#98760]）（[airzone docs]）"}),`
`,(0,s.jsx)(t.li,{children:"为模板二进制传感器添加配置流程（[@emontnemery] - [#99339]）（[template docs]）"}),`
`,(0,s.jsx)(t.li,{children:"添加 zwave_js 设备配置文件更改修复/修复建议（[@raman325] - [#99314]）（[zwave_js docs]）"}),`
`,(0,s.jsx)(t.li,{children:"2023.9.0b0（[@bramkragten] - [#99347]）（[abode docs]）（[ads docs]）（[adguard docs]）（[acmeda docs]）（[accuweather docs]）（[adax docs]）"}),`
`,(0,s.jsx)(t.li,{children:"修补 Aussie Broadband 中的服务验证（[@Bre77] - [#99077]）（[aussie_broadband docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"Opower MFA 修复（[@tronikos] - [#99317]）（[opower docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"为 homeassistant_yellow 添加文档 URL（[@emontnemery] - [#99336]）（[homeassistant_yellow docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"升级 ZHA 依赖（[@puddly] - [#99341]）（[zha docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 pysnooz 更新到 0.8.6（[@AustinBrunkhorst] - [#99368]）（[snooz docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"改进模板传感器配置流程验证（[@emontnemery] - [#99373]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 orjson 回退到 3.9.2（[@bdraco] - [#99374]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"为 homeassistant_sky_connect 添加文档 URL（[@emontnemery] - [#99377]）（[homeassistant_sky_connect docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:'回退"Sonos 添加 yaml 配置问题"（[@gjohansson-ST] - [#99379]）（[sonos docs]）（beta 修复）'}),`
`,(0,s.jsx)(t.li,{children:"为热水器离家模式属性添加实体组件翻译（[@piitaya] - [#99394]）（[water_heater docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将前端更新到 20230831.0（[@bramkragten] - [#99405]）（[frontend docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"在连接信息响应中添加远程别名（[@ludeeus] - [#99410]）（[cloud docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"在连接无线电之前初始化 ZHA 设备数据库（[@puddly] - [#98082]）（[zha docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"在直接访问带有 multi-PAN 固件的无线电时创建 ZHA 修复建议（[@puddly] - [#98275]）（[zha docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"处理 Nextcloud 的后期审查意见（[@mib1185] - [#99226]）（[nextcloud docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"大幅减少过滤事件触发器的开销（[@bdraco] - [#99376]）（[homeassistant docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 AEMET-OpenData 更新到 v0.4.4（[@Noltari] - [#99418]）（[aemet docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"为离家模式状态翻译使用通用键（[@piitaya] - [#99425]）（[water_heater docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 asynsleepiq 库更新到 1.3.7（[@kbickar] - [#99431]）（[sleepiq docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复模板辅助元素字符串（[@emontnemery] - [#99456]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将前端更新到 20230901.0（[@bramkragten] - [#99464]）（[frontend docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"在 Prometheus 集成中处理时间戳传感器（[@rcloran] - [#98001]）（[prometheus docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 Tibber 库更新到 0.28.2（[@Danielhiversen] - [#99115]）（[tibber docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"从 DHCP 检查 Reolink 摄像头的新 IP（[@starkillerOG] - [#99381]）（[reolink docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 zwave_js 修复流程中的设备名称（[@raman325] - [#99414]）（[zwave_js docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"记录导致录制器关闭的意外异常（[@emontnemery] - [#99445]）（[recorder docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Renson 传感器的翻译错误（[@jimmyd-be] - [#99461]）（[renson docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Workday 中的默认语言（[@gjohansson-ST] - [#99463]）（[workday docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 aiotractive 更新到 0.5.6（[@oandrew] - [#99477]）（[tractive docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 zeroconf 升级到 0.91.1（[@bdraco] - [#99490]）（[zeroconf docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"为模板实体扩展脚本部分（[@allenporter] - [#96175]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 AVM Fritz!Smarthome 标记为金牌集成（[@mib1185] - [#97086]）（[fritzbox docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"在 Prometheus 启动时枚举可用状态（[@rcloran] - [#97993]）（[prometheus docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"不在窗帘组中设置 assumed_state（[@emontnemery] - [#99391]）（[group docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"不在风扇组中设置 assumed_state（[@emontnemery] - [#99399]）（[group docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 SOMA API 中的电池读数（[@ratsept] - [#99403]）（[soma docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 recollect_waste 的月份时间边界问题（[@mikeodr] - [#99429]）（[recollect_waste docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将状态无效的实体状态设置为未知（[@emontnemery] - [#99452]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"在模板辅助元素预览中验证状态（[@emontnemery] - [#99455]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 _async_get_flow_handler 中的模块检查（[@bdraco] - [#99509]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 aiohomekit 升级到 3.0.2（[@bdraco] - [#99514]）（[homekit_controller docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 bleak 升级到 0.21.0（[@bdraco] - [#99520]）（[bluetooth docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:'Modbus 开关，允许恢复"未知"（[@janiversen] - [#99533]）（[modbus docs]）（beta 修复）'}),`
`,(0,s.jsx)(t.li,{children:"将 bleak-retry-connector 升级到 3.1.2（[@bdraco] - [#99540]）（[bluetooth docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 bluetooth-data-tools 更新到 1.11.0（[@Jc2k] - [#99485]）（[esphome docs]）（[bluetooth docs]）（[led_ble docs]）（[ld2410_ble docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复从错误位置加载 filesize 协调器的问题（[@gjohansson-ST] - [#99547]）（[filesize docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 aiounifi 升级到 v60（[@Kane610] - [#99548]）（[unifi docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"升级 ZHA 依赖（[@puddly] - [#99561]）（[zha docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"小幅清理 WS 命令 render_template（[@emontnemery] - [#99562]）（[websocket_api docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 pyenphase 升级到 1.9.1（[@joostlek] - [#99574]）（[enphase_envoy docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"从 Logi Circle 中移除不需要的 name 属性（[@joostlek] - [#99604]）（[logi_circle docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:'回退"弃用计时器启动的可选时长参数"（[@emontnemery] - [#99613]）（[timer docs]）（beta 修复）'}),`
`,(0,s.jsx)(t.li,{children:"将前端更新到 20230904.0（[@bramkragten] - [#99636]）（[frontend docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 gardena_bluetooth 升级到 1.4.0（[@elupus] - [#99530]）（[gardena_bluetooth docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 aioesphomeapi 升级到 16.0.4（[@bdraco] - [#99541]）（[esphome docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"小幅清理 TemplateEnvironment（[@emontnemery] - [#99571]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复模板辅助元素二进制传感器中未剥离无设备类别的问题（[@gjohansson-ST] - [#99640]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 SQL 中缺失唯一 ID 的问题（[@gjohansson-ST] - [#99641]）（[sql docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 aioairzone 更新到 v0.6.8（[@Noltari] - [#99644]）（[airzone docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 Matter 通用开关的长按事件（[@itpeters] - [#99645]）（[matter docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复移动应用调度器性能（[@bdraco] - [#99647]）（[mobile_app docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 zwave-js-server-python 升级到 0.51.1（[@raman325] - [#99652]）（[zwave_js docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将前端更新到 20230905.0（[@bramkragten] - [#99677]）（[frontend docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"允许为模板渲染指定自定义日志函数（[@emontnemery] - [#99572]）（[websocket_api docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"在模板预览中包含模板监听器信息（[@emontnemery] - [#99669]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复 ZHA 启动时创建非唯一 ID 实体的问题（[@puddly] - [#99679]）（[zha docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 reolink_aio 升级到 0.7.9（[@starkillerOG] - [#99680]）（[reolink docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 zamg 升级到 0.3.0（[@killer0071234] - [#99685]）（[zamg docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 aiounifi 升级到 v61（[@Kane610] - [#99686]）（[unifi docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将 aioesphomeapi 升级到 16.0.5（[@bdraco] - [#99698]）（[esphome docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"修复燃气费用传感器的单位转换（[@emontnemery] - [#99708]）（[energy docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将前端更新到 20230906.0（[@bramkragten] - [#99715]）（[frontend docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"Reolink onvif 不受支持的修复（[@starkillerOG] - [#99714]）（[reolink docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"将模板渲染错误发送到模板辅助元素预览（[@emontnemery] - [#99716]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"不允许在模板二进制传感器选项中更改设备类别（[@emontnemery] - [#99720]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"更正模板辅助元素预览中的状态属性（[@emontnemery] - [#99722]）（[template docs]）（beta 修复）"}),`
`,(0,s.jsx)(t.li,{children:"更正组辅助元素预览中的状态属性（[@emontnemery] - [#99723]）（[group docs]）（beta 修复）"}),`
`,(0,s.jsxs)(t.li,{children:[`将前端更新到 20230906.1（[@bramkragten] - [#99733]）（[frontend docs]）（beta 修复）
[#71432]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/71432",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/71432"}),`
[#79409]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79409",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79409"}),`
[#79492]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79492",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79492"}),`
[#79873]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/79873",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/79873"}),`
[#83638]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/83638",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/83638"}),`
[#84463]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/84463",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/84463"}),`
[#85234]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/85234",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/85234"}),`
[#86003]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/86003",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/86003"}),`
[#86343]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/86343",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/86343"}),`
[#88472]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/88472",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/88472"}),`
[#89072]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/89072",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/89072"}),`
[#90516]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/90516",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/90516"}),`
[#90800]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/90800",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/90800"}),`
[#91445]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/91445",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/91445"}),`
[#91597]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/91597",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/91597"}),`
[#92964]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/92964",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/92964"}),`
[#93471]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/93471",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/93471"}),`
[#93612]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/93612",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/93612"}),`
[#93623]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/93623",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/93623"}),`
[#93684]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/93684",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/93684"}),`
[#93777]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/93777",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/93777"}),`
[#93831]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/93831",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/93831"}),`
[#93832]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/93832",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/93832"}),`
[#93888]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/93888",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/93888"}),`
[#94032]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/94032",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/94032"}),`
[#94066]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/94066",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/94066"}),`
[#94490]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/94490",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/94490"}),`
[#94675]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/94675",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/94675"}),`
[#94676]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/94676",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/94676"}),`
[#94736]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/94736",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/94736"}),`
[#94760]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/94760",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/94760"}),`
[#94763]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/94763",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/94763"}),`
[#94835]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/94835",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/94835"}),`
[#95087]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/95087",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/95087"}),`
[#95121]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/95121",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/95121"}),`
[#95280]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/95280",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/95280"}),`
[#95605]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/95605",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/95605"}),`
[#95672]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/95672",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/95672"}),`
[#95719]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/95719",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/95719"}),`
[#95940]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/95940",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/95940"}),`
[#95966]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/95966",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/95966"}),`
[#96083]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/96083",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/96083"}),`
[#96175]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/96175",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/96175"}),`
[#96380]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/96380",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/96380"}),`
[#96552]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/96552",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/96552"}),`
[#96991]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/96991",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/96991"}),`
[#97053]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97053",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97053"}),`
[#97078]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97078",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97078"}),`
[#97086]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97086",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97086"}),`
[#97091]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97091",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97091"}),`
[#97095]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97095",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97095"}),`
[#97127]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97127",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97127"}),`
[#97203]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97203",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97203"}),`
[#97223]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97223",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97223"}),`
[#97254]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97254",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97254"}),`
[#97265]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97265",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97265"}),`
[#97268]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97268",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97268"}),`
[#97270]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97270",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97270"}),`
[#97273]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97273",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97273"}),`
[#97275]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97275",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97275"}),`
[#97276]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97276",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97276"}),`
[#97285]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97285",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97285"}),`
[#97294]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97294",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97294"}),`
[#97295]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97295",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97295"}),`
[#97307]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97307",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97307"}),`
[#97318]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97318",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97318"}),`
[#97326]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97326",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97326"}),`
[#97331]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97331",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97331"}),`
[#97343]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97343",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97343"}),`
[#97345]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97345",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97345"}),`
[#97347]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97347",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97347"}),`
[#97359]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97359",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97359"}),`
[#97360]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97360",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97360"}),`
[#97361]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97361",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97361"}),`
[#97362]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97362",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97362"}),`
[#97363]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97363",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97363"}),`
[#97365]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97365",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97365"}),`
[#97366]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97366",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97366"}),`
[#97367]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97367",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97367"}),`
[#97368]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97368",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97368"}),`
[#97369]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97369",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97369"}),`
[#97391]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97391",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97391"}),`
[#97396]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97396",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97396"}),`
[#97399]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97399",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97399"}),`
[#97400]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97400",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97400"}),`
[#97403]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97403",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97403"}),`
[#97404]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97404",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97404"}),`
[#97405]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97405",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97405"}),`
[#97410]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97410",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97410"}),`
[#97411]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97411",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97411"}),`
[#97412]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97412",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97412"}),`
[#97413]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97413",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97413"}),`
[#97414]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97414",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97414"}),`
[#97415]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97415",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97415"}),`
[#97416]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97416",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97416"}),`
[#97417]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97417",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97417"}),`
[#97418]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97418",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97418"}),`
[#97419]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97419",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97419"}),`
[#97421]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97421",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97421"}),`
[#97422]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97422",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97422"}),`
[#97424]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97424",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97424"}),`
[#97425]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97425",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97425"}),`
[#97426]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97426",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97426"}),`
[#97428]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97428",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97428"}),`
[#97429]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97429",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97429"}),`
[#97430]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97430",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97430"}),`
[#97431]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97431",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97431"}),`
[#97434]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97434",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97434"}),`
[#97436]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97436",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97436"}),`
[#97444]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97444",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97444"}),`
[#97447]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97447",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97447"}),`
[#97448]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97448",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97448"}),`
[#97462]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97462",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97462"}),`
[#97469]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97469",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97469"}),`
[#97475]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97475",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97475"}),`
[#97479]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97479",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97479"}),`
[#97482]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97482",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97482"}),`
[#97485]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97485",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97485"}),`
[#97497]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97497",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97497"}),`
[#97502]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97502",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97502"}),`
[#97503]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97503",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97503"}),`
[#97506]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97506",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97506"}),`
[#97508]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97508",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97508"}),`
[#97509]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97509",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97509"}),`
[#97515]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97515",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97515"}),`
[#97517]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97517",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97517"}),`
[#97518]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97518",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97518"}),`
[#97524]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97524",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97524"}),`
[#97526]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97526",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97526"}),`
[#97527]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97527",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97527"}),`
[#97528]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97528",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97528"}),`
[#97529]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97529",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97529"}),`
[#97531]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97531",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97531"}),`
[#97533]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97533",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97533"}),`
[#97534]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97534",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97534"}),`
[#97546]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97546",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97546"}),`
[#97566]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97566",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97566"}),`
[#97570]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97570",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97570"}),`
[#97572]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97572",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97572"}),`
[#97582]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97582",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97582"}),`
[#97584]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97584",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97584"}),`
[#97598]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97598",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97598"}),`
[#97612]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97612",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97612"}),`
[#97618]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97618",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97618"}),`
[#97620]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97620",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97620"}),`
[#97621]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97621",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97621"}),`
[#97622]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97622",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97622"}),`
[#97623]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97623",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97623"}),`
[#97624]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97624",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97624"}),`
[#97625]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97625",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97625"}),`
[#97626]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97626",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97626"}),`
[#97627]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97627",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97627"}),`
[#97628]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97628",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97628"}),`
[#97638]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97638",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97638"}),`
[#97642]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97642",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97642"}),`
[#97646]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97646",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97646"}),`
[#97673]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97673",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97673"}),`
[#97674]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97674",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97674"}),`
[#97679]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97679",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97679"}),`
[#97680]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97680",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97680"}),`
[#97687]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97687",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97687"}),`
[#97699]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97699",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97699"}),`
[#97702]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97702",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97702"}),`
[#97712]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97712",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97712"}),`
[#97713]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97713",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97713"}),`
[#97715]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97715",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97715"}),`
[#97716]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97716",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97716"}),`
[#97728]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97728",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97728"}),`
[#97730]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97730",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97730"}),`
[#97731]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97731",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97731"}),`
[#97732]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97732",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97732"}),`
[#97733]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97733",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97733"}),`
[#97734]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97734",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97734"}),`
[#97737]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97737",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97737"}),`
[#97738]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97738",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97738"}),`
[#97739]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97739",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97739"}),`
[#97740]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97740",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97740"}),`
[#97747]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97747",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97747"}),`
[#97777]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97777",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97777"}),`
[#97779]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97779",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97779"}),`
[#97780]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97780",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97780"}),`
[#97784]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97784",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97784"}),`
[#97788]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97788",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97788"}),`
[#97790]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97790",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97790"}),`
[#97793]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97793",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97793"}),`
[#97799]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97799",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97799"}),`
[#97804]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97804",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97804"}),`
[#97821]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97821",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97821"}),`
[#97824]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97824",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97824"}),`
[#97825]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97825",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97825"}),`
[#97862]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97862",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97862"}),`
[#97863]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97863",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97863"}),`
[#97864]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97864",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97864"}),`
[#97866]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97866",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97866"}),`
[#97872]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97872",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97872"}),`
[#97874]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97874",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97874"}),`
[#97875]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97875",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97875"}),`
[#97876]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97876",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97876"}),`
[#97878]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97878",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97878"}),`
[#97879]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97879",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97879"}),`
[#97880]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97880",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97880"}),`
[#97881]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97881",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97881"}),`
[#97883]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97883",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97883"}),`
[#97895]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97895",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97895"}),`
[#97905]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97905",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97905"}),`
[#97909]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97909",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97909"}),`
[#97911]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97911",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97911"}),`
[#97912]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97912",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97912"}),`
[#97915]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97915",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97915"}),`
[#97916]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97916",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97916"}),`
[#97917]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97917",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97917"}),`
[#97918]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97918",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97918"}),`
[#97919]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97919",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97919"}),`
[#97920]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97920",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97920"}),`
[#97921]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97921",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97921"}),`
[#97923]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97923",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97923"}),`
[#97925]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97925",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97925"}),`
[#97926]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97926",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97926"}),`
[#97927]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97927",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97927"}),`
[#97929]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97929",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97929"}),`
[#97930]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97930",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97930"}),`
[#97931]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97931",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97931"}),`
[#97935]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97935",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97935"}),`
[#97938]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97938",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97938"}),`
[#97940]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97940",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97940"}),`
[#97942]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97942",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97942"}),`
[#97946]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97946",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97946"}),`
[#97947]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97947",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97947"}),`
[#97949]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97949",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97949"}),`
[#97950]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97950",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97950"}),`
[#97951]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97951",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97951"}),`
[#97952]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97952",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97952"}),`
[#97955]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97955",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97955"}),`
[#97956]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97956",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97956"}),`
[#97963]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97963",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97963"}),`
[#97964]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97964",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97964"}),`
[#97969]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97969",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97969"}),`
[#97974]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97974",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97974"}),`
[#97979]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97979",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97979"}),`
[#97980]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97980",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97980"}),`
[#97981]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97981",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97981"}),`
[#97983]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97983",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97983"}),`
[#97984]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97984",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97984"}),`
[#97985]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97985",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97985"}),`
[#97991]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97991",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97991"}),`
[#97993]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97993",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97993"}),`
[#97995]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97995",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97995"}),`
[#97997]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97997",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97997"}),`
[#97998]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/97998",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/97998"}),`
[#98000]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98000",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98000"}),`
[#98001]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98001",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98001"}),`
[#98002]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98002",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98002"}),`
[#98004]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98004",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98004"}),`
[#98012]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98012",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98012"}),`
[#98017]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98017",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98017"}),`
[#98020]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98020",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98020"}),`
[#98022]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98022",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98022"}),`
[#98023]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98023",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98023"}),`
[#98025]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98025",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98025"}),`
[#98028]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98028",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98028"}),`
[#98030]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98030",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98030"}),`
[#98034]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98034",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98034"}),`
[#98036]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98036",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98036"}),`
[#98037]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98037",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98037"}),`
[#98039]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98039",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98039"}),`
[#98042]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98042",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98042"}),`
[#98044]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98044",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98044"}),`
[#98047]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98047",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98047"}),`
[#98050]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98050",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98050"}),`
[#98051]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98051",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98051"}),`
[#98054]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98054",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98054"}),`
[#98055]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98055",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98055"}),`
[#98057]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98057",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98057"}),`
[#98058]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98058",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98058"}),`
[#98059]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98059",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98059"}),`
[#98060]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98060",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98060"}),`
[#98061]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98061",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98061"}),`
[#98062]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98062",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98062"}),`
[#98063]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98063",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98063"}),`
[#98064]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98064",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98064"}),`
[#98065]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98065",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98065"}),`
[#98067]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98067",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98067"}),`
[#98071]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98071",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98071"}),`
[#98074]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98074",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98074"}),`
[#98075]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98075",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98075"}),`
[#98077]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98077",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98077"}),`
[#98079]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98079",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98079"}),`
[#98081]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98081",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98081"}),`
[#98082]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98082",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98082"}),`
[#98086]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98086",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98086"}),`
[#98088]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98088",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98088"}),`
[#98090]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98090",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98090"}),`
[#98092]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98092",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98092"}),`
[#98097]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98097",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98097"}),`
[#98098]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98098",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98098"}),`
[#98100]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98100",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98100"}),`
[#98102]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98102",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98102"}),`
[#98103]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98103",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98103"}),`
[#98105]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98105",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98105"}),`
[#98106]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98106",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98106"}),`
[#98108]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98108",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98108"}),`
[#98109]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98109",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98109"}),`
[#98110]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98110",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98110"}),`
[#98111]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98111",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98111"}),`
[#98113]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98113",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98113"}),`
[#98117]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98117",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98117"}),`
[#98120]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98120",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98120"}),`
[#98121]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98121",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98121"}),`
[#98123]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98123",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98123"}),`
[#98126]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98126",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98126"}),`
[#98128]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98128",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98128"}),`
[#98140]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98140",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98140"}),`
[#98148]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98148",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98148"}),`
[#98149]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98149",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98149"}),`
[#98150]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98150",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98150"}),`
[#98151]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98151",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98151"}),`
[#98152]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98152",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98152"}),`
[#98153]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98153",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98153"}),`
[#98155]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98155",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98155"}),`
[#98157]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98157",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98157"}),`
[#98158]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98158",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98158"}),`
[#98159]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98159",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98159"}),`
[#98160]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98160",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98160"}),`
[#98161]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98161",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98161"}),`
[#98162]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98162",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98162"}),`
[#98165]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98165",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98165"}),`
[#98167]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98167",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98167"}),`
[#98169]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98169",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98169"}),`
[#98171]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98171",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98171"}),`
[#98172]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98172",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98172"}),`
[#98173]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98173",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98173"}),`
[#98175]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98175",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98175"}),`
[#98176]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98176",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98176"}),`
[#98177]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98177",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98177"}),`
[#98179]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98179",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98179"}),`
[#98182]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98182",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98182"}),`
[#98183]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98183",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98183"}),`
[#98184]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98184",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98184"}),`
[#98185]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98185",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98185"}),`
[#98186]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98186",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98186"}),`
[#98187]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98187",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98187"}),`
[#98188]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98188",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98188"}),`
[#98189]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98189",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98189"}),`
[#98190]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98190",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98190"}),`
[#98191]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98191",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98191"}),`
[#98192]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98192",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98192"}),`
[#98193]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98193",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98193"}),`
[#98194]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98194",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98194"}),`
[#98195]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98195",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98195"}),`
[#98196]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98196",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98196"}),`
[#98197]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98197",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98197"}),`
[#98198]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98198",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98198"}),`
[#98199]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98199",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98199"}),`
[#98200]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98200",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98200"}),`
[#98201]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98201",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98201"}),`
[#98202]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98202",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98202"}),`
[#98203]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98203",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98203"}),`
[#98204]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98204",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98204"}),`
[#98205]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98205",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98205"}),`
[#98206]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98206",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98206"}),`
[#98207]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98207",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98207"}),`
[#98208]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98208",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98208"}),`
[#98210]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98210",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98210"}),`
[#98211]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98211",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98211"}),`
[#98212]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98212",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98212"}),`
[#98213]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98213",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98213"}),`
[#98214]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98214",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98214"}),`
[#98215]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98215",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98215"}),`
[#98217]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98217",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98217"}),`
[#98223]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98223",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98223"}),`
[#98224]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98224",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98224"}),`
[#98225]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98225",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98225"}),`
[#98230]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98230",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98230"}),`
[#98232]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98232",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98232"}),`
[#98234]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98234",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98234"}),`
[#98235]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98235",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98235"}),`
[#98236]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98236",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98236"}),`
[#98238]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98238",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98238"}),`
[#98239]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98239",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98239"}),`
[#98241]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98241",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98241"}),`
[#98252]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98252",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98252"}),`
[#98254]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98254",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98254"}),`
[#98258]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98258",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98258"}),`
[#98261]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98261",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98261"}),`
[#98263]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98263",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98263"}),`
[#98265]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98265",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98265"}),`
[#98266]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98266",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98266"}),`
[#98267]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98267",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98267"}),`
[#98268]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98268",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98268"}),`
[#98269]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98269",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98269"}),`
[#98273]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98273",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98273"}),`
[#98275]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98275",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98275"}),`
[#98276]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98276",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98276"}),`
[#98277]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98277",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98277"}),`
[#98278]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98278",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98278"}),`
[#98279]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98279",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98279"}),`
[#98281]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98281",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98281"}),`
[#98282]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98282",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98282"}),`
[#98288]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98288",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98288"}),`
[#98291]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98291",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98291"}),`
[#98293]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98293",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98293"}),`
[#98297]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98297",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98297"}),`
[#98304]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98304",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98304"}),`
[#98309]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98309",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98309"}),`
[#98319]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98319",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98319"}),`
[#98320]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98320",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98320"}),`
[#98325]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98325",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98325"}),`
[#98327]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98327",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98327"}),`
[#98328]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98328",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98328"}),`
[#98331]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98331",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98331"}),`
[#98332]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98332",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98332"}),`
[#98333]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98333",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98333"}),`
[#98335]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98335",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98335"}),`
[#98336]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98336",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98336"}),`
[#98337]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98337",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98337"}),`
[#98353]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98353",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98353"}),`
[#98354]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98354",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98354"}),`
[#98355]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98355",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98355"}),`
[#98359]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98359",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98359"}),`
[#98360]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98360",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98360"}),`
[#98363]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98363",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98363"}),`
[#98366]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98366",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98366"}),`
[#98368]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98368",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98368"}),`
[#98370]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98370",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98370"}),`
[#98371]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98371",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98371"}),`
[#98372]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98372",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98372"}),`
[#98375]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98375",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98375"}),`
[#98376]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98376",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98376"}),`
[#98377]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98377",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98377"}),`
[#98378]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98378",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98378"}),`
[#98379]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98379",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98379"}),`
[#98383]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98383",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98383"}),`
[#98384]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98384",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98384"}),`
[#98385]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98385",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98385"}),`
[#98389]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98389",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98389"}),`
[#98391]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98391",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98391"}),`
[#98393]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98393",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98393"}),`
[#98394]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98394",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98394"}),`
[#98395]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98395",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98395"}),`
[#98397]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98397",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98397"}),`
[#98398]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98398",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98398"}),`
[#98399]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98399",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98399"}),`
[#98403]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98403",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98403"}),`
[#98405]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98405",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98405"}),`
[#98411]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98411",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98411"}),`
[#98412]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98412",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98412"}),`
[#98415]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98415",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98415"}),`
[#98416]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98416",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98416"}),`
[#98418]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98418",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98418"}),`
[#98420]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98420",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98420"}),`
[#98421]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98421",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98421"}),`
[#98423]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98423",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98423"}),`
[#98427]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98427",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98427"}),`
[#98429]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98429",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98429"}),`
[#98439]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98439",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98439"}),`
[#98440]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98440",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98440"}),`
[#98442]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98442",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98442"}),`
[#98443]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98443",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98443"}),`
[#98447]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98447",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98447"}),`
[#98448]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98448",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98448"}),`
[#98449]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98449",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98449"}),`
[#98450]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98450",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98450"}),`
[#98451]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98451",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98451"}),`
[#98452]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98452",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98452"}),`
[#98455]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98455",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98455"}),`
[#98458]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98458",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98458"}),`
[#98459]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98459",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98459"}),`
[#98463]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98463",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98463"}),`
[#98466]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98466",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98466"}),`
[#98467]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98467",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98467"}),`
[#98468]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98468",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98468"}),`
[#98473]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98473",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98473"}),`
[#98474]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98474",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98474"}),`
[#98476]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98476",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98476"}),`
[#98477]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98477",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98477"}),`
[#98479]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98479",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98479"}),`
[#98483]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98483",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98483"}),`
[#98485]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98485",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98485"}),`
[#98496]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98496",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98496"}),`
[#98499]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98499",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98499"}),`
[#98500]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98500",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98500"}),`
[#98502]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98502",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98502"}),`
[#98504]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98504",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98504"}),`
[#98506]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98506",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98506"}),`
[#98509]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98509",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98509"}),`
[#98510]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98510",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98510"}),`
[#98511]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98511",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98511"}),`
[#98512]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98512",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98512"}),`
[#98513]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98513",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98513"}),`
[#98514]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98514",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98514"}),`
[#98515]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98515",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98515"}),`
[#98516]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98516",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98516"}),`
[#98517]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98517",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98517"}),`
[#98525]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98525",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98525"}),`
[#98527]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98527",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98527"}),`
[#98528]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98528",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98528"}),`
[#98535]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98535",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98535"}),`
[#98536]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98536",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98536"}),`
[#98539]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98539",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98539"}),`
[#98540]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98540",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98540"}),`
[#98541]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98541",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98541"}),`
[#98542]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98542",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98542"}),`
[#98543]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98543",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98543"}),`
[#98544]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98544",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98544"}),`
[#98545]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98545",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98545"}),`
[#98546]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98546",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98546"}),`
[#98549]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98549",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98549"}),`
[#98552]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98552",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98552"}),`
[#98554]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98554",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98554"}),`
[#98555]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98555",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98555"}),`
[#98560]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98560",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98560"}),`
[#98568]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98568",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98568"}),`
[#98572]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98572",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98572"}),`
[#98573]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98573",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98573"}),`
[#98574]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98574",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98574"}),`
[#98575]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98575",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98575"}),`
[#98576]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98576",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98576"}),`
[#98577]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98577",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98577"}),`
[#98579]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98579",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98579"}),`
[#98584]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98584",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98584"}),`
[#98585]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98585",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98585"}),`
[#98587]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98587",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98587"}),`
[#98589]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98589",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98589"}),`
[#98590]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98590",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98590"}),`
[#98592]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98592",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98592"}),`
[#98593]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98593",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98593"}),`
[#98599]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98599",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98599"}),`
[#98600]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98600",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98600"}),`
[#98603]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98603",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98603"}),`
[#98609]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98609",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98609"}),`
[#98613]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98613",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98613"}),`
[#98615]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98615",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98615"}),`
[#98619]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98619",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98619"}),`
[#98620]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98620",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98620"}),`
[#98626]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98626",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98626"}),`
[#98628]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98628",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98628"}),`
[#98629]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98629",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98629"}),`
[#98630]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98630",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98630"}),`
[#98635]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98635",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98635"}),`
[#98636]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98636",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98636"}),`
[#98638]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98638",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98638"}),`
[#98639]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98639",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98639"}),`
[#98640]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98640",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98640"}),`
[#98642]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98642",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98642"}),`
[#98647]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98647",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98647"}),`
[#98648]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98648",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98648"}),`
[#98649]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98649",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98649"}),`
[#98651]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98651",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98651"}),`
[#98652]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98652",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98652"}),`
[#98656]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98656",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98656"}),`
[#98657]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98657",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98657"}),`
[#98666]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98666",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98666"}),`
[#98675]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98675",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98675"}),`
[#98682]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98682",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98682"}),`
[#98689]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98689",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98689"}),`
[#98690]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98690",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98690"}),`
[#98694]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98694",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98694"}),`
[#98695]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98695",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98695"}),`
[#98696]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98696",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98696"}),`
[#98697]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98697",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98697"}),`
[#98704]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98704",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98704"}),`
[#98705]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98705",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98705"}),`
[#98714]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98714",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98714"}),`
[#98719]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98719",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98719"}),`
[#98720]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98720",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98720"}),`
[#98721]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98721",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98721"}),`
[#98723]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98723",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98723"}),`
[#98724]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98724",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98724"}),`
[#98725]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98725",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98725"}),`
[#98726]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98726",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98726"}),`
[#98727]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98727",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98727"}),`
[#98728]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98728",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98728"}),`
[#98730]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98730",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98730"}),`
[#98731]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98731",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98731"}),`
[#98732]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98732",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98732"}),`
[#98734]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98734",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98734"}),`
[#98737]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98737",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98737"}),`
[#98741]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98741",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98741"}),`
[#98744]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98744",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98744"}),`
[#98747]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98747",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98747"}),`
[#98748]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98748",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98748"}),`
[#98750]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98750",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98750"}),`
[#98751]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98751",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98751"}),`
[#98754]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98754",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98754"}),`
[#98755]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98755",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98755"}),`
[#98758]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98758",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98758"}),`
[#98759]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98759",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98759"}),`
[#98760]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98760",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98760"}),`
[#98761]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98761",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98761"}),`
[#98764]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98764",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98764"}),`
[#98765]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98765",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98765"}),`
[#98766]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98766",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98766"}),`
[#98771]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98771",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98771"}),`
[#98772]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98772",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98772"}),`
[#98773]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98773",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98773"}),`
[#98774]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98774",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98774"}),`
[#98775]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98775",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98775"}),`
[#98776]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98776",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98776"}),`
[#98777]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98777",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98777"}),`
[#98778]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98778",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98778"}),`
[#98779]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98779",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98779"}),`
[#98780]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98780",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98780"}),`
[#98782]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98782",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98782"}),`
[#98783]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98783",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98783"}),`
[#98784]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98784",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98784"}),`
[#98787]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98787",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98787"}),`
[#98791]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98791",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98791"}),`
[#98792]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98792",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98792"}),`
[#98795]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98795",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98795"}),`
[#98796]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98796",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98796"}),`
[#98797]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98797",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98797"}),`
[#98798]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98798",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98798"}),`
[#98799]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98799",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98799"}),`
[#98803]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98803",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98803"}),`
[#98805]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98805",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98805"}),`
[#98806]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98806",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98806"}),`
[#98807]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98807",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98807"}),`
[#98810]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98810",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98810"}),`
[#98812]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98812",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98812"}),`
[#98813]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98813",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98813"}),`
[#98814]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98814",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98814"}),`
[#98815]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98815",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98815"}),`
[#98821]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98821",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98821"}),`
[#98824]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98824",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98824"}),`
[#98826]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98826",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98826"}),`
[#98827]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98827",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98827"}),`
[#98828]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98828",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98828"}),`
[#98829]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98829",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98829"}),`
[#98830]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98830",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98830"}),`
[#98831]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98831",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98831"}),`
[#98834]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98834",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98834"}),`
[#98835]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98835",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98835"}),`
[#98836]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98836",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98836"}),`
[#98838]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98838",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98838"}),`
[#98839]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98839",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98839"}),`
[#98840]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98840",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98840"}),`
[#98843]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98843",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98843"}),`
[#98844]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98844",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98844"}),`
[#98845]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98845",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98845"}),`
[#98847]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98847",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98847"}),`
[#98857]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98857",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98857"}),`
[#98863]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98863",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98863"}),`
[#98864]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98864",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98864"}),`
[#98865]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98865",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98865"}),`
[#98870]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98870",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98870"}),`
[#98871]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98871",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98871"}),`
[#98872]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98872",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98872"}),`
[#98873]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98873",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98873"}),`
[#98874]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98874",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98874"}),`
[#98877]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98877",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98877"}),`
[#98880]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98880",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98880"}),`
[#98881]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98881",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98881"}),`
[#98882]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98882",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98882"}),`
[#98883]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98883",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98883"}),`
[#98884]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98884",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98884"}),`
[#98886]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98886",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98886"}),`
[#98888]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98888",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98888"}),`
[#98893]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98893",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98893"}),`
[#98894]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98894",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98894"}),`
[#98898]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98898",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98898"}),`
[#98899]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98899",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98899"}),`
[#98901]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98901",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98901"}),`
[#98902]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98902",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98902"}),`
[#98903]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98903",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98903"}),`
[#98904]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98904",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98904"}),`
[#98905]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98905",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98905"}),`
[#98906]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98906",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98906"}),`
[#98907]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98907",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98907"}),`
[#98908]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98908",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98908"}),`
[#98909]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98909",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98909"}),`
[#98910]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98910",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98910"}),`
[#98911]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98911",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98911"}),`
[#98912]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98912",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98912"}),`
[#98913]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98913",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98913"}),`
[#98914]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98914",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98914"}),`
[#98915]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98915",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98915"}),`
[#98916]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98916",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98916"}),`
[#98917]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98917",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98917"}),`
[#98918]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98918",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98918"}),`
[#98919]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98919",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98919"}),`
[#98921]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98921",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98921"}),`
[#98923]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98923",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98923"}),`
[#98924]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98924",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98924"}),`
[#98925]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98925",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98925"}),`
[#98927]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98927",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98927"}),`
[#98928]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98928",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98928"}),`
[#98932]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98932",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98932"}),`
[#98935]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98935",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98935"}),`
[#98937]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98937",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98937"}),`
[#98938]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98938",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98938"}),`
[#98940]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98940",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98940"}),`
[#98941]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98941",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98941"}),`
[#98945]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98945",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98945"}),`
[#98947]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98947",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98947"}),`
[#98948]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98948",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98948"}),`
[#98950]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98950",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98950"}),`
[#98951]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98951",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98951"}),`
[#98952]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98952",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98952"}),`
[#98953]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98953",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98953"}),`
[#98956]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98956",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98956"}),`
[#98957]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98957",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98957"}),`
[#98958]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98958",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98958"}),`
[#98959]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98959",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98959"}),`
[#98961]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98961",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98961"}),`
[#98962]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98962",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98962"}),`
[#98963]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98963",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98963"}),`
[#98964]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98964",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98964"}),`
[#98965]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98965",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98965"}),`
[#98970]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98970",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98970"}),`
[#98971]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98971",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98971"}),`
[#98972]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98972",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98972"}),`
[#98973]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98973",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98973"}),`
[#98976]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98976",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98976"}),`
[#98978]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98978",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98978"}),`
[#98981]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98981",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98981"}),`
[#98982]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98982",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98982"}),`
[#98983]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98983",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98983"}),`
[#98984]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98984",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98984"}),`
[#98989]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98989",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98989"}),`
[#98991]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98991",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98991"}),`
[#98995]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98995",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98995"}),`
[#98997]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98997",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98997"}),`
[#98998]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/98998",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/98998"}),`
[#99001]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99001",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99001"}),`
[#99002]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99002",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99002"}),`
[#99003]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99003",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99003"}),`
[#99004]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99004",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99004"}),`
[#99008]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99008",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99008"}),`
[#99010]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99010",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99010"}),`
[#99012]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99012",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99012"}),`
[#99013]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99013",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99013"}),`
[#99014]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99014",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99014"}),`
[#99015]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99015",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99015"}),`
[#99016]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99016",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99016"}),`
[#99018]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99018",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99018"}),`
[#99019]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99019",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99019"}),`
[#99022]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99022",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99022"}),`
[#99023]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99023",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99023"}),`
[#99025]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99025",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99025"}),`
[#99027]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99027",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99027"}),`
[#99028]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99028",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99028"}),`
[#99029]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99029",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99029"}),`
[#99030]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99030",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99030"}),`
[#99031]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99031",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99031"}),`
[#99032]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99032",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99032"}),`
[#99033]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99033",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99033"}),`
[#99034]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99034",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99034"}),`
[#99035]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99035",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99035"}),`
[#99036]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99036",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99036"}),`
[#99037]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99037",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99037"}),`
[#99038]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99038",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99038"}),`
[#99039]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99039",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99039"}),`
[#99040]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99040",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99040"}),`
[#99041]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99041",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99041"}),`
[#99042]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99042",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99042"}),`
[#99043]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99043",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99043"}),`
[#99044]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99044",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99044"}),`
[#99045]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99045",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99045"}),`
[#99046]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99046",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99046"}),`
[#99047]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99047",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99047"}),`
[#99048]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99048",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99048"}),`
[#99049]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99049",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99049"}),`
[#99052]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99052",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99052"}),`
[#99057]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99057",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99057"}),`
[#99058]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99058",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99058"}),`
[#99059]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99059",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99059"}),`
[#99066]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99066",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99066"}),`
[#99067]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99067",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99067"}),`
[#99071]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99071",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99071"}),`
[#99077]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99077",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99077"}),`
[#99079]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99079",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99079"}),`
[#99080]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99080",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99080"}),`
[#99081]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99081",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99081"}),`
[#99084]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99084",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99084"}),`
[#99085]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99085",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99085"}),`
[#99086]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99086",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99086"}),`
[#99089]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99089",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99089"}),`
[#99091]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99091",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99091"}),`
[#99093]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99093",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99093"}),`
[#99103]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99103",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99103"}),`
[#99108]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99108",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99108"}),`
[#99110]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99110",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99110"}),`
[#99114]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99114",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99114"}),`
[#99115]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99115",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99115"}),`
[#99117]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99117",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99117"}),`
[#99123]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99123",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99123"}),`
[#99129]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99129",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99129"}),`
[#99130]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99130",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99130"}),`
[#99131]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99131",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99131"}),`
[#99132]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99132",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99132"}),`
[#99133]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99133",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99133"}),`
[#99134]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99134",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99134"}),`
[#99135]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99135",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99135"}),`
[#99136]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99136",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99136"}),`
[#99138]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99138",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99138"}),`
[#99139]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99139",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99139"}),`
[#99140]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99140",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99140"}),`
[#99141]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99141",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99141"}),`
[#99142]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99142",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99142"}),`
[#99144]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99144",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99144"}),`
[#99145]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99145",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99145"}),`
[#99146]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99146",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99146"}),`
[#99147]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99147",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99147"}),`
[#99149]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99149",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99149"}),`
[#99150]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99150",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99150"}),`
[#99151]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99151",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99151"}),`
[#99153]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99153",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99153"}),`
[#99155]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99155",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99155"}),`
[#99156]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99156",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99156"}),`
[#99157]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99157",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99157"}),`
[#99161]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99161",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99161"}),`
[#99165]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99165",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99165"}),`
[#99167]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99167",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99167"}),`
[#99168]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99168",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99168"}),`
[#99172]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99172",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99172"}),`
[#99177]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99177",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99177"}),`
[#99183]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99183",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99183"}),`
[#99188]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99188",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99188"}),`
[#99189]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99189",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99189"}),`
[#99190]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99190",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99190"}),`
[#99195]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99195",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99195"}),`
[#99196]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99196",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99196"}),`
[#99197]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99197",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99197"}),`
[#99198]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99198",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99198"}),`
[#99200]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99200",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99200"}),`
[#99202]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99202",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99202"}),`
[#99203]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99203",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99203"}),`
[#99204]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99204",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99204"}),`
[#99205]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99205",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99205"}),`
[#99207]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99207",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99207"}),`
[#99210]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99210",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99210"}),`
[#99211]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99211",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99211"}),`
[#99213]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99213",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99213"}),`
[#99214]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99214",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99214"}),`
[#99215]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99215",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99215"}),`
[#99216]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99216",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99216"}),`
[#99217]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99217",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99217"}),`
[#99219]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99219",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99219"}),`
[#99220]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99220",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99220"}),`
[#99222]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99222",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99222"}),`
[#99223]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99223",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99223"}),`
[#99224]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99224",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99224"}),`
[#99225]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99225",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99225"}),`
[#99226]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99226",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99226"}),`
[#99227]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99227",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99227"}),`
[#99230]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99230",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99230"}),`
[#99232]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99232",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99232"}),`
[#99237]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99237",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99237"}),`
[#99238]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99238",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99238"}),`
[#99239]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99239",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99239"}),`
[#99241]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99241",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99241"}),`
[#99248]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99248",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99248"}),`
[#99250]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99250",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99250"}),`
[#99252]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99252",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99252"}),`
[#99253]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99253",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99253"}),`
[#99254]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99254",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99254"}),`
[#99259]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99259",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99259"}),`
[#99260]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99260",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99260"}),`
[#99261]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99261",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99261"}),`
[#99263]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99263",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99263"}),`
[#99268]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99268",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99268"}),`
[#99269]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99269",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99269"}),`
[#99270]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99270",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99270"}),`
[#99273]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99273",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99273"}),`
[#99275]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99275",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99275"}),`
[#99276]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99276",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99276"}),`
[#99277]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99277",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99277"}),`
[#99278]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99278",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99278"}),`
[#99280]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99280",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99280"}),`
[#99281]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99281",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99281"}),`
[#99282]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99282",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99282"}),`
[#99283]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99283",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99283"}),`
[#99286]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99286",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99286"}),`
[#99288]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99288",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99288"}),`
[#99289]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99289",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99289"}),`
[#99296]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99296",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99296"}),`
[#99297]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99297",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99297"}),`
[#99300]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99300",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99300"}),`
[#99312]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99312",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99312"}),`
[#99314]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99314",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99314"}),`
[#99316]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99316",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99316"}),`
[#99317]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99317",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99317"}),`
[#99318]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99318",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99318"}),`
[#99319]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99319",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99319"}),`
[#99322]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99322",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99322"}),`
[#99323]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99323",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99323"}),`
[#99327]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99327",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99327"}),`
[#99328]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99328",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99328"}),`
[#99331]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99331",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99331"}),`
[#99332]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99332",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99332"}),`
[#99334]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99334",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99334"}),`
[#99336]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99336",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99336"}),`
[#99337]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99337",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99337"}),`
[#99339]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99339",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99339"}),`
[#99340]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99340",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99340"}),`
[#99341]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99341",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99341"}),`
[#99347]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99347",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99347"}),`
[#99368]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99368",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99368"}),`
[#99373]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99373",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99373"}),`
[#99374]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99374",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99374"}),`
[#99376]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99376",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99376"}),`
[#99377]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99377",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99377"}),`
[#99379]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99379",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99379"}),`
[#99381]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99381",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99381"}),`
[#99391]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99391",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99391"}),`
[#99394]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99394",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99394"}),`
[#99399]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99399",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99399"}),`
[#99403]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99403",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99403"}),`
[#99405]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99405",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99405"}),`
[#99410]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99410",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99410"}),`
[#99414]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99414",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99414"}),`
[#99418]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99418",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99418"}),`
[#99425]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99425",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99425"}),`
[#99429]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99429",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99429"}),`
[#99431]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99431",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99431"}),`
[#99445]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99445",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99445"}),`
[#99452]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99452",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99452"}),`
[#99455]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99455",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99455"}),`
[#99456]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99456",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99456"}),`
[#99461]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99461",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99461"}),`
[#99463]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99463",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99463"}),`
[#99464]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99464",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99464"}),`
[#99477]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99477",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99477"}),`
[#99485]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99485",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99485"}),`
[#99490]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99490",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99490"}),`
[#99509]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99509",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99509"}),`
[#99514]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99514",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99514"}),`
[#99520]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99520",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99520"}),`
[#99530]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99530",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99530"}),`
[#99533]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99533",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99533"}),`
[#99540]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99540",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99540"}),`
[#99541]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99541",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99541"}),`
[#99547]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99547",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99547"}),`
[#99548]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99548",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99548"}),`
[#99561]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99561",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99561"}),`
[#99562]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99562",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99562"}),`
[#99571]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99571",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99571"}),`
[#99572]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99572",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99572"}),`
[#99574]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99574",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99574"}),`
[#99604]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99604",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99604"}),`
[#99613]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99613",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99613"}),`
[#99636]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99636",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99636"}),`
[#99640]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99640",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99640"}),`
[#99641]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99641",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99641"}),`
[#99644]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99644",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99644"}),`
[#99645]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99645",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99645"}),`
[#99647]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99647",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99647"}),`
[#99652]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99652",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99652"}),`
[#99669]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99669",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99669"}),`
[#99677]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99677",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99677"}),`
[#99679]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99679",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99679"}),`
[#99680]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99680",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99680"}),`
[#99685]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99685",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99685"}),`
[#99686]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99686",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99686"}),`
[#99698]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99698",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99698"}),`
[#99708]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99708",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99708"}),`
[#99714]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99714",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99714"}),`
[#99715]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99715",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99715"}),`
[#99716]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99716",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99716"}),`
[#99720]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99720",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99720"}),`
[#99722]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99722",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99722"}),`
[#99723]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99723",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99723"}),`
[#99733]: `,(0,s.jsx)(t.a,{href:"https://github.com/home-assistant/core/pull/99733",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/core/pull/99733"}),`
[@AustinBrunkhorst]: `,(0,s.jsx)(t.a,{href:"https://github.com/AustinBrunkhorst",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/AustinBrunkhorst"}),`
[@Bre77]: `,(0,s.jsx)(t.a,{href:"https://github.com/Bre77",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Bre77"}),`
[@Cereal2nd]: `,(0,s.jsx)(t.a,{href:"https://github.com/Cereal2nd",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Cereal2nd"}),`
[@Cisien]: `,(0,s.jsx)(t.a,{href:"https://github.com/Cisien",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Cisien"}),`
[@CoMPaTech]: `,(0,s.jsx)(t.a,{href:"https://github.com/CoMPaTech",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/CoMPaTech"}),`
[@Danielhiversen]: `,(0,s.jsx)(t.a,{href:"https://github.com/Danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Danielhiversen"}),`
[@DeerMaximum]: `,(0,s.jsx)(t.a,{href:"https://github.com/DeerMaximum",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/DeerMaximum"}),`
[@Ernst79]: `,(0,s.jsx)(t.a,{href:"https://github.com/Ernst79",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Ernst79"}),`
[@G-Two]: `,(0,s.jsx)(t.a,{href:"https://github.com/G-Two",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/G-Two"}),`
[@GrumpyMeow]: `,(0,s.jsx)(t.a,{href:"https://github.com/GrumpyMeow",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/GrumpyMeow"}),`
[@JasonCook599]: `,(0,s.jsx)(t.a,{href:"https://github.com/JasonCook599",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/JasonCook599"}),`
[@Jc2k]: `,(0,s.jsx)(t.a,{href:"https://github.com/Jc2k",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Jc2k"}),`
[@Kane610]: `,(0,s.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Kane610"}),`
[@LaStrada]: `,(0,s.jsx)(t.a,{href:"https://github.com/LaStrada",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/LaStrada"}),`
[@Lash-L]: `,(0,s.jsx)(t.a,{href:"https://github.com/Lash-L",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Lash-L"}),`
[@MartinHjelmare]: `,(0,s.jsx)(t.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/MartinHjelmare"}),`
[@Michal4K]: `,(0,s.jsx)(t.a,{href:"https://github.com/Michal4K",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Michal4K"}),`
[@Mr-Ker]: `,(0,s.jsx)(t.a,{href:"https://github.com/Mr-Ker",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Mr-Ker"}),`
[@Noltari]: `,(0,s.jsx)(t.a,{href:"https://github.com/Noltari",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Noltari"}),`
[@Ongion]: `,(0,s.jsx)(t.a,{href:"https://github.com/Ongion",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Ongion"}),`
[@Quentame]: `,(0,s.jsx)(t.a,{href:"https://github.com/Quentame",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Quentame"}),`
[@RenierM26]: `,(0,s.jsx)(t.a,{href:"https://github.com/RenierM26",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/RenierM26"}),`
[@RoboMagus]: `,(0,s.jsx)(t.a,{href:"https://github.com/RoboMagus",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/RoboMagus"}),`
[@Sebmaster]: `,(0,s.jsx)(t.a,{href:"https://github.com/Sebmaster",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Sebmaster"}),`
[@Shutgun]: `,(0,s.jsx)(t.a,{href:"https://github.com/Shutgun",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Shutgun"}),`
[@StephanU]: `,(0,s.jsx)(t.a,{href:"https://github.com/StephanU",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/StephanU"}),`
[@StevenLooman]: `,(0,s.jsx)(t.a,{href:"https://github.com/StevenLooman",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/StevenLooman"}),`
[@String-656]: `,(0,s.jsx)(t.a,{href:"https://github.com/String-656",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/String-656"}),`
[@abmantis]: `,(0,s.jsx)(t.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/abmantis"}),`
[@agners]: `,(0,s.jsx)(t.a,{href:"https://github.com/agners",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/agners"}),`
[@albertogeniola]: `,(0,s.jsx)(t.a,{href:"https://github.com/albertogeniola",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/albertogeniola"}),`
[@allenporter]: `,(0,s.jsx)(t.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/allenporter"}),`
[@andresb5555]: `,(0,s.jsx)(t.a,{href:"https://github.com/andresb5555",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/andresb5555"}),`
[@apbarratt]: `,(0,s.jsx)(t.a,{href:"https://github.com/apbarratt",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/apbarratt"}),`
[@arkid15r]: `,(0,s.jsx)(t.a,{href:"https://github.com/arkid15r",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/arkid15r"}),`
[@asymworks]: `,(0,s.jsx)(t.a,{href:"https://github.com/asymworks",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/asymworks"}),`
[@bachya]: `,(0,s.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bachya"}),`
[@baflo]: `,(0,s.jsx)(t.a,{href:"https://github.com/baflo",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/baflo"}),`
[@balloob]: `,(0,s.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/balloob"}),`
[@bazwilliams]: `,(0,s.jsx)(t.a,{href:"https://github.com/bazwilliams",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bazwilliams"}),`
[@bdraco]: `,(0,s.jsx)(t.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bdraco"}),`
[@bieniu]: `,(0,s.jsx)(t.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bieniu"}),`
[@boswelja]: `,(0,s.jsx)(t.a,{href:"https://github.com/boswelja",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/boswelja"}),`
[@bouwew]: `,(0,s.jsx)(t.a,{href:"https://github.com/bouwew",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bouwew"}),`
[@bramkragten]: `,(0,s.jsx)(t.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bramkragten"}),`
[@brunoenten]: `,(0,s.jsx)(t.a,{href:"https://github.com/brunoenten",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/brunoenten"}),`
[@cdce8p]: `,(0,s.jsx)(t.a,{href:"https://github.com/cdce8p",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cdce8p"}),`
[@cgarwood]: `,(0,s.jsx)(t.a,{href:"https://github.com/cgarwood",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cgarwood"}),`
[@chemelli74]: `,(0,s.jsx)(t.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/chemelli74"}),`
[@ctalkington]: `,(0,s.jsx)(t.a,{href:"https://github.com/ctalkington",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ctalkington"}),`
[@dalinicus]: `,(0,s.jsx)(t.a,{href:"https://github.com/dalinicus",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dalinicus"}),`
[@dgomes]: `,(0,s.jsx)(t.a,{href:"https://github.com/dgomes",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dgomes"}),`
[@dirrgang]: `,(0,s.jsx)(t.a,{href:"https://github.com/dirrgang",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dirrgang"}),`
[@dknowles2]: `,(0,s.jsx)(t.a,{href:"https://github.com/dknowles2",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dknowles2"}),`
[@dougiteixeira]: `,(0,s.jsx)(t.a,{href:"https://github.com/dougiteixeira",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dougiteixeira"}),`
[@edenhaus]: `,(0,s.jsx)(t.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/edenhaus"}),`
[@eifinger]: `,(0,s.jsx)(t.a,{href:"https://github.com/eifinger",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/eifinger"}),`
[@elmurato]: `,(0,s.jsx)(t.a,{href:"https://github.com/elmurato",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/elmurato"}),`
[@elupus]: `,(0,s.jsx)(t.a,{href:"https://github.com/elupus",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/elupus"}),`
[@emmaguy]: `,(0,s.jsx)(t.a,{href:"https://github.com/emmaguy",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/emmaguy"}),`
[@emontnemery]: `,(0,s.jsx)(t.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/emontnemery"}),`
[@engrbm87]: `,(0,s.jsx)(t.a,{href:"https://github.com/engrbm87",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/engrbm87"}),`
[@epenet]: `,(0,s.jsx)(t.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/epenet"}),`
[@erwindouna]: `,(0,s.jsx)(t.a,{href:"https://github.com/erwindouna",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/erwindouna"}),`
[@escoand]: `,(0,s.jsx)(t.a,{href:"https://github.com/escoand",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/escoand"}),`
[@esev]: `,(0,s.jsx)(t.a,{href:"https://github.com/esev",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/esev"}),`
[@farmio]: `,(0,s.jsx)(t.a,{href:"https://github.com/farmio",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/farmio"}),`
[@freedreamer82]: `,(0,s.jsx)(t.a,{href:"https://github.com/freedreamer82",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/freedreamer82"}),`
[@frenck]: `,(0,s.jsx)(t.a,{href:"https://github.com/frenck",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/frenck"}),`
[@gjohansson-ST]: `,(0,s.jsx)(t.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/gjohansson-ST"}),`
[@gtjadsonsantos]: `,(0,s.jsx)(t.a,{href:"https://github.com/gtjadsonsantos",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/gtjadsonsantos"}),`
[@h3l1o5]: `,(0,s.jsx)(t.a,{href:"https://github.com/h3l1o5",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/h3l1o5"}),`
[@hahn-th]: `,(0,s.jsx)(t.a,{href:"https://github.com/hahn-th",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/hahn-th"}),`
[@hesselonline]: `,(0,s.jsx)(t.a,{href:"https://github.com/hesselonline",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/hesselonline"}),`
[@iMicknl]: `,(0,s.jsx)(t.a,{href:"https://github.com/iMicknl",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/iMicknl"}),`
[@itpeters]: `,(0,s.jsx)(t.a,{href:"https://github.com/itpeters",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/itpeters"}),`
[@jakecolman]: `,(0,s.jsx)(t.a,{href:"https://github.com/jakecolman",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jakecolman"}),`
[@janiversen]: `,(0,s.jsx)(t.a,{href:"https://github.com/janiversen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/janiversen"}),`
[@janmolemans]: `,(0,s.jsx)(t.a,{href:"https://github.com/janmolemans",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/janmolemans"}),`
[@jbouwh]: `,(0,s.jsx)(t.a,{href:"https://github.com/jbouwh",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jbouwh"}),`
[@jesserockz]: `,(0,s.jsx)(t.a,{href:"https://github.com/jesserockz",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jesserockz"}),`
[@jfroy]: `,(0,s.jsx)(t.a,{href:"https://github.com/jfroy",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jfroy"}),`
[@jimmyd-be]: `,(0,s.jsx)(t.a,{href:"https://github.com/jimmyd-be",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jimmyd-be"}),`
[@joanwa]: `,(0,s.jsx)(t.a,{href:"https://github.com/joanwa",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/joanwa"}),`
[@joostlek]: `,(0,s.jsx)(t.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/joostlek"}),`
[@jpbede]: `,(0,s.jsx)(t.a,{href:"https://github.com/jpbede",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jpbede"}),`
[@jschlyter]: `,(0,s.jsx)(t.a,{href:"https://github.com/jschlyter",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jschlyter"}),`
[@kbickar]: `,(0,s.jsx)(t.a,{href:"https://github.com/kbickar",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kbickar"}),`
[@kel30a]: `,(0,s.jsx)(t.a,{href:"https://github.com/kel30a",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kel30a"}),`
[@killer0071234]: `,(0,s.jsx)(t.a,{href:"https://github.com/killer0071234",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/killer0071234"}),`
[@klaasnicolaas]: `,(0,s.jsx)(t.a,{href:"https://github.com/klaasnicolaas",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/klaasnicolaas"}),`
[@lanrat]: `,(0,s.jsx)(t.a,{href:"https://github.com/lanrat",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/lanrat"}),`
[@liangjia2019]: `,(0,s.jsx)(t.a,{href:"https://github.com/liangjia2019",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/liangjia2019"}),`
[@lindhe]: `,(0,s.jsx)(t.a,{href:"https://github.com/lindhe",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/lindhe"}),`
[@liudger]: `,(0,s.jsx)(t.a,{href:"https://github.com/liudger",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/liudger"}),`
[@ludeeus]: `,(0,s.jsx)(t.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ludeeus"}),`
[@lymanepp]: `,(0,s.jsx)(t.a,{href:"https://github.com/lymanepp",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/lymanepp"}),`
[@marcheologo]: `,(0,s.jsx)(t.a,{href:"https://github.com/marcheologo",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/marcheologo"}),`
[@maxcanna]: `,(0,s.jsx)(t.a,{href:"https://github.com/maxcanna",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/maxcanna"}),`
[@mbo18]: `,(0,s.jsx)(t.a,{href:"https://github.com/mbo18",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mbo18"}),`
[@mdegat01]: `,(0,s.jsx)(t.a,{href:"https://github.com/mdegat01",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mdegat01"}),`
[@mercenaruss]: `,(0,s.jsx)(t.a,{href:"https://github.com/mercenaruss",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mercenaruss"}),`
[@mheath]: `,(0,s.jsx)(t.a,{href:"https://github.com/mheath",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mheath"}),`
[@mib1185]: `,(0,s.jsx)(t.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mib1185"}),`
[@mikeodr]: `,(0,s.jsx)(t.a,{href:"https://github.com/mikeodr",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mikeodr"}),`
[@mikewoudenberg]: `,(0,s.jsx)(t.a,{href:"https://github.com/mikewoudenberg",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mikewoudenberg"}),`
[@mikey0000]: `,(0,s.jsx)(t.a,{href:"https://github.com/mikey0000",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mikey0000"}),`
[@mkmer]: `,(0,s.jsx)(t.a,{href:"https://github.com/mkmer",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mkmer"}),`
[@natekspencer]: `,(0,s.jsx)(t.a,{href:"https://github.com/natekspencer",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/natekspencer"}),`
[@niro1987]: `,(0,s.jsx)(t.a,{href:"https://github.com/niro1987",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/niro1987"}),`
[@oandrew]: `,(0,s.jsx)(t.a,{href:"https://github.com/oandrew",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/oandrew"}),`
[@ollo69]: `,(0,s.jsx)(t.a,{href:"https://github.com/ollo69",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ollo69"}),`
[@oyvindwe]: `,(0,s.jsx)(t.a,{href:"https://github.com/oyvindwe",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/oyvindwe"}),`
[@paravoid]: `,(0,s.jsx)(t.a,{href:"https://github.com/paravoid",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/paravoid"}),`
[@piitaya]: `,(0,s.jsx)(t.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/piitaya"}),`
[@pnbruckner]: `,(0,s.jsx)(t.a,{href:"https://github.com/pnbruckner",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pnbruckner"}),`
[@puddly]: `,(0,s.jsx)(t.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/puddly"}),`
[@raman325]: `,(0,s.jsx)(t.a,{href:"https://github.com/raman325",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/raman325"}),`
[@ratsept]: `,(0,s.jsx)(t.a,{href:"https://github.com/ratsept",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ratsept"}),`
[@rcloran]: `,(0,s.jsx)(t.a,{href:"https://github.com/rcloran",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rcloran"}),`
[@rct]: `,(0,s.jsx)(t.a,{href:"https://github.com/rct",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rct"}),`
[@reedy]: `,(0,s.jsx)(t.a,{href:"https://github.com/reedy",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/reedy"}),`
[@rikroe]: `,(0,s.jsx)(t.a,{href:"https://github.com/rikroe",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rikroe"}),`
[@riokuu]: `,(0,s.jsx)(t.a,{href:"https://github.com/riokuu",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/riokuu"}),`
[@scop]: `,(0,s.jsx)(t.a,{href:"https://github.com/scop",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/scop"}),`
[@slovdahl]: `,(0,s.jsx)(t.a,{href:"https://github.com/slovdahl",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/slovdahl"}),`
[@starkillerOG]: `,(0,s.jsx)(t.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/starkillerOG"}),`
[@synesthesiam]: `,(0,s.jsx)(t.a,{href:"https://github.com/synesthesiam",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/synesthesiam"}),`
[@thecode]: `,(0,s.jsx)(t.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/thecode"}),`
[@timmo001]: `,(0,s.jsx)(t.a,{href:"https://github.com/timmo001",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/timmo001"}),`
[@tronikos]: `,(0,s.jsx)(t.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tronikos"}),`
[@uvjustin]: `,(0,s.jsx)(t.a,{href:"https://github.com/uvjustin",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/uvjustin"}),`
[@wlcrs]: `,(0,s.jsx)(t.a,{href:"https://github.com/wlcrs",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/wlcrs"}),`
[abode docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/abode/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/abode/"}),`
[accuweather docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/accuweather/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/accuweather/"}),`
[acmeda docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/acmeda/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/acmeda/"}),`
[adax docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/adax/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/adax/"}),`
[adguard docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/adguard/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/adguard/"}),`
[ads docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/ads/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/ads/"}),`
[aemet docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/aemet/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/aemet/"}),`
[airly docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/airly/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/airly/"}),`
[airnow docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/airnow/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/airnow/"}),`
[airthings_ble docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/airthings_ble/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/airthings_ble/"}),`
[airtouch4 docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/airtouch4/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/airtouch4/"}),`
[airvisual docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/airvisual/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/airvisual/"}),`
[airvisual_pro docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/airvisual_pro/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/airvisual_pro/"}),`
[airzone docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/airzone/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/airzone/"}),`
[airzone_cloud docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/airzone_cloud/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/airzone_cloud/"}),`
[alarmdecoder docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/alarmdecoder/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/alarmdecoder/"}),`
[alexa docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/alexa/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/alexa/"}),`
[amazon_polly docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/amazon_polly/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/amazon_polly/"}),`
[ambient_station docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/ambient_station/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/ambient_station/"}),`
[androidtv_remote docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/androidtv_remote/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/androidtv_remote/"}),`
[anova docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/anova/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/anova/"}),`
[anthemav docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/anthemav/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/anthemav/"}),`
[api docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/api/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/api/"}),`
[arcam_fmj docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/arcam_fmj/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/arcam_fmj/"}),`
[aseko_pool_live docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/aseko_pool_live/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/aseko_pool_live/"}),`
[assist_pipeline docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/assist_pipeline/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/assist_pipeline/"}),`
[asuswrt docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/asuswrt/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/asuswrt/"}),`
[august docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/august/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/august/"}),`
[aurora docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/aurora/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/aurora/"}),`
[aussie_broadband docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/aussie_broadband/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/aussie_broadband/"}),`
[auth docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/auth/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/auth/"}),`
[automation docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/automation/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/automation/"}),`
[aws docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/aws/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/aws/"}),`
[axis docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/axis/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/axis/"}),`
[baf docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/baf/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/baf/"}),`
[balboa docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/balboa/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/balboa/"}),`
[blebox docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/blebox/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/blebox/"}),`
[blink docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/blink/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/blink/"}),`
[bluetooth docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/bluetooth/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/bluetooth/"}),`
[bmw_connected_drive docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/bmw_connected_drive/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/bmw_connected_drive/"}),`
[bond docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/bond/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/bond/"}),`
[bosch_shc docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/bosch_shc/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/bosch_shc/"}),`
[brother docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/brother/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/brother/"}),`
[bsblan docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/bsblan/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/bsblan/"}),`
[bthome docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/bthome/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/bthome/"}),`
[buienradar docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/buienradar/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/buienradar/"}),`
[caldav docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/caldav/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/caldav/"}),`
[calendar docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/calendar/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/calendar/"}),`
[camera docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/camera/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/camera/"}),`
[cert_expiry docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/cert_expiry/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/cert_expiry/"}),`
[cloud docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/cloud/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/cloud/"}),`
[co2signal docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/co2signal/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/co2signal/"}),`
[coinbase docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/coinbase/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/coinbase/"}),`
[comelit docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/comelit/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/comelit/"}),`
[command_line docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/command_line/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/command_line/"}),`
[coned docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/coned/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/coned/"}),`
[config docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/config/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/config/"}),`
[conversation docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/conversation/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/conversation/"}),`
[coolmaster docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/coolmaster/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/coolmaster/"}),`
[cpuspeed docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/cpuspeed/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/cpuspeed/"}),`
[daikin docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/daikin/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/daikin/"}),`
[deconz docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/deconz/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/deconz/"}),`
[deluge docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/deluge/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/deluge/"}),`
[demo docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/demo/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/demo/"}),`
[denonavr docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/denonavr/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/denonavr/"}),`
[derivative docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/derivative/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/derivative/"}),`
[device_automation docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/device_automation/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/device_automation/"}),`
[device_tracker docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/device_tracker/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/device_tracker/"}),`
[devolo_home_network docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/devolo_home_network/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/devolo_home_network/"}),`
[dexcom docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/dexcom/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/dexcom/"}),`
[directv docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/directv/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/directv/"}),`
[discovergy docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/discovergy/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/discovergy/"}),`
[dlna_dmr docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/dlna_dmr/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/dlna_dmr/"}),`
[dlna_dms docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/dlna_dms/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/dlna_dms/"}),`
[doorbird docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/doorbird/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/doorbird/"}),`
[dunehd docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/dunehd/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/dunehd/"}),`
[duotecno docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/duotecno/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/duotecno/"}),`
[dwd_weather_warnings docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/dwd_weather_warnings/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/dwd_weather_warnings/"}),`
[dynalite docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/dynalite/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/dynalite/"}),`
[eafm docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/eafm/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/eafm/"}),`
[easyenergy docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/easyenergy/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/easyenergy/"}),`
[ecobee docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/ecobee/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/ecobee/"}),`
[edl21 docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/edl21/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/edl21/"}),`
[electric_kiwi docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/electric_kiwi/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/electric_kiwi/"}),`
[elkm1 docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/elkm1/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/elkm1/"}),`
[elmax docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/elmax/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/elmax/"}),`
[emonitor docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/emonitor/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/emonitor/"}),`
[energy docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/energy/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/energy/"}),`
[energyzero docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/energyzero/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/energyzero/"}),`
[enocean docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/enocean/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/enocean/"}),`
[enphase_envoy docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/enphase_envoy/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/enphase_envoy/"}),`
[environment_canada docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/environment_canada/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/environment_canada/"}),`
[esphome docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/esphome/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/esphome/"}),`
[eufylife_ble docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/eufylife_ble/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/eufylife_ble/"}),`
[ezviz docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/ezviz/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/ezviz/"}),`
[feedreader docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/feedreader/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/feedreader/"}),`
[ffmpeg docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/ffmpeg/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/ffmpeg/"}),`
[fibaro docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/fibaro/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/fibaro/"}),`
[file docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/file/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/file/"}),`
[filesize docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/filesize/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/filesize/"}),`
[flexit docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/flexit/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/flexit/"}),`
[flo docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/flo/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/flo/"}),`
[flume docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/flume/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/flume/"}),`
[flux_led docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/flux_led/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/flux_led/"}),`
[forecast_solar docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/forecast_solar/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/forecast_solar/"}),`
[forked_daapd docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/forked_daapd/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/forked_daapd/"}),`
[foscam docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/foscam/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/foscam/"}),`
[freebox docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/freebox/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/freebox/"}),`
[fritz docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/fritz/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/fritz/"}),`
[fritzbox docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/fritzbox/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/fritzbox/"}),`
[fronius docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/fronius/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/fronius/"}),`
[frontend docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/frontend/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/frontend/"}),`
[frontier_silicon docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/frontier_silicon/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/frontier_silicon/"}),`
[fully_kiosk docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/fully_kiosk/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/fully_kiosk/"}),`
[garages_amsterdam docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/garages_amsterdam/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/garages_amsterdam/"}),`
[gardena_bluetooth docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/gardena_bluetooth/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/gardena_bluetooth/"}),`
[gdacs docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/gdacs/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/gdacs/"}),`
[generic docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/generic/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/generic/"}),`
[generic_thermostat docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/generic_thermostat/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/generic_thermostat/"}),`
[gios docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/gios/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/gios/"}),`
[goodwe docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/goodwe/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/goodwe/"}),`
[google docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/google/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/google/"}),`
[google_assistant docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/google_assistant/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/google_assistant/"}),`
[google_assistant_sdk docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/google_assistant_sdk/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/google_assistant_sdk/"}),`
[google_generative_ai_conversation docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/google_generative_ai_conversation/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/google_generative_ai_conversation/"}),`
[google_travel_time docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/google_travel_time/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/google_travel_time/"}),`
[govee_ble docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/govee_ble/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/govee_ble/"}),`
[gree docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/gree/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/gree/"}),`
[group docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/group/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/group/"}),`
[hassio docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/hassio/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/hassio/"}),`
[here_travel_time docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/here_travel_time/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/here_travel_time/"}),`
[hive docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/hive/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/hive/"}),`
[home_connect docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/home_connect/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/home_connect/"}),`
[home_plus_control docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/home_plus_control/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/home_plus_control/"}),`
[homeassistant docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/homeassistant/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/homeassistant/"}),`
[homeassistant_green docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/homeassistant_green/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/homeassistant_green/"}),`
[homeassistant_hardware docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/homeassistant_hardware/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/homeassistant_hardware/"}),`
[homeassistant_sky_connect docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/homeassistant_sky_connect/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/homeassistant_sky_connect/"}),`
[homeassistant_yellow docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/homeassistant_yellow/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/homeassistant_yellow/"}),`
[homekit docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/homekit/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/homekit/"}),`
[homekit_controller docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/homekit_controller/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/homekit_controller/"}),`
[homematicip_cloud docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/homematicip_cloud/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/homematicip_cloud/"}),`
[honeywell docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/honeywell/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/honeywell/"}),`
[http docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/http/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/http/"}),`
[hue docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/hue/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/hue/"}),`
[hunterdouglas_powerview docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/hunterdouglas_powerview/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/hunterdouglas_powerview/"}),`
[hydrawise docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/hydrawise/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/hydrawise/"}),`
[hyperion docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/hyperion/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/hyperion/"}),`
[image_processing docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/image_processing/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/image_processing/"}),`
[image_upload docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/image_upload/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/image_upload/"}),`
[imap docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/imap/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/imap/"}),`
[imap_email_content docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/imap_email_content/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/imap_email_content/"}),`
[integration docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/integration/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/integration/"}),`
[iotawatt docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/iotawatt/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/iotawatt/"}),`
[ipma docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/ipma/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/ipma/"}),`
[ipp docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/ipp/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/ipp/"}),`
[iqvia docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/iqvia/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/iqvia/"}),`
[isy994 docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/isy994/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/isy994/"}),`
[izone docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/izone/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/izone/"}),`
[jellyfin docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/jellyfin/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/jellyfin/"}),`
[juicenet docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/juicenet/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/juicenet/"}),`
[justnimbus docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/justnimbus/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/justnimbus/"}),`
[keymitt_ble docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/keymitt_ble/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/keymitt_ble/"}),`
[kitchen_sink docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/kitchen_sink/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/kitchen_sink/"}),`
[knx docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/knx/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/knx/"}),`
[kraken docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/kraken/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/kraken/"}),`
[lacrosse_view docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/lacrosse_view/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/lacrosse_view/"}),`
[landisgyr_heat_meter docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/landisgyr_heat_meter/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/landisgyr_heat_meter/"}),`
[lastfm docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/lastfm/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/lastfm/"}),`
[lawn_mower docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/lawn_mower/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/lawn_mower/"}),`
[ld2410_ble docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/ld2410_ble/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/ld2410_ble/"}),`
[led_ble docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/led_ble/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/led_ble/"}),`
[lg_soundbar docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/lg_soundbar/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/lg_soundbar/"}),`
[life360 docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/life360/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/life360/"}),`
[lifx docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/lifx/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/lifx/"}),`
[light docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/light/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/light/"}),`
[litejet docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/litejet/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/litejet/"}),`
[litterrobot docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/litterrobot/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/litterrobot/"}),`
[local_calendar docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/local_calendar/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/local_calendar/"}),`
[logi_circle docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/logi_circle/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/logi_circle/"}),`
[lookin docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/lookin/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/lookin/"}),`
[loqed docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/loqed/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/loqed/"}),`
[lyric docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/lyric/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/lyric/"}),`
[mailbox docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/mailbox/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/mailbox/"}),`
[matter docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/matter/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/matter/"}),`
[mazda docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/mazda/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/mazda/"}),`
[media_extractor docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/media_extractor/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/media_extractor/"}),`
[media_player docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/media_player/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/media_player/"}),`
[media_source docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/media_source/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/media_source/"}),`
[melcloud docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/melcloud/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/melcloud/"}),`
[met docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/met/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/met/"}),`
[met_eireann docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/met_eireann/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/met_eireann/"}),`
[meteo_france docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/meteo_france/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/meteo_france/"}),`
[meteoclimatic docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/meteoclimatic/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/meteoclimatic/"}),`
[metoffice docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/metoffice/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/metoffice/"}),`
[mikrotik docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/mikrotik/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/mikrotik/"}),`
[mill docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/mill/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/mill/"}),`
[min_max docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/min_max/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/min_max/"}),`
[minecraft_server docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/minecraft_server/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/minecraft_server/"}),`
[mobile_app docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/mobile_app/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/mobile_app/"}),`
[modbus docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/modbus/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/modbus/"}),`
[modem_callerid docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/modem_callerid/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/modem_callerid/"}),`
[moon docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/moon/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/moon/"}),`
[motioneye docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/motioneye/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/motioneye/"}),`
[mqtt docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/mqtt/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/mqtt/"}),`
[neato docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/neato/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/neato/"}),`
[nest docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/nest/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/nest/"}),`
[netatmo docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/netatmo/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/netatmo/"}),`
[nexia docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/nexia/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/nexia/"}),`
[nextcloud docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/nextcloud/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/nextcloud/"}),`
[nextdns docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/nextdns/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/nextdns/"}),`
[nibe_heatpump docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/nibe_heatpump/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/nibe_heatpump/"}),`
[nina docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/nina/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/nina/"}),`
[norway_air docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/norway_air/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/norway_air/"}),`
[number docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/number/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/number/"}),`
[nut docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/nut/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/nut/"}),`
[nws docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/nws/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/nws/"}),`
[nzbget docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/nzbget/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/nzbget/"}),`
[octoprint docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/octoprint/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/octoprint/"}),`
[onboarding docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/onboarding/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/onboarding/"}),`
[oncue docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/oncue/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/oncue/"}),`
[onewire docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/onewire/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/onewire/"}),`
[onvif docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/onvif/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/onvif/"}),`
[open_meteo docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/open_meteo/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/open_meteo/"}),`
[openai_conversation docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/openai_conversation/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/openai_conversation/"}),`
[openexchangerates docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/openexchangerates/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/openexchangerates/"}),`
[opengarage docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/opengarage/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/opengarage/"}),`
[openhome docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/openhome/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/openhome/"}),`
[opensky docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/opensky/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/opensky/"}),`
[openweathermap docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/openweathermap/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/openweathermap/"}),`
[opower docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/opower/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/opower/"}),`
[oralb docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/oralb/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/oralb/"}),`
[oru_opower docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/oru_opower/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/oru_opower/"}),`
[otbr docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/otbr/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/otbr/"}),`
[overkiz docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/overkiz/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/overkiz/"}),`
[ovo_energy docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/ovo_energy/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/ovo_energy/"}),`
[peco docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/peco/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/peco/"}),`
[pegel_online docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/pegel_online/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/pegel_online/"}),`
[pi_hole docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/pi_hole/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/pi_hole/"}),`
[picotts docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/picotts/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/picotts/"}),`
[plex docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/plex/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/plex/"}),`
[plugwise docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/plugwise/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/plugwise/"}),`
[plum_lightpad docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/plum_lightpad/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/plum_lightpad/"}),`
[powerwall docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/powerwall/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/powerwall/"}),`
[prometheus docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/prometheus/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/prometheus/"}),`
[prosegur docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/prosegur/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/prosegur/"}),`
[ps4 docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/ps4/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/ps4/"}),`
[pvpc_hourly_pricing docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/pvpc_hourly_pricing/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/pvpc_hourly_pricing/"}),`
[qingping docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/qingping/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/qingping/"}),`
[qnap_qsw docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/qnap_qsw/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/qnap_qsw/"}),`
[rachio docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/rachio/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/rachio/"}),`
[rainmachine docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/rainmachine/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/rainmachine/"}),`
[rdw docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/rdw/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/rdw/"}),`
[recollect_waste docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/recollect_waste/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/recollect_waste/"}),`
[recorder docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/recorder/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/recorder/"}),`
[renault docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/renault/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/renault/"}),`
[renson docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/renson/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/renson/"}),`
[reolink docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/reolink/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/reolink/"}),`
[rest docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/rest/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/rest/"}),`
[ridwell docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/ridwell/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/ridwell/"}),`
[risco docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/risco/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/risco/"}),`
[roborock docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/roborock/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/roborock/"}),`
[roku docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/roku/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/roku/"}),`
[route53 docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/route53/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/route53/"}),`
[rova docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/rova/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/rova/"}),`
[ruckus_unleashed docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/ruckus_unleashed/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/ruckus_unleashed/"}),`
[sabnzbd docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/sabnzbd/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/sabnzbd/"}),`
[samsungtv docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/samsungtv/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/samsungtv/"}),`
[schlage docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/schlage/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/schlage/"}),`
[scrape docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/scrape/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/scrape/"}),`
[sensibo docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/sensibo/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/sensibo/"}),`
[sensor docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/sensor/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/sensor/"}),`
[sensorpush docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/sensorpush/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/sensorpush/"}),`
[shell_command docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/shell_command/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/shell_command/"}),`
[shelly docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/shelly/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/shelly/"}),`
[shopping_list docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/shopping_list/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/shopping_list/"}),`
[simplisafe docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/simplisafe/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/simplisafe/"}),`
[sleepiq docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/sleepiq/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/sleepiq/"}),`
[smartthings docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/smartthings/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/smartthings/"}),`
[smhi docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/smhi/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/smhi/"}),`
[snmp docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/snmp/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/snmp/"}),`
[snooz docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/snooz/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/snooz/"}),`
[solaredge docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/solaredge/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/solaredge/"}),`
[soma docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/soma/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/soma/"}),`
[somfy_mylink docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/somfy_mylink/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/somfy_mylink/"}),`
[sonos docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/sonos/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/sonos/"}),`
[spc docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/spc/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/spc/"}),`
[sql docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/sql/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/sql/"}),`
[squeezebox docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/squeezebox/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/squeezebox/"}),`
[srp_energy docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/srp_energy/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/srp_energy/"}),`
[ssdp docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/ssdp/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/ssdp/"}),`
[starlink docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/starlink/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/starlink/"}),`
[startca docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/startca/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/startca/"}),`
[steamist docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/steamist/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/steamist/"}),`
[stiebel_eltron docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/stiebel_eltron/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/stiebel_eltron/"}),`
[stream docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/stream/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/stream/"}),`
[subaru docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/subaru/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/subaru/"}),`
[surepetcare docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/surepetcare/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/surepetcare/"}),`
[switch_as_x docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/switch_as_x/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/switch_as_x/"}),`
[switchbot docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/switchbot/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/switchbot/"}),`
[switcher_kis docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/switcher_kis/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/switcher_kis/"}),`
[syncthru docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/syncthru/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/syncthru/"}),`
[system_bridge docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/system_bridge/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/system_bridge/"}),`
[system_log docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/system_log/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/system_log/"}),`
[systemmonitor docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/systemmonitor/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/systemmonitor/"}),`
[tado docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/tado/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/tado/"}),`
[tankerkoenig docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/tankerkoenig/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/tankerkoenig/"}),`
[tasmota docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/tasmota/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/tasmota/"}),`
[telegram_bot docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/telegram_bot/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/telegram_bot/"}),`
[tellduslive docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/tellduslive/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/tellduslive/"}),`
[template docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/template/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/template/"}),`
[thread docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/thread/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/thread/"}),`
[threshold docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/threshold/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/threshold/"}),`
[tibber docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/tibber/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/tibber/"}),`
[tile docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/tile/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/tile/"}),`
[timer docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/timer/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/timer/"}),`
[tod docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/tod/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/tod/"}),`
[todoist docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/todoist/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/todoist/"}),`
[tomorrowio docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/tomorrowio/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/tomorrowio/"}),`
[tplink docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/tplink/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/tplink/"}),`
[tplink_omada docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/tplink_omada/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/tplink_omada/"}),`
[tractive docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/tractive/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/tractive/"}),`
[trafikverket_camera docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/trafikverket_camera/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/trafikverket_camera/"}),`
[trafikverket_ferry docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/trafikverket_ferry/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/trafikverket_ferry/"}),`
[trafikverket_train docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/trafikverket_train/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/trafikverket_train/"}),`
[trafikverket_weatherstation docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/trafikverket_weatherstation/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/trafikverket_weatherstation/"}),`
[transmission docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/transmission/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/transmission/"}),`
[unifi docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/unifi/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/unifi/"}),`
[unifiprotect docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/unifiprotect/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/unifiprotect/"}),`
[upb docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/upb/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/upb/"}),`
[upcloud docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/upcloud/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/upcloud/"}),`
[update docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/update/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/update/"}),`
[upnp docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/upnp/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/upnp/"}),`
[uptimerobot docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/uptimerobot/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/uptimerobot/"}),`
[utility_meter docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/utility_meter/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/utility_meter/"}),`
[velbus docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/velbus/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/velbus/"}),`
[venstar docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/venstar/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/venstar/"}),`
[verisure docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/verisure/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/verisure/"}),`
[version docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/version/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/version/"}),`
[vicare docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/vicare/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/vicare/"}),`
[vilfo docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/vilfo/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/vilfo/"}),`
[vodafone_station docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/vodafone_station/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/vodafone_station/"}),`
[volvooncall docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/volvooncall/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/volvooncall/"}),`
[w800rf32 docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/w800rf32/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/w800rf32/"}),`
[wake docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/wake/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/wake/"}),`
[wake_word docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/wake_word/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/wake_word/"}),`
[wallbox docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/wallbox/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/wallbox/"}),`
[waqi docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/waqi/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/waqi/"}),`
[water_heater docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/water_heater/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/water_heater/"}),`
[watttime docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/watttime/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/watttime/"}),`
[waze_travel_time docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/waze_travel_time/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/waze_travel_time/"}),`
[weather docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/weather/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/weather/"}),`
[webostv docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/webostv/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/webostv/"}),`
[websocket_api docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/websocket_api/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/websocket_api/"}),`
[wemo docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/wemo/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/wemo/"}),`
[whirlpool docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/whirlpool/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/whirlpool/"}),`
[withings docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/withings/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/withings/"}),`
[wled docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/wled/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/wled/"}),`
[workday docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/workday/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/workday/"}),`
[ws66i docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/ws66i/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/ws66i/"}),`
[wyoming docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/wyoming/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/wyoming/"}),`
[xiaomi_ble docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/xiaomi_ble/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/xiaomi_ble/"}),`
[yale_smart_alarm docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/yale_smart_alarm/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/yale_smart_alarm/"}),`
[yalexs_ble docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/yalexs_ble/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/yalexs_ble/"}),`
[yardian docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/yardian/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/yardian/"}),`
[yeelight docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/yeelight/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/yeelight/"}),`
[youtube docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/youtube/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/youtube/"}),`
[zamg docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/zamg/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/zamg/"}),`
[zeroconf docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/zeroconf/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/zeroconf/"}),`
[zha docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/zha/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/zha/"}),`
[zwave_js docs]: `,(0,s.jsx)(t.a,{href:"https://www.home-assistant.io/integrations/zwave_js/",rel:"noopener noreferrer",target:"_blank",children:"https://www.home-assistant.io/integrations/zwave_js/"})]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:t}={...o.R(),...e.components};return t?(0,s.jsx)(t,{...e,children:(0,s.jsx)(n,{...e})}):n(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fchangelogs%2Fcore-2023.9.md"]={toc:[{id:"beta-修复",text:"Beta 修复",depth:2},{id:"所有更改",text:"所有更改",depth:2}],title:"Home Assistant Core 2023.9 完整更新日志",headingTitle:"Home Assistant Core 2023.9 完整更新日志",frontmatter:{title:"Home Assistant Core 2023.9 完整更新日志",description:"Home Assistant Core 2023.9 版本的详细更新日志 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",replace_regex:"\\s\\(\\[?[a-z0-9\\-\\s_]+\\]?\\)$",search:!1},description:"Home Assistant Core 2023.9 版本的详细更新日志 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(t,{},{default:a})}}]);