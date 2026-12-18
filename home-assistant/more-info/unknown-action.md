> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 此操作没有对应页面

您要查找的操作没有对应的文档页面。这可能有以下几个原因：

- 该操作来自自定义集成。自定义集成以及添加自己操作的工具会自行记录这些操作。请查看您安装的自定义集成的文档。
- 该操作以您创建的内容命名。有些操作以您自己的脚本或命令命名，例如 `script.good_morning` 或 `shell_command.clean_up`。这些操作没有自己的页面。请参阅相应集成的文档，例如[脚本](/home-assistant/integrations/script/index.md)、[shell 命令](/home-assistant/integrations/shell_command/index.md)或 [RESTful 命令](/home-assistant/integrations/rest_command/index.md)。
- 该操作已被移除或弃用。不再受支持的操作会从文档中移除。如果某个自动化或脚本仍在使用它，Home Assistant 通常会在 [![Open Settings > System > Repairs in your Home Assistant instance.](https://my.home-assistant.io/badges/repairs.svg)](https://my.home-assistant.io/redirect/repairs/) 下告诉您应该改用什么。

要在您自己的系统上查找某个操作，请前往 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/) 并进行搜索。所有可用的操作都会列在那里，并附有其描述和提供的选项。

您也可以浏览所有[已记录的操作](/home-assistant/actions/index.md)，或使用本页面顶部的搜索功能搜索文档。

<script type="text/javascript">
document.addEventListener("DOMContentLoaded", function () {
  if (
    typeof window.plausible === "function" &&
    window.location.pathname.startsWith("/actions/")
  ) {
    window.plausible("Unknown action", { props: { path: window.location.pathname } });
  }
});
</script>
