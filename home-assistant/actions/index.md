> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 可用动作列表

动作是 Home Assistant 可以为您做的事情，例如打开灯、设置恒温器、播放音乐或重启系统。自动化与脚本会按顺序运行一系列动作。

请按集成浏览下方清单，或使用站内搜索按名称查找特定动作。每个动作都有独立页面，包含界面操作步骤、YAML 示例与完整字段参考。

刚接触动作？请阅读[自动化中的动作](/home-assistant/docs/automation/action/index.md)与[脚本](/home-assistant/docs/script/index.md)，了解它们如何配合。

## 完整清单

### 自动化（`automation`）

- [重新加载自动化](/home-assistant/actions/automation.reload/index.md)：重新加载自动化配置。
- [切换自动化](/home-assistant/actions/automation.toggle/index.md)：启用或禁用自动化。
- [触发自动化](/home-assistant/actions/automation.trigger/index.md)：运行自动化的动作。
- [关闭自动化](/home-assistant/actions/automation.turn_off/index.md)：禁用一个自动化。
- [开启自动化](/home-assistant/actions/automation.turn_on/index.md)：启用一个自动化。

### 内置操作（`built_in`）

这些操作是自动化和脚本本身的一部分，而非某个集成的一部分。

- [触发手动事件](/home-assistant/actions/event/index.md)：触发一个自定义事件，其他自动化可以对其作出响应。
- [设置对话响应](/home-assistant/actions/set_conversation_response/index.md)：设置当某句话启动自动化时，Assist 说什么或显示什么。

### abode（`abode`）

- [拍摄图像](/home-assistant/actions/abode.capture_image/index.md)：请求 Abode 摄像头拍摄一张新的静态图像。
- [更改设置](/home-assistant/actions/abode.change_setting/index.md)：更改 Abode 系统上的一个设置。
- [触发自动化](/home-assistant/actions/abode.trigger_automation/index.md)：在您的 Abode 系统上触发一个自动化。

### abrp（`abrp`）

- [发送遥测数据](/home-assistant/actions/abrp.send_telemetry/index.md)：向 A Better Routeplanner 发送车辆的遥测数据点。

### adguard（`adguard`）

- [添加 URL](/home-assistant/actions/adguard.add_url/index.md)：向 AdGuard Home 添加新的过滤器订阅。
- [禁用 URL](/home-assistant/actions/adguard.disable_url/index.md)：禁用 AdGuard Home 中的过滤器订阅。
- [启用 URL](/home-assistant/actions/adguard.enable_url/index.md)：启用 AdGuard Home 中的过滤订阅。
- [暂停保护](/home-assistant/actions/adguard.pause_protection/index.md)：在 AdGuard Home 中暂停保护一段指定的时间，之后 AdGuard Home 会重新启用保护。
- [刷新](/home-assistant/actions/adguard.refresh/index.md)：刷新 AdGuard Home 中的所有过滤订阅。
- [移除 URL](/home-assistant/actions/adguard.remove_url/index.md)：从 AdGuard Home 中移除一个过滤器订阅。

### ads（`ads`）

- [按名称写入数据](/home-assistant/actions/ads.write_data_by_name/index.md)：将一个值写入已连接的 ADS 设备上的变量。

### advantage_air（`advantage_air`）

- [设置定时时间](/home-assistant/actions/advantage_air.set_time_to/index.md)：设置用于开启或关闭 Advantage Air 系统的倒计时定时器。

### aftership（`aftership`）

- [添加跟踪](/home-assistant/actions/aftership.add_tracking/index.md)：向 AfterShip 添加一个新的跟踪号。
- [移除包裹追踪](/home-assistant/actions/aftership.remove_tracking/index.md)：从 AfterShip 中移除一个追踪单号。

### agent_dvr（`agent_dvr`）

- [禁用警报](/home-assistant/actions/agent_dvr.disable_alerts/index.md)：禁用 Agent DVR 摄像头的警报事件。
- [启用警报](/home-assistant/actions/agent_dvr.enable_alerts/index.md)：为 Agent DVR 摄像头启用警报事件。
- [快照](/home-assistant/actions/agent_dvr.snapshot/index.md)：在 Agent DVR 摄像头上拍摄照片。
- [开始录制](/home-assistant/actions/agent_dvr.start_recording/index.md)：在 Agent DVR 摄像头上开始连续录制。
- [停止录制](/home-assistant/actions/agent_dvr.stop_recording/index.md)：停止 Agent DVR 摄像头上的持续录制。

### ai_task（`ai_task`）

- [清除图像](/home-assistant/actions/ai_task.clear_images/index.md)：删除由 AI 任务生成的图像。
- [评估](/home-assistant/actions/ai_task.evaluate/index.md)：使用 AI 评估关于所提供文本、结构化数据或附件的问题。
- [生成数据](/home-assistant/actions/ai_task.generate_data/index.md)：使用 AI 运行一项生成数据的任务，例如文本或结构化输出。
- [生成图像](/home-assistant/actions/ai_task.generate_image/index.md)：使用 AI 根据一组指令生成图像。

### alarm_control_panel（`alarm_control_panel`）

- [警报离家布防](/home-assistant/actions/alarm_control_panel.alarm_arm_away/index.md)：将警报控制面板设为离家布防模式。如果您的警报面板需要密码，可以选择提供密码。
- [使用自定义旁路布防警报](/home-assistant/actions/alarm_control_panel.alarm_arm_custom_bypass/index.md)：布防警报控制面板，同时旁路特定地理区域。如果您的警报面板需要密码，可以选择提供密码。
- [在家布防警报](/home-assistant/actions/alarm_control_panel.alarm_arm_home/index.md)：以在家模式布防警报控制面板。如果您的警报面板需要密码，可以选择提供密码。
- [夜间布防警报](/home-assistant/actions/alarm_control_panel.alarm_arm_night/index.md)：以夜间模式布防警报控制面板。如果您的警报面板需要密码，可以选择提供密码。
- [布防报警器度假模式](/home-assistant/actions/alarm_control_panel.alarm_arm_vacation/index.md)：将报警控制面板布防为度假模式。如果你的报警面板需要密码，可以选择性地提供密码。
- [撤防报警](/home-assistant/actions/alarm_control_panel.alarm_disarm/index.md)：撤防报警控制面板。如果你的报警面板需要代码，可选择提供代码。
- [触发警报](/home-assistant/actions/alarm_control_panel.alarm_trigger/index.md)：手动触发警报控制面板。如果您的警报面板需要密码，可以选择提供密码。

### alarmdecoder（`alarmdecoder`）

- [按键](/home-assistant/actions/alarmdecoder.alarm_keypress/index.md)：向 AlarmDecoder 报警面板发送自定义按键。
- [切换提示音](/home-assistant/actions/alarmdecoder.alarm_toggle_chime/index.md)：切换 AlarmDecoder 报警面板上的提示音。

### alert（`alert`）

- [切换](/home-assistant/actions/alert.toggle/index.md)：确认提醒，如果该提醒已被确认，则取消确认。
- [关闭](/home-assistant/actions/alert.turn_off/index.md)：确认一个警报，使其停止发送通知。
- [打开](/home-assistant/actions/alert.turn_on/index.md)：移除警报的确认状态，使其重新发送通知。

### alexa_devices（`alexa_devices`）

- [发送信息技能命令](/home-assistant/actions/alexa_devices.send_info_skill/index.md)：运行 Alexa 内置的信息技能，例如日期、天气或笑话。
- [播放声音](/home-assistant/actions/alexa_devices.send_sound/index.md)：在设备上播放内置的 Alexa 声音之一。
- [发送文本命令](/home-assistant/actions/alexa_devices.send_text_command/index.md)：向 Alexa 设备发送文本命令，就像你亲口说出一样。

### amberelectric（`amberelectric`）

- [获取价格预测](/home-assistant/actions/amberelectric.get_forecasts/index.md)：从 Amber Electric 获取某个站点和通道的价格预测。

### amcrest（`amcrest`）

- [禁用音频](/home-assistant/actions/amcrest.disable_audio/index.md)：禁用 Amcrest 或大华摄像头上的音频流。
- [禁用移动侦测录像](/home-assistant/actions/amcrest.disable_motion_recording/index.md)：在检测到移动时，阻止摄像头录制视频片段。
- [禁用录像](/home-assistant/actions/amcrest.disable_recording/index.md)：停止摄像头持续录制到其存储位置。
- [启用音频](/home-assistant/actions/amcrest.enable_audio/index.md)：在 Amcrest 或 Dahua 摄像头上启用音频流。
- [启用移动侦测录像](/home-assistant/actions/amcrest.enable_motion_recording/index.md)：让摄像头在检测到移动时录制一段视频。
- [启用录像](/home-assistant/actions/amcrest.enable_recording/index.md)：让摄像头持续录制到其存储位置。
- [转到预置位](/home-assistant/actions/amcrest.goto_preset/index.md)：将 Amcrest 或 Dahua 摄像头移动到已配置的 PTZ 预置位。
- [PTZ 控制](/home-assistant/actions/amcrest.ptz_control/index.md)：对支持 PTZ 的 Amcrest 或 Dahua 摄像头进行平移、俯仰或变焦。
- [设置颜色](/home-assistant/actions/amcrest.set_color_bw/index.md)：设置 Amcrest 或 Dahua 摄像头的颜色模式。
- [开始巡航](/home-assistant/actions/amcrest.start_tour/index.md)：在 Amcrest 或 Dahua 摄像头上启动云台、俯仰和变焦巡航。
- [停止巡航](/home-assistant/actions/amcrest.stop_tour/index.md)：停止 Amcrest 或大华摄像头上的云台（PTZ）巡航。

### androidtv（`androidtv`）

- [ADB 命令](/home-assistant/actions/androidtv.adb_command/index.md)：向 Android 或 Fire TV 设备发送按键命令或 ADB shell 命令。
- [下载](/home-assistant/actions/androidtv.download/index.md)：将文件从 Android 或 Fire TV 设备下载到您的 Home Assistant 实例。
- [学习 sendevent](/home-assistant/actions/androidtv.learn_sendevent/index.md)：将遥控器按键操作转换为更快的 ADB sendevent 命令。
- [上传](/home-assistant/actions/androidtv.upload/index.md)：将文件从您的 Home Assistant 实例上传到 Android 或 Fire TV 设备。

### apple_tv（`apple_tv`）

- [追加键盘文本](/home-assistant/actions/apple_tv.append_keyboard_text/index.md)：将文本追加到 Apple TV 上当前获得焦点的文本输入框。
- [清除键盘文本](/home-assistant/actions/apple_tv.clear_keyboard_text/index.md)：清除 Apple TV 上当前聚焦的文本输入框中的文本。
- [设置键盘文本](/home-assistant/actions/apple_tv.set_keyboard_text/index.md)：在 Apple TV 上当前聚焦的文本输入字段中设置文本。

### assist_satellite（`assist_satellite`）

- [在卫星设备上播报](/home-assistant/actions/assist_satellite.announce/index.md)：在 Assist 卫星设备上播报一条消息。
- [在 Assist 卫星上提问](/home-assistant/actions/assist_satellite.ask_question/index.md)：在 Assist 卫星上提问并获取响应。
- [在卫星设备上开始对话](/home-assistant/actions/assist_satellite.start_conversation/index.md)：从 Assist 卫星设备开始一段对话。

### backup（`backup`）

- [创建备份](/home-assistant/actions/backup.create/index.md)：为您的 Home Assistant 实例创建一个基本的本地备份。
- [创建自动备份](/home-assistant/actions/backup.create_automatic/index.md)：使用你已配置的自动备份设置创建备份。

### bang_olufsen（`bang_olufsen`）

- [Beolink 全部待机](/home-assistant/actions/bang_olufsen.beolink_allstandby/index.md)：将所有已连接的 Beolink 设备设为待机。
- [Beolink 扩展](/home-assistant/actions/bang_olufsen.beolink_expand/index.md)：将设备添加到当前的 Beolink 体验中。
- [Beolink 加入](/home-assistant/actions/bang_olufsen.beolink_join/index.md)：加入一个 Beolink 体验。
- [Beolink 离开](/home-assistant/actions/bang_olufsen.beolink_leave/index.md)：离开一个 Beolink 体验。
- [Beolink 取消展开](/home-assistant/actions/bang_olufsen.beolink_unexpand/index.md)：从当前的 Beolink 体验中移除设备。

### bayesian（`bayesian`）

- [重新加载](/home-assistant/actions/bayesian.reload/index.md)：从 YAML 配置中重新加载贝叶斯（Bayesian）传感器。

### besen（`besen`）

- [开始充电](/home-assistant/actions/besen.start_charging/index.md)：在稍后的时间开始充电、限时充电，或两者兼有。

### blackbird（`blackbird`）

- [设置所有区域](/home-assistant/actions/blackbird.set_all_zones/index.md)：一次性将 Blackbird 矩阵切换器上的每个区域都设置为相同的输入源。

### blink（`blink`）

- [录制](/home-assistant/actions/blink.record/index.md)：请求 Blink 摄像头录制一段新的视频片段。
- [保存最近的片段](/home-assistant/actions/blink.save_recent_clips/index.md)：将 Blink 摄像头的所有最近视频片段保存到本地目录。
- [保存视频](/home-assistant/actions/blink.save_video/index.md)：将 Blink 摄像头最近录制的视频片段保存到本地文件。
- [触发摄像头](/home-assistant/actions/blink.trigger_camera/index.md)：请求 Blink 摄像头拍摄一张新图像。

### blue_current（`blue_current`）

- [开始充电会话](/home-assistant/actions/blue_current.start_charge_session/index.md)：在 Blue Current 充电桩上启动一个新的充电会话。

### bond（`bond`）

- [设置风扇跟踪状态的速度](/home-assistant/actions/bond.set_fan_speed_tracked_state/index.md)：更新 Home Assistant 所认为的 Bond 风扇当前运行速度。
- [设置灯光亮度跟踪状态](/home-assistant/actions/bond.set_light_brightness_tracked_state/index.md)：更新 Home Assistant 所认为的 Bond 灯光当前亮度。
- [设置灯光电源跟踪状态](/home-assistant/actions/bond.set_light_power_tracked_state/index.md)：更新 Home Assistant 认为 Bond 灯所处的电源状态。
- [设置开关电源跟踪状态](/home-assistant/actions/bond.set_switch_power_tracked_state/index.md)：更新 Home Assistant 所认为的 Bond 开关电源状态。

### bosch_alarm（`bosch_alarm`）

- [设置日期和时间](/home-assistant/actions/bosch_alarm.set_date_time/index.md)：在 Bosch 报警主机上设置日期和时间。

### bring（`bring`）

- [发送通知](/home-assistant/actions/bring.send_message/index.md)：向共享 Bring! 列表的成员发送推送通知。
- [发送表情回应](/home-assistant/actions/bring.send_reaction/index.md)：向 Bring! 列表上的最近动态发送表情回应。

### browser（`browser`）

- [浏览](/home-assistant/actions/browser.browse_url/index.md)：在运行 Home Assistant 的机器上，使用默认浏览器打开一个 URL。

### bsblan（`bsblan`）

- [设置供暖时间表](/home-assistant/actions/bsblan.set_heating_schedule/index.md)：为 BSB-LAN 供暖回路设置供暖时间表。
- [设置热水时间表](/home-assistant/actions/bsblan.set_hot_water_schedule/index.md)：为 BSB-LAN 设备设置热水加热时间表。
- [同步时间](/home-assistant/actions/bsblan.sync_time/index.md)：将 Home Assistant 的时间同步到 BSB-LAN 设备。

### button（`button`）

- [按下按钮](/home-assistant/actions/button.press/index.md)：按下按钮实体。

### calendar（`calendar`）

- [创建日历事件](/home-assistant/actions/calendar.create_event/index.md)：向日历中添加一个新事件。
- [获取日历事件](/home-assistant/actions/calendar.get_events/index.md)：获取日历在某个日期范围内的事件。

### camera（`camera`）

- [禁用摄像头移动侦测](/home-assistant/actions/camera.disable_motion_detection/index.md)：禁用摄像头的移动侦测。
- [启用摄像头移动侦测](/home-assistant/actions/camera.enable_motion_detection/index.md)：启用摄像头的移动侦测。
- [播放摄像头视频流](/home-assistant/actions/camera.play_stream/index.md)：在受支持的媒体播放器上播放摄像头视频流。
- [录制摄像头画面](/home-assistant/actions/camera.record/index.md)：创建一段实时摄像头画面的录像。
- [拍摄摄像头快照](/home-assistant/actions/camera.snapshot/index.md)：从摄像头拍摄快照。
- [关闭摄像头](/home-assistant/actions/camera.turn_off/index.md)：关闭摄像头。
- [打开摄像头](/home-assistant/actions/camera.turn_on/index.md)：打开摄像头。

### cast（`cast`）

- [通过 Google Cast 显示仪表盘视图](/home-assistant/actions/cast.show_lovelace_view/index.md)：在 Google Cast 设备上显示仪表盘视图。

### channels（`channels`）

- [向后跳转](/home-assistant/actions/channels.seek_backward/index.md)：按 Channels 应用中设置的秒数向后跳转。
- [按秒跳转](/home-assistant/actions/channels.seek_by/index.md)：向前或向后跳转指定的秒数。
- [快进](/home-assistant/actions/channels.seek_forward/index.md)：按 Channels 应用中设置的秒数快进。

### climate（`climate`）

- [设置恒温器风扇模式](/home-assistant/actions/climate.set_fan_mode/index.md)：设置气候设备的风扇模式。
- [设置恒温器目标湿度](/home-assistant/actions/climate.set_humidity/index.md)：设置气候设备的目标湿度。
- [设置恒温器 HVAC 模式](/home-assistant/actions/climate.set_hvac_mode/index.md)：设置气候设备的 HVAC 模式。
- [设置温控器预设模式](/home-assistant/actions/climate.set_preset_mode/index.md)：设置温控设备（climate device）的预设模式。
- [设置恒温器水平摆动模式](/home-assistant/actions/climate.set_swing_horizontal_mode/index.md)：设置气候设备的水平摆动模式。
- [设置恒温器摆风模式](/home-assistant/actions/climate.set_swing_mode/index.md)：设置气候设备的摆风模式。
- [设置恒温器目标温度](/home-assistant/actions/climate.set_temperature/index.md)：设置温控设备的目标温度。
- [切换恒温器](/home-assistant/actions/climate.toggle/index.md)：切换气候设备（climate device）的开启或关闭状态。
- [关闭恒温器](/home-assistant/actions/climate.turn_off/index.md)：关闭气候设备。
- [打开恒温器](/home-assistant/actions/climate.turn_on/index.md)：打开气候（climate）设备。

### cloud（`cloud`）

- [启用 Home Assistant Link 远程访问](/home-assistant/actions/cloud.remote_connect/index.md)：通过 Home Assistant Link 开启对 Home Assistant 的远程访问。
- [禁用 Home Assistant Link 远程访问](/home-assistant/actions/cloud.remote_disconnect/index.md)：关闭通过 Home Assistant Link 对您的 Home Assistant 的远程访问。

### collection_image（`collection_image`）

- [选择第一张](/home-assistant/actions/collection_image.select_first/index.md)：将图像实体更新为所配置媒体中的第一张图像。
- [选择图片](/home-assistant/actions/collection_image.select_image/index.md)：将图片实体更新为所选图片。
- [选择最后一张](/home-assistant/actions/collection_image.select_last/index.md)：将图像实体更新为所配置媒体中的最后一张图像。
- [选择下一张](/home-assistant/actions/collection_image.select_next/index.md)：将图像实体更新为已配置媒体中的下一张图像。
- [选择上一张](/home-assistant/actions/collection_image.select_previous/index.md)：将图像实体更新为已配置媒体中的上一张图像。
- [随机播放](/home-assistant/actions/collection_image.shuffle/index.md)：将图像实体更新为已配置媒体中的随机图像。

### color_extractor（`color_extractor`）

- [获取主色调](/home-assistant/actions/color_extractor.get_color/index.md)：返回通过 URL 或文件路径提供的图像中的主色调 RGB 颜色。
- [打开](/home-assistant/actions/color_extractor.turn_on/index.md)：将灯光设置为从 URL 或文件路径提供的图像中提取的主色调。

### command_line（`command_line`）

- [重新加载](/home-assistant/actions/command_line.reload/index.md)：从您的 YAML 配置中重新加载命令行（Command Line）配置。

### conversation（`conversation`）

- [处理对话](/home-assistant/actions/conversation.process/index.md)：将文本发送给对话代理进行处理。
- [重新加载对话代理](/home-assistant/actions/conversation.reload/index.md)：重新加载对话代理的意图配置。

### counter（`counter`）

- [减少计数器](/home-assistant/actions/counter.decrement/index.md)：按步长减少计数器的值。
- [递增计数器](/home-assistant/actions/counter.increment/index.md)：按步长增加计数器。
- [重置计数器](/home-assistant/actions/counter.reset/index.md)：将计数器重置为其初始值。
- [设置计数器数值](/home-assistant/actions/counter.set_value/index.md)：将计数器设置为特定数值。

### cover（`cover`）

- [关闭卷帘](/home-assistant/actions/cover.close_cover/index.md)：关闭卷帘。
- [关闭卷帘倾斜](/home-assistant/actions/cover.close_cover_tilt/index.md)：将卷帘倾斜关闭。
- [打开卷帘](/home-assistant/actions/cover.open_cover/index.md)：打开一个卷帘。
- [打开卷帘倾斜](/home-assistant/actions/cover.open_cover_tilt/index.md)：将卷帘倾斜打开。
- [设置卷帘位置](/home-assistant/actions/cover.set_cover_position/index.md)：将卷帘移动到指定位置。
- [设置卷帘倾斜位置](/home-assistant/actions/cover.set_cover_tilt_position/index.md)：将卷帘倾斜到特定位置。
- [停止卷帘](/home-assistant/actions/cover.stop_cover/index.md)：停止卷帘（cover）的移动。
- [停止卷帘倾斜](/home-assistant/actions/cover.stop_cover_tilt/index.md)：停止卷帘的倾斜。
- [切换卷帘](/home-assistant/actions/cover.toggle/index.md)：切换卷帘的打开或关闭状态。
- [切换卷帘倾斜](/home-assistant/actions/cover.toggle_cover_tilt/index.md)：切换卷帘倾斜的打开或关闭状态。

### daikin（`daikin`）

- [设置需求控制](/home-assistant/actions/daikin.set_demand_control/index.md)：将设备的最大功率限制为其标称功率的百分比。

### date（`date`）

- [设置日期](/home-assistant/actions/date.set_value/index.md)：设置日期实体的值。

### datetime（`datetime`）

- [设置日期/时间](/home-assistant/actions/datetime.set_value/index.md)：设置日期/时间实体的值。

### debugpy（`debugpy`）

- [启动](/home-assistant/actions/debugpy.start/index.md)：在运行时注入并启动远程 Python 调试器。

### deconz（`deconz`）

- [配置](/home-assistant/actions/deconz.configure/index.md)：设置 deCONZ 中设备端点的某个属性，或 deCONZ 服务本身的属性。
- [设备刷新](/home-assistant/actions/deconz.device_refresh/index.md)：从 deCONZ 刷新可用设备列表。
- [移除孤立条目](/home-assistant/actions/deconz.remove_orphaned_entries/index.md)：清理 deCONZ 不再提供的设备和实体注册表条目。

### denonavr（`denonavr`）

- [获取命令](/home-assistant/actions/denonavr.get_command/index.md)：通过网络向 Denon AVR 接收机发送通用 HTTP 命令。
- [设置动态均衡器](/home-assistant/actions/denonavr.set_dynamic_eq/index.md)：在 Denon AVR 接收机上启用或禁用 DynamicEQ 设置。
- [更新 Audyssey](/home-assistant/actions/denonavr.update_audyssey/index.md)：更新 Denon AVR 接收机上的 Audyssey 设置。

### derivative（`derivative`）

- [重新加载微分传感器](/home-assistant/actions/derivative.reload/index.md)：从 YAML 配置中重新加载微分传感器。

### downloader（`downloader`）

- [下载文件](/home-assistant/actions/downloader.download_file/index.md)：将文件下载到已配置的下载位置。

### duckdns（`duckdns`）

- [设置 TXT](/home-assistant/actions/duckdns.set_txt/index.md)：设置您的 Duck DNS 子域名的 TXT 记录。

### dynalite（`dynalite`）

- [请求区域预设](/home-assistant/actions/dynalite.request_area_preset/index.md)：让 Dynalite 区域报告其当前选定的预设。
- [请求通道亮度](/home-assistant/actions/dynalite.request_channel_level/index.md)：让 Dynalite 通道报告其当前亮度。

### easyenergy（`easyenergy`）

- [获取能源回馈价格](/home-assistant/actions/easyenergy.get_energy_return_prices/index.md)：从 easyEnergy 请求能源回馈价格。
- [获取用电价格](/home-assistant/actions/easyenergy.get_energy_usage_prices/index.md)：从 easyEnergy 请求用电价格。
- [获取天然气价格](/home-assistant/actions/easyenergy.get_gas_prices/index.md)：从 easyEnergy 请求天然气价格。

### ecobee（`ecobee`）

- [创建度假模式](/home-assistant/actions/ecobee.create_vacation/index.md)：在所选的 ecobee 温控器上创建度假模式。
- [删除假期](/home-assistant/actions/ecobee.delete_vacation/index.md)：删除所选 ecobee 温控器上的假期。
- [恢复程序](/home-assistant/actions/ecobee.resume_program/index.md)：恢复 ecobee 温控器上已编程的时间表。
- [设置夏令时模式](/home-assistant/actions/ecobee.set_dst_mode/index.md)：在 ecobee 温控器上启用或禁用自动夏令时。
- [设置风扇最短运行时间](/home-assistant/actions/ecobee.set_fan_min_on_time/index.md)：设置风扇每小时运行的最短时间。
- [设置麦克风模式](/home-assistant/actions/ecobee.set_mic_mode/index.md)：启用或禁用 ecobee 4 温控器上的 Alexa 麦克风。
- [设置占用模式](/home-assistant/actions/ecobee.set_occupancy_modes/index.md)：在 ecobee 温控器上启用或禁用 Smart Home/Away 和 Follow Me 模式。
- [设置气候程序中使用的传感器](/home-assistant/actions/ecobee.set_sensors_used_in_climate/index.md)：设置哪些传感器参与 ecobee 温控器上的气候程序。

### ecosmart（`ecosmart`）

- [获取价格预测](/home-assistant/actions/ecosmart.get_forecasts/index.md)：从 ecosmart 获取新西兰某个接入点（connection point）的批发价格预测。

### ecovacs（`ecovacs`）

- [获取原始位置](/home-assistant/actions/ecovacs.raw_get_positions/index.md)：检索包含充电座和吸尘器位置的原始响应。

### elgato（`elgato`）

- [识别](/home-assistant/actions/elgato.identify/index.md)：让 Elgato Light 短暂闪烁，以便识别它或将其用作视觉通知。

### elkm1（`elkm1`）

- [即时布防在家模式警报](/home-assistant/actions/elkm1.alarm_arm_home_instant/index.md)：以即时在家模式布防 Elk-M1 防区。
- [即时布防夜间警报](/home-assistant/actions/elkm1.alarm_arm_night_instant/index.md)：以夜间即时模式布防 Elk-M1 区域。
- [警报度假设防](/home-assistant/actions/elkm1.alarm_arm_vacation/index.md)：以度假模式布防 Elk-M1 区域。
- [警报旁路](/home-assistant/actions/elkm1.alarm_bypass/index.md)：旁路 Elk-M1 区域的所有地理区域。
- [报警清除旁路](/home-assistant/actions/elkm1.alarm_clear_bypass/index.md)：清除 Elk-M1 区域中所有地理的位置区域的旁路。
- [警报显示消息](/home-assistant/actions/elkm1.alarm_display_message/index.md)：在 Elk-M1 区域的键盘上显示一条文本消息。
- [传感器计数器刷新](/home-assistant/actions/elkm1.sensor_counter_refresh/index.md)：刷新 Elk-M1 计数器的值。
- [传感器计数器设置](/home-assistant/actions/elkm1.sensor_counter_set/index.md)：将 Elk-M1 计数器设置为特定值。
- [传感器防区旁路](/home-assistant/actions/elkm1.sensor_zone_bypass/index.md)：旁路单个 Elk-M1 防区。
- [传感器区域触发](/home-assistant/actions/elkm1.sensor_zone_trigger/index.md)：虚拟触发一个 Elk-M1 区域。
- [设置时间](/home-assistant/actions/elkm1.set_time/index.md)：将 Elk-M1 面板时钟设置为与 Home Assistant 一致。
- [播报短语](/home-assistant/actions/elkm1.speak_phrase/index.md)：在 Elk-M1 面板上播报预定义的短语。
- [播报单词](/home-assistant/actions/elkm1.speak_word/index.md)：在 Elk-M1 面板上播报预定义的单词。
- [开关输出定时开启](/home-assistant/actions/elkm1.switch_output_turn_on_for/index.md)：将 Elk-M1 输出开启一段设定的时长。

### energyzero（`energyzero`）

- [获取能源价格](/home-assistant/actions/energyzero.get_energy_prices/index.md)：从 EnergyZero 请求能源价格。
- [获取燃气价格](/home-assistant/actions/energyzero.get_gas_prices/index.md)：从 EnergyZero 请求燃气价格。

### environment_canada（`environment_canada`）

- [获取预警](/home-assistant/actions/environment_canada.get_alerts/index.md)：获取某个 Environment Canada 位置的当前天气预警。
- [获取天气预报](/home-assistant/actions/environment_canada.get_forecasts/index.md)：从 Environment Canada 获取原始的每日和每小时天气预报数据。
- [获取降水预报](/home-assistant/actions/environment_canada.get_precipitation_forecast/index.md)：检索某个 Environment Canada 位置的降水预报序列。
- [设置雷达类型](/home-assistant/actions/environment_canada.set_radar_type/index.md)：设置 Environment Canada 雷达摄像头显示的雷达图像类型。

### envisalink（`envisalink`）

- [报警键盘输入](/home-assistant/actions/envisalink.alarm_keypress/index.md)：向 Envisalink 报警面板发送自定义键盘输入。
- [调用自定义函数](/home-assistant/actions/envisalink.invoke_custom_function/index.md)：在 DSC 报警面板上触发 PGM 输出。

### eurotronic_cometblue（`eurotronic_cometblue`）

- [获取时间表](/home-assistant/actions/eurotronic_cometblue.get_schedule/index.md)：检索一个或多个设备已配置的供暖时间段。
- [设置度假/离家模式](/home-assistant/actions/eurotronic_cometblue.set_holiday/index.md)：在温控器上设置度假/离家模式。
- [设置计划](/home-assistant/actions/eurotronic_cometblue.set_schedule/index.md)：将计划推送到温控器。

### evohome（`evohome`）

- [设置生活热水覆盖](/home-assistant/actions/evohome.set_dhw_override/index.md)：覆盖生活热水的状态，可以无限期覆盖，也可以在设定的时间内覆盖。
- [设置系统模式](/home-assistant/actions/evohome.set_system_mode/index.md)：设置 Evohome 系统模式，可以无限期生效，也可以设定一段时间，到期后自动恢复为 Auto。
- [设置区域覆盖](/home-assistant/actions/evohome.set_zone_override/index.md)：覆盖供暖区域的设定温度，可以无限期持续，也可以持续一段设定的时间。

### ezviz（`ezviz`）

- [唤醒摄像头](/home-assistant/actions/ezviz.wake_device/index.md)：将处于睡眠模式的 EZVIZ 摄像头唤醒。

### fan（`fan`）

- [降低风扇转速](/home-assistant/actions/fan.decrease_speed/index.md)：降低风扇的转速。
- [提高风扇转速](/home-assistant/actions/fan.increase_speed/index.md)：提高风扇的转速。
- [风扇摆动](/home-assistant/actions/fan.oscillate/index.md)：控制风扇的摆动。
- [设置风扇方向](/home-assistant/actions/fan.set_direction/index.md)：设置风扇的旋转方向。
- [设置风扇转速](/home-assistant/actions/fan.set_percentage/index.md)：设置风扇的转速。
- [设置风扇预设模式](/home-assistant/actions/fan.set_preset_mode/index.md)：设置风扇的预设模式。
- [切换风扇](/home-assistant/actions/fan.toggle/index.md)：切换风扇的开启或关闭状态。
- [关闭风扇](/home-assistant/actions/fan.turn_off/index.md)：关闭风扇。
- [打开风扇](/home-assistant/actions/fan.turn_on/index.md)：打开风扇。可以同时设置风速或预设模式。

### ffmpeg（`ffmpeg`）

- [重新启动](/home-assistant/actions/ffmpeg.restart/index.md)：停止并重新启动基于 FFmpeg 的传感器。
- [启动](/home-assistant/actions/ffmpeg.start/index.md)：开始分析基于 FFmpeg 的传感器的流。
- [停止](/home-assistant/actions/ffmpeg.stop/index.md)：停止分析基于 FFmpeg 的传感器的数据流。

### file（`file`）

- [读取文件](/home-assistant/actions/file.read_file/index.md)：读取一个文件并在响应中返回其内容。

### filter（`filter`）

- [重新加载筛选器](/home-assistant/actions/filter.reload/index.md)：从 YAML 配置中重新加载筛选器传感器。

### flo（`flo`）

- [运行健康检测](/home-assistant/actions/flo.run_health_test/index.md)：对 Flo by Moen 设备运行健康检测。
- [设置离家模式](/home-assistant/actions/flo.set_away_mode/index.md)：将 Flo by Moen 设备设置为离家模式。
- [设置居家模式](/home-assistant/actions/flo.set_home_mode/index.md)：将 Flo by Moen 设备设置为居家模式。
- [设置睡眠模式](/home-assistant/actions/flo.set_sleep_mode/index.md)：将 Flo by Moen 设备置于睡眠模式，持续指定的时间。

### flux_led（`flux_led`）

- [设置自定义效果](/home-assistant/actions/flux_led.set_custom_effect/index.md)：在 Magic Home 灯上设置自定义灯光效果。
- [设置音乐模式](/home-assistant/actions/flux_led.set_music_mode/index.md)：在带有内置麦克风的 Magic Home 灯上配置音乐模式。
- [设置区域](/home-assistant/actions/flux_led.set_zones/index.md)：为可寻址 v3 控制器设置灯带区域。

### foreca（`foreca`）

- [获取 15 分钟预报](/home-assistant/actions/foreca.get_15_minute_forecast/index.md)：以 15 分钟为步长获取未来三小时的 Foreca 预报。
- [获取 3 小时预报](/home-assistant/actions/foreca.get_3_hour_forecast/index.md)：以 3 小时为间隔获取未来 14 天的 Foreca 预报。
- [获取空气质量预报](/home-assistant/actions/foreca.get_air_quality_forecast/index.md)：获取 Foreca 空气质量指数预报，可按小时获取最多 85 小时，或按天获取四天。
- [获取额外预报值](/home-assistant/actions/foreca.get_forecasts_extra/index.md)：检索标准预报中没有位置的 Foreca 预报值，例如降水类型、雪、太阳辐射、日照、日出以及每日预报的范围。
- [获取逐分钟预报](/home-assistant/actions/foreca.get_minute_forecast/index.md)：从 Foreca 获取未来一小时每分钟的降水率。

### forecast_solar（`forecast_solar`）

- [获取预报](/home-assistant/actions/forecast_solar.get_forecast/index.md)：返回来自 Forecast.Solar 的太阳能发电预报。

### foscam（`foscam`）

- [PTZ](/home-assistant/actions/foscam.ptz/index.md)：将 Foscam 摄像头向指定方向平移或俯仰。
- [PTZ 预置位](/home-assistant/actions/foscam.ptz_preset/index.md)：将 Foscam 摄像头移动到已保存的预置位。

### fritz（`fritz`）

- [拨打电话号码](/home-assistant/actions/fritz.dial/index.md)：让 FRITZ!Box 拨打一个电话号码。
- [设置访客 Wi-Fi 密码](/home-assistant/actions/fritz.set_guest_wifi_password/index.md)：为 FRITZ!Box 上的访客 Wi-Fi 设置新密码。

### frontend（`frontend`）

- [重新加载主题](/home-assistant/actions/frontend.reload_themes/index.md)：从您的 configuration.yaml 文件中重新加载主题配置。
- [设置主题](/home-assistant/actions/frontend.set_theme/index.md)：设置 Home Assistant 默认使用的主题。

### fully_kiosk（`fully_kiosk`）

- [加载 URL](/home-assistant/actions/fully_kiosk.load_url/index.md)：在 Fully Kiosk Browser 上加载 URL。
- [设置配置](/home-assistant/actions/fully_kiosk.set_config/index.md)：在 Fully Kiosk Browser 上设置一个配置参数。
- [启动应用程序](/home-assistant/actions/fully_kiosk.start_application/index.md)：在运行 Fully Kiosk Browser 的设备上启动应用程序。

### generic_thermostat（`generic_thermostat`）

- [重新加载通用温控器](/home-assistant/actions/generic_thermostat.reload/index.md)：从 YAML 配置中重新加载通用温控器。

### geniushub（`geniushub`）

- [设置开关覆盖](/home-assistant/actions/geniushub.set_switch_override/index.md)：在设定的时长内打开 Genius Hub 开关。
- [设置区域模式](/home-assistant/actions/geniushub.set_zone_mode/index.md)：更改 Genius Hub 区域的模式。
- [设置区域覆盖](/home-assistant/actions/geniushub.set_zone_override/index.md)：在设定的时长内覆盖 Genius Hub 区域的设定点。

### geosphere_austria_warnings（`geosphere_austria_warnings`）

- [获取预警](/home-assistant/actions/geosphere_austria_warnings.get_warnings/index.md)：获取 GeoSphere Austria Warnings 位置的当前生效和提前发布的天气预警。

### google（`google`）

- [在 Google 日历中创建活动](/home-assistant/actions/google.create_event/index.md)：向 Google 日历中的日历添加新活动。

### google_assistant（`google_assistant`）

- [重新加载 Google Home](/home-assistant/actions/google_assistant.reload/index.md)：从 YAML 重新加载手动配置的 Google Home 配置。
- [请求同步](/home-assistant/actions/google_assistant.request_sync/index.md)：让 Google 从 Home Assistant 重新同步您的设备。

### google_assistant_sdk（`google_assistant_sdk`）

- [发送文本命令](/home-assistant/actions/google_assistant_sdk.send_text_command/index.md)：将命令作为文本查询发送给 Google Assistant。

### google_mail（`google_mail`）

- [设置休假自动回复](/home-assistant/actions/google_mail.set_vacation/index.md)：为 Google Mail 账户设置休假自动回复。

### google_photos（`google_photos`）

- [将媒体上传到 Google Photos](/home-assistant/actions/google_photos.upload/index.md)：将一个或多个照片或视频从 Home Assistant 上传到 Google Photos。

### google_sheets（`google_sheets`）

- [向 Google 表格追加数据](/home-assistant/actions/google_sheets.append_sheet/index.md)：向 Google Sheets 文档添加数据行。
- [从 Google 表格获取数据](/home-assistant/actions/google_sheets.get_sheet/index.md)：从 Google Sheets 文档中检索数据行。

### google_travel_time（`google_travel_time`）

- [获取公交出行时间](/home-assistant/actions/google_travel_time.get_transit_times/index.md)：使用公共交通检索两个地点之间的路线备选方案和出行时间。
- [获取行程时间](/home-assistant/actions/google_travel_time.get_travel_times/index.md)：获取两个地点之间的路线备选方案和行程时间。

### google_weather（`google_weather`）

- [获取分钟级预报](/home-assistant/actions/google_weather.get_minute_forecast/index.md)：获取最多 6 小时的降水预报（临近预报）。数值以天气实体的降水单位返回；降雪量是液态水当量，而非积雪深度。与缓存的预报不同，每次调用都会向 Google Weather API 发起实时请求，并计入您的配额。

### green_planet_energy（`green_planet_energy`）

- [获取最便宜的时间窗口](/home-assistant/actions/green_planet_energy.get_cheapest_duration/index.md)：在选定的时间范围内，查找给定时长下最便宜的时间窗口。
- [获取电价](/home-assistant/actions/green_planet_energy.get_prices/index.md)：从 Green Planet Energy 获取即将到来的 15 分钟电价时段。

### group（`group`）

- [重新加载分组](/home-assistant/actions/group.reload/index.md)：从 YAML 配置重新加载分组。
- [移除分组](/home-assistant/actions/group.remove/index.md)：移除一个旧式分组。
- [设置分组](/home-assistant/actions/group.set/index.md)：创建或更新旧式分组。

### growatt_server（`growatt_server`）

- [读取交流充电时段](/home-assistant/actions/growatt_server.read_ac_charge_times/index.md)：从受支持的 SPH 逆变器读取交流充电时段。
- [读取交流放电时间](/home-assistant/actions/growatt_server.read_ac_discharge_times/index.md)：从受支持的 SPH 逆变器读取交流放电时段。
- [读取时间段](/home-assistant/actions/growatt_server.read_time_segments/index.md)：从受支持的 MIN 逆变器读取所有电池时间段。
- [更新时间段](/home-assistant/actions/growatt_server.update_time_segment/index.md)：为受支持的 MIN 逆变器配置电池时间段。
- [写入交流充电时段](/home-assistant/actions/growatt_server.write_ac_charge_times/index.md)：将交流充电设置和时段写入受支持的 SPH 逆变器。
- [写入交流放电时段](/home-assistant/actions/growatt_server.write_ac_discharge_times/index.md)：将交流放电设置和时段写入支持的 SPH 逆变器。

### guardian（`guardian`）

- [配对传感器](/home-assistant/actions/guardian.pair_sensor/index.md)：将新的已配对传感器添加到阀门控制器。
- [取消配对传感器](/home-assistant/actions/guardian.unpair_sensor/index.md)：从阀门控制器中移除已配对的传感器。
- [升级固件](/home-assistant/actions/guardian.upgrade_firmware/index.md)：升级设备固件。

### habitica（`habitica`）

- [中止进行中的任务](/home-assistant/actions/habitica.abort_quest/index.md)：终止你的 Habitica 队伍正在进行的任务，并重置所有进度。
- [接受任务邀请](/home-assistant/actions/habitica.accept_quest/index.md)：接受您的 Habitica 队伍中待处理的任务邀请。
- [取消待处理的任务](/home-assistant/actions/habitica.cancel_quest/index.md)：取消尚未开始的 Habitica 任务并重置邀请。
- [释放技能](/home-assistant/actions/habitica.cast_skill/index.md)：对任务使用你的 Habitica 角色的技能或法术。
- [创建每日任务](/home-assistant/actions/habitica.create_daily/index.md)：为你的 Habitica 角色创建一个每日任务。
- [创建习惯](/home-assistant/actions/habitica.create_habit/index.md)：为您的 Habitica 角色创建一个习惯。
- [创建奖励](/home-assistant/actions/habitica.create_reward/index.md)：为你的 Habitica 角色创建一个自定义奖励。
- [创建待办事项](/home-assistant/actions/habitica.create_todo/index.md)：为你的 Habitica 角色创建一个待办事项。
- [获取任务](/home-assistant/actions/habitica.get_tasks/index.md)：从您的 Habitica 账户中检索任务，支持可选的筛选条件。
- [退出任务](/home-assistant/actions/habitica.leave_quest/index.md)：让您的 Habitica 角色退出正在参与的任务。
- [拒绝任务邀请](/home-assistant/actions/habitica.reject_quest/index.md)：为你的 Habitica 角色拒绝待处理的任务邀请。
- [记录习惯](/home-assistant/actions/habitica.score_habit/index.md)：增加 Habitica 习惯的正面或负面连击次数，以跟踪其进展。
- [购买奖励](/home-assistant/actions/habitica.score_reward/index.md)：使用金币购买自定义的 Habitica 奖励。
- [强制开始待处理的任务](/home-assistant/actions/habitica.start_quest/index.md)：强制开始你的 Habitica 队伍的任务，跳过尚未接受的待处理邀请。
- [使用变形物品](/home-assistant/actions/habitica.transformation/index.md)：对 Habitica 队伍成员或自己使用变形物品。
- [更新每日任务](/home-assistant/actions/habitica.update_daily/index.md)：为你的 Habitica 角色更新现有的每日任务。
- [更新习惯](/home-assistant/actions/habitica.update_habit/index.md)：为您的 Habitica 角色更新一个现有习惯。
- [更新奖励](/home-assistant/actions/habitica.update_reward/index.md)：更新你的 Habitica 角色现有的自定义奖励。
- [更新待办事项](/home-assistant/actions/habitica.update_todo/index.md)：为你的 Habitica 角色更新现有的待办事项。

### harmony（`harmony`）

- [切换频道](/home-assistant/actions/harmony.change_channel/index.md)：向 Harmony Hub 发送切换频道命令。
- [同步](/home-assistant/actions/harmony.sync/index.md)：将 Harmony Hub 配置与 Harmony 云端同步。

### hassio（`hassio`）

- [重启应用](/home-assistant/actions/hassio.app_restart/index.md)：重启一个 Home Assistant 应用。
- [启动应用](/home-assistant/actions/hassio.app_start/index.md)：启动一个 Home Assistant 应用。
- [向应用的标准输入写入数据](/home-assistant/actions/hassio.app_stdin/index.md)：向 Home Assistant 应用的标准输入写入数据。
- [停止应用](/home-assistant/actions/hassio.app_stop/index.md)：停止一个 Home Assistant 应用。
- [创建完整备份](/home-assistant/actions/hassio.backup_full/index.md)：创建完整备份。
- [创建部分备份](/home-assistant/actions/hassio.backup_partial/index.md)：创建部分备份。
- [重启主机系统](/home-assistant/actions/hassio.host_reboot/index.md)：重启主机系统。
- [关闭主机系统电源](/home-assistant/actions/hassio.host_shutdown/index.md)：关闭主机系统电源。
- [重新加载网络存储挂载](/home-assistant/actions/hassio.mount_reload/index.md)：重新加载网络存储挂载。
- [从完整备份恢复](/home-assistant/actions/hassio.restore_full/index.md)：从完整备份中恢复。
- [从部分备份恢复](/home-assistant/actions/hassio.restore_partial/index.md)：从部分备份中恢复。

### hdmi_cec（`hdmi_cec`）

- [开机](/home-assistant/actions/hdmi_cec.power_on/index.md)：开启 HDMI-CEC 总线上所有支持此功能的设备。
- [选择设备](/home-assistant/actions/hdmi_cec.select_device/index.md)：将某个 HDMI-CEC 设备设为活动信号源。
- [发送命令](/home-assistant/actions/hdmi_cec.send_command/index.md)：向 HDMI-CEC 总线发送一条原始 CEC 命令。
- [待机](/home-assistant/actions/hdmi_cec.standby/index.md)：将 HDMI-CEC 总线上所有支持此功能的设备置于待机状态。
- [更新](/home-assistant/actions/hdmi_cec.update/index.md)：从总线更新 HDMI-CEC 设备的状态。
- [音量](/home-assistant/actions/hdmi_cec.volume/index.md)：更改 HDMI-CEC 音频系统的音量或静音状态。

### heos（`heos`）

- [获取播放队列](/home-assistant/actions/heos.get_queue/index.md)：获取 HEOS 媒体播放器的播放队列。
- [调低组音量](/home-assistant/actions/heos.group_volume_down/index.md)：将 HEOS 组的音量调低一档。
- [设置组音量](/home-assistant/actions/heos.group_volume_set/index.md)：设置 HEOS 组的音量，同时保持成员音量比例。
- [调高分组音量](/home-assistant/actions/heos.group_volume_up/index.md)：将 HEOS 分组的音量调高一档。
- [移动队列项目](/home-assistant/actions/heos.move_queue_item/index.md)：重新排列 HEOS 媒体播放器播放队列中的一个或多个项目。
- [从队列中移除](/home-assistant/actions/heos.remove_from_queue/index.md)：从 HEOS 媒体播放器的播放队列中移除一个或多个项目。

### history_stats（`history_stats`）

- [重新加载历史统计传感器](/home-assistant/actions/history_stats.reload/index.md)：从 YAML 配置中重新加载历史统计传感器。

### hive（`hive`）

- [关闭供暖增强](/home-assistant/actions/hive.boost_heating_off/index.md)：关闭 Hive 供暖区域或散热器阀上的增强模式。
- [开启供暖增强](/home-assistant/actions/hive.boost_heating_on/index.md)：将 Hive 供暖区域或散热器阀门增强到目标温度并持续设定的时间。
- [提升热水](/home-assistant/actions/hive.boost_hot_water/index.md)：在设定的时间内开启或关闭 Hive 热水箱的增压功能。

### home_connect（`home_connect`）

- [更改设置](/home-assistant/actions/home_connect.change_setting/index.md)：更改 Home Connect 电器上的某项设置。
- [设置程序和选项](/home-assistant/actions/home_connect.set_program_and_options/index.md)：在 Home Connect 家电上启动或选择一个程序，或为当前活动或已选程序设置选项。
- [启动已选程序](/home-assistant/actions/home_connect.start_selected_program/index.md)：启动 Home Connect 家电上已选择的程序。

### homeassistant（`homeassistant`）

- [检查 Home Assistant 配置](/home-assistant/actions/homeassistant.check_config/index.md)：检查 Home Assistant YAML 配置文件是否存在错误。
- [重新加载所有 Home Assistant 配置](/home-assistant/actions/homeassistant.reload_all/index.md)：重新加载所有无需重启即可重新加载的 YAML 配置。
- [重新加载配置条目](/home-assistant/actions/homeassistant.reload_config_entry/index.md)：在不重启 Home Assistant 的情况下重新加载集成的配置条目。
- [重新加载核心配置](/home-assistant/actions/homeassistant.reload_core_config/index.md)：重新加载 YAML 中 homeassistant 部分下的核心配置。
- [重新加载自定义 Jinja2 模板](/home-assistant/actions/homeassistant.reload_custom_templates/index.md)：从你的 custom_templates 文件夹中重新加载自定义 Jinja2 模板。
- [重启 Home Assistant](/home-assistant/actions/homeassistant.restart/index.md)：在检查配置后重启 Home Assistant。
- [保存持久状态](/home-assistant/actions/homeassistant.save_persistent_states/index.md)：立即保存实体的持久状态。
- [设置 Home Assistant 位置](/home-assistant/actions/homeassistant.set_location/index.md)：更新 Home Assistant 家庭区域的位置。
- [停止 Home Assistant](/home-assistant/actions/homeassistant.stop/index.md)：停止 Home Assistant 实例。
- [通用切换](/home-assistant/actions/homeassistant.toggle/index.md)：在单个动作中切换任意域下的一个或多个实体的开或关。
- [通用关闭](/home-assistant/actions/homeassistant.turn_off/index.md)：在单个动作中关闭任意域下的一个或多个实体。
- [通用开启](/home-assistant/actions/homeassistant.turn_on/index.md)：在单个动作中开启任意域中的一个或多个实体。
- [更新实体](/home-assistant/actions/homeassistant.update_entity/index.md)：强制一个或多个实体立即刷新其数据。

### homekit（`homekit`）

- [重新加载](/home-assistant/actions/homekit.reload/index.md)：重新加载 HomeKit 并重新处理 YAML 配置。
- [重置配件](/home-assistant/actions/homekit.reset_accessory/index.md)：重置某个 HomeKit 配件。
- [取消配对配件或桥接器](/home-assistant/actions/homekit.unpair/index.md)：强制移除配件的所有配对，以便重新配对。

### homematic（`homematic`）

- [设置参数集（Put paramset）](/home-assistant/actions/homematic.put_paramset/index.md)：使用设备的 putParamset 方法手动更改 Homematic 设备的参数集。
- [重新连接](/home-assistant/actions/homematic.reconnect/index.md)：重新连接到所有 Homematic 集线器。
- [设置设备值](/home-assistant/actions/homematic.set_device_value/index.md)：使用设备的 setValue 方法手动控制 Homematic 设备。
- [设置安装模式](/home-assistant/actions/homematic.set_install_mode/index.md)：将 Homematic XML-RPC 接口设置为安装模式。
- [设置变量值](/home-assistant/actions/homematic.set_variable_value/index.md)：设置 Homematic 系统变量的值。
- [虚拟按键](/home-assistant/actions/homematic.virtualkey/index.md)：模拟在 Homematic 设备或虚拟遥控器上按键。

### homematicip_cloud（`homematicip_cloud`）

- [按持续时间激活节能模式](/home-assistant/actions/homematicip_cloud.activate_eco_mode_with_duration/index.md)：在指定的持续时间内激活节能模式。
- [按时间段激活节能模式](/home-assistant/actions/homematicip_cloud.activate_eco_mode_with_period/index.md)：激活节能模式，直到指定的时间。
- [激活度假模式](/home-assistant/actions/homematicip_cloud.activate_vacation/index.md)：激活度假模式，直到指定时间。
- [强制布防](/home-assistant/actions/homematicip_cloud.arm_anyway/index.md)：即使传感器报告有问题，也会对 Homematic IP 警报系统进行布防。
- [停用节能模式](/home-assistant/actions/homematicip_cloud.deactivate_eco_mode/index.md)：立即停用节能模式。
- [停用度假模式](/home-assistant/actions/homematicip_cloud.deactivate_vacation/index.md)：立即停用度假模式。
- [转储 HAP 配置](/home-assistant/actions/homematicip_cloud.dump_hap_config/index.md)：转储 Homematic IP 接入点的配置。
- [拉开门闩](/home-assistant/actions/homematicip_cloud.pull_latch/index.md)：拉开 Homematic IP 门禁开关的门闩，可选择提供其访问授权的 PIN 码。
- [重置能耗计数器](/home-assistant/actions/homematicip_cloud.reset_energy_counter/index.md)：重置测量实体的能耗计数器。
- [设置当前使用的气候配置文件](/home-assistant/actions/homematicip_cloud.set_active_climate_profile/index.md)：设置当前使用的气候配置文件索引。
- [设置家庭制冷模式](/home-assistant/actions/homematicip_cloud.set_home_cooling_mode/index.md)：为整个家庭设置制热或制冷模式。

### homeworks（`homeworks`）

- [发送命令](/home-assistant/actions/homeworks.send_command/index.md)：向 Lutron Homeworks 控制器发送自定义命令。

### honeywell（`honeywell`）

- [设置保持至指定时间](/home-assistant/actions/honeywell.set_hold_until/index.md)：在 Honeywell 恒温器上设置一个在指定时间结束的临时保持。

### html5（`html5`）

- [关闭消息](/home-assistant/actions/html5.dismiss_message/index.md)：关闭一条消息。
- [发送消息](/home-assistant/actions/html5.send_message/index.md)：通过 Web 推送发送通知消息。可选择使用图像、操作按钮和其他设置来自定义通知。

### huawei_lte（`huawei_lte`）

- [恢复集成](/home-assistant/actions/huawei_lte.resume_integration/index.md)：恢复一个已暂停的集成。
- [暂停集成](/home-assistant/actions/huawei_lte.suspend_integration/index.md)：暂停该集成并从路由器注销登录。

### hue（`hue`）

- [激活 Hue 场景](/home-assistant/actions/hue.activate_scene/index.md)：激活 Hue 场景，并可额外控制动态模式和亮度等选项。
- [激活场景](/home-assistant/actions/hue.hue_activate_scene/index.md)：通过 Hue 应用中存储的分组名称和场景名称来激活 Hue 场景。

### humidifier（`humidifier`）

- [设置加湿器目标湿度](/home-assistant/actions/humidifier.set_humidity/index.md)：设置加湿器的目标湿度。
- [设置加湿器模式](/home-assistant/actions/humidifier.set_mode/index.md)：设置加湿器的模式。
- [切换加湿器](/home-assistant/actions/humidifier.toggle/index.md)：开启或关闭加湿器。
- [关闭加湿器](/home-assistant/actions/humidifier.turn_off/index.md)：关闭加湿器。
- [打开加湿器](/home-assistant/actions/humidifier.turn_on/index.md)：打开加湿器。

### husqvarna_automower（`husqvarna_automower`）

- [覆盖计划](/home-assistant/actions/husqvarna_automower.override_schedule/index.md)：让割草机在指定时长内进行割草或停靠，覆盖所有计划。
- [覆盖计划工作区域](/home-assistant/actions/husqvarna_automower.override_schedule_work_area/index.md)：让割草机在指定的工作区域内按给定持续时间割草，覆盖所有计划。

### hydrawise（`hydrawise`）

- [恢复自动浇水](/home-assistant/actions/hydrawise.resume/index.md)：恢复某个灌溉区域的自动浇水计划。
- [开始浇水](/home-assistant/actions/hydrawise.start_watering/index.md)：在选定的灌溉区域启动一个浇水周期。
- [暂停自动浇水](/home-assistant/actions/hydrawise.suspend/index.md)：将灌溉区域的自动浇水计划暂停到指定的日期和时间。

### icloud（`icloud`）

- [显示消息](/home-assistant/actions/icloud.display_message/index.md)：在 Apple 设备上显示一条消息。
- [丢失设备](/home-assistant/actions/icloud.lost_device/index.md)：将 Apple 设备置于丢失模式。
- [播放声音](/home-assistant/actions/icloud.play_sound/index.md)：在 Apple 设备上播放丢失设备提示音。
- [更新](/home-assistant/actions/icloud.update/index.md)：为 Apple 账户上的设备请求位置和状态更新。

### ifttt（`ifttt`）

- [推送警报状态](/home-assistant/actions/ifttt.push_alarm_state/index.md)：更新 IFTTT 警报控制面板的状态。
- [触发器](/home-assistant/actions/ifttt.trigger/index.md)：向 IFTTT 发送一个事件，以启动你的 IFTTT applet。

### ihc（`ihc`）

- [脉冲](/home-assistant/actions/ihc.pulse/index.md)：在 IHC 控制器上对一个输入发送脉冲。
- [设置运行时布尔值](/home-assistant/actions/ihc.set_runtime_value_bool/index.md)：在 IHC 控制器上设置布尔运行时值。
- [设置浮点运行值](/home-assistant/actions/ihc.set_runtime_value_float/index.md)：在 IHC 控制器上设置一个浮点运行值。
- [设置运行时整数值](/home-assistant/actions/ihc.set_runtime_value_int/index.md)：在 IHC 控制器上设置整数运行时值。

### image（`image`）

- [拍摄图像快照](/home-assistant/actions/image.snapshot/index.md)：将图像实体中的当前图像保存到文件。

### image_processing（`image_processing`）

- [Scan](/home-assistant/actions/image_processing.scan/index.md)：立即处理来自摄像头的图像。

### imap（`imap`）

- [删除邮件](/home-assistant/actions/imap.delete/index.md)：删除一封 IMAP 电子邮件。
- [获取邮件](/home-assistant/actions/imap.fetch/index.md)：获取 IMAP 邮件消息的文本正文和部分元数据。
- [获取消息部分](/home-assistant/actions/imap.fetch_part/index.md)：从 IMAP 电子邮件消息中获取单个部分或附件。
- [移动邮件](/home-assistant/actions/imap.move/index.md)：将一封 IMAP 邮件移动到另一个文件夹。
- [将邮件标记为已读](/home-assistant/actions/imap.seen/index.md)：将 IMAP 电子邮件标记为已读（seen）。

### immich（`immich`）

- [上传文件](/home-assistant/actions/immich.upload_file/index.md)：将文件上传到你的 Immich 实例。

### indevolt（`indevolt`）

- [充电](/home-assistant/actions/indevolt.charge/index.md)：开始为 Indevolt 电池充电，直到达到目标荷电状态。
- [放电](/home-assistant/actions/indevolt.discharge/index.md)：开始对 Indevolt 电池放电，直到达到目标荷电状态。

### input_boolean（`input_boolean`）

- [重新加载输入布尔值](/home-assistant/actions/input_boolean.reload/index.md)：从 YAML 配置中重新加载输入布尔值辅助元素。
- [切换输入布尔值](/home-assistant/actions/input_boolean.toggle/index.md)：在开和关之间切换输入布尔值。
- [关闭输入布尔值](/home-assistant/actions/input_boolean.turn_off/index.md)：关闭一个输入布尔值。
- [打开输入布尔值](/home-assistant/actions/input_boolean.turn_on/index.md)：打开一个输入布尔值。

### input_button（`input_button`）

- [按下输入按钮](/home-assistant/actions/input_button.press/index.md)：按下一个输入按钮。
- [重新加载输入按钮](/home-assistant/actions/input_button.reload/index.md)：从 YAML 配置中重新加载输入按钮辅助元素。

### input_datetime（`input_datetime`）

- [重新加载日期时间辅助元素](/home-assistant/actions/input_datetime.reload/index.md)：从 YAML 配置中重新加载日期时间辅助元素。
- [设置输入日期时间（input datetime）的值](/home-assistant/actions/input_datetime.set_datetime/index.md)：设置输入日期时间的日期和/或时间。

### input_number（`input_number`）

- [递减输入数字](/home-assistant/actions/input_number.decrement/index.md)：将输入数字的值递减 1 个步长。
- [递增数字输入](/home-assistant/actions/input_number.increment/index.md)：将数字输入的值增加 1 个步长。
- [重新加载数字输入](/home-assistant/actions/input_number.reload/index.md)：从 YAML 配置中重新加载数字输入辅助元素。
- [设置输入数字的值](/home-assistant/actions/input_number.set_value/index.md)：设置输入数字的值。

### input_select（`input_select`）

- [重新加载输入选择](/home-assistant/actions/input_select.reload/index.md)：从 YAML 配置中重新加载输入选择辅助元素。
- [选择输入选择（input select）的第一个选项](/home-assistant/actions/input_select.select_first/index.md)：选择输入选择（input select）的第一个选项。
- [选择输入选择（input select）的最后一个选项](/home-assistant/actions/input_select.select_last/index.md)：选择输入选择（input select）的最后一个选项。
- [选择下一个输入选择选项](/home-assistant/actions/input_select.select_next/index.md)：选择输入选择的下一个选项。
- [选择输入选择器的选项](/home-assistant/actions/input_select.select_option/index.md)：选择输入选择器（input select）的一个选项。
- [选择上一个输入选择选项](/home-assistant/actions/input_select.select_previous/index.md)：选择输入选择的上一个选项。
- [设置输入选择器选项](/home-assistant/actions/input_select.set_options/index.md)：设置输入选择器的选项。

### input_text（`input_text`）

- [重新加载文本输入](/home-assistant/actions/input_text.reload/index.md)：从 YAML 配置中重新加载文本输入辅助元素。
- [设置输入文本的值](/home-assistant/actions/input_text.set_value/index.md)：设置输入文本的值。

### insteon（`insteon`）

- [添加 All-Link](/home-assistant/actions/insteon.add_all_link/index.md)：将 Insteon 调制解调器置于 All-Linking 模式以链接设备。
- [添加默认链接](/home-assistant/actions/insteon.add_default_links/index.md)：在设备与 Insteon 调制解调器之间添加默认链接。
- [删除 All-Link](/home-assistant/actions/insteon.delete_all_link/index.md)：从 Insteon 调制解调器和设备中删除一条 All-Link 记录。
- [加载 All-Link 数据库](/home-assistant/actions/insteon.load_all_link_database/index.md)：将设备的 All-Link 数据库加载到内存中。
- [打印 All-Link 数据库](/home-assistant/actions/insteon.print_all_link_database/index.md)：打印设备的 All-Link 数据库。
- [打印 IM All-Link 数据库](/home-assistant/actions/insteon.print_im_all_link_database/index.md)：打印 Insteon 调制解调器的 All-Link 数据库。
- [场景关闭](/home-assistant/actions/insteon.scene_off/index.md)：触发 Insteon 场景将其关闭。
- [场景开启](/home-assistant/actions/insteon.scene_on/index.md)：触发一个 Insteon 场景开启。
- [X10 全部关灯](/home-assistant/actions/insteon.x10_all_lights_off/index.md)：为指定的房屋代码发送 X10 全部关灯命令。
- [X10 所有灯开启](/home-assistant/actions/insteon.x10_all_lights_on/index.md)：为某个房屋代码发送 X10 所有灯开启命令。
- [X10 全部设备关闭](/home-assistant/actions/insteon.x10_all_units_off/index.md)：为指定的房屋代码发送 X10 全部设备关闭命令。

### intent_script（`intent_script`）

- [重新加载](/home-assistant/actions/intent_script.reload/index.md)：从 YAML 配置中重新加载意图脚本（intent script）。

### iperf3（`iperf3`）

- [速度测试](/home-assistant/actions/iperf3.speedtest/index.md)：按需运行 iperf3 速度测试。

### irm_kmi（`irm_kmi`）

- [获取雷达预报](/home-assistant/actions/irm_kmi.get_forecasts_radar/index.md)：获取 IRM KMI 天气实体的可用降雨雷达预报。

### isy994（`isy994`）

- [删除 Z-Wave 锁用户代码](/home-assistant/actions/isy994.delete_zwave_lock_user_code/index.md)：通过 ISY 删除 Z-Wave 锁上的用户代码。
- [获取 Z-Wave 参数](/home-assistant/actions/isy994.get_zwave_parameter/index.md)：通过 ISY 请求 Z-Wave 设备参数。
- [在 ISY 上重命名节点](/home-assistant/actions/isy994.rename_node/index.md)：重命名 ISY 上的节点或场景。
- [发送节点命令](/home-assistant/actions/isy994.send_node_command/index.md)：使用 Home Assistant 实体向 ISY 节点发送命令。
- [发送程序命令](/home-assistant/actions/isy994.send_program_command/index.md)：发送命令以控制 ISY 程序或文件夹。
- [发送原始节点命令](/home-assistant/actions/isy994.send_raw_node_command/index.md)：使用节点的 Home Assistant 实体向其发送原始 ISY REST 命令。
- [设置 Z-Wave 锁用户代码](/home-assistant/actions/isy994.set_zwave_lock_user_code/index.md)：通过 ISY 在 Z-Wave 锁上设置用户代码。
- [设置 Z-Wave 参数](/home-assistant/actions/isy994.set_zwave_parameter/index.md)：通过 ISY 更新 Z-Wave 设备参数。

### jellyfin（`jellyfin`）

- [随机播放媒体](/home-assistant/actions/jellyfin.play_media_shuffle/index.md)：开始随机播放 Jellyfin 目录，替换当前的播放队列。

### jewish_calendar（`jewish_calendar`）

- [数算 Omer](/home-assistant/actions/jewish_calendar.count_omer/index.md)：返回在指定日期数算 Omer 的用语。

### keba（`keba`）

- [授权](/home-assistant/actions/keba.authorize/index.md)：授权 Keba 充电桩上的充电过程。
- [取消授权](/home-assistant/actions/keba.deauthorize/index.md)：取消 Keba 充电桩上正在运行的充电过程的授权。
- [禁用](/home-assistant/actions/keba.disable/index.md)：停止已授权的 Keba 充电站上的充电过程。
- [启用](/home-assistant/actions/keba.enable/index.md)：在已授权的 Keba 充电桩上启动充电过程。
- [请求数据](/home-assistant/actions/keba.request_data/index.md)：从 Keba 充电站请求新数据。
- [设置电流](/home-assistant/actions/keba.set_current/index.md)：设置 Keba 充电桩的最大充电电流。
- [设置电量](/home-assistant/actions/keba.set_energy/index.md)：设置 Keba 充电站当前充电会话的目标电量。
- [设置失效保护](/home-assistant/actions/keba.set_failsafe/index.md)：配置 Keba 充电桩的失效保护模式。

### kef（`kef`）

- [设置桌面模式 dB](/home-assistant/actions/kef.set_desk_db/index.md)：以分贝为单位设置 KEF 扬声器的桌面模式滑块。
- [设置高频赫兹](/home-assistant/actions/kef.set_high_hz/index.md)：以赫兹为单位设置 KEF 音箱的高通模式滑块。
- [设置低频赫兹](/home-assistant/actions/kef.set_low_hz/index.md)：以赫兹为单位设置 KEF 音箱的低音炮输出低通频率滑块。
- [设置模式](/home-assistant/actions/kef.set_mode/index.md)：设置 KEF 音箱的数字信号处理模式。
- [设置低音炮 dB](/home-assistant/actions/kef.set_sub_db/index.md)：以分贝为单位设置 KEF 音箱的低音炮增益滑块。
- [设置高音 dB](/home-assistant/actions/kef.set_treble_db/index.md)：以分贝为单位设置 KEF 音箱的高音调节滑块。
- [设置墙面 dB](/home-assistant/actions/kef.set_wall_db/index.md)：以分贝为单位设置 KEF 音箱的墙面模式滑块。
- [更新 DSP](/home-assistant/actions/kef.update_dsp/index.md)：从 KEF 音箱刷新所有数字信号处理设置。

### keymitt_ble（`keymitt_ble`）

- [校准](/home-assistant/actions/keymitt_ble.calibrate/index.md)：设置 MicroBot Push 的推动深度、保持时长和模式。

### kiosker（`kiosker`）

- [导航到 URL](/home-assistant/actions/kiosker.navigate_url/index.md)：将您的 Kiosker 设备导航到指定的 URL。
- [设置黑屏](/home-assistant/actions/kiosker.set_blackout/index.md)：在 Kiosker 设备上显示或隐藏黑屏覆盖层，可选带消息、图标和关闭按钮。

### knx（`knx`）

- [注册 knx_event](/home-assistant/actions/knx.event_register/index.md)：在 knx_event 过滤器中添加或移除组地址。
- [暴露到 KNX 总线](/home-assistant/actions/knx.exposure_register/index.md)：添加或删除到 KNX 总线的暴露。
- [从 KNX 总线读取](/home-assistant/actions/knx.read/index.md)：向 KNX 总线发送 GroupValueRead 请求。
- [重新加载](/home-assistant/actions/knx.reload/index.md)：重新加载 KNX 集成，包括其 YAML 配置。
- [保存场景](/home-assistant/actions/knx.save_scene/index.md)：告诉 KNX 执行器将其当前状态存储到 KNX 场景中。
- [发送到 KNX 总线](/home-assistant/actions/knx.send/index.md)：将任意数据直接发送到 KNX 总线。

### kodi（`kodi`）

- [添加到播放列表](/home-assistant/actions/kodi.add_to_playlist/index.md)：将音乐添加到默认的 Kodi 播放列表。
- [调用方法](/home-assistant/actions/kodi.call_method/index.md)：使用可选参数调用 Kodi JSON-RPC API 方法。

### lametric（`lametric`）

- [显示图表](/home-assistant/actions/lametric.chart/index.md)：在 LaMetric 设备上显示由一组数值数据点组成的图表。
- [显示消息](/home-assistant/actions/lametric.message/index.md)：在 LaMetric 设备上显示一条消息，可附带图标。

### lawn_mower（`lawn_mower`）

- [让割草机返回充电座](/home-assistant/actions/lawn_mower.dock/index.md)：让割草机返回其充电座。
- [暂停割草机](/home-assistant/actions/lawn_mower.pause/index.md)：暂停割草机当前的任务。
- [启动割草机](/home-assistant/actions/lawn_mower.start_mowing/index.md)：启动或恢复割草机的割草任务。
- [停止割草机](/home-assistant/actions/lawn_mower.stop/index.md)：停止割草机当前的任务。

### lcn（`lcn`）

- [动态文本](/home-assistant/actions/lcn.dyn_text/index.md)：向 LCN-GTxD 显示屏发送动态文本。
- [LED](/home-assistant/actions/lcn.led/index.md)：设置 LED 状态。
- [锁定按键](/home-assistant/actions/lcn.lock_keys/index.md)：设置按键锁定状态。
- [锁定调节器](/home-assistant/actions/lcn.lock_regulator/index.md)：锁定调节器的设定值。
- [输出绝对亮度](/home-assistant/actions/lcn.output_abs/index.md)：以百分比设置输出端口的绝对亮度。
- [输出相对亮度](/home-assistant/actions/lcn.output_rel/index.md)：以百分比设置输出端口的相对亮度。
- [切换输出端口](/home-assistant/actions/lcn.output_toggle/index.md)：切换输出端口的状态。
- [PCK](/home-assistant/actions/lcn.pck/index.md)：发送任意 PCK 命令。
- [继电器](/home-assistant/actions/lcn.relays/index.md)：设置继电器状态。
- [发送按键](/home-assistant/actions/lcn.send_keys/index.md)：发送按键，以执行绑定的命令。
- [设置绝对变量](/home-assistant/actions/lcn.var_abs/index.md)：设置变量或设定点的绝对值。
- [偏移变量](/home-assistant/actions/lcn.var_rel/index.md)：按相对量偏移变量、设定点或阈值的值。
- [重置变量](/home-assistant/actions/lcn.var_reset/index.md)：重置变量或设定点的值。

### lifx（`lifx`）

- [彩色循环效果](/home-assistant/actions/lifx.effect_colorloop/index.md)：在 LIFX 灯上运行一种让颜色沿色轮循环的效果。
- [色彩扫掠效果](/home-assistant/actions/lifx.effect_colorsweep/index.md)：在 LIFX Mirror 上启动基于固件的色彩扫掠（Color Sweep）效果，LIFX 应用将其作为“化妆检查”按钮动作提供。
- [火焰效果](/home-assistant/actions/lifx.effect_flame/index.md)：在矩阵型 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的火焰效果。
- [Morph 效果](/home-assistant/actions/lifx.effect_morph/index.md)：在矩阵式 LIFX 灯（如 LIFX Tile 或 Candle）上启动基于固件的 Morph 效果。
- [Move 效果](/home-assistant/actions/lifx.effect_move/index.md)：在多区域 LIFX 灯（如 LIFX Z、Lightstrip 或 Beam）上启动基于固件的 Move 效果。
- [脉冲效果](/home-assistant/actions/lifx.effect_pulse/index.md)：通过切换到某种颜色再切回，在 LIFX 灯上运行闪烁效果。
- [天空效果](/home-assistant/actions/lifx.effect_sky/index.md)：启动一个基于固件的效果，在 LIFX Ceiling、Luna、Mirror、E26 Candle 或 E26 Tube 上播放动态天空场景。
- [停止效果](/home-assistant/actions/lifx.effect_stop/index.md)：停止 LIFX 灯上正在运行的效果。
- [绘制主题](/home-assistant/actions/lifx.paint_theme/index.md)：在一个或多个 LIFX 灯上绘制提供的主题或自定义调色板。
- [设置 HEV 循环状态](/home-assistant/actions/lifx.set_hev_cycle_state/index.md)：在 LIFX Clean 灯泡上启动或停止 HEV（Clean）循环。
- [设置氛围](/home-assistant/actions/lifx.set_mood/index.md)：通过以 LIFX 应用的方式应用一个氛围（Mood），为一只或多只 LIFX 灯设置氛围。
- [设置状态](/home-assistant/actions/lifx.set_state/index.md)：一步更改 LIFX 灯的颜色、亮度和电源状态。

### light（`light`）

- [切换灯](/home-assistant/actions/light.toggle/index.md)：在开和关之间切换灯的状态。如果灯是关的，就将其打开；如果是开的，就将其关闭。
- [关闭灯](/home-assistant/actions/light.turn_off/index.md)：关闭一盏灯。可选择通过过渡效果使其渐暗，或在熄灭前让其短暂闪烁。
- [打开灯光](/home-assistant/actions/light.turn_on/index.md)：打开灯光。可选择设置亮度、颜色、色温、效果或过渡时间。

### linkplay（`linkplay`）

- [播放预设](/home-assistant/actions/linkplay.play_preset/index.md)：播放存储在 LinkPlay 媒体播放器上的预设。

### litterrobot（`litterrobot`）

- [设置睡眠模式](/home-assistant/actions/litterrobot.set_sleep_mode/index.md)：设置 Litter-Robot 的睡眠模式和开始时间。

### local_file（`local_file`）

- [更新文件路径](/home-assistant/actions/local_file.update_file_path/index.md)：更改本地文件摄像头显示的图像文件。

### lock（`lock`）

- [锁定锁](/home-assistant/actions/lock.lock/index.md)：锁定一个或多个锁。
- [打开锁](/home-assistant/actions/lock.open/index.md)：打开一个或多个支持开门的锁的锁舌。
- [解锁门锁](/home-assistant/actions/lock.unlock/index.md)：解锁一个或多个门锁。

### logbook（`logbook`）

- [记录活动](/home-assistant/actions/logbook.log/)：向活动面板添加自定义条目。

### logger（`logger`）

- [设置记录器默认级别](/home-assistant/actions/logger.set_default_level/index.md)：为没有显式级别的记录器设置默认日志级别。
- [设置日志记录器级别](/home-assistant/actions/logger.set_level/index.md)：为一个或多个集成设置日志级别。

### lovelace（`lovelace`）

- [重新加载仪表盘资源](/home-assistant/actions/lovelace.reload_resources/index.md)：从 YAML 配置重新加载仪表盘资源。

### mastodon（`mastodon`）

- [获取账户](/home-assistant/actions/mastodon.get_account/index.md)：获取 Mastodon 账户的信息。
- [屏蔽账号](/home-assistant/actions/mastodon.mute_account/index.md)：屏蔽一个 Mastodon 账号。
- [发布](/home-assistant/actions/mastodon.post/index.md)：在您的 Mastodon 账户上发布一条状态。
- [取消静音账户](/home-assistant/actions/mastodon.unmute_account/index.md)：取消静音一个 Mastodon 账户。
- [更新个人资料](/home-assistant/actions/mastodon.update_profile/index.md)：更新您的 Mastodon 个人资料信息和图片。

### matrix（`matrix`）

- [React](/home-assistant/actions/matrix.react/index.md)：向 Matrix 房间中的消息发送回应。
- [发送消息](/home-assistant/actions/matrix.send_message/index.md)：向一个或多个 Matrix 房间发送消息。

### matter（`matter`）

- [清除锁具凭据](/home-assistant/actions/matter.clear_lock_credential/index.md)：从 Matter 锁具中移除一个凭据，例如 PIN 码。
- [清除锁用户](/home-assistant/actions/matter.clear_lock_user/index.md)：从 Matter 门锁中删除一个用户及其凭据。
- [获取锁具凭据状态](/home-assistant/actions/matter.get_lock_credential_status/index.md)：返回 Matter 锁具上某个凭据槽位的状态。
- [获取锁信息](/home-assistant/actions/matter.get_lock_info/index.md)：返回 Matter 锁的功能能力。
- [获取门锁用户](/home-assistant/actions/matter.get_lock_users/index.md)：返回 Matter 门锁上配置的所有用户。
- [设置门锁凭据](/home-assistant/actions/matter.set_lock_credential/index.md)：在 Matter 门锁上添加或更新凭据，例如 PIN 码。
- [设置门锁用户](/home-assistant/actions/matter.set_lock_user/index.md)：在 Matter 门锁上创建或更新用户。
- [热水器增压](/home-assistant/actions/matter.water_heater_boost/index.md)：在 Matter 热水器上启用增压模式，持续指定时长。

### mealie（`mealie`）

- [添加食材](/home-assistant/actions/mealie.add_ingredient/index.md)：向 Mealie 添加一种食材。
- [删除膳食计划](/home-assistant/actions/mealie.delete_mealplan/index.md)：删除 Mealie 中已有的膳食计划。
- [获取膳食计划](/home-assistant/actions/mealie.get_mealplan/index.md)：获取 Mealie 指定日期范围内的膳食计划。
- [获取食谱](/home-assistant/actions/mealie.get_recipe/index.md)：通过 ID 或 slug 获取 Mealie 食谱。
- [获取食谱](/home-assistant/actions/mealie.get_recipes/index.md)：在 Mealie 中搜索与您的搜索词匹配的食谱。
- [获取购物清单项目](/home-assistant/actions/mealie.get_shopping_list_items/index.md)：获取 Mealie 购物清单上的项目。
- [导入菜谱](/home-assistant/actions/mealie.import_recipe/index.md)：从 URL 将菜谱导入 Mealie。
- [解析食材](/home-assistant/actions/mealie.parse_ingredient/index.md)：解析来自 Mealie 的食材，尝试匹配食品项目、数量和单位。
- [设置膳食计划](/home-assistant/actions/mealie.set_mealplan/index.md)：在 Mealie 中为特定日期计划一个食谱或膳食备注。
- [设置随机膳食计划](/home-assistant/actions/mealie.set_random_mealplan/index.md)：在 Mealie 中为特定日期计划一个随机食谱。
- [更新膳食计划](/home-assistant/actions/mealie.update_mealplan/index.md)：更新 Mealie 中现有的膳食计划。

### media_extractor（`media_extractor`）

- [获取媒体 URL](/home-assistant/actions/media_extractor.extract_media_url/index.md)：提取媒体 URL 并在动作响应中返回它。
- [播放媒体](/home-assistant/actions/media_extractor.play_media/index.md)：提取媒体 URL 并在媒体播放器上播放。

### media_player（`media_player`）

- [浏览媒体](/home-assistant/actions/media_player.browse_media/index.md)：浏览媒体播放器上可用的媒体。
- [清空媒体播放器播放列表](/home-assistant/actions/media_player.clear_playlist/index.md)：移除媒体播放器播放列表中的所有项目。
- [组合媒体播放器](/home-assistant/actions/media_player.join/index.md)：将媒体播放器组合在一起以实现同步播放。
- [下一曲目](/home-assistant/actions/media_player.media_next_track/index.md)：选择媒体播放器上的下一曲目。
- [暂停媒体](/home-assistant/actions/media_player.media_pause/index.md)：暂停媒体播放器上的播放。
- [播放媒体](/home-assistant/actions/media_player.media_play/index.md)：在媒体播放器上开始播放。
- [播放/暂停媒体](/home-assistant/actions/media_player.media_play_pause/index.md)：在媒体播放器上切换播放和暂停。
- [上一曲](/home-assistant/actions/media_player.media_previous_track/index.md)：选择媒体播放器上的上一曲。
- [跳转媒体进度](/home-assistant/actions/media_player.media_seek/index.md)：跳转到当前正在播放的媒体中的其他位置。
- [停止媒体播放](/home-assistant/actions/media_player.media_stop/index.md)：停止媒体播放器上的播放。
- [播放指定媒体](/home-assistant/actions/media_player.play_media/index.md)：在媒体播放器上播放特定媒体。
- [设置媒体播放器重复播放](/home-assistant/actions/media_player.repeat_set/index.md)：设置媒体播放器的重复播放模式。
- [搜索媒体](/home-assistant/actions/media_player.search_media/index.md)：搜索媒体播放器上可用的媒体。
- [选择媒体播放器声音模式](/home-assistant/actions/media_player.select_sound_mode/index.md)：选择媒体播放器的声音模式。
- [选择媒体播放器音源](/home-assistant/actions/media_player.select_source/index.md)：更改媒体播放器的输入音源。
- [设置媒体播放器随机播放](/home-assistant/actions/media_player.shuffle_set/index.md)：在媒体播放器上启用或禁用随机播放模式。
- [切换媒体播放器](/home-assistant/actions/media_player.toggle/index.md)：打开或关闭媒体播放器。
- [关闭媒体播放器](/home-assistant/actions/media_player.turn_off/index.md)：关闭媒体播放器。
- [打开媒体播放器](/home-assistant/actions/media_player.turn_on/index.md)：打开媒体播放器。
- [将媒体播放器移出分组](/home-assistant/actions/media_player.unjoin/index.md)：将媒体播放器从分组中移除。
- [调低媒体播放器音量](/home-assistant/actions/media_player.volume_down/index.md)：调低媒体播放器的音量。
- [静音/取消静音媒体播放器](/home-assistant/actions/media_player.volume_mute/index.md)：将媒体播放器静音或取消静音。
- [设置媒体播放器音量](/home-assistant/actions/media_player.volume_set/index.md)：设置媒体播放器的音量级别。
- [调高媒体播放器音量](/home-assistant/actions/media_player.volume_up/index.md)：调高媒体播放器的音量。

### melcloud（`melcloud`）

- [设置水平导风板](/home-assistant/actions/melcloud.set_vane_horizontal/index.md)：设置 MELCloud 空调的水平导风板位置。
- [设置垂直导风板](/home-assistant/actions/melcloud.set_vane_vertical/index.md)：设置 MELCloud 空调的垂直导风板位置。

### miele（`miele`）

- [获取程序](/home-assistant/actions/miele.get_programs/index.md)：返回 Miele 设备可用的程序。
- [设置程序](/home-assistant/actions/miele.set_program/index.md)：在 Miele 电器上设置并启动程序。
- [在烤箱上设置程序](/home-assistant/actions/miele.set_program_oven/index.md)：在 Miele 烤箱上设置并启动一个程序。

### mijn_farmad_apotheek（`mijn_farmad_apotheek`）

- [订购药品](/home-assistant/actions/mijn_farmad_apotheek.order_medication/index.md)：在一家 Farmad 药店订购一件产品。药品在取货时付款。
- [搜索药品](/home-assistant/actions/mijn_farmad_apotheek.search_medication/index.md)：通过产品名称或 CNK 搜索 Farmad 药房的目录，并返回最多 25 个匹配的产品。

### mill（`mill`）

- [设置房间温度](/home-assistant/actions/mill.set_room_temperature/index.md)：为 Mill 房间设置离家、舒适和睡眠温度。

### min_max（`min_max`）

- [重新加载 min/max 传感器](/home-assistant/actions/min_max.reload/index.md)：从 YAML 配置中重新加载 min/max 传感器。

### minio（`minio`）

- [获取](/home-assistant/actions/minio.get/index.md)：从 MinIO 存储桶下载文件到本地文件系统。
- [上传](/home-assistant/actions/minio.put/index.md)：将本地文件系统中的文件上传到 MinIO 存储桶。
- [移除](/home-assistant/actions/minio.remove/index.md)：从 MinIO 存储桶中删除文件。

### modbus（`modbus`）

- [重新加载](/home-assistant/actions/modbus.reload/index.md)：从您的 YAML 配置中重新加载 Modbus 配置。
- [停止](/home-assistant/actions/modbus.stop/index.md)：停止 Modbus hub 并关闭其连接。
- [写入线圈](/home-assistant/actions/modbus.write_coil/index.md)：将一个状态写入一个或多个 Modbus 线圈。
- [写入寄存器](/home-assistant/actions/modbus.write_register/index.md)：将一个值写入一个或多个 Modbus 保持寄存器。

### modern_forms（`modern_forms`）

- [清除风扇睡眠定时器](/home-assistant/actions/modern_forms.clear_fan_sleep_timer/index.md)：清除 Modern Forms 风扇上的睡眠定时器。
- [清除灯光睡眠定时器](/home-assistant/actions/modern_forms.clear_light_sleep_timer/index.md)：清除 Modern Forms 风扇灯光上的睡眠定时器。
- [设置风扇睡眠定时器](/home-assistant/actions/modern_forms.set_fan_sleep_timer/index.md)：在 Modern Forms 风扇上设置睡眠定时器。
- [设置灯光睡眠定时器](/home-assistant/actions/modern_forms.set_light_sleep_timer/index.md)：在 Modern Forms 风扇的灯光上设置睡眠定时器。

### monoprice（`monoprice`）

- [恢复](/home-assistant/actions/monoprice.restore/index.md)：将一个或多个 Monoprice 功放区域恢复到之前保存的状态。
- [快照](/home-assistant/actions/monoprice.snapshot/index.md)：保存一个或多个 Monoprice 功放区域（zone）的当前状态，以便稍后恢复。

### monzo（`monzo`）

- [存入罐子](/home-assistant/actions/monzo.deposit_into_pot/index.md)：将资金从 Monzo 账户转入罐子。
- [从存钱罐中取款](/home-assistant/actions/monzo.withdraw_from_pot/index.md)：将资金从 Monzo 存钱罐转入账户。

### motion_blinds（`motion_blinds`）

- [设置绝对位置](/home-assistant/actions/motion_blinds.set_absolute_position/index.md)：将 Motionblinds 窗帘移动到精确位置。

### motioneye（`motioneye`）

- [动作](/home-assistant/actions/motioneye.action/index.md)：触发一个 motionEye 动作。
- [设置文本叠加](/home-assistant/actions/motioneye.set_text_overlay/index.md)：设置摄像头的文本叠加。
- [快照](/home-assistant/actions/motioneye.snapshot/index.md)：触发 motionEye 静态快照。

### mqtt（`mqtt`）

- [导出](/home-assistant/actions/mqtt.dump/index.md)：将某个主题上的所有消息写入文件以进行调试。
- [发布](/home-assistant/actions/mqtt.publish/index.md)：向 MQTT 主题发布一条消息。
- [重新加载](/home-assistant/actions/mqtt.reload/index.md)：从您的 YAML 配置中重新加载 MQTT 实体。

### music_assistant（`music_assistant`）

- [获取媒体库项目](/home-assistant/actions/music_assistant.get_library/index.md)：从 Music Assistant 媒体库中检索项目。
- [获取队列详情](/home-assistant/actions/music_assistant.get_queue/index.md)：检索 Music Assistant 播放器当前活动队列的详细信息。
- [播放公告](/home-assistant/actions/music_assistant.play_announcement/index.md)：在 Music Assistant 播放器上播放公告，并提供精细的控制选项。
- [播放媒体](/home-assistant/actions/music_assistant.play_media/index.md)：在 Music Assistant 播放器上播放媒体，并提供精细的控制选项。
- [搜索 Music Assistant](/home-assistant/actions/music_assistant.search/index.md)：在 Music Assistant 资料库及所有提供方上执行全局搜索。
- [转移播放队列](/home-assistant/actions/music_assistant.transfer_queue/index.md)：将一个播放器的队列转移到另一个 Music Assistant 播放器。

### myuplink（`myuplink`）

- [获取数据点](/home-assistant/actions/myuplink.get_datapoints/index.md)：从 myUplink 设备获取数据点。
- [设置数据点](/home-assistant/actions/myuplink.set_datapoint/index.md)：在 myUplink 设备上设置数据点。

### neato（`neato`）

- [自定义清扫](/home-assistant/actions/neato.custom_cleaning/index.md)：在 Neato Botvac 上启动一次自定义清扫。

### neopool（`neopool`）

- [获取设备时间](/home-assistant/actions/neopool.get_device_time/index.md)：读取控制器的实时时钟，并报告其与 Home Assistant 时间的偏差。
- [设置设备时间](/home-assistant/actions/neopool.set_device_time/index.md)：将当前的 Home Assistant 时间写入控制器的实时时钟。

### ness_alarm（`ness_alarm`）

- [Aux](/home-assistant/actions/ness_alarm.aux/index.md)：更改 Ness 报警面板上辅助输出的状态。
- [紧急报警](/home-assistant/actions/ness_alarm.panic/index.md)：在 Ness 报警面板上触发紧急报警。

### nest（`nest`）

- [设置风扇定时器](/home-assistant/actions/nest.set_fan_timer/index.md)：将 Nest 温控器的风扇设置为运行特定时长。

### netatmo（`netatmo`）

- [清除温度设置](/home-assistant/actions/netatmo.clear_temperature_setting/index.md)：清除 Netatmo 温控设备上的手动温度设置。
- [注册 webhook](/home-assistant/actions/netatmo.register_webhook/index.md)：手动向 Netatmo 后端注册 Netatmo webhook。
- [设置摄像头灯光模式](/home-assistant/actions/netatmo.set_camera_light/index.md)：设置 Netatmo 室外摄像头的灯光模式。
- [将人员设为外出](/home-assistant/actions/netatmo.set_person_away/index.md)：将人员标记为 Netatmo 室内摄像头的外出状态。
- [设置在家人员](/home-assistant/actions/netatmo.set_persons_home/index.md)：将一组人员标记为在 Netatmo 室内摄像头处在家。
- [设置带结束日期和时间的预设模式](/home-assistant/actions/netatmo.set_preset_mode_with_end_datetime/index.md)：为 Netatmo 温控设备设置预设模式，直到所选的日期和时间。
- [设置供暖计划](/home-assistant/actions/netatmo.set_schedule/index.md)：为 Netatmo 温控设备激活一个供暖计划。
- [设置带结束日期和时间的温度](/home-assistant/actions/netatmo.set_temperature_with_end_datetime/index.md)：为 Netatmo 气候设备设置目标温度，持续到所选的日期和时间。
- [在指定时间段内设置温度](/home-assistant/actions/netatmo.set_temperature_with_time_period/index.md)：为 Netatmo 气候设备设置一个在所选时间段内生效的目标温度。
- [取消注册 webhook](/home-assistant/actions/netatmo.unregister_webhook/index.md)：手动从 Netatmo 后端取消注册 Netatmo webhook。

### netgear_lte（`netgear_lte`）

- [连接 LTE](/home-assistant/actions/netgear_lte.connect_lte/index.md)：请求 NETGEAR LTE 调制解调器建立其 LTE 连接。
- [删除短信](/home-assistant/actions/netgear_lte.delete_sms/index.md)：从 NETGEEAR LTE 调制解调器收件箱中删除消息。
- [断开 LTE 连接](/home-assistant/actions/netgear_lte.disconnect_lte/index.md)：请求 NETGEEAR LTE 调制解调器关闭其 LTE 连接。
- [设置选项](/home-assistant/actions/netgear_lte.set_option/index.md)：在 NETGEAR LTE 调制解调器上设置连接选项。

### nexia（`nexia`）

- [设置空气净化器模式](/home-assistant/actions/nexia.set_aircleaner_mode/index.md)：设置 Nexia 温控器上的空气净化器模式。
- [设置除湿设定点](/home-assistant/actions/nexia.set_dehumidify_setpoint/index.md)：设置 Nexia 温控器上的除湿设定点。
- [设置加湿设定点](/home-assistant/actions/nexia.set_humidify_setpoint/index.md)：设置 Nexia 温控器上的加湿设定点。
- [设置 HVAC 运行模式](/home-assistant/actions/nexia.set_hvac_run_mode/index.md)：设置 Nexia 温控器的运行模式和 HVAC 模式。

### nfandroidtv（`nfandroidtv`）

- [发送通知消息](/home-assistant/actions/nfandroidtv.send_message/index.md)：向您的 Android TV 或 Fire TV 发送通知，支持图片、图标以及对话框外观自定义。

### nintendo_parental_controls（`nintendo_parental_controls`）

- [添加奖励时间](/home-assistant/actions/nintendo_parental_controls.add_bonus_time/index.md)：为 Nintendo Switch 添加奖励屏幕时间。
- [获取设备使用报告](/home-assistant/actions/nintendo_parental_controls.device_usage_report/index.md)：获取设备今日的应用使用详情。
- [获取玩家使用报告](/home-assistant/actions/nintendo_parental_controls.player_usage_report/index.md)：获取设备上某位玩家当天的应用程序使用详情。
- [更新每日限制](/home-assistant/actions/nintendo_parental_controls.update_daily_restrictions/index.md)：更新所选 Nintendo Switch 上一周中特定日期的限制。
- [更新 PIN 码](/home-assistant/actions/nintendo_parental_controls.update_pin_code/index.md)：更新 Nintendo Switch 的 PIN 码。

### nordpool（`nordpool`）

- [获取指定日期的价格指数](/home-assistant/actions/nordpool.get_price_indices_for_date/index.md)：检索指定日期的价格指数。
- [获取指定日期的价格](/home-assistant/actions/nordpool.get_prices_for_date/index.md)：检索特定日期的价格。

### notify（`notify`）

- [发送通知](/home-assistant/actions/notify.notify/index.md)：向选定的目标发送通知消息。
- [发送持久通知](/home-assistant/actions/notify.persistent_notification/index.md)：发送一条在通知面板中可见的通知。
- [发送通知消息](/home-assistant/actions/notify.send_message/index.md)：向一个或多个 notify 实体发送通知消息。

### ntfy（`ntfy`）

- [关闭通知](/home-assistant/actions/ntfy.clear/index.md)：通过将消息标记为已读来关闭 ntfy 主题中的消息。
- [删除通知](/home-assistant/actions/ntfy.delete/index.md)：从 ntfy 主题中删除一条通知。
- [发布通知](/home-assistant/actions/ntfy.publish/index.md)：向 ntfy 主题发布一条通知。可选地通过优先级、链接、附件、标签、表情符号等自定义消息内容和外观。

### nuki（`nuki`）

- [Lock 'n' Go（即走即锁）](/home-assistant/actions/nuki.lock_n_go/index.md)：解锁 Nuki 智能锁，等待几秒钟，然后重新上锁。
- [设置持续模式](/home-assistant/actions/nuki.set_continuous_mode/index.md)：启用或禁用 Nuki Opener 的持续模式。

### number（`number`）

- [设置数字值](/home-assistant/actions/number.set_value/index.md)：设置数字实体（number entity）的值。

### nws（`nws`）

- [获取额外预报数据](/home-assistant/actions/nws.get_forecasts_extra/index.md)：获取天气预报的额外数据。

### nx584（`nx584`）

- [旁路地理区域区域](/home-assistant/actions/nx584.bypass_zone/index.md)：旁路 NX584 报警面板上的一个地理区域区域。
- [取消防区旁路](/home-assistant/actions/nx584.unbypass_zone/index.md)：移除 NX584 报警主机上某个防区的旁路。

### nzbget（`nzbget`）

- [暂停](/home-assistant/actions/nzbget.pause/index.md)：暂停 NZBGet 下载队列。
- [恢复](/home-assistant/actions/nzbget.resume/index.md)：恢复 NZBGet 下载队列。
- [设置速度](/home-assistant/actions/nzbget.set_speed/index.md)：设置 NZBGet 下载队列的速度限制。

### octoprint（`octoprint`）

- [连接到打印机](/home-assistant/actions/octoprint.printer_connect/index.md)：指示 OctoPrint 服务器连接到打印机。

### ohme（`ohme`）

- [列出充电时段](/home-assistant/actions/ohme.list_charge_slots/index.md)：返回充电时段列表。
- [设置价格上限](/home-assistant/actions/ohme.set_price_cap/index.md)：当电价超过设定的阈值时，阻止充电。

### ombi（`ombi`）

- [提交电影请求](/home-assistant/actions/ombi.submit_movie_request/index.md)：在 Ombi 中搜索电影并请求第一个结果。
- [提交音乐请求](/home-assistant/actions/ombi.submit_music_request/index.md)：在 Ombi 中搜索音乐专辑并请求第一个结果。
- [提交电视剧请求](/home-assistant/actions/ombi.submit_tv_request/index.md)：在 Ombi 中搜索电视剧并请求第一个结果。

### omie（`omie`）

- [获取指定日期的价格](/home-assistant/actions/omie.get_prices_for_date/index.md)：检索西班牙、葡萄牙或两国在特定日期的 OMIE 电力现货价格。

### onedrive（`onedrive`）

- [删除文件](/home-assistant/actions/onedrive.delete/index.md)：从 OneDrive 删除一个或多个文件。
- [上传文件](/home-assistant/actions/onedrive.upload/index.md)：将一个或多个文件上传到 OneDrive。

### onkyo（`onkyo`）

- [选择 HDMI 输出](/home-assistant/actions/onkyo.onkyo_select_hdmi_output/index.md)：切换 Onkyo、Integra 或 Pioneer 功放上正在使用的 HDMI 输出。

### onvif（`onvif`）

- [PTZ](/home-assistant/actions/onvif.ptz/index.md)：对 ONVIF 摄像头进行平移、俯仰或变焦。

### opendisplay（`opendisplay`）

- [上传图片](/home-assistant/actions/opendisplay.upload_image/index.md)：将图片上传到 OpenDisplay 设备。

### openevse（`openevse`）

- [设置手动覆盖](/home-assistant/actions/openevse.set_override/index.md)：设置或更新充电桩上的手动覆盖。

### openhome（`openhome`）

- [播放固定内容](/home-assistant/actions/openhome.invoke_pin/index.md)：开始播放 Linn 或 OpenHome 设备上固定的内容。

### opentherm_gw（`opentherm_gw`）

- [重置网关](/home-assistant/actions/opentherm_gw.reset_gateway/index.md)：重置 OpenTherm Gateway。
- [发送透明命令](/home-assistant/actions/opentherm_gw.send_transparent_command/index.md)：通过透明接口向 OpenTherm Gateway 发送自定义命令。
- [设置中央供暖覆盖](/home-assistant/actions/opentherm_gw.set_central_heating_ovrd/index.md)：在网关上设置中央供暖覆盖选项。
- [设置时钟](/home-assistant/actions/opentherm_gw.set_clock/index.md)：在已连接的恒温器上设置时钟和星期几。
- [设置控制设定点](/home-assistant/actions/opentherm_gw.set_control_setpoint/index.md)：在网关上设置中央供暖控制设定点覆盖。
- [设置 GPIO 模式](/home-assistant/actions/opentherm_gw.set_gpio_mode/index.md)：更改网关 GPIO 引脚的功能。
- [设置生活热水覆盖](/home-assistant/actions/opentherm_gw.set_hot_water_ovrd/index.md)：在网关上设置生活热水启用选项。
- [设置生活热水设定温度](/home-assistant/actions/opentherm_gw.set_hot_water_setpoint/index.md)：在网关上设置生活热水设定温度。
- [设置 LED 模式](/home-assistant/actions/opentherm_gw.set_led_mode/index.md)：更改网关上 LED 的功能。
- [设置最大调制](/home-assistant/actions/opentherm_gw.set_max_modulation/index.md)：覆盖网关上的最大相对调制级别。
- [设置室外温度](/home-assistant/actions/opentherm_gw.set_outside_temperature/index.md)：向恒温器提供室外温度。
- [设置回差温度](/home-assistant/actions/opentherm_gw.set_setback_temperature/index.md)：配置与 GPIO home 和 away 模式配合使用的回差温度。

### openweathermap（`openweathermap`）

- [获取逐分钟预报](/home-assistant/actions/openweathermap.get_minute_forecast/index.md)：从 OpenWeatherMap 获取未来一小时的逐分钟降水预报。

### osoenergy（`osoenergy`）

- [获取热水器配置文件](/home-assistant/actions/osoenergy.get_profile/index.md)：获取 OSO Energy 热水器的温度配置文件。
- [设置热水器配置文件](/home-assistant/actions/osoenergy.set_profile/index.md)：设置 OSO Energy 热水器的温度配置文件。
- [设置 V40 最小值](/home-assistant/actions/osoenergy.set_v40_min/index.md)：为 OSO Energy 热水器设置 40°C 下的最小水量。
- [设置离家模式](/home-assistant/actions/osoenergy.turn_away_mode_on/index.md)：在设定的时间段内为 OSO Energy 热水器开启离家模式。
- [关闭加热](/home-assistant/actions/osoenergy.turn_off/index.md)：关闭 OSO Energy 热水器的加热。
- [打开加热](/home-assistant/actions/osoenergy.turn_on/index.md)：打开 OSO Energy 热水器的加热。

### overkiz（`overkiz`）

- [设置窗帘位置和倾斜角度](/home-assistant/actions/overkiz.set_cover_position_and_tilt/index.md)：将窗帘移动到目标位置并同时调整倾斜角度，让电机在整个移动过程中平稳运行。

### overseerr（`overseerr`）

- [获取请求](/home-assistant/actions/overseerr.get_requests/index.md)：从 Seerr 检索媒体请求列表。
- [请求媒体](/home-assistant/actions/overseerr.request_media/index.md)：在 Seerr 中创建媒体请求。
- [搜索媒体](/home-assistant/actions/overseerr.search_media/index.md)：在 Seerr 中搜索媒体。

### peblar（`peblar`）

- [添加 RFID 令牌](/home-assistant/actions/peblar.add_rfid_token/index.md)：将新的 RFID 令牌添加到 Peblar 充电桩的独立授权列表中。
- [添加自动充电车辆](/home-assistant/actions/peblar.add_vehicle_token/index.md)：将一辆车辆添加到 Peblar 充电桩的自动充电列表中。
- [授权充电会话](/home-assistant/actions/peblar.authorize_charge_session/index.md)：向 Peblar 充电桩出示令牌，就像将卡片贴近读卡器一样。
- [删除 RFID 令牌](/home-assistant/actions/peblar.delete_rfid_token/index.md)：从 Peblar 充电桩的独立授权列表中删除一个 RFID 令牌。
- [删除自动充电车辆](/home-assistant/actions/peblar.delete_vehicle_token/index.md)：从 Peblar 充电桩的自动充电列表中删除一辆车。
- [列出 RFID 令牌](/home-assistant/actions/peblar.list_rfid_tokens/index.md)：返回当前在 Peblar 充电桩独立授权列表中配置的所有 RFID 令牌。
- [列出自动充电车辆](/home-assistant/actions/peblar.list_vehicle_tokens/index.md)：返回在 Peblar 充电桩自动充电列表中配置的车辆。

### persistent_notification（`persistent_notification`）

- [创建持久通知](/home-assistant/actions/persistent_notification.create/index.md)：在 Home Assistant 前端创建一条持久通知。
- [关闭持久通知](/home-assistant/actions/persistent_notification.dismiss/index.md)：从 Home Assistant 前端移除单个持久通知。
- [关闭所有持久通知](/home-assistant/actions/persistent_notification.dismiss_all/index.md)：从 Home Assistant 前端移除所有持久通知。

### person（`person`）

- [重新加载人员](/home-assistant/actions/person.reload/index.md)：从 YAML 配置中重新加载人员。

### pi_hole（`pi_hole`）

- [禁用](/home-assistant/actions/pi_hole.disable/index.md)：在设定的时间内临时禁用 Pi-hole 上的广告拦截。

### picnic（`picnic`）

- [将商品加入购物车](/home-assistant/actions/picnic.add_product/index.md)：通过商品 ID、商品名称或 GTIN 条形码将商品添加到您的 Picnic 购物车。

### plex（`plex`）

- [刷新媒体库](/home-assistant/actions/plex.refresh_library/index.md)：刷新 Plex 媒体库，扫描新增和更新的媒体。

### portainer（`portainer`）

- [清理构建缓存](/home-assistant/actions/portainer.prune_build_cache/index.md)：从 Portainer 端点中移除 Docker 构建缓存。
- [清理未使用的镜像](/home-assistant/actions/portainer.prune_images/index.md)：从 Portainer 端点中移除未使用的镜像。
- [重新创建容器](/home-assistant/actions/portainer.recreate_container/index.md)：在 Portainer 端点上重新创建一个容器。

### profiler（`profiler`）

- [转储日志对象](/home-assistant/actions/profiler.dump_log_objects/index.md)：将内存中给定类型的对象的表示形式记录到日志中。
- [转储已使用的套接字](/home-assistant/actions/profiler.dump_sockets/index.md)：记录 Home Assistant 使用的所有套接字。
- [记录当前 asyncio 任务](/home-assistant/actions/profiler.log_current_tasks/)：记录所有当前正在运行的任务。
- [记录事件循环调度](/home-assistant/actions/profiler.log_event_loop_scheduled/)：记录事件循环中调度的内容。
- [记录线程帧](/home-assistant/actions/profiler.log_thread_frames/)：记录每个正在运行的线程的当前帧。
- [记录 LRU 统计信息](/home-assistant/actions/profiler.lru_stats/index.md)：记录 LRU 缓存的统计信息。
- [创建内存分析](/home-assistant/actions/profiler.memory/index.md)：在设定的秒数内启动内存分析器。
- [设置 asyncio 调试](/home-assistant/actions/profiler.set_asyncio_debug/index.md)：启用或禁用 asyncio 调试模式。
- [创建系统性能分析](/home-assistant/actions/profiler.start/index.md)：在设定的秒数内启动性能分析器。
- [开始记录对象来源](/home-assistant/actions/profiler.start_log_object_sources/index.md)：开始记录内存中对象的增长情况，并尝试找到它们的来源。
- [开始记录对象](/home-assistant/actions/profiler.start_log_objects/index.md)：开始记录内存中对象的增长情况。
- [停止记录对象来源](/home-assistant/actions/profiler.stop_log_object_sources/index.md)：停止记录内存中带有来源的对象的增长。
- [停止记录对象](/home-assistant/actions/profiler.stop_log_objects/index.md)：停止记录内存中对象的增长。

### prosegur（`prosegur`）

- [请求摄像头图像](/home-assistant/actions/prosegur.request_image/index.md)：向 Prosegur 云服务请求摄像头的新图像。

### prowl（`prowl`）

- [发送消息](/home-assistant/actions/prowl.send_message/index.md)：发送 Prowl 推送通知。可选择设置优先级以及一个在选中通知时打开的 URL。

### ps4（`ps4`）

- [发送命令](/home-assistant/actions/ps4.send_command/index.md)：模拟按下 PlayStation 4 上的按钮。

### python_script（`python_script`）

- [重新加载](/home-assistant/actions/python_script.reload/index.md)：从 `<config>/python_scripts` 文件夹重新加载可用的 Python 脚本。

### qbittorrent（`qbittorrent`）

- [获取所有种子](/home-assistant/actions/qbittorrent.get_all_torrents/index.md)：从所有 qBittorrent 实例获取当前的种子。
- [获取种子](/home-assistant/actions/qbittorrent.get_torrents/index.md)：从一个 qBittorrent 实例获取当前的种子。

### qvr_pro（`qvr_pro`）

- [开始录制](/home-assistant/actions/qvr_pro.start_record/index.md)：在您的 QVR Pro 服务器上开始录制摄像头通道。
- [停止录像](/home-assistant/actions/qvr_pro.stop_record/index.md)：停止在您的 QVR Pro 服务器上录制摄像头通道。

### rachio（`rachio`）

- [暂停浇水](/home-assistant/actions/rachio.pause_watering/index.md)：暂停当前正在运行的分区或计划。
- [恢复浇水](/home-assistant/actions/rachio.resume_watering/index.md)：恢复任何已暂停的区域运行或计划。
- [设置区域湿度百分比](/home-assistant/actions/rachio.set_zone_moisture_percent/index.md)：设置一个或多个洒水区域的湿度百分比。
- [启动多个区域](/home-assistant/actions/rachio.start_multiple_zone_schedule/index.md)：根据区域和运行时长的列表创建自定义计划。
- [开始浇水](/home-assistant/actions/rachio.start_watering/index.md)：启动单个区域、一个日程，或任意数量的智能软管定时器阀门。
- [停止浇水](/home-assistant/actions/rachio.stop_watering/index.md)：停止任何正在运行的分区或计划。

### radarr（`radarr`）

- [获取电影](/home-assistant/actions/radarr.get_movies/index.md)：获取 Radarr 中的所有电影及其详细信息和状态。
- [获取下载队列](/home-assistant/actions/radarr.get_queue/index.md)：获取当前位于 Radarr 下载队列中的所有电影及其进度和详细信息。

### rainbird（`rainbird`）

- [开始灌溉](/home-assistant/actions/rainbird.start_irrigation/index.md)：让 Rain Bird 洒水区域运行设定的分钟数。

### rainmachine（`rainmachine`）

- [暂停所有浇水](/home-assistant/actions/rainmachine.pause_watering/index.md)：暂停所有浇水活动若干秒。
- [推送流量计数据](/home-assistant/actions/rainmachine.push_flow_meter_data/index.md)：将流量计数据从 Home Assistant 发送到 RainMachine 设备。
- [推送天气数据](/home-assistant/actions/rainmachine.push_weather_data/index.md)：将 Home Assistant 的天气数据发送到 RainMachine 设备。
- [限制所有浇水](/home-assistant/actions/rainmachine.restrict_watering/index.md)：在指定时间段内禁止启动所有浇水活动。
- [启动程序](/home-assistant/actions/rainmachine.start_program/index.md)：启动一个 RainMachine 程序。
- [启动分区](/home-assistant/actions/rainmachine.start_zone/index.md)：在设定时间内启动一个 RainMachine 分区。
- [停止所有浇水](/home-assistant/actions/rainmachine.stop_all/index.md)：停止所有浇水活动。
- [停止程序](/home-assistant/actions/rainmachine.stop_program/index.md)：停止一个 RainMachine 程序。
- [停止区域](/home-assistant/actions/rainmachine.stop_zone/index.md)：停止一个 RainMachine 区域。
- [恢复所有浇水](/home-assistant/actions/rainmachine.unpause_watering/index.md)：恢复所有已暂停的浇水活动。
- [解除所有浇水限制](/home-assistant/actions/rainmachine.unrestrict_watering/index.md)：移除所有浇水限制。

### recorder（`recorder`）

- [禁用 Recorder](/home-assistant/actions/recorder.disable/index.md)：停止将事件和状态变更记录到数据库中。
- [启用 Recorder](/home-assistant/actions/recorder.enable/index.md)：恢复将事件和状态变化记录到数据库。
- [获取 Recorder 历史记录](/home-assistant/actions/recorder.get_history/index.md)：检索一个或多个实体的状态历史记录。
- [获取 Recorder 统计数据](/home-assistant/actions/recorder.get_statistics/index.md)：获取一个或多个实体的长期统计数据。
- [清理 Recorder 数据库](/home-assistant/actions/recorder.purge/index.md)：从 Recorder 数据库中清理旧数据。
- [清除 Recorder 实体](/home-assistant/actions/recorder.purge_entities/index.md)：删除特定实体、域或匹配模式所对应的已记录数据。

### remember_the_milk（`remember_the_milk`）

- [完成任务](/home-assistant/actions/remember_the_milk.complete_task/index.md)：完成一个从 Home Assistant 创建的 Remember The Milk 任务。
- [创建任务](/home-assistant/actions/remember_the_milk.create_task/index.md)：在 Remember The Milk 中创建或更新任务。

### remote（`remote`）

- [删除遥控器命令](/home-assistant/actions/remote.delete_command/index.md)：从受支持的遥控器实体中删除一个或多个已学习的命令。
- [学习遥控器命令](/home-assistant/actions/remote.learn_command/index.md)：向受支持的遥控器实体教授一个或多个命令。
- [发送遥控器命令](/home-assistant/actions/remote.send_command/index.md)：通过遥控器实体发送一条或多条命令。
- [通过遥控器切换](/home-assistant/actions/remote.toggle/index.md)：通过遥控器实体发送切换命令。
- [通过遥控器关闭](/home-assistant/actions/remote.turn_off/index.md)：通过遥控器实体发送关闭命令。
- [通过遥控器打开](/home-assistant/actions/remote.turn_on/index.md)：通过遥控器实体发送打开命令。部分遥控器还可以启动特定的活动。

### renault（`renault`）

- [取消空调](/home-assistant/actions/renault.ac_cancel/index.md)：取消 Renault 车辆的空调。
- [更新空调时间表](/home-assistant/actions/renault.ac_set_schedules/index.md)：更新 Renault 车辆的空调时间表。
- [启动空调](/home-assistant/actions/renault.ac_start/index.md)：启动 Renault 车辆的空调。
- [更新充电计划](/home-assistant/actions/renault.charge_set_schedules/index.md)：更新 Renault 车辆的充电计划。
- [开始充电](/home-assistant/actions/renault.charge_start/index.md)：开始为 Renault 车辆充电。

### renson（`renson`）

- [设置 Breeze](/home-assistant/actions/renson.set_breeze/index.md)：配置 Renson 新风机的 Breeze 功能。
- [设置污染设置](/home-assistant/actions/renson.set_pollution_settings/index.md)：配置 Renson 新风设备的污染设置。
- [设置定时器](/home-assistant/actions/renson.set_timer_level/index.md)：让 Renson 新风设备在选定档位上运行一段设定的时间。

### reolink（`reolink`）

- [播放铃声](/home-assistant/actions/reolink.play_chime/index.md)：在 Reolink Chime 上播放铃声。
- [PTZ 移动](/home-assistant/actions/reolink.ptz_move/index.md)：以指定速度移动 Reolink 摄像头。
- [从过去拍摄摄像头快照](/home-assistant/actions/reolink.snapshot_past/index.md)：从摄像头录像中截取过去某一时刻的快照并保存到文件中。

### rest（`rest`）

- [重新加载](/home-assistant/actions/rest.reload/index.md)：从 YAML 配置中重新加载 RESTful 实体。

### rest_command（`rest_command`）

- [重新加载](/home-assistant/actions/rest_command.reload/index.md)：从 YAML 配置中重新加载 RESTful 命令。

### rfxtrx（`rfxtrx`）

- [发送](/home-assistant/actions/rfxtrx.send/index.md)：通过 RFXtrx 设备以无线电方式发送原始事件。

### risco（`risco`）

- [设置警报面板时间](/home-assistant/actions/risco.set_time/index.md)：设置 Risco 警报面板的时间。

### roborock（`roborock`）

- [获取地图](/home-assistant/actions/roborock.get_maps/index.md)：获取 Roborock 扫地机器人的地图和房间信息。
- [获取当前位置](/home-assistant/actions/roborock.get_vacuum_current_position/index.md)：获取 Roborock 扫地机器人的当前位置。
- [前往指定位置](/home-assistant/actions/roborock.set_vacuum_goto_position/index.md)：将 Roborock 扫地机器人发送到指定位置。
- [区域清扫](/home-assistant/actions/roborock.set_vacuum_zoned_cleaning/index.md)：使用 Roborock 扫地机器人清扫一个矩形区域。

### roku（`roku`）

- [搜索](/home-assistant/actions/roku.search/index.md)：在 Roku 设备上打开搜索屏幕并输入搜索关键词。

### roon（`roon`）

- [传输](/home-assistant/actions/roon.transfer/index.md)：将播放从一个 Roon 播放器传输到另一个。

### route53（`route53`）

- [更新记录](/home-assistant/actions/route53.update_records/index.md)：使用您当前的公网 IP 地址更新您的 AWS Route53 DNS 记录。

### saunum（`saunum`）

- [开始会话](/home-assistant/actions/saunum.start_session/index.md)：以自定义时长、目标温度和风扇运行时长启动桑拿会话。

### scene（`scene`）

- [应用场景](/home-assistant/actions/scene.apply/index.md)：无需先定义场景即可激活一组实体状态。
- [创建场景](/home-assistant/actions/scene.create/index.md)：即时创建一个新场景。
- [删除场景](/home-assistant/actions/scene.delete/index.md)：删除一个临时创建的场景。
- [重新加载场景](/home-assistant/actions/scene.reload/index.md)：从 YAML 配置中重新加载场景。
- [激活场景](/home-assistant/actions/scene.turn_on/index.md)：激活一个场景。

### schedule（`schedule`）

- [获取日程](/home-assistant/actions/schedule.get_schedule/index.md)：检索一个或多个日程的已配置时间段。
- [重新加载日程](/home-assistant/actions/schedule.reload/index.md)：从您的 YAML 配置中重新加载日程。

### schlage（`schlage`）

- [添加 PIN 码](/home-assistant/actions/schlage.add_code/index.md)：向 Schlage 门锁添加 PIN 码。
- [删除 PIN 码](/home-assistant/actions/schlage.delete_code/index.md)：从 Schlage 门锁中删除一个 PIN 码。
- [获取 PIN 码](/home-assistant/actions/schlage.get_codes/index.md)：返回存储在 Schlage 锁上的所有 PIN 码。

### screenlogic（`screenlogic`）

- [设置颜色模式](/home-assistant/actions/screenlogic.set_color_mode/index.md)：为 ScreenLogic 网关上所有支持颜色的灯光设置颜色模式。
- [开始超级氯化](/home-assistant/actions/screenlogic.start_super_chlorination/index.md)：在 ScreenLogic 网关上启动超级氯化。
- [停止超级氯化](/home-assistant/actions/screenlogic.stop_super_chlorination/index.md)：停止 ScreenLogic 网关上的超级氯化。

### script（`script`）

- [重新加载脚本](/home-assistant/actions/script.reload/index.md)：重新加载所有可用的脚本。
- [切换脚本](/home-assistant/actions/script.toggle/index.md)：如果脚本未在运行则启动它，否则停止它。
- [关闭脚本](/home-assistant/actions/script.turn_off/index.md)：停止正在运行的脚本。
- [打开脚本](/home-assistant/actions/script.turn_on/index.md)：运行脚本中定义的一系列动作。

### select（`select`）

- [选择第一个选项](/home-assistant/actions/select.select_first/index.md)：选择 select 实体的第一个选项。
- [选择最后一个选项](/home-assistant/actions/select.select_last/index.md)：选择 select 实体的最后一个选项。
- [选择下一个选项](/home-assistant/actions/select.select_next/index.md)：选择 select 实体的下一个选项。
- [选择选项](/home-assistant/actions/select.select_option/index.md)：选择选择（select）实体的特定选项。
- [选择上一个选项](/home-assistant/actions/select.select_previous/index.md)：选择 select 实体的上一个选项。

### sensibo（`sensibo`）

- [假定状态](/home-assistant/actions/sensibo.assume_state/index.md)：告诉 Sensibo 暖通空调（HVAC）设备当前是开启还是关闭状态，而不会向其发送命令。
- [启用 Climate React](/home-assistant/actions/sensibo.enable_climate_react/index.md)：在 Sensibo 空调设备上启用并配置 Climate React。
- [启用 Pure Boost](/home-assistant/actions/sensibo.enable_pure_boost/index.md)：在 Sensibo Pure 空气净化器上启用并配置 Pure Boost。
- [启用定时器](/home-assistant/actions/sensibo.enable_timer/index.md)：启动 Sensibo 定时器，在设定的分钟数后打开或关闭 HVAC 设备。
- [设置完整状态](/home-assistant/actions/sensibo.full_state/index.md)：通过单条命令向 Sensibo 空调设备发送完整状态。
- [获取设备模式能力](/home-assistant/actions/sensibo.get_device_capabilities/index.md)：返回 Sensibo 气候设备在所选 HVAC 模式下支持的设置。

### seventeentrack（`seventeentrack`）

- [添加包裹](/home-assistant/actions/seventeentrack.add_package/index.md)：通过跟踪号将包裹添加到 17Track。
- [归档包裹](/home-assistant/actions/seventeentrack.archive_package/index.md)：按跟踪号在 17Track 中归档包裹。
- [获取包裹](/home-assistant/actions/seventeentrack.get_packages/index.md)：查询 17Track API 以获取最新的包裹数据。

### sharkiq（`sharkiq`）

- [清扫房间](/home-assistant/actions/sharkiq.clean_room/index.md)：清扫用户指定的一个或多个特定房间。

### shell_command（`shell_command`）

- [重新加载](/home-assistant/actions/shell_command.reload/index.md)：从 YAML 配置中重新加载 shell 命令。

### shelly（`shelly`）

- [发送命令](/home-assistant/actions/shelly.command/index.md)：向 Shelly 设备发送命令并返回设备的响应。
- [获取 Shelly KVS 值](/home-assistant/actions/shelly.get_kvs_value/index.md)：从 Shelly 设备的键值存储（Key-Value Storage）中读取一个值。
- [设置卷帘位置和倾斜角度](/home-assistant/actions/shelly.set_cover_position_and_tilt/index.md)：通过单条命令将 Shelly 卷帘移动到目标位置和倾斜角度。
- [设置 Shelly KVS 值](/home-assistant/actions/shelly.set_kvs_value/index.md)：将一个值存储到 Shelly 设备的键值存储（Key-Value Storage）中。

### shopping_list（`shopping_list`）

- [添加购物清单项目](/home-assistant/actions/shopping_list.add_item/index.md)：将一个项目添加到购物清单。
- [清除购物清单中已完成的条目](/home-assistant/actions/shopping_list.clear_completed_items/index.md)：从购物清单中移除已完成的条目。
- [将购物清单中的所有项目标记为已完成](/home-assistant/actions/shopping_list.complete_all/index.md)：将购物清单中的所有项目标记为已完成。
- [完成购物清单项目](/home-assistant/actions/shopping_list.complete_item/index.md)：将购物清单中所有名称匹配的未完成项目标记为已完成。
- [将所有购物清单项标记为未完成](/home-assistant/actions/shopping_list.incomplete_all/index.md)：将购物清单中的所有条目标记为未完成。
- [将购物清单项标记为未完成](/home-assistant/actions/shopping_list.incomplete_item/index.md)：将购物清单中第一个名称匹配的项标记为未完成。
- [移除购物清单项目](/home-assistant/actions/shopping_list.remove_item/index.md)：从购物清单中移除第一个名称匹配的项目。
- [排序购物清单](/home-assistant/actions/shopping_list.sort/index.md)：按名称对购物清单中的所有条目进行排序。

### simplisafe（`simplisafe`）

- [移除 PIN](/home-assistant/actions/simplisafe.remove_pin/index.md)：通过标签或值移除 SimpliSafe PIN。
- [设置 PIN](/home-assistant/actions/simplisafe.set_pin/index.md)：设置或更新 SimpliSafe PIN。
- [设置系统属性](/home-assistant/actions/simplisafe.set_system_properties/index.md)：为 SimpliSafe 系统设置一个或多个属性。

### siren（`siren`）

- [切换警报器](/home-assistant/actions/siren.toggle/index.md)：切换警报器的开或关状态。
- [关闭警报器](/home-assistant/actions/siren.turn_off/index.md)：关闭警报器。
- [打开警报器](/home-assistant/actions/siren.turn_on/index.md)：打开警报器。

### skoda（`skoda`）

- [获取图片 URL](/home-assistant/actions/skoda.get_image_url/index.md)：获取车辆渲染图片的 URL。

### smarttub（`smarttub`）

- [重置提醒](/home-assistant/actions/smarttub.reset_reminder/index.md)：重置按摩浴缸上的维护提醒。
- [更新主过滤设置](/home-assistant/actions/smarttub.set_primary_filtration/index.md)：更新按摩浴缸上的主过滤循环设置。
- [更新二次过滤设置](/home-assistant/actions/smarttub.set_secondary_filtration/index.md)：更新按摩浴缸的二次过滤模式。
- [暂停提醒](/home-assistant/actions/smarttub.snooze_reminder/index.md)：临时抑制按摩浴缸上的维护提醒。

### smlight（`smlight`）

- [播放 RTTTL 音调](/home-assistant/actions/smlight.play_rtttl/index.md)：在 SMLIGHT Ultima 设备的内置蜂鸣器上播放铃声文本传输语言（RTTTL）音调。

### smtp（`smtp`）

- [发送消息](/home-assistant/actions/smtp.send_message/index.md)：发送电子邮件通知。可选择使用 HTML 格式，并包含内嵌图片或附加图片及其他文件。

### snapcast（`snapcast`）

- [恢复](/home-assistant/actions/snapcast.restore/index.md)：恢复之前为一个或多个 Snapcast 扬声器拍摄的快照。
- [设置延迟](/home-assistant/actions/snapcast.set_latency/index.md)：设置 Snapcast 扬声器的延迟。
- [快照](/home-assistant/actions/snapcast.snapshot/index.md)：对一个或多个 Snapcast 扬声器当前正在播放的内容进行快照。

### snooz（`snooz`）

- [渐弱关闭](/home-assistant/actions/snooz.transition_off/index.md)：逐渐降低 Snooz 设备的音量，然后将其关闭。
- [渐开](/home-assistant/actions/snooz.transition_on/index.md)：在设定的时长内逐渐改变 Snooz 设备的音量。

### sofar（`sofar`）

- [设置有功功率限制](/home-assistant/actions/sofar.set_active_power_limit/index.md)：以额定功率的百分比限制逆变器自身的输出。
- [设置电池截止值](/home-assistant/actions/sofar.set_battery_cutoffs/index.md)：设置电池停止放电和充电的电量水平，与 SofarCloud 应用中相同。
- [设置馈网限制](/home-assistant/actions/sofar.set_feed_in_limit/index.md)：限制逆变器向电网输出的功率。
- [设置被动模式功率](/home-assistant/actions/sofar.set_passive_mode_power/index.md)：下发被动模式设定值。
- [设置被动模式超时](/home-assistant/actions/sofar.set_passive_mode_timeout/index.md)：设置被动模式命令的有效时长，以及超时后逆变器执行的操作。

### sonarr（`sonarr`）

- [获取磁盘空间](/home-assistant/actions/sonarr.get_diskspace/index.md)：检索 Sonarr 中配置的所有存储位置的磁盘空间信息。
- [获取剧集](/home-assistant/actions/sonarr.get_episodes/index.md)：检索 Sonarr 库中特定剧集的所有分集。
- [获取队列](/home-assistant/actions/sonarr.get_queue/index.md)：获取当前在 Sonarr 下载队列中的剧集及其进度和详细信息。
- [获取剧集](/home-assistant/actions/sonarr.get_series/index.md)：检索 Sonarr 媒体库中的所有剧集及其详细信息和统计数据。
- [获取即将播出的剧集](/home-assistant/actions/sonarr.get_upcoming/index.md)：从 Sonarr 日历中检索即将播出的剧集。
- [获取缺失剧集](/home-assistant/actions/sonarr.get_wanted/index.md)：获取 Sonarr 正在搜索的缺失剧集。

### songpal（`songpal`）

- [设置声音设置](/home-assistant/actions/songpal.set_sound_setting/index.md)：更改 Sony Songpal 设备上的声音设置。

### sonos（`sonos`）

- [清除定时器](/home-assistant/actions/sonos.clear_sleep_timer/index.md)：清除 Sonos 扬声器上的睡眠定时器。
- [获取队列](/home-assistant/actions/sonos.get_queue/index.md)：返回 Sonos 扬声器队列的内容。
- [播放队列](/home-assistant/actions/sonos.play_queue/index.md)：开始播放 Sonos 队列，可选择从特定位置开始。
- [从队列中移除](/home-assistant/actions/sonos.remove_from_queue/index.md)：从 Sonos 扬声器的队列中移除一个项目。
- [恢复](/home-assistant/actions/sonos.restore/index.md)：恢复之前在一个或多个 Sonos 扬声器上拍摄的快照。
- [设置定时器](/home-assistant/actions/sonos.set_sleep_timer/index.md)：设置一个睡眠定时器，让 Sonos 扬声器音量逐渐淡出。
- [快照](/home-assistant/actions/sonos.snapshot/index.md)：保存一台或多台 Sonos 音箱当前正在播放的内容，以便稍后恢复。
- [更新闹钟](/home-assistant/actions/sonos.update_alarm/index.md)：更新现有 Sonos 闹钟的时间、音量及其他设置。

### soundtouch（`soundtouch`）

- [添加区域跟随者](/home-assistant/actions/soundtouch.add_zone_slave/index.md)：将媒体播放器添加到现有的 Bose SoundTouch 区域。
- [创建区域](/home-assistant/actions/soundtouch.create_zone/index.md)：创建一个 Bose SoundTouch 多房间区域。
- [全屋播放](/home-assistant/actions/soundtouch.play_everywhere/index.md)：在所有 Bose SoundTouch 设备上播放相同的内容。
- [移除区域跟随者](/home-assistant/actions/soundtouch.remove_zone_slave/index.md)：从现有的 Bose SoundTouch 区域中移除媒体播放器。

### sql（`sql`）

- [查询](/home-assistant/actions/sql.query/index.md)：执行只读 SQL 查询并返回结果。

### squeezebox（`squeezebox`）

- [调用方法](/home-assistant/actions/squeezebox.call_method/index.md)：在 Lyrion Music Server 上调用自定义的 Squeezebox JSON-RPC API 命令。
- [调用查询](/home-assistant/actions/squeezebox.call_query/index.md)：调用自定义的 Squeezebox JSON-RPC API 查询，并将结果存储在播放器上。

### starline（`starline`）

- [设置扫描间隔](/home-assistant/actions/starline.set_scan_interval/index.md)：设置 Home Assistant 获取 StarLine 实体（entity）更新的频率。
- [设置 OBD 扫描间隔](/home-assistant/actions/starline.set_scan_obd_interval/index.md)：设置 Home Assistant 获取 StarLine OBD 更新的频率。
- [更新状态](/home-assistant/actions/starline.update_state/index.md)：从 StarLine 服务器获取您的 StarLine 设备的最新状态。

### statistics（`statistics`）

- [重新加载统计传感器](/home-assistant/actions/statistics.reload/index.md)：从 YAML 配置中重新加载统计传感器。

### stookwijzer（`stookwijzer`）

- [获取预报](/home-assistant/actions/stookwijzer.get_forecast/index.md)：从 Stookwijzer 获取建议预报。

### streamlabswater（`streamlabswater`）

- [设置离家模式](/home-assistant/actions/streamlabswater.set_away_mode/index.md)：为 StreamLabs Water Monitor 设置在家或离家模式。

### surepetcare（`surepetcare`）

- [设置锁定状态](/home-assistant/actions/surepetcare.set_lock_state/index.md)：更改 Sure Petcare 宠物门的锁定状态。
- [设置宠物位置](/home-assistant/actions/surepetcare.set_pet_location/index.md)：手动将宠物的位置设置为室内或室外。

### swiss_public_transport（`swiss_public_transport`）

- [获取连接](/home-assistant/actions/swiss_public_transport.fetch_connections/index.md)：从瑞士公共交通获取即将到来的连接列表。
- [获取发车信息](/home-assistant/actions/swiss_public_transport.fetch_departures/index.md)：从瑞士公共交通站点信息板获取即将发车的列表。

### switch（`switch`）

- [切换开关](/home-assistant/actions/switch.toggle/index.md)：将开关在开和关之间切换。
- [关闭开关](/home-assistant/actions/switch.turn_off/index.md)：关闭一个开关。
- [打开开关](/home-assistant/actions/switch.turn_on/index.md)：打开一个开关。

### switchbot（`switchbot`）

- [添加密码](/home-assistant/actions/switchbot.add_password/index.md)：为 SwitchBot Keypad Vision 设备添加密码。
- [获取键盘信息](/home-assistant/actions/switchbot.get_keypad_info/index.md)：从 SwitchBot Keypad Vision 设备检索设置、固件和硬件版本以及凭据数量。

### switchbot_cloud（`switchbot_cloud`）

- [上传 AI Art Frame 图像](/home-assistant/actions/switchbot_cloud.upload_art_frame_image/index.md)：从网址上传图像到一个或多个 SwitchBot AI Art Frame 设备。

### switcher_kis（`switcher_kis`）

- [设置自动关闭](/home-assistant/actions/switcher_kis.set_auto_off/index.md)：设置 Switcher 电力设备的自动关闭时间。
- [定时开启](/home-assistant/actions/switcher_kis.turn_on_with_timer/index.md)：在设定的分钟数内开启 Switcher 电源设备。

### system_bridge（`system_bridge`）

- [关闭消息](/home-assistant/actions/system_bridge.dismiss_message/index.md)：关闭发送到 System Bridge 计算机的通知。
- [按 ID 获取进程](/home-assistant/actions/system_bridge.get_process_by_id/index.md)：按进程 ID 从 System Bridge 服务器获取正在运行的进程。
- [按名称获取进程](/home-assistant/actions/system_bridge.get_processes_by_name/index.md)：从 System Bridge 服务器获取名称匹配的运行进程。
- [打开路径](/home-assistant/actions/system_bridge.open_path/index.md)：使用默认应用程序打开 System Bridge 服务器上的文件。
- [打开 URL](/home-assistant/actions/system_bridge.open_url/index.md)：使用默认应用程序在 System Bridge 服务器上打开 URL。
- [电源命令](/home-assistant/actions/system_bridge.power_command/index.md)：向 System Bridge 服务器发送电源命令。
- [发送键盘按键](/home-assistant/actions/system_bridge.send_keypress/index.md)：向 System Bridge 服务器发送键盘按键。
- [发送消息](/home-assistant/actions/system_bridge.send_message/index.md)：向运行 System Bridge 的计算机发送通知。
- [发送键盘文本](/home-assistant/actions/system_bridge.send_text/index.md)：发送文本，让 System Bridge 服务器进行输入。

### system_log（`system_log`）

- [清除系统日志](/home-assistant/actions/system_log.clear/index.md)：清除 Home Assistant 系统日志中所有已存储的条目。
- [写入系统日志](/home-assistant/actions/system_log.write/index.md)：向 Home Assistant 系统日志写入自定义条目。

### tado（`tado`）

- [添加抄表读数](/home-assistant/actions/tado.add_meter_reading/index.md)：向 Tado Energy IQ 添加抄表读数。
- [设置气候温度偏移](/home-assistant/actions/tado.set_climate_temperature_offset/index.md)：设置 Tado 气候实体的温度偏移。
- [设置气候定时器](/home-assistant/actions/tado.set_climate_timer/index.md)：在设定的时间内开启 Tado 气候实体。
- [设置热水器定时器](/home-assistant/actions/tado.set_water_heater_timer/index.md)：将 Tado 热水器开启一段设定的时间。

### tankerkoenig（`tankerkoenig`）

- [获取营业时间](/home-assistant/actions/tankerkoenig.get_opening_times/index.md)：获取加油站的营业时间及其临时变更。

### telegram_bot（`telegram_bot`）

- [应答回调查询](/home-assistant/actions/telegram_bot.answer_callback_query/index.md)：应答在 Telegram 内联键盘上按下按钮的操作。
- [删除消息](/home-assistant/actions/telegram_bot.delete_message/index.md)：删除 Telegram 机器人此前发送的一条消息。
- [下载文件](/home-assistant/actions/telegram_bot.download_file/index.md)：将由 Telegram 机器人接收的文件下载到本地存储。
- [编辑说明文字](/home-assistant/actions/telegram_bot.edit_caption/index.md)：编辑 Telegram 机器人先前发送的媒体消息的说明文字。
- [编辑消息](/home-assistant/actions/telegram_bot.edit_message/index.md)：编辑 Telegram 机器人之前发送的消息的文本。
- [编辑消息媒体](/home-assistant/actions/telegram_bot.edit_message_media/index.md)：替换 Telegram 机器人之前发送的消息中的媒体。
- [编辑回复标记](/home-assistant/actions/telegram_bot.edit_replymarkup/index.md)：编辑 Telegram 机器人先前发送的消息的内联键盘。
- [退出聊天](/home-assistant/actions/telegram_bot.leave_chat/index.md)：将 Telegram 机器人从聊天中移除。
- [发送动画](/home-assistant/actions/telegram_bot.send_animation/index.md)：通过 Telegram 机器人向一个或多个聊天发送动画。
- [发送聊天状态](/home-assistant/actions/telegram_bot.send_chat_action/index.md)：在 Telegram 聊天中显示诸如“正在输入”之类的状态。
- [发送文档](/home-assistant/actions/telegram_bot.send_document/index.md)：通过 Telegram 机器人向一个或多个聊天发送文档。
- [发送位置](/home-assistant/actions/telegram_bot.send_location/index.md)：通过 Telegram 机器人向一个或多个聊天发送位置。
- [发送媒体组](/home-assistant/actions/telegram_bot.send_media_group/index.md)：将一组照片、视频、文档或音频文件作为一个相册发送。
- [发送消息](/home-assistant/actions/telegram_bot.send_message/index.md)：通过 Telegram 机器人向一个或多个聊天发送文本消息。
- [发送消息草稿](/home-assistant/actions/telegram_bot.send_message_draft/index.md)：在 Telegram 聊天中显示一条临时草稿消息。
- [发送照片](/home-assistant/actions/telegram_bot.send_photo/index.md)：通过 Telegram 机器人向一个或多个聊天发送照片。
- [发送投票](/home-assistant/actions/telegram_bot.send_poll/index.md)：通过 Telegram 机器人向一个或多个聊天发送投票。
- [发送贴纸](/home-assistant/actions/telegram_bot.send_sticker/index.md)：通过 Telegram 机器人向一个或多个聊天发送贴纸。
- [发送视频](/home-assistant/actions/telegram_bot.send_video/index.md)：通过 Telegram 机器人向一个或多个聊天发送视频。
- [发送语音](/home-assistant/actions/telegram_bot.send_voice/index.md)：通过 Telegram 机器人向一个或多个聊天发送语音消息。
- [设置消息回应](/home-assistant/actions/telegram_bot.set_message_reaction/index.md)：为 Telegram 机器人设置对某条消息的表情回应。

### template（`template`）

- [重新加载模板实体](/home-assistant/actions/template.reload/index.md)：从 YAML 配置中重新加载模板实体。

### tesla_fleet（`tesla_fleet`）

- [导航到坐标](/home-assistant/actions/tesla_fleet.navigate_to_coordinates/index.md)：将车辆的导航设置为指定的纬度和经度。
- [导航到目的地](/home-assistant/actions/tesla_fleet.navigate_to_destination/index.md)：将车辆的导航设置为一个地址、地点名称或地图链接。
- [导航至途经点](/home-assistant/actions/tesla_fleet.navigate_to_waypoints/index.md)：使用 Google Place ID 向您的 Tesla 车辆发送有序行程。

### teslemetry（`teslemetry`）

- [添加充电计划](/home-assistant/actions/teslemetry.add_charge_schedule/index.md)：为车辆添加或修改充电计划。
- [添加预热计划](/home-assistant/actions/teslemetry.add_precondition_schedule/index.md)：为车辆添加或修改预热计划。
- [调度电池功率](/home-assistant/actions/teslemetry.dispatch_battery_power/index.md)：以设定的功率在设定的时间内对 Powerwall 进行充电或放电。
- [导航到坐标](/home-assistant/actions/teslemetry.navigation_gps_request/index.md)：将车辆的导航设置为指定的纬度和经度。
- [移除充电计划](/home-assistant/actions/teslemetry.remove_charge_schedule/index.md)：从车辆中移除充电计划。
- [移除预热计划](/home-assistant/actions/teslemetry.remove_precondition_schedule/index.md)：从车辆中移除一个预热计划。
- [恢复电池运行](/home-assistant/actions/teslemetry.resume_battery_operation/index.md)：提前结束电池电力调度，并让 Powerwall 恢复正常运行。
- [设置预约充电](/home-assistant/actions/teslemetry.set_scheduled_charging/index.md)：设置车辆应开始充电的时间。
- [设置预约出发](/home-assistant/actions/teslemetry.set_scheduled_departure/index.md)：设置出发时间，以便车辆安排充电和预热。
- [设置速度限制](/home-assistant/actions/teslemetry.speed_limit/index.md)：开启或关闭车辆的速度限制。
- [分时设置](/home-assistant/actions/teslemetry.time_of_use/index.md)：更新 Tesla 能源站点的分时设置。
- [设置代客泊车模式](/home-assistant/actions/teslemetry.valet_mode/index.md)：为车辆开启或关闭代客泊车模式。

### text（`text`）

- [设置文本值](/home-assistant/actions/text.set_value/index.md)：设置文本实体（entity）的值。

### tibber（`tibber`）

- [获取电价](/home-assistant/actions/tibber.get_prices/index.md)：获取指定日期范围内的 Tibber 每小时电价。

### time（`time`）

- [设置时间](/home-assistant/actions/time.set_value/index.md)：设置时间实体的值。

### timer（`timer`）

- [取消计时器](/home-assistant/actions/timer.cancel/index.md)：取消正在运行或已暂停的计时器，且不触发完成事件。
- [更改计时器](/home-assistant/actions/timer.change/index.md)：在正在运行的计时器上增加或减少时间。
- [完成计时器](/home-assistant/actions/timer.finish/index.md)：提前结束正在运行或已暂停的计时器。
- [暂停计时器](/home-assistant/actions/timer.pause/index.md)：暂停正在运行的计时器，并保留剩余时间。
- [重新加载计时器](/home-assistant/actions/timer.reload/index.md)：从 YAML 配置中重新加载计时器。
- [启动计时器](/home-assistant/actions/timer.start/index.md)：启动一个计时器，或以新的时长重新启动它。

### timer_list（`timer_list`）

- [添加时间](/home-assistant/actions/timer_list.add_time/index.md)：为活动或已暂停的计时器添加时间。
- [取消计时器](/home-assistant/actions/timer_list.cancel_timer/index.md)：取消一个计时器，但不将其结束。
- [创建计时器](/home-assistant/actions/timer_list.create_timer/index.md)：创建一个计时器并立即启动。
- [完成计时器](/home-assistant/actions/timer_list.finish_timer/index.md)：提前结束一个计时器。
- [获取定时器](/home-assistant/actions/timer_list.get_timers/index.md)：返回列表中的定时器，可按状态筛选。
- [暂停计时器](/home-assistant/actions/timer_list.pause_timer/index.md)：暂停一个正在运行的计时器。
- [移除计时器](/home-assistant/actions/timer_list.remove_timer/index.md)：从列表中移除一个计时器。
- [减少时间](/home-assistant/actions/timer_list.subtract_time/index.md)：从处于活动或暂停状态的计时器中减去时间。
- [恢复计时器](/home-assistant/actions/timer_list.unpause_timer/index.md)：恢复已暂停的计时器。

### todo（`todo`）

- [添加待办列表项](/home-assistant/actions/todo.add_item/index.md)：向待办列表添加一个新项目。
- [获取待办列表项](/home-assistant/actions/todo.get_items/index.md)：获取待办列表中的项目。
- [移除已完成的待办事项](/home-assistant/actions/todo.remove_completed_items/index.md)：从待办列表中移除所有已完成的条目。
- [移除待办列表项](/home-assistant/actions/todo.remove_item/index.md)：从待办列表中移除一个项目。
- [更新待办事项列表项](/home-assistant/actions/todo.update_item/index.md)：更新待办事项列表上的现有项。

### todoist（`todoist`）

- [创建任务](/home-assistant/actions/todoist.new_task/index.md)：创建一个新的 Todoist 任务并将其添加到项目中。

### tomorrowio（`tomorrowio`）

- [获取分钟级预报](/home-assistant/actions/tomorrowio.get_minute_forecast/index.md)：获取某个位置的分钟级预报（临近预报），间隔为该位置配置的时长。数据来自最近一次计划更新，因此此动作不会使用任何 API 请求。降水量是每个间隔内的预期降水量，使用天气实体的降水量单位。

### totalconnect（`totalconnect`）

- [离家即时布防](/home-assistant/actions/totalconnect.arm_away_instant/index.md)：以离家模式布防报警面板，且无进入延时。
- [在家即时布防](/home-assistant/actions/totalconnect.arm_home_instant/index.md)：以在家模式布防报警面板，且无进入延迟。

### tplink（`tplink`）

- [随机效果](/home-assistant/actions/tplink.random_effect/index.md)：在 TP-Link 灯带上设置随机灯光效果。
- [序列效果](/home-assistant/actions/tplink.sequence_effect/index.md)：在 TP-Link 灯带上设置序列灯光效果。

### tplink_omada（`tplink_omada`）

- [重新连接无线客户端](/home-assistant/actions/tplink_omada.reconnect_client/index.md)：强制无线客户端重新连接到 Omada 网络。
- [设置客户端名称](/home-assistant/actions/tplink_omada.set_client_name/index.md)：在 Omada 控制器上设置网络客户端的名称。

### transmission（`transmission`）

- [添加种子](/home-assistant/actions/transmission.add_torrent/index.md)：在 Transmission 中添加一个要下载的新种子。
- [获取种子](/home-assistant/actions/transmission.get_torrents/index.md)：返回 Transmission 中当前的种子。
- [移除种子](/home-assistant/actions/transmission.remove_torrent/index.md)：从 Transmission 中移除一个种子。
- [开始下载种子](/home-assistant/actions/transmission.start_torrent/index.md)：在 Transmission 中开始下载种子。
- [停止种子](/home-assistant/actions/transmission.stop_torrent/index.md)：停止 Transmission 中的种子。

### trend（`trend`）

- [重新加载趋势传感器](/home-assistant/actions/trend.reload/index.md)：从 YAML 配置中重新加载趋势传感器。

### tts（`tts`）

- [清除 TTS 缓存](/home-assistant/actions/tts.clear_cache/index.md)：移除缓存的文本转语音（text-to-speech）文件并清空内存。
- [播放 TTS 消息](/home-assistant/actions/tts.say/index.md)：使用旧版文本转语音平台在媒体播放器上播放一条消息。
- [语音播报](/home-assistant/actions/tts.speak/index.md)：使用文本转语音在媒体播放器上播报消息。

### tuya（`tuya`）

- [获取喂食器喂食计划数据](/home-assistant/actions/tuya.get_feeder_meal_plan/index.md)：从 Tuya 宠物喂食器中检索喂食计划。
- [设置喂食器喂食计划数据](/home-assistant/actions/tuya.set_feeder_meal_plan/index.md)：设置涂鸦（Tuya）宠物喂食器上的喂食计划。

### unifi（`unifi`）

- [重新连接无线客户端](/home-assistant/actions/unifi.reconnect_client/index.md)：尝试让无线客户端重新连接到 UniFi 网络。
- [从 UniFi Network 中移除客户端](/home-assistant/actions/unifi.remove_clients/index.md)：清理 UniFi Network 应用程序中短暂存在的客户端。

### unifi_access（`unifi_access`）

- [设置门锁规则](/home-assistant/actions/unifi_access.set_lock_rule/index.md)：为 UniFi Access 门禁应用临时门锁规则。

### unifiprotect（`unifiprotect`）

- [添加门铃文本](/home-assistant/actions/unifiprotect.add_doorbell_text/index.md)：添加一条可显示在 UniFi Protect 门铃上的自定义消息。
- [获取用户钥匙串信息](/home-assistant/actions/unifiprotect.get_user_keyring_info/index.md)：返回 UniFi Protect 用户及其 NFC 和指纹密钥信息。
- [PTZ 转到预置位](/home-assistant/actions/unifiprotect.ptz_goto_preset/index.md)：将 UniFi Protect PTZ 摄像头移动到已保存的预置位。
- [移除门铃文本](/home-assistant/actions/unifiprotect.remove_doorbell_text/index.md)：从 UniFi Protect 门铃中移除自定义消息。
- [移除隐私区域](/home-assistant/actions/unifiprotect.remove_privacy_zone/index.md)：从 UniFi Protect 摄像头中移除一个隐私区域。
- [设置门铃与门铃的配对](/home-assistant/actions/unifiprotect.set_chime_paired_doorbells/index.md)：将一个或多个门铃与 UniFi Protect 智能门铃配对。
- [触发警报 webhook](/home-assistant/actions/unifiprotect.trigger_alarm_webhook/index.md)：触发一个 UniFi Protect 警报管理器（Alarm Manager）的 webhook 触发器。

### universal（`universal`）

- [重新加载](/home-assistant/actions/universal.reload/index.md)：从 YAML 配置中重新加载通用媒体播放器。

### upb（`upb`）

- [灯光闪烁](/home-assistant/actions/upb.light_blink/index.md)：让 UPB 灯光以设定的频率闪烁。
- [开始灯光渐变](/home-assistant/actions/upb.light_fade_start/index.md)：开始将 UPB 灯光向上或向下渐变至目标亮度。
- [停止灯光渐变](/home-assistant/actions/upb.light_fade_stop/index.md)：停止 UPB 灯光上正在运行的渐变或过渡。
- [闪烁链接](/home-assistant/actions/upb.link_blink/index.md)：让 UPB 场景以设定的频率闪烁。
- [停用链接](/home-assistant/actions/upb.link_deactivate/index.md)：停用 UPB 场景。
- [开始链路渐变](/home-assistant/actions/upb.link_fade_start/index.md)：开始将 UPB 场景向上或向下渐变至目标亮度。
- [停止链接淡入淡出](/home-assistant/actions/upb.link_fade_stop/index.md)：停止 UPB 场景上正在运行的淡入淡出或过渡。
- [跳转到链接](/home-assistant/actions/upb.link_goto/index.md)：将 UPB 场景设置为指定亮度。

### update（`update`）

- [清除跳过的更新](/home-assistant/actions/update.clear_skipped/index.md)：从更新中移除跳过版本的标记。
- [安装更新](/home-assistant/actions/update.install/index.md)：为设备或服务安装更新。
- [跳过更新](/home-assistant/actions/update.skip/index.md)：将当前可用的更新标记为已跳过。

### utility_meter（`utility_meter`）

- [校准](/home-assistant/actions/utility_meter.calibrate/index.md)：将公用事业仪表传感器设置为特定值。
- [重置](/home-assistant/actions/utility_meter.reset/index.md)：将公用事业仪表的所有计数器重置为零。

### vacuum（`vacuum`）

- [用吸尘器清扫区域](/home-assistant/actions/vacuum.clean_area/index.md)：使用吸尘器分区清扫指定的已映射区域。
- [使用吸尘器进行定点清扫](/home-assistant/actions/vacuum.clean_spot/index.md)：在吸尘器所在位置执行定点清扫。
- [寻找吸尘器](/home-assistant/actions/vacuum.locate/index.md)：播放声音或闪烁灯光，帮助您找到吸尘器。
- [暂停吸尘器](/home-assistant/actions/vacuum.pause/index.md)：暂停吸尘器上当前的清扫任务。
- [让吸尘器返回充电座](/home-assistant/actions/vacuum.return_to_base/index.md)：将吸尘器送回充电座。
- [向吸尘器发送命令](/home-assistant/actions/vacuum.send_command/index.md)：发送平台特定的命令。
- [设置吸尘器风速](/home-assistant/actions/vacuum.set_fan_speed/index.md)：设置清扫时的风速/吸力级别。
- [启动吸尘器](/home-assistant/actions/vacuum.start/index.md)：在吸尘器上启动或恢复清洁任务。
- [停止吸尘器](/home-assistant/actions/vacuum.stop/index.md)：停止吸尘器当前的活动。

### vallox（`vallox`）

- [在指定时长内激活配置文件](/home-assistant/actions/vallox.set_profile/index.md)：在 Vallox 设备上激活通风配置文件，可选择设置持续时长。
- [设置离家模式风扇转速](/home-assistant/actions/vallox.set_profile_fan_speed_away/index.md)：设置 Vallox 新风设备的离家（Away）模式风扇转速。
- [设置 Boost 档位风扇转速](/home-assistant/actions/vallox.set_profile_fan_speed_boost/index.md)：设置 Vallox 新风设备上 Boost 档位的风扇转速。
- [设置居家模式风扇转速](/home-assistant/actions/vallox.set_profile_fan_speed_home/index.md)：设置 Vallox 新风设备上居家（Home）模式的风扇转速。

### valve（`valve`）

- [关闭阀门](/home-assistant/actions/valve.close_valve/index.md)：关闭一个阀门。
- [打开阀门](/home-assistant/actions/valve.open_valve/index.md)：打开一个阀门。
- [设置阀门位置](/home-assistant/actions/valve.set_valve_position/index.md)：将阀门移动到指定位置。
- [停止阀门](/home-assistant/actions/valve.stop_valve/index.md)：停止正在移动的阀门。
- [切换阀门](/home-assistant/actions/valve.toggle/index.md)：切换阀门的打开或关闭状态。

### velbus（`velbus`）

- [清除缓存](/home-assistant/actions/velbus.clear_cache/index.md)：清除 Velbus 缓存并开始新的扫描。
- [扫描](/home-assistant/actions/velbus.scan/index.md)：扫描总线上的 Velbus 模块。
- [设置备忘录文本](/home-assistant/actions/velbus.set_memo_text/index.md)：在 Velbus 模块的显示屏上显示备忘录文本。
- [同步时钟](/home-assistant/actions/velbus.sync_clock/index.md)：将 Velbus 模块的时钟同步到 Home Assistant 的时钟。

### verisure（`verisure`）

- [拍摄 SmartCam 图像](/home-assistant/actions/verisure.capture_smartcam/index.md)：从 Verisure SmartCam 拍摄一张新图像。
- [禁用自动上锁](/home-assistant/actions/verisure.disable_autolock/index.md)：禁用 Verisure Lockguard 智能锁的自动上锁功能。
- [启用自动上锁](/home-assistant/actions/verisure.enable_autolock/index.md)：在 Verisure Lockguard 智能锁上启用自动上锁。

### vesync（`vesync`）

- [更新设备](/home-assistant/actions/vesync.update_devices/index.md)：轮询 VeSync 服务器以查找并添加任何新设备。

### vicare（`vicare`）

- [获取生活热水循环计划](/home-assistant/actions/vicare.get_circulation_schedule/index.md)：获取生活热水循环泵的计划。
- [设置生活热水循环计划](/home-assistant/actions/vicare.set_circulation_schedule/index.md)：设置生活热水循环泵的计划。
- [设置 ViCare 模式](/home-assistant/actions/vicare.set_vicare_mode/index.md)：按照 Viessmann 的定义设置气候设备的模式。

### vizio（`vizio`）

- [发送文本](/home-assistant/actions/vizio.send_text/index.md)：在 VIZIO SmartCast 设备上当前获得焦点的屏幕字段中输入文本。
- [更新设置](/home-assistant/actions/vizio.update_setting/index.md)：更新 VIZIO SmartCast 设备上某个设置的值。

### volvo（`volvo`）

- [获取图片 URL](/home-assistant/actions/volvo.get_image_url/index.md)：获取一个或多个车辆专属图片的 URL。

### wake_on_lan（`wake_on_lan`）

- [发送魔术封包](/home-assistant/actions/wake_on_lan.send_magic_packet/index.md)：发送魔术封包，以唤醒支持 Wake-on-LAN 功能的设备。

### water_heater（`water_heater`）

- [设置热水器离家模式](/home-assistant/actions/water_heater.set_away_mode/index.md)：打开或关闭热水器的离家模式。
- [设置热水器运行模式](/home-assistant/actions/water_heater.set_operation_mode/index.md)：设置热水器的运行模式。
- [设置热水器目标温度](/home-assistant/actions/water_heater.set_temperature/index.md)：设置热水器的目标温度。
- [关闭热水器](/home-assistant/actions/water_heater.turn_off/index.md)：关闭热水器。
- [打开热水器](/home-assistant/actions/water_heater.turn_on/index.md)：打开热水器。

### watts（`watts`）

- [激活定时器模式](/home-assistant/actions/watts.activate_timer_mode/index.md)：将温控器设置为定时器模式，并指定目标温度和持续时间。

### waze_travel_time（`waze_travel_time`）

- [获取行程时间](/home-assistant/actions/waze_travel_time.get_travel_times/index.md)：获取两个地点之间的路线备选方案和行程时间。

### weather（`weather`）

- [获取天气预报](/home-assistant/actions/weather.get_forecasts/index.md)：从一个或多个天气实体中检索预报。

### webdav（`webdav`）

- [上传文件](/home-assistant/actions/webdav.upload/index.md)：将一个或多个文件上传到 WebDAV 服务器。

### webostv（`webostv`）

- [按钮](/home-assistant/actions/webostv.button/index.md)：模拟按下 LG webOS 电视遥控器上的按钮。
- [命令](/home-assistant/actions/webostv.command/index.md)：向 LG webOS 电视发送通用命令。
- [选择声音输出](/home-assistant/actions/webostv.select_sound_output/index.md)：更改 LG webOS 电视的当前声音输出。

### wemo（`wemo`）

- [重置滤芯寿命](/home-assistant/actions/wemo.reset_filter_life/index.md)：将 WeMo 加湿器的滤芯寿命重置为 100%。
- [设置湿度](/home-assistant/actions/wemo.set_humidity/index.md)：设置 WeMo 加湿器的目标湿度。

### wilight（`wilight`）

- [设置暂停时间](/home-assistant/actions/wilight.set_pause_time/index.md)：设置 WiLight 灌溉浇水的暂停时长。
- [设置触发器](/home-assistant/actions/wilight.set_trigger/index.md)：设置 WiLight 灌溉触发器计划。
- [设置浇水时间](/home-assistant/actions/wilight.set_watering_time/index.md)：设置 WiLight 浇水开关保持开启的时长。

### wmspro（`wmspro`）

- [设置窗帘位置和倾斜角度](/home-assistant/actions/wmspro.set_cover_position_and_tilt/index.md)：同时移动窗帘和倾斜角度至目标位置，避免单个动作被取消。

### workday（`workday`）

- [检查日期](/home-assistant/actions/workday.check_date/index.md)：检查给定日期是否为工作日。

### xiaomi_aqara（`xiaomi_aqara`）

- [添加设备](/home-assistant/actions/xiaomi_aqara.add_device/index.md)：打开 Xiaomi Aqara 网关以配对新设备。
- [播放铃声](/home-assistant/actions/xiaomi_aqara.play_ringtone/index.md)：在小米 Aqara 网关上播放指定的铃声。
- [移除设备](/home-assistant/actions/xiaomi_aqara.remove_device/index.md)：从 Xiaomi Aqara 网关中移除已配对的设备。
- [停止铃声](/home-assistant/actions/xiaomi_aqara.stop_ringtone/index.md)：停止正在小米 Aqara 网关上播放的铃声。

### xiaomi_miio（`xiaomi_miio`）

- [风扇重置滤芯](/home-assistant/actions/xiaomi_miio.fan_reset_filter/index.md)：重置小米空气净化器的滤芯寿命和使用时长。
- [风扇设置额外功能](/home-assistant/actions/xiaomi_miio.fan_set_extra_features/index.md)：设置一个存储寄存器，以解锁米家应用中的额外功能。
- [小米家居：关闭护眼模式](/home-assistant/actions/xiaomi_miio.light_eyecare_mode_off/index.md)：关闭小米飞利浦智睿护眼台灯二代（Eyecare Smart Lamp 2）的护眼模式。
- [开启护眼模式](/home-assistant/actions/xiaomi_miio.light_eyecare_mode_on/index.md)：开启小米飞利浦护眼智能台灯 2 的护眼模式。
- [关闭夜灯模式](/home-assistant/actions/xiaomi_miio.light_night_light_mode_off/index.md)：关闭小米飞利浦智睿护眼台灯二代（Xiaomi Philips Eyecare Smart Lamp 2）的夜灯模式。
- [开启夜灯模式](/home-assistant/actions/xiaomi_miio.light_night_light_mode_on/index.md)：开启小米飞利浦智睿护眼台灯二代（Xiaomi Philips Eyecare Smart Lamp 2）的夜灯模式。
- [关闭灯光提醒](/home-assistant/actions/xiaomi_miio.light_reminder_off/index.md)：禁用小米飞利浦智睿护眼台灯二代的眼部疲劳提醒。
- [打开护眼提醒](/home-assistant/actions/xiaomi_miio.light_reminder_on/index.md)：启用小米飞利浦 Eyecare 智能台灯 2 的用眼疲劳提醒。
- [灯具设置延迟关闭](/home-assistant/actions/xiaomi_miio.light_set_delayed_turn_off/index.md)：安排小米飞利浦灯具在延迟一段时间后关闭。
- [灯光设置场景](/home-assistant/actions/xiaomi_miio.light_set_scene/index.md)：在小米飞利浦灯具上设置固定场景。
- [遥控学习命令](/home-assistant/actions/xiaomi_miio.remote_learn_command/index.md)：使用小米红外遥控器学习红外命令。
- [遥控器关闭 LED](/home-assistant/actions/xiaomi_miio.remote_set_led_off/index.md)：关闭小米红外遥控器的蓝色 LED。
- [遥控器打开 LED](/home-assistant/actions/xiaomi_miio.remote_set_led_on/index.md)：打开小米红外遥控器的蓝色 LED。
- [开关设置电源模式](/home-assistant/actions/xiaomi_miio.switch_set_power_mode/index.md)：设置小米插线板的电源模式。
- [开关设置电价](/home-assistant/actions/xiaomi_miio.switch_set_power_price/index.md)：设置存储在小米插线板上的电价。
- [开关设置 Wi-Fi LED 关闭](/home-assistant/actions/xiaomi_miio.switch_set_wifi_led_off/index.md)：关闭小米智能插座或插线板的 Wi-Fi LED。
- [开关打开 Wi-Fi LED](/home-assistant/actions/xiaomi_miio.switch_set_wifi_led_on/index.md)：打开小米智能插座或插线板的 Wi-Fi LED。
- [扫地机清扫分区](/home-assistant/actions/xiaomi_miio.vacuum_clean_segment/index.md)：让小米扫地机器人清扫一个或多个分区或房间。
- [吸尘器区域清扫](/home-assistant/actions/xiaomi_miio.vacuum_clean_zone/index.md)：启动小米扫地机器人清扫一个或多个矩形区域。
- [扫地机器人前往指定位置](/home-assistant/actions/xiaomi_miio.vacuum_goto/index.md)：将小米扫地机器人发送到其地图上的指定坐标。
- [吸尘器遥控移动](/home-assistant/actions/xiaomi_miio.vacuum_remote_control_move/index.md)：在小米扫地机器人处于遥控模式时对其进行操控。
- [吸尘器遥控单步移动](/home-assistant/actions/xiaomi_miio.vacuum_remote_control_move_step/index.md)：让小米扫地机器人执行一次遥控移动。
- [吸尘器遥控启动](/home-assistant/actions/xiaomi_miio.vacuum_remote_control_start/index.md)：让小米扫地机器人进入遥控模式。
- [吸尘器遥控停止](/home-assistant/actions/xiaomi_miio.vacuum_remote_control_stop/index.md)：让小米扫地机器人退出遥控模式。

### yamaha（`yamaha`）

- [启用输出](/home-assistant/actions/yamaha.enable_output/index.md)：启用或禁用 Yamaha 功放上的输出端口。
- [菜单光标](/home-assistant/actions/yamaha.menu_cursor/index.md)：控制 Yamaha 功放的屏幕菜单光标。
- [选择场景](/home-assistant/actions/yamaha.select_scene/index.md)：在 Yamaha 功放上选择一个场景。

### yardian（`yardian`）

- [启动区域](/home-assistant/actions/yardian.start_irrigation/index.md)：在设定的分钟数内启动某个区域的灌溉。

### yeelight（`yeelight`）

- [设置自动延时关闭场景](/home-assistant/actions/yeelight.set_auto_delay_off_scene/index.md)：以设定的亮度打开 Yeelight 灯，并安排其在延时后关闭。
- [设置色彩流动场景](/home-assistant/actions/yeelight.set_color_flow_scene/index.md)：使用场景 API 调用在 Yeelight 灯上启动色彩流动。
- [设置颜色场景](/home-assistant/actions/yeelight.set_color_scene/index.md)：将 Yeelight 灯设置为特定的 RGB 颜色和亮度。
- [设置色温场景](/home-assistant/actions/yeelight.set_color_temp_scene/index.md)：将 Yeelight 灯设置为特定的色温和亮度。
- [设置 HSV 场景](/home-assistant/actions/yeelight.set_hsv_scene/index.md)：将 Yeelight 灯设置为特定的色相、饱和度和亮度。
- [设置模式](/home-assistant/actions/yeelight.set_mode/index.md)：设置 Yeelight 灯的工作模式。
- [设置音乐模式](/home-assistant/actions/yeelight.set_music_mode/index.md)：启用或禁用 Yeelight 灯的音乐模式。
- [开始流](/home-assistant/actions/yeelight.start_flow/index.md)：使用一组过渡列表在 Yeelight 灯上启动颜色流。

### yolink（`yolink`）

- [在 SpeakerHub 上播放](/home-assistant/actions/yolink.play_on_speaker_hub/index.md)：将文本转换为语音，并在 YoLink SpeakerHub 上播放。

### zha（`zha`）

- [清除锁用户](/home-assistant/actions/zha.clear_lock_user_code/index.md)：从 Zigbee 锁的某个槽位中移除用户码。
- [禁用门锁用户](/home-assistant/actions/zha.disable_lock_user_code/index.md)：禁用 Zigbee 门锁上某个槽位中的用户码。
- [启用门锁用户](/home-assistant/actions/zha.enable_lock_user_code/index.md)：启用 Zigbee 门锁上某个槽位中的用户码。
- [发送 Zigbee 集群命令](/home-assistant/actions/zha.issue_zigbee_cluster_command/index.md)：向设备上的 Zigbee 集群发送命令。
- [发送 Zigbee 组命令](/home-assistant/actions/zha.issue_zigbee_group_command/index.md)：向一组设备上的 Zigbee 簇发送命令。
- [允许入网](/home-assistant/actions/zha.permit/index.md)：打开 ZHA Zigbee 网络，以便新设备加入。
- [移除](/home-assistant/actions/zha.remove/index.md)：从 ZHA Zigbee 网络中移除一个节点。
- [设置门锁用户代码](/home-assistant/actions/zha.set_lock_user_code/index.md)：将用户代码存储到 Zigbee 门锁的一个槽位中。
- [设置 Zigbee 集群属性](/home-assistant/actions/zha.set_zigbee_cluster_attribute/index.md)：向设备上的 Zigbee 集群属性写入一个值。
- [警报设备鸣叫](/home-assistant/actions/zha.warning_device_squawk/index.md)：在 Zigbee 警报设备上发出一声短促的声音和闪光脉冲。
- [警告设备开始警报](/home-assistant/actions/zha.warning_device_warn/index.md)：在 Zigbee 警告设备上启动警笛和频闪警报。

### zone（`zone`）

- [重新加载地理位置区域](/home-assistant/actions/zone.reload/index.md)：从 YAML 配置中重新加载地理位置区域。

### zoneminder（`zoneminder`）

- [设置运行状态](/home-assistant/actions/zoneminder.set_run_state/index.md)：更改 ZoneMinder 实例的当前运行状态。

### zonneplan（`zonneplan`）

- [获取电价](/home-assistant/actions/zonneplan.get_electricity_prices/index.md)：返回 Zonneplan 账户的电价，按小时或按一刻钟。

### zwave_js（`zwave_js`）

- [批量设置部分配置参数](/home-assistant/actions/zwave_js.bulk_set_partial_config_parameters/index.md)：一次性在 Z-Wave 设备上设置多个部分配置参数。
- [清除锁用户代码](/home-assistant/actions/zwave_js.clear_lock_usercode/index.md)：清除 Z-Wave 锁上某个代码槽位中的用户代码。
- [删除所有凭证](/home-assistant/actions/zwave_js.delete_all_credentials/index.md)：删除 Z-Wave 门锁上属于单个用户的所有凭证。
- [删除所有用户](/home-assistant/actions/zwave_js.delete_all_users/index.md)：从 Z-Wave 门锁中删除所有门禁控制用户及其凭证。
- [删除凭据](/home-assistant/actions/zwave_js.delete_credential/index.md)：从 Z-Wave 锁的某个用户中删除单个凭据。
- [删除用户](/home-assistant/actions/zwave_js.delete_user/index.md)：从 Z-Wave 门锁中删除一个门禁用户及其所有凭证。
- [获取凭据能力](/home-assistant/actions/zwave_js.get_credential_capabilities/index.md)：查询 Z-Wave 锁的用户和凭据管理能力。
- [获取门锁用户码](/home-assistant/actions/zwave_js.get_lock_usercode/index.md)：从 Z-Wave 门锁获取用户码。
- [获取用户](/home-assistant/actions/zwave_js.get_users/index.md)：列出 Z-Wave 门锁上的所有访问控制用户及其凭证引用。
- [在节点上调用命令类（Command Class）API](/home-assistant/actions/zwave_js.invoke_cc_api/index.md)：直接在 Z-Wave 节点上调用命令类 API。
- [通过多播在多个设备上设置值](/home-assistant/actions/zwave_js.multicast_set_value/index.md)：使用多播同时更改多个 Z-Wave 设备上的值。
- [刷新节点上的通知](/home-assistant/actions/zwave_js.refresh_notifications/index.md)：刷新支持 Notification Command Class 的 Z-Wave 节点上的通知。
- [刷新值](/home-assistant/actions/zwave_js.refresh_value/index.md)：强制刷新 Z-Wave 实体的值。
- [重置节点上的计量表](/home-assistant/actions/zwave_js.reset_meter/index.md)：重置支持计量表命令类（Meter Command Class）的 Z-Wave 节点上的计量表。
- [设置设备配置参数](/home-assistant/actions/zwave_js.set_config_parameter/index.md)：更改 Z-Wave 设备上的配置参数。
- [设置凭据](/home-assistant/actions/zwave_js.set_credential/index.md)：为 Z-Wave 门锁上的现有用户添加或更新 PIN 码或密码。
- [设置锁配置](/home-assistant/actions/zwave_js.set_lock_configuration/index.md)：设置 Z-Wave 锁的配置。
- [设置门锁用户码](/home-assistant/actions/zwave_js.set_lock_usercode/index.md)：在 Z-Wave 门锁的码槽中设置用户码。
- [设置用户](/home-assistant/actions/zwave_js.set_user/index.md)：在 Z-Wave 门锁上创建或更新门禁控制用户。
- [设置值](/home-assistant/actions/zwave_js.set_value/index.md)：更改 Z-Wave 设备上 Z-Wave 识别的任意值。
