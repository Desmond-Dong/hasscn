> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 可用触发器列表

触发器是启动自动化的起点。它们会监视家中发生的事情，例如有人到家、温度变化或时间到达某个点，并在事件发生时触发自动化。

请按集成浏览下方清单，或使用站内搜索查找特定触发器。每种触发器都有独立页面，包含界面操作步骤、示例与完整字段参考。

刚接触触发器？请阅读[自动化中的触发器](/home-assistant/docs/automation/trigger/index.md)，了解它们如何与条件和动作配合。

## 完整清单

### 通用（`homeassistant`）

可与任何实体、事件或时间配合使用的触发器，而非仅适用于某一类型的设备。

- [收到手动事件](/home-assistant/triggers/event/index.md)：当 Home Assistant 事件总线上触发某个事件时触发。
- [Home Assistant](/home-assistant/triggers/homeassistant/index.md)：在 Home Assistant 启动或关闭时触发。
- [需要重启主机](/home-assistant/triggers/homeassistant.host_reboot_required/index.md)：当主机需要重启以应用已安装的更新或更改的设置时触发。
- [需要重启](/home-assistant/triggers/homeassistant.restart_required/index.md)：当 Home Assistant 需要重启以应用已安装的更新或更改的设置时触发。
- [Home Assistant 已更新](/home-assistant/triggers/homeassistant.updated/index.md)：在 Home Assistant 以与之前不同的版本启动后触发一次。
- [数值状态越过阈值](/home-assistant/triggers/numeric_state/index.md)：当数值越过阈值时触发。
- [状态已更改](/home-assistant/triggers/state/index.md)：当状态或某个属性发生更改时触发。
- [模板](/home-assistant/triggers/template/index.md)：当模板从 false 变为 true 时触发。
- [时间](/home-assistant/triggers/time/index.md)：在特定时间，或根据日期/时间辅助元素或时间戳样式的传感器触发。
- [时间模式](/home-assistant/triggers/time_pattern/index.md)：按定义的时间间隔周期性触发。
- [Webhook](/home-assistant/triggers/webhook/index.md)：当 Home Assistant 收到发送到 webhook 地址的网络请求时触发。

### air_quality（`air_quality`）

- [一氧化碳浓度变化](/home-assistant/triggers/air_quality.co_changed/index.md)：当一个或多个一氧化碳浓度发生变化时触发。
- [一氧化碳警报解除](/home-assistant/triggers/air_quality.co_cleared/index.md)：当一个或多个一氧化碳传感器停止检测到一氧化碳时触发。
- [一氧化碳浓度超过阈值](/home-assistant/triggers/air_quality.co_crossed_threshold/index.md)：当一个或多个一氧化碳浓度超过阈值时触发。
- [检测到一氧化碳](/home-assistant/triggers/air_quality.co_detected/index.md)：当一个或多个一氧化碳传感器开始检测到一氧化碳时触发。
- [二氧化碳浓度变化](/home-assistant/triggers/air_quality.co2_changed/index.md)：当一个或多个二氧化碳浓度发生变化时触发。
- [二氧化碳浓度超过阈值](/home-assistant/triggers/air_quality.co2_crossed_threshold/index.md)：当一个或多个二氧化碳浓度超过阈值时触发。
- [燃气解除](/home-assistant/triggers/air_quality.gas_cleared/index.md)：当一个或多个燃气传感器停止检测到燃气时触发。
- [检测到燃气](/home-assistant/triggers/air_quality.gas_detected/index.md)：当一个或多个燃气传感器开始检测到燃气时触发。
- [一氧化二氮水平变化](/home-assistant/triggers/air_quality.n2o_changed/index.md)：当一个或多个一氧化二氮水平发生变化时触发。
- [一氧化二氮水平超过阈值](/home-assistant/triggers/air_quality.n2o_crossed_threshold/index.md)：当一个或多个一氧化二氮水平超过阈值时触发。
- [一氧化氮水平变化](/home-assistant/triggers/air_quality.no_changed/index.md)：当一个或多个一氧化氮水平发生变化时触发。
- [一氧化氮浓度超过阈值](/home-assistant/triggers/air_quality.no_crossed_threshold/index.md)：当一个或多个一氧化氮浓度超过阈值时触发。
- [二氧化氮水平变化](/home-assistant/triggers/air_quality.no2_changed/index.md)：当一个或多个二氧化氮水平发生变化时触发。
- [二氧化氮水平越过阈值](/home-assistant/triggers/air_quality.no2_crossed_threshold/index.md)：当一个或多个二氧化氮水平越过阈值时触发。
- [臭氧浓度变化](/home-assistant/triggers/air_quality.ozone_changed/index.md)：当一个或多个臭氧浓度发生变化时触发。
- [臭氧浓度超过阈值](/home-assistant/triggers/air_quality.ozone_crossed_threshold/index.md)：当一个或多个臭氧浓度超过阈值时触发。
- [PM1 水平变化](/home-assistant/triggers/air_quality.pm1_changed/index.md)：当一个或多个 PM1 水平发生变化时触发。
- [PM1 浓度超过阈值](/home-assistant/triggers/air_quality.pm1_crossed_threshold/index.md)：当一个或多个 PM1 浓度超过阈值时触发。
- [PM10 水平变化](/home-assistant/triggers/air_quality.pm10_changed/index.md)：当一个或多个 PM10 水平发生变化时触发。
- [PM10 浓度超过阈值](/home-assistant/triggers/air_quality.pm10_crossed_threshold/index.md)：当一个或多个 PM10 浓度超过阈值时触发。
- [PM2.5 浓度变化](/home-assistant/triggers/air_quality.pm25_changed/index.md)：当一个或多个 PM2.5 浓度发生变化时触发。
- [PM2.5 浓度越过阈值](/home-assistant/triggers/air_quality.pm25_crossed_threshold/index.md)：当一个或多个 PM2.5 浓度越过阈值时触发。
- [PM4 水平变化](/home-assistant/triggers/air_quality.pm4_changed/index.md)：当一个或多个 PM4 水平发生变化时触发。
- [PM4 浓度越过阈值](/home-assistant/triggers/air_quality.pm4_crossed_threshold/index.md)：当一个或多个 PM4 浓度越过阈值时触发。
- [氡浓度变化](/home-assistant/triggers/air_quality.radon_changed/index.md)：当一个或多个氡浓度发生变化时触发。
- [氡浓度超过阈值](/home-assistant/triggers/air_quality.radon_crossed_threshold/index.md)：当一个或多个氡浓度超过阈值时触发。
- [烟雾已消散](/home-assistant/triggers/air_quality.smoke_cleared/index.md)：当一个或多个烟雾传感器停止检测到烟雾时触发。
- [检测到烟雾](/home-assistant/triggers/air_quality.smoke_detected/index.md)：当一个或多个烟雾传感器开始检测到烟雾时触发。
- [二氧化硫水平变化](/home-assistant/triggers/air_quality.so2_changed/index.md)：当一个或多个二氧化硫水平发生变化时触发。
- [二氧化硫水平越过阈值](/home-assistant/triggers/air_quality.so2_crossed_threshold/index.md)：当一个或多个二氧化硫水平越过阈值时触发。
- [挥发性有机化合物浓度变化](/home-assistant/triggers/air_quality.voc_changed/index.md)：当一个或多个挥发性有机化合物浓度发生变化时触发。
- [挥发性有机化合物浓度超过阈值](/home-assistant/triggers/air_quality.voc_crossed_threshold/index.md)：当一个或多个挥发性有机化合物浓度超过阈值时触发。
- [挥发性有机化合物比率变化](/home-assistant/triggers/air_quality.voc_ratio_changed/index.md)：当一个或多个挥发性有机化合物比率发生变化时触发。
- [挥发性有机化合物比率越过阈值](/home-assistant/triggers/air_quality.voc_ratio_crossed_threshold/index.md)：当一个或多个挥发性有机化合物比率越过阈值时触发。

### alarm_control_panel（`alarm_control_panel`）

- [警报已布防](/home-assistant/triggers/alarm_control_panel.armed/index.md)：当一个或多个警报布防时触发，无论布防模式如何。
- [警报离家布防](/home-assistant/triggers/alarm_control_panel.armed_away/index.md)：当一个或多个警报切换为离家布防模式时触发。
- [警报在家布防](/home-assistant/triggers/alarm_control_panel.armed_home/index.md)：当一个或多个警报进入在家布防模式时触发。
- [报警控制器夜间布防](/home-assistant/triggers/alarm_control_panel.armed_night/index.md)：当一个或多个报警控制器进入夜间布防状态时触发。
- [警报布防度假模式](/home-assistant/triggers/alarm_control_panel.armed_vacation/index.md)：当一个或多个警报切换到度假模式布防状态时触发。
- [警报已撤防](/home-assistant/triggers/alarm_control_panel.disarmed/index.md)：当一个或多个警报被撤防时触发。
- [警报已触发](/home-assistant/triggers/alarm_control_panel.triggered/index.md)：当一个或多个警报被触发时触发。

### assist_satellite（`assist_satellite`）

- [卫星变为空闲](/home-assistant/triggers/assist_satellite.idle/index.md)：当一个或多个 Assist 卫星在处理完命令后变为空闲时触发。
- [卫星开始聆听](/home-assistant/triggers/assist_satellite.listening/index.md)：在一个或多个 Assist 卫星开始聆听语音命令后触发。
- [卫星开始处理](/home-assistant/triggers/assist_satellite.processing/index.md)：在一个或多个 Assist 卫星开始处理语音命令后触发。
- [卫星开始响应](/home-assistant/triggers/assist_satellite.responding/index.md)：在一个或多个 Assist 卫星开始播放响应后触发。

### battery（`battery`）

- [电池电量变低](/home-assistant/triggers/battery.became_low/index.md)：在一个或多个电池传感器报告电池电量低后触发。
- [电池电量变化](/home-assistant/triggers/battery.level_changed/index.md)：当一个或多个电池的电量发生变化时触发。
- [电池电量越过阈值](/home-assistant/triggers/battery.level_crossed_threshold/index.md)：在一个或多个电池电量读数越过阈值后触发。
- [电池电量不再低](/home-assistant/triggers/battery.no_longer_low/index.md)：在一个或多个电池传感器停止报告电池电量低之后触发。
- [电池开始充电](/home-assistant/triggers/battery.started_charging/index.md)：当一个或多个电池开始充电时触发。
- [电池停止充电](/home-assistant/triggers/battery.stopped_charging/index.md)：当一个或多个电池供电的设备停止充电时触发。

### button（`button`）

- [按钮长按](/home-assistant/triggers/button.held/index.md)：当一个或多个按钮被长按时触发，并可在按钮保持按住期间按设定的间隔重复触发。
- [按钮长按结束](/home-assistant/triggers/button.hold_ended/index.md)：当一个或多个按钮在长按后被释放时触发。
- [按钮按下](/home-assistant/triggers/button.pressed/index.md)：当一个或多个按钮被按下时触发。

### calendar（`calendar`）

- [日历事件结束](/home-assistant/triggers/calendar.event_ended/index.md)：在一个或多个日历事件结束时触发。
- [日历事件开始](/home-assistant/triggers/calendar.event_started/index.md)：在一个或多个日历事件开始时触发。

### climate（`climate`）

- [恒温器模式改变](/home-assistant/triggers/climate.hvac_mode_changed/index.md)：当一个或多个恒温器的模式发生改变时触发。
- [恒温器开始制冷](/home-assistant/triggers/climate.started_cooling/index.md)：当一个或多个恒温器开始制冷时触发。
- [恒温器开始除湿](/home-assistant/triggers/climate.started_drying/index.md)：当一个或多个恒温器开始除湿时触发。
- [恒温器开始制热](/home-assistant/triggers/climate.started_heating/index.md)：当一个或多个恒温器开始制热时触发。
- [恒温器目标湿度变化](/home-assistant/triggers/climate.target_humidity_changed/index.md)：当一个或多个恒温器的湿度设定点发生变化时触发。
- [恒温器目标湿度越过阈值](/home-assistant/triggers/climate.target_humidity_crossed_threshold/index.md)：当一个或多个恒温器的湿度设定值越过阈值时触发。
- [恒温器目标温度已更改](/home-assistant/triggers/climate.target_temperature_changed/index.md)：当一个或多个恒温器的温度设定点发生更改时触发。
- [恒温器目标温度越过阈值](/home-assistant/triggers/climate.target_temperature_crossed_threshold/index.md)：当一个或多个恒温器的温度设定值越过阈值时触发。
- [温控器已关闭](/home-assistant/triggers/climate.turned_off/index.md)：当一个或多个温控器关闭时触发。
- [恒温器已开启](/home-assistant/triggers/climate.turned_on/index.md)：当一个或多个恒温器开启时触发，无论其模式如何。

### conversation（`conversation`）

- [句子](/home-assistant/triggers/conversation/index.md)：当 Assist 匹配到您说出或输入的句子时触发。

### counter（`counter`）

- [计数器递减](/home-assistant/triggers/counter.decremented/index.md)：当一个或多个计数器递减时触发。
- [计数器递增](/home-assistant/triggers/counter.incremented/index.md)：当一个或多个计数器递增时触发。
- [计数器达到最大值](/home-assistant/triggers/counter.maximum_reached/index.md)：当一个或多个计数器达到其最大值时触发。
- [计数器达到最小值](/home-assistant/triggers/counter.minimum_reached/index.md)：当一个或多个计数器达到其最小值时触发。
- [计数器重置](/home-assistant/triggers/counter.reset/index.md)：当一个或多个计数器被重置时触发。

### cover（`cover`）

- [遮阳篷已关闭](/home-assistant/triggers/cover.awning_closed/index.md)：在一个或多个遮阳篷关闭时触发。
- [遮阳篷已打开](/home-assistant/triggers/cover.awning_opened/index.md)：当一个或多个遮阳篷打开时触发。
- [百叶窗已关闭](/home-assistant/triggers/cover.blind_closed/index.md)：当一个或多个百叶窗关闭时触发。
- [百叶窗已打开](/home-assistant/triggers/cover.blind_opened/index.md)：当一个或多个百叶窗打开时触发。
- [窗帘已关闭](/home-assistant/triggers/cover.curtain_closed/index.md)：在一个或多个窗帘关闭时触发。
- [窗帘已打开](/home-assistant/triggers/cover.curtain_opened/index.md)：当一扇或多扇窗帘打开时触发。
- [窗帘已关闭](/home-assistant/triggers/cover.shade_closed/index.md)：在一个或多个窗帘关闭时触发。
- [窗帘打开](/home-assistant/triggers/cover.shade_opened/index.md)：当一个或多个窗帘打开时触发。
- [百叶窗已关闭](/home-assistant/triggers/cover.shutter_closed/index.md)：在一个或多个百叶窗关闭时触发。
- [百叶窗已打开](/home-assistant/triggers/cover.shutter_opened/index.md)：当一个或多个百叶窗打开时触发。

### device_automation（`device_automation`）

- [设备](/home-assistant/triggers/device/index.md)：当设备上发生某些事情时触发，例如遥控器上的按钮被按下。

### door（`door`）

- [门已关闭](/home-assistant/triggers/door.closed/index.md)：在一扇或多扇门关闭时触发。
- [门已打开](/home-assistant/triggers/door.opened/index.md)：当一个或多个门打开时触发。

### doorbell（`doorbell`）

- [门铃响铃](/home-assistant/triggers/doorbell.rang/index.md)：当一个或多个门铃响铃时触发。

### event（`event`）

- [事件接收](/home-assistant/triggers/event.received/index.md)：当一个或多个事件实体接收到匹配的事件类型时触发。

### fan（`fan`）

- [风扇已关闭](/home-assistant/triggers/fan.turned_off/index.md)：当一个或多个风扇关闭时触发。
- [风扇已开启](/home-assistant/triggers/fan.turned_on/index.md)：当一个或多个风扇开启时触发。

### fumis（`fumis`）

- [燃料不足](/home-assistant/triggers/fumis.fuel_became_low/index.md)：当一台或多台 Fumis 木质颗粒炉报告燃料即将耗尽时触发。

### garage_door（`garage_door`）

- [车库门已关闭](/home-assistant/triggers/garage_door.closed/index.md)：当一个或多个车库门关闭时触发。
- [车库门已打开](/home-assistant/triggers/garage_door.opened/index.md)：当一个或多个车库门打开时触发。

### gate（`gate`）

- [大门已关闭](/home-assistant/triggers/gate.closed/index.md)：当一扇或多扇大门关闭时触发。
- [大门已打开](/home-assistant/triggers/gate.opened/index.md)：当一扇或多扇大门打开时触发。

### geo_location（`geo_location`）

- [地理位置](/home-assistant/triggers/geo_location/index.md)：当地理位置事件（如天气警报或地震）进入或离开某个区域时触发。

### humidifier（`humidifier`）

- [加湿器模式已更改](/home-assistant/triggers/humidifier.mode_changed/index.md)：当一个或多个加湿器的模式发生更改时触发。
- [加湿器开始除湿](/home-assistant/triggers/humidifier.started_drying/index.md)：当一个或多个加湿器开始除湿时触发。
- [加湿器开始加湿](/home-assistant/triggers/humidifier.started_humidifying/index.md)：当一个或多个加湿器开始加湿时触发。
- [加湿器已关闭](/home-assistant/triggers/humidifier.turned_off/index.md)：在一个或多个加湿器关闭时触发。
- [加湿器已开启](/home-assistant/triggers/humidifier.turned_on/index.md)：当一个或多个加湿器开启时触发。

### humidity（`humidity`）

- [相对湿度变化](/home-assistant/triggers/humidity.changed/index.md)：当一个或多个相对湿度值发生变化时触发。
- [相对湿度越过阈值](/home-assistant/triggers/humidity.crossed_threshold/index.md)：当一个或多个相对湿度值越过阈值时触发。

### illuminance（`illuminance`）

- [照度变化](/home-assistant/triggers/illuminance.changed/index.md)：当一个或多个照度值发生变化时触发。
- [光照解除](/home-assistant/triggers/illuminance.cleared/index.md)：当一个或多个光照传感器停止检测到光照时触发。
- [照度越过阈值](/home-assistant/triggers/illuminance.crossed_threshold/index.md)：当一个或多个照度值越过阈值时触发。
- [检测到光照](/home-assistant/triggers/illuminance.detected/index.md)：当一个或多个光照传感器开始检测到光照时触发。

### lawn_mower（`lawn_mower`）

- [割草机进入空闲状态](/home-assistant/triggers/lawn_mower.became_idle/index.md)：当一台或多台割草机进入空闲状态时触发。
- [割草机遇到错误](/home-assistant/triggers/lawn_mower.errored/index.md)：当一台或多台割草机遇到错误时触发。
- [割草机暂停割草](/home-assistant/triggers/lawn_mower.paused_mowing/index.md)：当一台或多台割草机暂停割草时触发。
- [割草机返回充电座](/home-assistant/triggers/lawn_mower.returned_to_dock/index.md)：在一台或多台割草机返回充电座后触发。
- [割草机开始割草](/home-assistant/triggers/lawn_mower.started_mowing/index.md)：当一台或多台割草机开始割草时触发。
- [割草机开始返回充电座](/home-assistant/triggers/lawn_mower.started_returning/index.md)：当一台或多台割草机开始返回充电座时触发。

### lg_netcast（`lg_netcast`）

- [设备被请求打开](/home-assistant/triggers/lg_netcast.turn_on/index.md)：当有请求要求 LG Netcast 电视打开时触发。

### light（`light`）

- [灯光亮度变化](/home-assistant/triggers/light.brightness_changed/index.md)：当一个或多个灯的亮度发生变化时触发。
- [灯光亮度越过阈值](/home-assistant/triggers/light.brightness_crossed_threshold/index.md)：当一个或多个灯的亮度越过某个阈值时触发。
- [灯已关闭](/home-assistant/triggers/light.turned_off/index.md)：在一个或多个灯关闭时触发。
- [灯已打开](/home-assistant/triggers/light.turned_on/index.md)：在一个或多个灯打开时触发。

### lock（`lock`）

- [锁卡住](/home-assistant/triggers/lock.jammed/index.md)：当一个或多个锁卡住时触发。
- [锁已上锁](/home-assistant/triggers/lock.locked/index.md)：当一个或多个锁上锁时触发。
- [锁已打开](/home-assistant/triggers/lock.opened/index.md)：当一个或多个锁打开时触发。
- [锁已解锁](/home-assistant/triggers/lock.unlocked/index.md)：当一个或多个锁解锁时触发。

### media_player（`media_player`）

- [媒体播放器静音](/home-assistant/triggers/media_player.muted/index.md)：当一个或多个媒体播放器被静音时触发。
- [媒体播放器暂停播放](/home-assistant/triggers/media_player.paused_playing/index.md)：当一个或多个媒体播放器暂停播放时触发。
- [媒体播放器开始播放](/home-assistant/triggers/media_player.started_playing/index.md)：当一个或多个媒体播放器开始播放时触发。
- [媒体播放器停止播放](/home-assistant/triggers/media_player.stopped_playing/index.md)：当一个或多个媒体播放器停止播放时触发。
- [媒体播放器已关闭](/home-assistant/triggers/media_player.turned_off/index.md)：当一个或多个媒体播放器关闭时触发。
- [媒体播放器已开启](/home-assistant/triggers/media_player.turned_on/index.md)：当一个或多个媒体播放器开启时触发。
- [媒体播放器取消静音](/home-assistant/triggers/media_player.unmuted/index.md)：当一个或多个媒体播放器取消静音时触发。
- [媒体播放器音量变化](/home-assistant/triggers/media_player.volume_changed/index.md)：当一个或多个媒体播放器的音量发生变化时触发。
- [媒体播放器音量越过阈值](/home-assistant/triggers/media_player.volume_crossed_threshold/index.md)：当一个或多个媒体播放器的音量越过某个阈值时触发。

### moisture（`moisture`）

- [湿度含量变化](/home-assistant/triggers/moisture.changed/index.md)：当一个或多个湿度含量值发生变化时触发。
- [水浸解除](/home-assistant/triggers/moisture.cleared/index.md)：当一个或多个水浸传感器停止检测到水浸时触发。
- [湿度含量越过阈值](/home-assistant/triggers/moisture.crossed_threshold/index.md)：当一个或多个湿度含量值越过阈值时触发。
- [检测到水汽](/home-assistant/triggers/moisture.detected/index.md)：当一个或多个水汽传感器开始检测到水汽时触发。

### moon（`moon`）

- [月相变化](/home-assistant/triggers/moon.phase_changed/index.md)：当月亮进入新月相时触发。

### motion（`motion`）

- [运动解除](/home-assistant/triggers/motion.cleared/index.md)：当一个或多个运动传感器停止检测到运动时触发。
- [检测到移动](/home-assistant/triggers/motion.detected/index.md)：当一个或多个移动传感器开始检测到移动时触发。

### mqtt（`mqtt`）

- [收到 MQTT 消息](/home-assistant/triggers/mqtt/index.md)：当在某个 MQTT 主题上收到消息时触发。

### occupancy（`occupancy`）

- [占用检测已清除](/home-assistant/triggers/occupancy.cleared/index.md)：当一个或多个占用传感器停止检测到占用时触发。
- [检测到有人占用](/home-assistant/triggers/occupancy.detected/index.md)：当一个或多个占用传感器开始检测到占用时触发。

### persistent_notification（`persistent_notification`）

- [持久通知](/home-assistant/triggers/persistent_notification/index.md)：当添加、更新或移除持久通知时触发。

### power（`power`）

- [功率变化](/home-assistant/triggers/power.changed/index.md)：当一个或多个功率值发生变化时触发。
- [功率越过阈值](/home-assistant/triggers/power.crossed_threshold/index.md)：当一个或多个功率值越过阈值时触发。

### remote（`remote`）

- [遥控器已关闭](/home-assistant/triggers/remote.turned_off/index.md)：在一个或多个遥控器关闭后触发。
- [遥控器已打开](/home-assistant/triggers/remote.turned_on/index.md)：在一个或多个遥控器打开后触发。

### samsungtv（`samsungtv`）

- [设备被请求打开](/home-assistant/triggers/samsungtv.turn_on/index.md)：当 Samsung TV 设备被请求打开时触发。

### scene（`scene`）

- [场景已激活](/home-assistant/triggers/scene.activated/index.md)：在一个或多个场景被激活时触发。

### schedule（`schedule`）

- [日程块结束](/home-assistant/triggers/schedule.block_ended/index.md)：在日程块结束时触发。
- [日程块开始](/home-assistant/triggers/schedule.block_started/index.md)：在日程块开始时触发。

### select（`select`）

- [下拉选择已更改](/home-assistant/triggers/select.selection_changed/index.md)：当一个或多个下拉菜单的所选选项发生更改时触发。

### siren（`siren`）

- [警报器已关闭](/home-assistant/triggers/siren.turned_off/index.md)：当一个或多个警报器关闭时触发。
- [警报器已开启](/home-assistant/triggers/siren.turned_on/index.md)：当一个或多个警报器开启时触发。

### sun（`sun`）

- [蓝调时刻结束](/home-assistant/triggers/sun.blue_hour_ended/index.md)：在蓝调时刻结束时触发，可以是早晨、傍晚，或两者中的任一时刻。
- [蓝光时刻开始](/home-assistant/triggers/sun.blue_hour_started/index.md)：在早晨、傍晚或两者之一的蓝光时刻开始时触发。
- [黎明](/home-assistant/triggers/sun.dawn/index.md)：在黎明时触发，即民用、航海或天文晨光始开始之时。
- [黄昏](/home-assistant/triggers/sun.dusk/index.md)：在黄昏时触发，即民用、航海或天文暮色结束的时刻。
- [太阳高度角变化](/home-assistant/triggers/sun.elevation_changed/index.md)：每当太阳高度角变化时触发，可选择限制在你设置的阈值或范围内。
- [太阳高度角越过阈值](/home-assistant/triggers/sun.elevation_crossed_threshold/index.md)：当太阳高度角越过你设定的阈值时触发。
- [黄金时刻结束](/home-assistant/triggers/sun.golden_hour_ended/index.md)：在早晨、傍晚或两者之一的黄金时刻结束时触发。
- [黄金时刻开始](/home-assistant/triggers/sun.golden_hour_started/index.md)：在黄金时刻开始时触发，可以是早晨、傍晚，或两者任一。
- [极昼结束](/home-assistant/triggers/sun.midnight_sun_ended/index.md)：在极昼期结束、太阳再次落下时触发。
- [极昼开始](/home-assistant/triggers/sun.midnight_sun_started/index.md)：在极昼期开始、太阳不再落下时触发。
- [极夜结束](/home-assistant/triggers/sun.polar_night_ended/index.md)：在极夜期结束、太阳重新升起时触发。
- [极夜开始](/home-assistant/triggers/sun.polar_night_started/index.md)：在极夜期开始、太阳不再升起时触发。
- [太阳午夜](/home-assistant/triggers/sun.solar_midnight/index.md)：当太阳到达其最低点时触发。
- [太阳正午](/home-assistant/triggers/sun.solar_noon/index.md)：当太阳到达最高点时触发。
- [日出](/home-assistant/triggers/sun.sunrise/index.md)：在太阳升起时触发。
- [日落](/home-assistant/triggers/sun.sunset/index.md)：在太阳落下时触发。

### switch（`switch`）

- [开关已关闭](/home-assistant/triggers/switch.turned_off/index.md)：当一个或多个开关关闭时触发。
- [开关已打开](/home-assistant/triggers/switch.turned_on/index.md)：当一个或多个开关打开时触发。

### tag（`tag`）

- [标签（Tag）](/home-assistant/triggers/tag/index.md)：当标签被扫描时触发。

### temperature（`temperature`）

- [温度变化](/home-assistant/triggers/temperature.changed/index.md)：当一个或多个温度读数发生变化时触发。
- [温度越过阈值](/home-assistant/triggers/temperature.crossed_threshold/index.md)：当一个或多个温度读数越过阈值时触发。

### text（`text`）

- [文本已更改](/home-assistant/triggers/text.changed/index.md)：当一个或多个文本实体的值发生变化时触发。

### timer（`timer`）

- [计时器已取消](/home-assistant/triggers/timer.cancelled/index.md)：在一个或多个计时器被取消时触发。
- [计时器结束](/home-assistant/triggers/timer.finished/index.md)：在一个或多个计时器结束时触发。
- [计时器已暂停](/home-assistant/triggers/timer.paused/index.md)：当一个或多个计时器被暂停时触发。
- [计时器剩余时间到达](/home-assistant/triggers/timer.remaining_time_reached/index.md)：当一个或多个计时器的剩余时间到达指定值时触发。
- [计时器已重新启动](/home-assistant/triggers/timer.restarted/index.md)：当一个或多个计时器被重新启动时触发。
- [计时器已启动](/home-assistant/triggers/timer.started/index.md)：当一个或多个计时器启动时触发。

### timer_list（`timer_list`）

- [计时器已取消](/home-assistant/triggers/timer_list.timer_cancelled/index.md)：在计时器被取消时触发。
- [计时器已创建](/home-assistant/triggers/timer_list.timer_created/index.md)：在创建计时器时触发。
- [计时器已结束](/home-assistant/triggers/timer_list.timer_finished/index.md)：当计时器结束时触发。
- [计时器已暂停](/home-assistant/triggers/timer_list.timer_paused/index.md)：在计时器被暂停时触发。
- [计时器时间已更改](/home-assistant/triggers/timer_list.timer_time_changed/index.md)：当计时器的时间被增加或减少时触发。
- [计时器恢复](/home-assistant/triggers/timer_list.timer_unpaused/index.md)：当暂停的计时器恢复时触发。

### todo（`todo`）

- [待办事项已添加](/home-assistant/triggers/todo.item_added/index.md)：当一个或多个待办事项被添加到列表时触发。
- [待办事项已完成](/home-assistant/triggers/todo.item_completed/index.md)：当一个或多个待办事项被标记为完成时触发。
- [待办事项已移除](/home-assistant/triggers/todo.item_removed/index.md)：当一个或多个待办事项从列表中移除时触发。

### update（`update`）

- [有可用更新](/home-assistant/triggers/update.became_available/index.md)：在一个或多个更新可用后触发。

### vacuum（`vacuum`）

- [吸尘器遇到错误](/home-assistant/triggers/vacuum.errored/index.md)：当一个或多个吸尘器遇到错误时触发。
- [吸尘器暂停清扫](/home-assistant/triggers/vacuum.paused_cleaning/index.md)：当一个或多个吸尘器暂停清扫时触发。
- [吸尘器返回充电座](/home-assistant/triggers/vacuum.returned_to_dock/index.md)：当吸尘器返回充电座时触发。
- [吸尘器开始清扫](/home-assistant/triggers/vacuum.started_cleaning/index.md)：当一个或多个吸尘器开始清扫时触发。
- [吸尘器开始返回充电座](/home-assistant/triggers/vacuum.started_returning/index.md)：当一个或多个吸尘器开始返回充电座时触发。

### valve（`valve`）

- [阀门已关闭](/home-assistant/triggers/valve.closed/index.md)：当一个或多个阀门关闭时触发。
- [阀门已打开](/home-assistant/triggers/valve.opened/index.md)：当一个或多个阀门打开时触发。

### vibration（`vibration`）

- [振动清除](/home-assistant/triggers/vibration.cleared/index.md)：当一个或多个振动传感器停止检测到振动时触发。
- [检测到振动](/home-assistant/triggers/vibration.detected/index.md)：当一个或多个振动传感器开始检测到振动时触发。

### water_heater（`water_heater`）

- [热水器运行模式改变](/home-assistant/triggers/water_heater.operation_mode_changed/index.md)：当一个或多个热水器的运行模式改变为特定模式时触发。
- [热水器目标温度已更改](/home-assistant/triggers/water_heater.target_temperature_changed/index.md)：当一个或多个热水器的温度设定点发生更改时触发。
- [热水器目标温度越过阈值](/home-assistant/triggers/water_heater.target_temperature_crossed_threshold/index.md)：当一个或多个热水器的温度设定值越过阈值时触发。
- [热水器已关闭](/home-assistant/triggers/water_heater.turned_off/index.md)：当一个或多个热水器关闭时触发。
- [热水器已开启](/home-assistant/triggers/water_heater.turned_on/index.md)：当一个或多个热水器开启时触发，无论其运行模式如何。

### webostv（`webostv`）

- [请求打开电视](/home-assistant/triggers/webostv.turn_on/index.md)：当一台或多台 LG webOS 电视被请求打开时触发。

### window（`window`）

- [窗户已关闭](/home-assistant/triggers/window.closed/index.md)：当一个或多个窗户关闭时触发。
- [窗户打开](/home-assistant/triggers/window.opened/index.md)：当一个或多个窗户打开时触发。

### zone（`zone`）

- [进入地理位置区域](/home-assistant/triggers/zone.entered/index.md)：当一个或多个人员或设备追踪器进入某个地理位置区域（zone）时触发。
- [离开地理位置区域](/home-assistant/triggers/zone.left/index.md)：当一个或多个人员或设备跟踪器离开某个地理位置区域（zone）时触发。
- [地理位置区域无人占用](/home-assistant/triggers/zone.occupancy_cleared/index.md)：当一个或多个地理位置区域（zone）从有人占用变为无人占用时触发。
- [地理位置区域有人被检测到](/home-assistant/triggers/zone.occupancy_detected/index.md)：当一个或多个地理位置区域变为有人时触发。

### zwave_js（`zwave_js`）

- [收到 Z-Wave JS 事件](/home-assistant/triggers/zwave_js.event/index.md)：在 Z-Wave JS 控制器、驱动或节点事件上触发，包括 Home Assistant 不会自动处理的事件。
- [Z-Wave JS 值更新](/home-assistant/triggers/zwave_js.value_updated/index.md)：当 Z-Wave 值更新时触发，包括未作为 Home Assistant 实体暴露的值。
