> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Door

**门（Door）**&#x96C6;成 为表示门的实体提供自动化触发器和条件。使用它可以在前门打开时做出反应、检查露台门是否仍然打开，或围绕车库门构建自动化。

它适用于使用 `door` 设备类别的 `binary_sensor` 和 `cover` 实体。此集成无需任何设置或配置。当其他集成提供受支持的门实体时，它会自动可用。

## 支持的实体

门集成适用于以下使用 `door` 设备类别的实体类型：

- `binary_sensor`，例如入口门、露台门或室内门上的门磁传感器
- `cover`，例如能够报告其打开或关闭状态的车库门

## 配置

门集成不需要任何配置。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/index.md)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/index.md)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/index.md)。

## 已知限制

只有使用 `door` 设备类别的实体才会出现在这些触发器和条件中。如果您的设备以其他实体类型或设备类别呈现，则它在此处将不可用。
