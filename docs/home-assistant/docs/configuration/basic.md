---
title: 住宅信息
description: 设置 Home Assistant 的常规信息，例如住宅名称、位置、时区和计量单位。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related:
  - docs: /integrations/homeassistant/
  - docs: /docs/configuration/
search: false
---

# 住宅信息

作为默认引导流程的一部分，Home Assistant 可以通过 IP 地址地理位置检测您的位置。Home Assistant 会根据此位置自动选择单位制和时区。如果您在引导过程中没有直接调整这些设置，可以稍后再进行修改。

## 编辑住宅信息

要更改在引导过程中定义的住宅信息（以前称为常规设置），请按照以下步骤操作：

1. 要更改名称，请前往 [![Open **Settings** > **System** > **Home information** in your Home Assistant instance.](https://my.home-assistant.io/badges/general.svg)](https://my.home-assistant.io/redirect/general/)。
   - 在 **Home name** 下，输入新名称并选择 **Save**。
2. 要更改位置或半径，请前往 [![Open **Settings** > **System** > **Home information** in your Home Assistant instance.](https://my.home-assistant.io/badges/general.svg)](https://my.home-assistant.io/redirect/general/)。
   - 在 **Location** 下，选择 **Edit**。这将打开住宅地理位置区域（zone）编辑器。
   - 然后，在地图上调整位置和半径。这些更改会自动保存。
      <img class="no-shadow" src='/home-assistant/images/docs/configuration/change_location_radius.webp' alt='Screencast showing how to zoom and pan to change location and radius on the Edit home page'>
   - 要添加新的地理位置区域，请选择 **Create zone**。
   - 要编辑现有的地理位置区域，请选择其旁边的 [mdi:pencil] 编辑图标。然后您可以更改其名称、图标和半径等设置。
   - 要应用您的更改，请选择 **Save**。
3. 要更改区域设置，请前往 [![Open **Settings** > **System** > **Home information** in your Home Assistant instance.](https://my.home-assistant.io/badges/general.svg)](https://my.home-assistant.io/redirect/general/)。
   - 在 **Region** 下，您可以更改以下参数：
     - **Time zone**（时区）
     - **Elevation above sea level**（海拔高度）
     - **Unit system**（单位制）：选择 **Metric**（公制）或 **US customary**（美制）。
     - **Currency**（货币）
     - **Country**（国家）
     - **Language**（语言）
   - 要应用您的更改，请选择 **Save**。
4. 要更改与网络相关的配置，例如网络名称、Home Assistant URL 或 HTTP 服务器设置，请前往 [![Open **Settings** > **System** > **Network** in your Home Assistant instance.](https://my.home-assistant.io/badges/network.svg)](https://my.home-assistant.io/redirect/network/)。有关设置和步骤，请参阅[网络](/home-assistant/docs/configuration/network/)。
5. 故障排除：如果某些设置呈灰色且无法编辑，这是因为它们是在 `configuration.yaml` 文件中定义的。
   - 如果您更希望在 UI 中编辑这些设置，则必须从 `configuration.yaml` 文件中删除这些条目。
   - 有关 YAML 中常规设置的更多信息，请参阅 [Home Assistant Core 集成文档](/home-assistant/integrations/homeassistant/)。

## 与住宅常规信息相关的动作

此处描述的设置由 [Home Assistant Core 集成](/home-assistant/integrations/homeassistant/)管理。如果您对核心集成中可用的动作（action）感兴趣，请查看相关文档。

## 更改显示名称和用户名

要更改个人的显示名称或用户名，请参阅[用户配置](/home-assistant/docs/configuration/user-configuration/)。
