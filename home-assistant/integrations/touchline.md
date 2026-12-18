> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Roth Touchline

**Roth Touchline** 集成 集成可让您控制来自 Roth 的 [ROTH Touchline](https://www.roth-uk.com/en/roth-touchline.htm) 地暖恒温器。

## 配置

要将 Roth Touchline hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=touchline)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=touchline) 按钮。

- 搜索 **Roth Touchline** 并选择它。

- 按照屏幕上的说明完成设置。

</details>

- **`host`**：您的 Roth Touchline 控制器的 URL，例如 `http://192.168.1.1`。

## 实体

该集成会将每个 Roth Touchline 恒温器呈现为一个气候实体（entity），它可以：

- 显示当前温度
- 设置目标温度
- 使用 Home Assistant 气候实体预设将其分配给已配置的 **Global Schedule**（全局计划）。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 \[mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/index.md#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/index.md#deleting-application-credentials)。
