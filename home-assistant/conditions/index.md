> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 可用条件列表

条件用于控制自动化是否继续运行。触发器响应后，Home Assistant 会检查每一个条件，只有全部条件都通过时才会运行动作。条件可以确保自动化只在应当运行时运行，例如仅在日落后调暗灯光，或仅在你在家时才发送通知。

请按集成浏览下方清单，或使用站内搜索查找特定条件。每种条件都有独立页面，包含界面操作步骤、示例与完整字段参考。

刚接触条件？请阅读[自动化中的条件](/home-assistant/docs/automation/condition/index.md)，了解它与触发器和动作如何配合。

## 完整清单

### 通用（`homeassistant`）

适用于任何实体、时间或触发器的条件，而非仅适用于某一类型的设备。

- [与](/home-assistant/conditions/and/index.md)：测试其所有条件是否都通过。
- [主机需要重启](/home-assistant/conditions/homeassistant.host_reboot_required/index.md)：测试主机是否需要重启才能应用已安装的更新或已更改的设置。
- [需要重启](/home-assistant/conditions/homeassistant.restart_required/index.md)：测试 Home Assistant 是否需要重启才能应用已安装的更新或已更改的设置。
- [Not](/home-assistant/conditions/not/index.md)：测试其所有条件是否均不通过。
- [数值状态](/home-assistant/conditions/numeric_state/index.md)：测试实体状态中的数字，或其某个属性中的数字，是否高于或低于某个限值。
- [Or（或）](/home-assistant/conditions/or/index.md)：测试其条件中是否至少有一个通过。
- [状态](/home-assistant/conditions/state/index.md)：测试实体或其某个属性是否具有特定状态。
- [模板](/home-assistant/conditions/template/index.md)：测试模板是否渲染为 true。
- [时间](/home-assistant/conditions/time/index.md)：测试当前时间是在某个时间之后还是之前，或者今天是否为所选的星期几之一。
- [由触发器触发](/home-assistant/conditions/trigger/index.md)：测试是否由特定触发器启动了自动化。

### air_quality（`air_quality`）

- [一氧化碳已解除](/home-assistant/conditions/air_quality.is_co_cleared/index.md)：测试一个或多个一氧化碳传感器是否已解除警报。
- [检测到一氧化碳](/home-assistant/conditions/air_quality.is_co_detected/index.md)：测试是否有一个或多个一氧化碳传感器正在检测到一氧化碳。
- [一氧化碳数值](/home-assistant/conditions/air_quality.is_co_value/index.md)：测试一个或多个实体的一氧化碳浓度。
- [二氧化碳数值](/home-assistant/conditions/air_quality.is_co2_value/index.md)：测试一个或多个实体的二氧化碳水平。
- [燃气已解除](/home-assistant/conditions/air_quality.is_gas_cleared/index.md)：测试一个或多个燃气传感器是否已解除警报。
- [检测到气体](/home-assistant/conditions/air_quality.is_gas_detected/index.md)：测试一个或多个气体传感器是否正在检测到气体。
- [一氧化二氮数值](/home-assistant/conditions/air_quality.is_n2o_value/index.md)：测试一个或多个实体的一氧化二氮水平。
- [一氧化氮数值](/home-assistant/conditions/air_quality.is_no_value/index.md)：测试一个或多个实体的一氧化氮水平。
- [二氧化氮数值](/home-assistant/conditions/air_quality.is_no2_value/index.md)：测试一个或多个实体的二氧化氮水平。
- [臭氧值](/home-assistant/conditions/air_quality.is_ozone_value/index.md)：测试一个或多个实体的臭氧水平。
- [PM1 数值](/home-assistant/conditions/air_quality.is_pm1_value/index.md)：测试一个或多个实体的 PM1 水平。
- [PM10 数值](/home-assistant/conditions/air_quality.is_pm10_value/index.md)：测试一个或多个实体的 PM10 水平。
- [PM2.5 值](/home-assistant/conditions/air_quality.is_pm25_value/index.md)：测试一个或多个实体的 PM2.5 水平。
- [PM4 值](/home-assistant/conditions/air_quality.is_pm4_value/index.md)：测试一个或多个实体的 PM4 水平。
- [氡浓度值](/home-assistant/conditions/air_quality.is_radon_value/index.md)：测试一个或多个实体的氡浓度水平。
- [烟雾已清除](/home-assistant/conditions/air_quality.is_smoke_cleared/index.md)：测试一个或多个烟雾传感器是否已清除。
- [检测到烟雾](/home-assistant/conditions/air_quality.is_smoke_detected/index.md)：测试一个或多个烟雾传感器是否检测到烟雾。
- [二氧化硫数值](/home-assistant/conditions/air_quality.is_so2_value/index.md)：测试一个或多个实体的二氧化硫水平。
- [挥发性有机化合物比率值](/home-assistant/conditions/air_quality.is_voc_ratio_value/index.md)：测试一个或多个实体的挥发性有机化合物比率。
- [挥发性有机化合物值](/home-assistant/conditions/air_quality.is_voc_value/index.md)：测试一个或多个实体的挥发性有机化合物水平。

### alarm_control_panel（`alarm_control_panel`）

- [警报已布防](/home-assistant/conditions/alarm_control_panel.is_armed/index.md)：测试一个或多个警报是否已布防。
- [警报已设为离家布防](/home-assistant/conditions/alarm_control_panel.is_armed_away/index.md)：检查一个或多个警报是否处于离家模式布防状态。
- [警报已在家布防](/home-assistant/conditions/alarm_control_panel.is_armed_home/index.md)：检查一个或多个警报是否处于在家模式布防状态。
- [警报已夜间布防](/home-assistant/conditions/alarm_control_panel.is_armed_night/index.md)：测试一个或多个警报是否处于夜间模式布防状态。
- [警报处于度假布防状态](/home-assistant/conditions/alarm_control_panel.is_armed_vacation/index.md)：测试一个或多个警报是否处于度假模式布防状态。
- [Alarm is disarmed](/home-assistant/conditions/alarm_control_panel.is_disarmed/index.md)：测试一个或多个警报是否已撤防。
- [警报已触发](/home-assistant/conditions/alarm_control_panel.is_triggered/index.md)：测试一个或多个警报是否已触发。

### assist_satellite（`assist_satellite`）

- [卫星空闲](/home-assistant/conditions/assist_satellite.is_idle/index.md)：测试一个或多个 Assist 卫星是否空闲。
- [卫星正在监听](/home-assistant/conditions/assist_satellite.is_listening/index.md)：测试一个或多个 Assist 卫星是否正在监听语音命令。
- [卫星正在处理](/home-assistant/conditions/assist_satellite.is_processing/index.md)：检查一个或多个 Assist 卫星是否正在处理语音命令。
- [卫星正在响应](/home-assistant/conditions/assist_satellite.is_responding/index.md)：测试一个或多个 Assist 卫星是否正在播放响应。

### battery（`battery`）

- [电池正在充电](/home-assistant/conditions/battery.is_charging/index.md)：测试一个或多个电池供电设备是否正在充电。
- [电池电量](/home-assistant/conditions/battery.is_level/index.md)：测试电池电量是否高于阈值、低于阈值或处于某个数值范围内。
- [电池电量低](/home-assistant/conditions/battery.is_low/index.md)：测试一个或多个电池是否报告电量不足。
- [电池未在充电](/home-assistant/conditions/battery.is_not_charging/index.md)：检查一个或多个电池供电设备是否未在充电。
- [电池电量不低](/home-assistant/conditions/battery.is_not_low/index.md)：测试一个或多个电池是否未报告电量过低。

### button（`button`）

- [按钮正被按住](/home-assistant/conditions/button.is_being_held/index.md)：测试一个或多个按钮是否正被按住。

### calendar（`calendar`）

- [日历事件进行中](/home-assistant/conditions/calendar.is_event_active/index.md)：测试一个或多个日历是否有正在进行的事件。

### climate（`climate`）

- [恒温器正在制冷](/home-assistant/conditions/climate.is_cooling/index.md)：测试一个或多个恒温器是否正在制冷。
- [温控器正在除湿](/home-assistant/conditions/climate.is_drying/index.md)：测试一个或多个温控器是否正在除湿。
- [温控器正在加热](/home-assistant/conditions/climate.is_heating/index.md)：测试一个或多个温控器是否正在加热。
- [恒温器 HVAC 模式](/home-assistant/conditions/climate.is_hvac_mode/index.md)：测试一个或多个恒温器是否设置为特定的 HVAC 模式。
- [温控器已关闭](/home-assistant/conditions/climate.is_off/index.md)：测试一个或多个温控器是否处于关闭状态。
- [恒温器已开启](/home-assistant/conditions/climate.is_on/index.md)：测试一个或多个恒温器是否已开启。
- [恒温器目标湿度](/home-assistant/conditions/climate.is_target_humidity/index.md)：测试一个或多个恒温器的目标湿度。
- [恒温器目标温度](/home-assistant/conditions/climate.is_target_temperature/index.md)：测试一个或多个恒温器的目标温度。

### counter（`counter`）

- [计数器值](/home-assistant/conditions/counter.is_value/index.md)：测试一个或多个计数器的值。

### cover（`cover`）

- [遮阳篷已关闭](/home-assistant/conditions/cover.awning_is_closed/index.md)：检查一个或多个遮阳篷是否已关闭。
- [遮阳篷已打开](/home-assistant/conditions/cover.awning_is_open/index.md)：测试一个或多个遮阳篷是否已打开。
- [百叶窗已关闭](/home-assistant/conditions/cover.blind_is_closed/index.md)：测试一个或多个百叶窗是否已关闭。
- [百叶窗已打开](/home-assistant/conditions/cover.blind_is_open/index.md)：测试一个或多个百叶窗是否已打开。
- [窗帘已关闭](/home-assistant/conditions/cover.curtain_is_closed/index.md)：测试一个或多个窗帘是否已关闭。
- [窗帘已打开](/home-assistant/conditions/cover.curtain_is_open/index.md)：测试一个或多个窗帘是否已打开。
- [窗帘已关闭](/home-assistant/conditions/cover.shade_is_closed/index.md)：测试一个或多个窗帘是否已关闭。
- [遮阳帘已打开](/home-assistant/conditions/cover.shade_is_open/index.md)：测试一个或多个遮阳帘是否处于打开状态。
- [窗帘已关闭](/home-assistant/conditions/cover.shutter_is_closed/index.md)：测试一个或多个窗帘是否已关闭。
- [百叶窗已打开](/home-assistant/conditions/cover.shutter_is_open/index.md)：测试一个或多个百叶窗是否已打开。

### device_automation（`device_automation`）

- [设备](/home-assistant/conditions/device/index.md)：检查设备所提供的某个条件，例如某个灯是否亮着。

### door（`door`）

- [门已关闭](/home-assistant/conditions/door.is_closed/index.md)：测试一个或多个门是否已关闭。
- [门处于打开状态](/home-assistant/conditions/door.is_open/index.md)：测试一扇或多扇门是否处于打开状态。

### fan（`fan`）

- [风扇已关闭](/home-assistant/conditions/fan.is_off/index.md)：测试一个或多个风扇是否已关闭。
- [风扇已开启](/home-assistant/conditions/fan.is_on/index.md)：测试一个或多个风扇是否处于开启状态。

### garage_door（`garage_door`）

- [车库门已关闭](/home-assistant/conditions/garage_door.is_closed/index.md)：测试一扇或多扇车库门是否已关闭。
- [车库门处于打开状态](/home-assistant/conditions/garage_door.is_open/index.md)：测试一个或多个车库门是否处于打开状态。

### gate（`gate`）

- [门已关闭](/home-assistant/conditions/gate.is_closed/index.md)：测试一扇或多扇门是否已关闭。
- [门处于打开状态](/home-assistant/conditions/gate.is_open/index.md)：测试一个或多个门是否处于打开状态。

### humidifier（`humidifier`）

- [加湿器正在干燥](/home-assistant/conditions/humidifier.is_drying/index.md)：测试一个或多个加湿器是否正在干燥。
- [加湿器正在加湿](/home-assistant/conditions/humidifier.is_humidifying/index.md)：测试一个或多个加湿器是否正在加湿。
- [加湿器处于某模式](/home-assistant/conditions/humidifier.is_mode/index.md)：检查一个或多个加湿器是否设置为特定模式。
- [加湿器已关闭](/home-assistant/conditions/humidifier.is_off/index.md)：测试一个或多个加湿器是否已关闭。
- [加湿器已开启](/home-assistant/conditions/humidifier.is_on/index.md)：测试一个或多个加湿器是否已开启。
- [加湿器目标湿度](/home-assistant/conditions/humidifier.is_target_humidity/index.md)：测试一个或多个加湿器的目标湿度。

### humidity（`humidity`）

- [相对湿度](/home-assistant/conditions/humidity.is_value/index.md)：测试一个或多个实体的相对湿度。

### illuminance（`illuminance`）

- [检测到光照水平](/home-assistant/conditions/illuminance.is_detected/index.md)：测试一个或多个光照传感器是否检测到光照。
- [未检测到光照](/home-assistant/conditions/illuminance.is_not_detected/index.md)：测试一个或多个光照传感器是否未检测到光照。
- [照度](/home-assistant/conditions/illuminance.is_value/index.md)：测试一个或多个实体的照度。

### lawn_mower（`lawn_mower`）

- [割草机已停靠](/home-assistant/conditions/lawn_mower.is_docked/index.md)：测试一台或多台割草机是否已停靠。
- [割草机遇到错误](/home-assistant/conditions/lawn_mower.is_encountering_an_error/index.md)：测试一个或多个割草机是否遇到错误。
- [割草机处于空闲状态](/home-assistant/conditions/lawn_mower.is_idle/index.md)：测试一台或多台割草机是否处于空闲状态。
- [割草机正在割草](/home-assistant/conditions/lawn_mower.is_mowing/index.md)：测试一台或多台割草机是否正在割草。
- [割草机已暂停](/home-assistant/conditions/lawn_mower.is_paused/index.md)：测试一台或多台割草机是否已暂停。
- [割草机正在返回](/home-assistant/conditions/lawn_mower.is_returning/index.md)：测试一台或多台割草机是否正在返回充电座。

### light（`light`）

- [灯光亮度](/home-assistant/conditions/light.is_brightness/index.md)：测试一个或多个灯的亮度。
- [灯已关闭](/home-assistant/conditions/light.is_off/index.md)：测试一个或多个灯是否处于关闭状态。
- [灯已打开](/home-assistant/conditions/light.is_on/index.md)：测试一个或多个灯当前是否已打开。

### lock（`lock`）

- [锁被卡住](/home-assistant/conditions/lock.is_jammed/index.md)：测试一个或多个锁是否被卡住。
- [锁已上锁](/home-assistant/conditions/lock.is_locked/index.md)：测试一个或多个锁是否已上锁。
- [锁已打开](/home-assistant/conditions/lock.is_open/index.md)：测试一个或多个锁是否处于打开状态。
- [锁处于未锁定状态](/home-assistant/conditions/lock.is_unlocked/index.md)：测试一个或多个锁是否处于未锁定状态。

### media_player（`media_player`）

- [媒体播放器当前信号源](/home-assistant/conditions/media_player.is_current_source/index.md)：测试一个或多个媒体播放器是否设置为特定信号源。
- [媒体播放器已静音](/home-assistant/conditions/media_player.is_muted/index.md)：测试一个或多个媒体播放器是否已静音。
- [媒体播放器未在播放](/home-assistant/conditions/media_player.is_not_playing/index.md)：测试一个或多个媒体播放器是否未在播放。
- [媒体播放器已关闭](/home-assistant/conditions/media_player.is_off/index.md)：测试一个或多个媒体播放器是否已关闭。
- [媒体播放器已开启](/home-assistant/conditions/media_player.is_on/index.md)：测试一个或多个媒体播放器是否已开启。
- [媒体播放器已暂停](/home-assistant/conditions/media_player.is_paused/index.md)：测试一个或多个媒体播放器是否处于暂停状态。
- [媒体播放器正在播放](/home-assistant/conditions/media_player.is_playing/index.md)：测试一个或多个媒体播放器是否正在播放。
- [媒体播放器未静音](/home-assistant/conditions/media_player.is_unmuted/index.md)：测试一个或多个媒体播放器是否未静音。
- [媒体播放器音量](/home-assistant/conditions/media_player.is_volume/index.md)：测试一个或多个媒体播放器的音量。

### moisture（`moisture`）

- [检测到水分](/home-assistant/conditions/moisture.is_detected/index.md)：测试一个或多个水分传感器是否正在检测到水分。
- [未检测到水汽](/home-assistant/conditions/moisture.is_not_detected/index.md)：测试一个或多个水汽传感器是否未检测到水汽。
- [湿度水平](/home-assistant/conditions/moisture.is_value/index.md)：测试湿度值是高于阈值、低于阈值，还是在某个数值范围内。

### moon（`moon`）

- [月相](/home-assistant/conditions/moon.is_phase/index.md)：测试月亮当前是否处于特定月相。
- [月亮正在亏缺](/home-assistant/conditions/moon.is_waning/index.md)：测试月亮是否正在亏缺。
- [月亮渐盈](/home-assistant/conditions/moon.is_waxing/index.md)：测试月亮是否处于渐盈阶段。

### motion（`motion`）

- [检测到移动](/home-assistant/conditions/motion.is_detected/index.md)：测试一个或多个移动传感器是否正在检测到移动。
- [未检测到移动](/home-assistant/conditions/motion.is_not_detected/index.md)：测试一个或多个移动传感器是否未检测到移动。

### occupancy（`occupancy`）

- [检测到有人占用](/home-assistant/conditions/occupancy.is_detected/index.md)：测试一个或多个占用传感器是否报告某个空间正被占用。
- [未检测到占用](/home-assistant/conditions/occupancy.is_not_detected/index.md)：测试一个或多个占用传感器是否报告空间未被占用。

### power（`power`）

- [功率值](/home-assistant/conditions/power.is_value/index.md)：测试一个或多个实体的功率值。

### remote（`remote`）

- [遥控器已关闭](/home-assistant/conditions/remote.is_off/index.md)：测试一个或多个遥控器是否处于关闭状态。
- [遥控器已开启](/home-assistant/conditions/remote.is_on/index.md)：测试一个或多个遥控器是否已开启。

### schedule（`schedule`）

- [日程已关闭](/home-assistant/conditions/schedule.is_off/index.md)：测试一个或多个日程块当前是否未处于活动状态。
- [日程处于开启状态](/home-assistant/conditions/schedule.is_on/index.md)：测试一个或多个日程块当前是否处于活动状态。

### select（`select`）

- [下拉菜单选项被选中](/home-assistant/conditions/select.is_option_selected/index.md)：测试一个或多个下拉菜单是否选中了特定选项。

### siren（`siren`）

- [警报器已关闭](/home-assistant/conditions/siren.is_off/index.md)：测试一个或多个警报器是否处于关闭状态。
- [警报器已开启](/home-assistant/conditions/siren.is_on/index.md)：测试一个或多个警报器是否已开启。

### sun（`sun`）

- [太阳](/home-assistant/conditions/sun/index.md)：较早的条件，用于测试当前时间是在日出或日落之前还是之后。
- [太阳高度角](/home-assistant/conditions/sun.elevation/index.md)：将太阳的高度角与您设置的阈值进行比较。
- [太阳正在上升](/home-assistant/conditions/sun.is_ascending/index.md)：测试太阳是否正在上升。
- [处于蓝调时刻](/home-assistant/conditions/sun.is_blue_hour/index.md)：测试当前是否处于蓝调时刻，可选指定特定时段。
- [太阳正在下沉](/home-assistant/conditions/sun.is_descending/index.md)：测试太阳是否正在下沉。
- [处于傍晚暮色](/home-assistant/conditions/sun.is_evening_twilight/index.md)：测试当前是否处于傍晚暮色，可选指定暮色类型。
- [黄金时刻](/home-assistant/conditions/sun.is_golden_hour/index.md)：测试当前是否处于黄金时刻，可选指定时段。
- [现在是极昼](/home-assistant/conditions/sun.is_midnight_sun/index.md)：测试当前是否为极昼。
- [处于晨曦时段](/home-assistant/conditions/sun.is_morning_twilight/index.md)：测试当前是否处于晨曦时段，可选指定具体类型。
- [夜晚](/home-assistant/conditions/sun.is_night/index.md)：测试当前是否为夜晚。
- [极夜](/home-assistant/conditions/sun.is_polar_night/index.md)：测试当前是否为极夜。
- [太阳已落山](/home-assistant/conditions/sun.is_set/index.md)：测试太阳是否已落山。
- [太阳已升起](/home-assistant/conditions/sun.is_up/index.md)：测试太阳是否已升起。

### switch（`switch`）

- [开关处于关闭状态](/home-assistant/conditions/switch.is_off/index.md)：测试一个或多个开关是否处于关闭状态。
- [开关处于开启状态](/home-assistant/conditions/switch.is_on/index.md)：测试一个或多个开关是否处于开启状态。

### temperature（`temperature`）

- [温度值](/home-assistant/conditions/temperature.is_value/index.md)：测试温度值是否高于阈值、低于阈值，或在某个数值范围内。

### text（`text`）

- [文本等于](/home-assistant/conditions/text.is_equal_to/index.md)：测试一个或多个文本实体是否等于指定值。

### timer（`timer`）

- [计时器处于活动状态](/home-assistant/conditions/timer.is_active/index.md)：测试一个或多个计时器是否处于活动状态。
- [计时器处于空闲状态](/home-assistant/conditions/timer.is_idle/index.md)：测试一个或多个计时器是否处于空闲状态。
- [计时器已暂停](/home-assistant/conditions/timer.is_paused/index.md)：测试一个或多个计时器是否处于暂停状态。

### todo（`todo`）

- [所有待办事项已完成](/home-assistant/conditions/todo.all_completed/index.md)：测试一个或多个待办列表中的所有待办事项是否都已完成。
- [未完成的待办事项](/home-assistant/conditions/todo.incomplete/index.md)：测试一个或多个待办列表中未完成待办事项的数量。

### update（`update`）

- [有可用更新](/home-assistant/conditions/update.is_available/index.md)：测试是否有一个或多个更新可用。
- [更新不可用](/home-assistant/conditions/update.is_not_available/index.md)：测试一个或多个更新是否不可用。

### vacuum（`vacuum`）

- [吸尘器正在清扫](/home-assistant/conditions/vacuum.is_cleaning/index.md)：当吸尘器正在清扫时通过。
- [吸尘器已停靠](/home-assistant/conditions/vacuum.is_docked/index.md)：当吸尘器已停靠时通过。
- [吸尘器遇到错误](/home-assistant/conditions/vacuum.is_encountering_an_error/index.md)：当吸尘器处于错误状态时通过。
- [吸尘器已暂停](/home-assistant/conditions/vacuum.is_paused/index.md)：当吸尘器处于暂停状态时通过。
- [吸尘器正在返回](/home-assistant/conditions/vacuum.is_returning/index.md)：当吸尘器正在返回充电座时通过。

### valve（`valve`）

- [阀门已关闭](/home-assistant/conditions/valve.is_closed/index.md)：测试一个或多个阀门是否已关闭。
- [阀门已打开](/home-assistant/conditions/valve.is_open/index.md)：测试一个或多个阀门是否处于打开状态。

### vibration（`vibration`）

- [检测到振动](/home-assistant/conditions/vibration.is_detected/index.md)：测试一个或多个振动传感器是否正在检测到振动。
- [未检测到振动](/home-assistant/conditions/vibration.is_not_detected/index.md)：测试一个或多个振动传感器是否未检测到振动。

### water_heater（`water_heater`）

- [热水器已关闭](/home-assistant/conditions/water_heater.is_off/index.md)：测试一个或多个热水器是否处于关闭状态。
- [热水器已开启](/home-assistant/conditions/water_heater.is_on/index.md)：测试一个或多个热水器是否已开启。
- [热水器运行模式](/home-assistant/conditions/water_heater.is_operation_mode/index.md)：测试一个或多个热水器是否被设置为特定运行模式。
- [热水器目标温度](/home-assistant/conditions/water_heater.is_target_temperature/index.md)：测试一个或多个热水器的温度设定值。

### window（`window`）

- [窗户已关闭](/home-assistant/conditions/window.is_closed/index.md)：测试一个或多个窗户是否已关闭。
- [窗户处于打开状态](/home-assistant/conditions/window.is_open/index.md)：测试一个或多个窗户是否处于打开状态。

### zone（`zone`）

- [地理位置区域](/home-assistant/conditions/zone/index.md)：较旧的条件，用于测试人员、设备跟踪器或其他具有位置信息的实体是否位于某个地理位置区域（zone）中。
- [位于地理位置区域中](/home-assistant/conditions/zone.in_zone/index.md)：测试一个或多个人或设备追踪器是否位于某个地理位置区域中。
- [不在地理位置区域中](/home-assistant/conditions/zone.not_in_zone/index.md)：测试一个或多个人员或设备跟踪器是否不在某个地理位置区域中。
- [检测到地理区域有人](/home-assistant/conditions/zone.occupancy_is_detected/index.md)：测试一个或多个地理区域是否有人。
- [地理区域（zone）未检测到有人占用](/home-assistant/conditions/zone.occupancy_is_not_detected/index.md)：测试一个或多个地理区域是否无人。

### zwave_js（`zwave_js`）

- [Z-Wave JS 配置参数](/home-assistant/conditions/zwave_js.config_parameter/index.md)：测试一个或多个 Z-Wave JS 节点上的配置参数是否具有给定值。
- [Z-Wave JS 节点状态](/home-assistant/conditions/zwave_js.node_status/index.md)：测试一个或多个 Z-Wave JS 节点是否具有给定状态。
- [Z-Wave JS value](/home-assistant/conditions/zwave_js.value/index.md)：测试一个或多个节点上的 Z-Wave 值是否等于给定值。
