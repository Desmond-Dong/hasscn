---
title: 常见任务 - Home Assistant Operating System
description: 针对 Home Assistant Operating System 安装的特定任务，例如更新操作系统、使用网络存储以及访问底层系统。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
installation: os
installation_name: Operating System
related:
  - docs: /docs/configuration/
search: false
---

# 常见任务 - Home Assistant Operating System

本节将提供一些常见任务的指南，以及运行、维护和编辑 Home Assistant OS 系统所需的信息。有关任何特定主题的更多详细信息，请务必参阅此处列出的特定应用（apps，以前称为加载项）或主题的文档。

## 配置文件访问权限

Home Assistant Operating System 默认包含五个附加组件存储库：**Official apps**、**Home Assistant Community Apps**、**ESPHome**、**Music Assistant** 和 **Local apps**。您可以从附加组件商店安装这里提到的所有附加组件。要打开附加组件商店，请前往 [![Open **Settings** > **Apps** > **Install app** in your Home Assistant instance.](https://my.home-assistant.io/badges/supervisor_store.svg)](https://my.home-assistant.io/redirect/supervisor_store/)。

安装 Home Assistant OS 后，首先要做的事情之一就是让自己能够访问文件。有几种附加组件常用于此目的，大多数用户会混合使用多种附加组件。主机上的默认目录会映射到这些附加组件，以便各个附加组件所提供的服务能够访问它们。在主机系统上，这些目录位于 `/data` 分区上的 `/mnt/data/supervisor/`。

根据附加组件的不同，您可以访问以下部分或全部文件夹：

- `app_configs`
- `backup`
- `config`
- `local_apps`
- `media`
- `share`
- `ssl`

一些附加组件使用较早的名称 `addons` 和 `addon_configs` 来指代 `local_apps` 和 `app_configs`。**Samba share** 附加组件会以这两个名称共享这些文件夹。

---

### 安装和使用 Samba share 附加组件

**Samba share** 附加组件允许您将 Home Assistant 上的目录共享给网络中的其他系统。安装该附加组件后，您还可以在客户端计算机上使用自己偏好的编辑器来编辑文件。您可以从 **Official apps** 存储库安装它。

要安装该附加组件，请按照以下步骤操作：

1. 前往 [![Open **Settings** > **Apps** > **Samba share** in your Home Assistant instance.](https://my.home-assistant.io/badges/supervisor_addon.svg)](https://my.home-assistant.io/redirect/supervisor_addon/) 并选择**安装**。
2. 在**配置**标签页上，设置**用户名**和**密码**，将它们妥善保管，然后保存更改。
   - 您可以指定任意用户名和密码。
   - 它们与您登录 Home Assistant 或登录用于访问文件的计算机时所使用的登录凭据无关。
   - 如果未设置用户名和密码，附加组件将无法启动。
3. 有关更多配置信息，请参阅**文档**标签页。
4. 要启动附加组件，请在**信息**标签页上选择**启动**。

要从其他设备访问 Home Assistant 目录，请按照以下步骤操作：

1. 前往 [![Open **Settings** > **System** > **Network** in your Home Assistant instance.](https://my.home-assistant.io/badges/network.svg)](https://my.home-assistant.io/redirect/network/) 并记下**主机名**。
   - 或者，您也可以在路由器上查找 Home Assistant 的主机名或 IP 地址。
2. 从其他设备连接到 Home Assistant 的方式取决于您的系统。请使用以下选项之一：
   - **在 Windows 上**：打开**文件资源管理器**，在地址栏中输入带两个反斜杠的 IP 地址或主机名，如 `\\your.ha.ip.address` 或 `\\hostname`。

     <p class='img'>
         <img src='/home-assistant/images/hassio/screenshots/file_explorer.png' alt='Screenshot of File Explorer displaying the navigation to a file share using an IP address'>
         文件资源管理器截图，显示使用 IP 地址导航到文件共享的过程
     </p>

   - **在 macOS 上**：打开 **Finder**，选择**前往** > **连接服务器...**，然后以 `smb://your.ha.ip.address` 或 `smb://hostname` 的格式输入 IP 地址或主机名。
   - **在 Ubuntu 上**：打开 **Files**，在地址栏中以 `smb://your.ha.ip.address` 或 `smb://hostname` 的格式输入 IP 地址或主机名。

3. 输入您在 **Samba share** 附加组件配置中填写的凭据。
   - 您也可以选择让系统保存凭据，这样就无需再次输入。
4. 完成！现在您已经可以访问这些目录了，之后可以将它们挂载为驱动器或固定到快速访问。

---

### 安装和使用 Studio Code Server 附加组件

**Studio Code Server** 附加组件通过功能丰富的基于 Web 的 Visual Studio Code 编辑器版本提供访问。它目前仅支持 AMD64 和 aarch64/ARM64 机器。该附加组件还通过其内置终端提供对 Home Assistant 命令行界面（CLI）的访问，可用于查看日志、停止和启动 Home Assistant 及附加组件、创建/恢复备份等。（详情请参阅[通过命令行使用 Home Assistant](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)）。

<p class='img'>
<img src='/home-assistant/images/docs/configuration/config-yaml_via-vscode.png' alt='Screenshot of an example of a configuration.yaml file, accessed using the Studio Code Server app on a Home Assistant Operating System installation.'>
在 Home Assistant Operating System 安装上使用 Studio Code Server 附加组件访问 configuration.yaml 文件的示例。
</p>

要安装和使用 **Studio Code Server** 附加组件，请按照以下步骤操作：

1. 前往 [![Open **Settings** > **Apps** > **Studio Code Server** in your Home Assistant instance.](https://my.home-assistant.io/badges/supervisor_addon.svg)](https://my.home-assistant.io/redirect/supervisor_addon/) 并选择**安装**。
2. 可选：在**信息**标签页上，开启**在侧边栏中显示**。
   - 有关此选项的作用，请参阅[附加组件选项](/home-assistant/common-tasks/os/apps/#app-options)。
3. 在**信息**标签页上，选择**启动**。
4. 有关配置设置的信息，请打开**文档**标签页。
5. 要开始浏览，请在**信息**标签页上选择**打开 Web UI**。

---

### 安装和使用 File editor 附加组件

**File editor** 附加组件是一个基于 Web 的文件系统浏览器和文本编辑器。它是 **Studio Code Server** 附加组件的更基础、更轻量的替代方案。编辑时会自动检查 YAML 文件的语法错误。

<p class='img'>
<img src='/home-assistant/images/docs/configuration/config-yaml_via-file-editor.png' alt='Screenshot of an example of a configuration.yaml file, accessed using the File editor app on a Home Assistant Operating System installation.'>
在 Home Assistant Operating System 安装上使用 File editor 附加组件访问 configuration.yaml 文件的示例。
</p>

要安装和使用 **File editor** 附加组件，请按照以下步骤操作：

1. 前往 [![Open **Settings** > **Apps** > **File editor** in your Home Assistant instance.](https://my.home-assistant.io/badges/supervisor_addon.svg)](https://my.home-assistant.io/redirect/supervisor_addon/) 并选择**安装**。
   - 默认情况下，该附加组件允许您访问 `/config` 目录中的文件。
2. 如果您想访问 `/config` 目录以外的目录，请关闭**强制基本路径**选项：
   - 打开**配置**标签页。
   - 关闭**强制基本路径**，然后选择**保存**。
   - **强制基本路径**选项可防止您意外修改 `/config` 目录以外的文件。
3. 有关其他配置设置的信息，请打开**文档**标签页。
4. 要启动附加组件，请在**信息**标签页上选择**启动**。
5. 要开始浏览，请在**信息**标签页上选择**打开 Web UI**。

---

### 安装和使用 SSH 附加组件

如果您想使用 Home Assistant 命令行或 SSH 客户端，可以通过 **Terminal & SSH** 附加组件来实现。

**Terminal & SSH** 附加组件提供以下功能：

- 它提供一个 Web 终端，您可以从 Home Assistant 用户界面访问该终端。
- 它允许您使用 Home Assistant 命令行界面（CLI），该界面提供了用于查看日志、停止和启动 Home Assistant 及附加组件、创建/恢复备份等操作的自定义命令。
  - 有关命令行命令的列表，请参阅[通过命令行使用 Home Assistant](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)。
- 它允许使用 SSH 客户端连接到您的系统。
- 它还包含 nano 和 vi 编辑器等常用工具。
- Terminal & SSH 附加组件**不提供**对底层主机文件系统的访问。

要开始使用 **Terminal & SSH** 附加组件，请按照以下步骤操作：

1. 前往 [![Open **Settings** > **Apps** > **Terminal & SSH** in your Home Assistant instance.](https://my.home-assistant.io/badges/supervisor_addon.svg)](https://my.home-assistant.io/redirect/supervisor_addon/) 并选择**安装**。
2. 要使用 Web 终端，请在**信息**标签页上选择**启动**，然后选择**打开 Web UI**。
   - 现在，您可以开始输入您的[命令](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)。
3. 如果您想使用 SSH 客户端进行连接，则需要输入凭据和端口：
   1. 打开**配置**标签页。
   2. 在**授权密钥**下添加您的公钥，或输入**密码**。然后选择**保存**。
   3. 在**网络**下，选择**显示禁用的端口**。在 **SSH 端口**中输入一个端口，例如 `22`。然后选择**保存**。
   4. 在**信息**标签页上，选择**重启**。

## 备份

要了解如何备份系统或如何从备份恢复系统，请参阅[常见任务](/home-assistant/common-tasks/general/backups/)下的备份文档。

### 替代方法：使用 Home Assistant 命令行界面创建备份

一般来说，要创建备份或从备份恢复，请按照[常见任务](/home-assistant/common-tasks/general/backups/)中描述的步骤操作。但是，如果您安装了 Home Assistant Operating System，也可以从命令行创建备份。请按照以下步骤操作：

1. `ha backups list` - 列出备份及其 slug 名称
2. `ha backups restore slugname` - 恢复特定备份
3. `ha backups new --name nameofbackup` - 创建备份

有关命令行用法的更多信息，请使用 `ha help` 命令或参阅 [Home Assistant 命令行文档](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)。

## 更新 Home Assistant

如果您安装了 Home Assistant Operating System，您会收到来自不同组件的更新通知：

- Home Assistant Operating System
- Home Assistant Supervisor
- Home Assistant Core
- 应用（如果您安装了任何应用）

这些组件中的每一个都需要单独更新。

要更新应用、集成和设备，一次性安装多个更新，或跳过某个更新，请参阅[更新 Home Assistant、应用和设备](/home-assistant/common-tasks/general/updating/)。

### 更新 Home Assistant Operating System

Home Assistant Operating System 的更新独立于其他更新。它们不会触发修复问题，并且通常向后兼容。

#### 前提条件

- [备份您的安装](/home-assistant/common-tasks/general/backups/)。
  - 确保备份存储在安装 Home Assistant 的设备之外的[备份位置](/home-assistant/common-tasks/general/backups/#defining-backup-locations)。
    - 例如，如果 Home Assistant 安装在 [Home Assistant Green](https://www.home-assistant.io/green) 上，请确保备份存储在 [Home Assistant Link](/home-assistant/common-tasks/general/backups/#about-the-backup-storage-on-home-assistant-link) 或其他位置。
  - 以便在系统出现问题时可以[从该备份恢复](/home-assistant/common-tasks/general/backups/#restoring-a-backup)。

#### 更新 Home Assistant Operating System

<details>
<summary>更改更新期间使用的启动槽位</summary>

#### 关于更新期间使用的启动槽位

Home Assistant Operating System 使用两个启动槽位。首次安装时使用启动槽位 A。之后，每次操作系统更新时，另一个启动槽位会被更新并触发重启。在该次重启时，系统从另一个启动槽位启动（A ➝ B ➝ A，...）。当启动失败时，系统会自动使用之前的启动槽位，从而从上一个正常工作的操作系统启动。

#### 更改所使用的启动槽位

您可以手动定义使用之前的启动槽位。这在系统能够启动但某些地方似乎仍有问题的情况下会很有用。例如，当设备不再被正确检测到，或者您看到可能与操作系统最新更新相关的其他问题时。

1. 要检查当前正在使用哪个启动槽位以及各个槽位中安装了哪些操作系统版本，请在 Home Assistant 命令行中输入以下命令：

    ```bash
    ha os info
    ```

2. 要更改启动槽位，请输入以下命令：
   - 这将启动到另一个（之前的）操作系统版本。

    ```bash
    ha os boot-slot other
    ```

或者，如果操作系统运行在使用 GRUB 引导加载程序的平台，启动过程中会较早出现一个启动菜单。可以在此处选择替代的启动槽位，如果随后的启动尝试成功，它将被标记为以后启动的活动槽位。

</details>

### 更新 Home Assistant Core

#### 前提条件

1. [备份您的安装](/home-assistant/common-tasks/general/backups/)，并将备份和[备份应急工具包](/home-assistant/more-info/backup-emergency-kit/)存放在安全的地方。
   - 这可确保您在需要时能够[从备份恢复您的安装](/home-assistant/common-tasks/general/backups/#restoring-a-backup)。
2. 在 [Home Assistant 发布说明](https://www.home-assistant.io/blog/categories/core/)中查看不向后兼容的更改。请务必查看您当前运行的版本与要升级到的版本之间的所有发布说明。使用浏览器中的搜索功能（`CTRL + f` / `CMD + f`）并搜索 **Backward-incompatible changes**。

#### 更新 Home Assistant Core

要更新 Home Assistant Core，请选择以下选项之一。



## 网络存储

您可以配置网络文件系统（NFS）和 Samba/Windows（CIFS）目标，以便在 Home Assistant 和应用中使用。
要列出当前已连接的所有网络存储，请在 UI 中前往 [![Open **Settings** > **System** > **Storage** in your Home Assistant instance.](https://my.home-assistant.io/badges/storage.svg)](https://my.home-assistant.io/redirect/storage/)。

<p class='img'>
  <picture>
    <source srcset="/home-assistant/images/screenshots/network-storage/list_dark.png" media="(prefers-color-scheme: dark)">
    <img src="/home-assistant/images/screenshots/network-storage/list_light.png">
  </picture>
  存储面板中网络共享列表的截图。
</p>

### 添加新的网络存储

1. 前往 [![Open **Settings** > **System** > **Storage** in your Home Assistant instance.](https://my.home-assistant.io/badges/storage.svg)](https://my.home-assistant.io/redirect/storage/)。
2. 选择 **添加存储**。
3. 输入您的网络存储的详细信息。有关每个选项的说明，请参阅[网络存储配置](#network-storage-configuration)。
4. 选择 **连接**。
   - 如果连接到 Samba/Windows（CIFS）共享失败，会出现 **Samba/Windows（CIFS）版本** 选项。如果您的存储服务器仅支持较旧的版本，请选择该版本，然后再次选择 **连接**。

<p class='img'>
  <picture>
    <source srcset="/home-assistant/images/screenshots/network-storage/connect_dark.png" media="(prefers-color-scheme: dark)">
    <img src="/home-assistant/images/screenshots/network-storage/connect_light.png">
  </picture>
  连接新网络存储的截图。
</p>

#### 网络存储配置

- **`名称`**：系统上网络存储文件夹的名称。名称只能包含字母、数字和下划线。
- **`用途`**：选择您希望如何使用该存储。有关选项，请参阅[用途类型](#usage-types)。
- **`类型`**：存储的类型。对于网络存储，请选择 **Samba/Windows（CIFS）** 或 **网络文件系统（NFS）**。
- **`服务器`**：存储服务器的 IP 地址或主机名。
- **`"[NFS]<sup>1</sup> 远程共享路径"`**：用于连接到远程存储服务器的路径。
- **`"[CIFS]<sup>2</sup> Samba/Windows（CIFS）版本"`**：要使用的 CIFS 协议版本。仅当连接失败，或网络存储已在使用较旧版本时，才会显示此选项。除非您的存储服务器仅支持较旧的版本，否则请保持 **自动（2.1+）**。否则请选择 **旧版（2.0）** 或 **旧版（1.0）**。较旧的版本安全性较低。
- **`"[CIFS]<sup>2</sup> 远程共享"`**：存储服务器上共享的名称。
- **`"[CIFS]<sup>2</sup> 用户名"`**：可选。连接到存储服务器时使用的用户名。域账户请使用用户主体名称（User Principal Name）。例如：`user@domain.com`。
- **`"[CIFS]<sup>2</sup> 密码"`**：可选。连接到存储服务器时使用的密码。

<sup>1</sup> _前缀为 `[NFS]` 的选项仅适用于 NFS 目标。_<br>
<sup>2</sup> _前缀为 `[CIFS]` 的选项仅适用于 CIFS 目标。_<br>

##### 用途类型

- **`备份`**：该存储将成为备份位置。您可以在 **备份** 页面上为自动备份和手动备份选择它。您添加的第一个具有此用途的存储将成为默认本地备份位置。详情请参阅[默认本地备份位置](#default-local-backup-location)。
- **`媒体`**：将在 `/media` 下创建一个以您为存储命名的名称命名的新目录。Home Assistant 和应用可以访问此目录。
- **`共享`**：将在 `/share` 下创建一个以您为存储命名的名称命名的新目录。Home Assistant 和应用可以访问此目录。

### 默认本地备份位置

默认情况下，您添加的第一个具有 **备份** 用途的存储将成为您的默认本地备份位置。它可以是网络存储或本地磁盘。

默认本地备份位置用于没有指定自身位置的备份。这适用于以下备份：

- Home Assistant 在更新应用之前创建的备份。
- 如果您尚未设置自动备份，Home Assistant 在更新 Home Assistant Core 或 Home Assistant Operating System 之前创建的备份。如果已设置，这些备份将存储在您的自动备份所在的位置。
- 您使用 [**创建完整备份**](/home-assistant/actions/hassio.backup_full/) 或 [**创建部分备份**](/home-assistant/actions/hassio.backup_partial/) 动作创建的备份（如果您将 **位置** 留空）。这包括自动化使用这些动作创建的备份。
- 您在命令行上使用 `ha backups new` 创建的备份（如果您不使用 `--location` 选项）。
- `ha core update --backup` 和 `ha apps update --backup` 在更新之前创建的备份。

您在 **备份** 页面上创建的备份（包括自动备份）将存储在您在该页面选择的位置。详情请参阅[定义备份位置](/home-assistant/common-tasks/general/#defining-backup-locations)。

### 更改默认本地备份位置

要更改默认本地备份位置，请按照以下步骤操作：

1. 前往 [![Open **Settings** > **System** > **Backups** in your Home Assistant instance.](https://my.home-assistant.io/badges/backup.svg)](https://my.home-assistant.io/redirect/backup/)。
2. 选择 **配置备份设置**。
3. 在右上角，选择三个点 [mdi:dots-vertical] 菜单，然后选择 **更改默认动作位置**。
4. 在 **默认位置** 下，选择您要使用的存储，然后选择 **保存**。
   - 如果没有看到您的存储，请检查您是否以 **备份** 用途添加了它。列表仅显示具有此用途的存储。
   - 要将这些备份重新存储在系统本身上，请选择 **使用数据盘进行备份**。

## 本地磁盘存储

您还可以添加连接到系统的磁盘（例如内置硬盘或 USB 驱动器），并将其用于媒体、共享文件或备份。Home Assistant 会挂载该磁盘，并在重启后重新连接它。

磁盘必须已经完成格式化。支持以下文件系统：

- ext4、ext3 和 ext2
- FAT 和 FAT32，显示为 `vfat`
- exFAT
- NTFS
- Btrfs
- F2FS（需要 Home Assistant Operating System 18.3 或更高版本）

Home Assistant 不会为您格式化磁盘。如果您的磁盘使用其他文件系统，请先在计算机上对其进行格式化。

### 添加本地磁盘

1. 在 UI 中前往 [![Open **Settings** > **System** > **Storage** in your Home Assistant instance.](https://my.home-assistant.io/badges/storage.svg)](https://my.home-assistant.io/redirect/storage/)。
2. 选择 **添加存储**。
3. 对于 **类型**，选择 **本地磁盘**。
4. 填写磁盘的其余信息。
5. 选择 **连接**。

#### 本地磁盘配置

- **`名称`**：这是将用于系统上已挂载目录的名称。
- **`用途`**：选择您希望如何使用该磁盘。有关选项，请参阅[用途类型](#usage-types)。
- **`磁盘`**：您要使用的磁盘。已被使用或属于 Home Assistant 的磁盘不会列出。如果在此对话框打开时连接磁盘，请关闭对话框并重新打开以查看该磁盘。
- **`只读`**：Home Assistant 从磁盘读取数据，但从不写入。写保护的磁盘只能以只读方式添加。备份存储不能为只读。

### 保持本地磁盘连接

Home Assistant 通过文件系统标识符（而不是诸如 `/dev/sda1` 之类的设备名称）来记住磁盘。设备名称在重启后或移动驱动器后可能会改变，因此无论哪种情况，您的存储都能继续工作。

如果磁盘断开连接，或在系统启动时缺失，Home Assistant 会在 [![Open **Settings** > **System** > **Repairs** in your Home Assistant instance.](https://my.home-assistant.io/badges/repairs.svg)](https://my.home-assistant.io/redirect/repairs/) 创建一个修复问题。在磁盘断开连接期间，任何使用该磁盘文件夹的操作都会收到错误，而不会写入内部存储。

重新连接磁盘后，Home Assistant 可能需要最多 15 分钟才能重新挂载它，之后修复问题会自行清除。要立即挂载磁盘，请打开该修复问题并选择 **重新加载**。如果磁盘使用 Btrfs，并且您在修复问题出现之前重新连接了它，请重启系统以再次使用该磁盘。

如果您不再想使用该磁盘，请打开该修复问题并选择 **移除**。

## 忘记密码与密码重置

如果您忘记了密码，请参阅[我把自己锁在外面了！](/home-assistant/docs/locked_out/)。

## 配置检查

在更改配置或自动化文件后，请在重启 Home Assistant Core 之前检查配置是否有效。

### 从 UI 运行配置检查

1. 前往 [![Open **Settings** > **Tools** > **YAML** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_yaml.svg)](https://my.home-assistant.io/redirect/tools_yaml/)，在 **Check and restart** 部分中，选择 **Check configuration** 按钮。
   - 这是为了确保在重启 Home Assistant 之前没有语法错误。
   - 它会检查 YAML 是否有效以及配置结构是否有效。
2. 如果需要进行更全面的配置检查，请[从 CLI 运行检查](#running-a-configuration-check-from-the-cli)。

### 从 CLI 运行配置检查

使用以下命令检查配置是否有效。命令行配置检查会验证 YAML 文件，检查配置结构是否有效，以及其他一些元素。

```bash
ha core check
```

## Home Assistant 版本

要查看您的系统正在运行哪个版本，请前往 [![Open **设置** > **关于** in your Home Assistant instance.](https://my.home-assistant.io/badges/info.svg)](https://my.home-assistant.io/redirect/info/)。

### 功能预览

如果您想预览即将推出的功能，可以在 [![Open **设置** > **系统** > **Labs** in your Home Assistant instance.](https://my.home-assistant.io/badges/labs.svg)](https://my.home-assistant.io/redirect/labs/) 下启用预览。

**Labs** 允许您预览已稳定但仍在微调中的精选功能。预览不同于安装测试版或开发版，后者用于开发和测试。

更多信息，请参阅 [Labs 文档](/home-assistant/integrations/labs)。

### 运行测试版

如果您想在其他人之前测试下一个版本，可以安装测试版。

### 运行开发版本

如果你想始终使用最前沿的 Home Assistant Core 开发分支，可以升级到 `dev`。

:::caution
`dev` 分支很可能不稳定。潜在后果包括数据丢失和实例损坏。
:::

1. 加入 dev 频道。

    ```bash
    ha supervisor options --channel dev
    ```

2. 重新加载 Home Assistant Supervisor。

    ```bash
    ha supervisor reload
    ```

3. 将 Home Assistant Core 更新到最新的 dev 版本。

    ```bash
    ha core update --backup
    ```

    _这里的_ `--backup` _参数可确保你对当前设置进行部分备份，以备需要降级时使用。_

### 运行特定版本

您不必运行最新版本的 Home Assistant Core。您也可以运行特定版本。例如，某次更新可能会导致您使用的某个集成出现问题。此时，您可以继续使用之前的版本，直到修复版本发布。要回退到较早的版本，请参阅[降级到较早的版本](#downgrading-to-an-earlier-version)。

要安装特定版本的 Home Assistant Core，请按照以下步骤操作：

1. 前往 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)。
2. 搜索并选择 **安装更新** 动作。
3. 在 **目标** 下，选择 **添加目标**，并搜索 `Home Assistant Core`。然后，选择 **Home Assistant Core** 设备的 **更新** 实体。
4. 选择 **版本**，并输入您想要安装的版本。
   - 例如：`2026.12.0`
5. 可选：要先为当前设置创建备份，请选择 **备份**，并将其开启。
6. 选择 **执行动作**。
   - 结果：Home Assistant 会安装该版本并重新启动。

您也可以使用命令行（CLI）。下面的示例展示了如何升级到 `2026.12.0`。要了解如何在 Home Assistant 中开始使用命令行，请参阅 [SSH 应用设置说明](/home-assistant/common-tasks/os/#installing-and-using-the-ssh-app)。

```bash
ha core update --version 2026.12.0 --backup
```

`--backup` 标志会先为您的当前设置创建一个备份。如果您以后需要回退，可以将其恢复。

#### 降级到较早的版本

要回退到较早的版本，请恢复备份。请使用您在运行该版本时创建的备份。有关步骤，请参阅[恢复备份](/home-assistant/common-tasks/general/backups/#restoring-a-backup)。

您也可以在不使用备份的情况下安装较早的版本。但这不会撤销较新版本对您的数据所做的更改。例如，某次更新可能会将您的数据库转换为新的格式，也可能会转换某些集成的设置。较早的版本无法读取新格式。这样，您的历史记录将停止记录，某些集成也无法加载。

对于默认数据库，请使用同时包含 Home Assistant 设置和数据库的备份。如果您使用托管在外部服务器上的数据库，还应恢复在运行较早版本时创建的单独数据库备份。恢复这些备份会将其中包含的数据恢复到您创建备份时的时间点。之后对该数据的任何更改都将丢失。

恢复备份还会恢复您当时运行的 Home Assistant 版本。当您从备份中恢复 Home Assistant 设置时，就会发生这种情况。

## 使用外部数据盘

Home Assistant Operating System 支持将数据存储在辅助存储介质上。例如，可以是第二块内置 SSD 或 HDD，也可以是通过 USB 连接的 SSD 或 HDD。该数据盘不仅包含用户数据，还包含大部分 Home Assistant 软件，包括 Home Assistant Core 和附加组件。这意味着一块高速的数据盘将使整个系统快得多。

![展示数据盘功能架构的示意图](/home-assistant/images/haos/usb-data-disk.png)

您可以在现有安装上使用数据盘功能而不会丢失数据。系统会自动将现有数据移动到外部数据盘。开始之前，请[创建一个备份](/home-assistant/common-tasks/general/backups/#creating-a-manual-backup)，其中包含所有内容，并[下载该备份](/home-assistant/common-tasks/general/backups/#downloading-your-local-backups)。

:::caution
目标磁盘上的所有数据都将被覆盖！
:::

:::important
外部数据盘的存储容量必须大于现有（启动）磁盘的存储容量。
:::

:::important
如果您之前在 Home Assistant Operating System 中使用过某块数据盘，则需要先使用主机电脑删除其所有分区，*然后*才能再次将其用作数据盘。
:::

### 使用 UI 移动数据分区

1. 将数据盘连接到您的系统。
2. 在 UI 中前往 [![Open Settings > System > Storage in your Home Assistant instance.](https://my.home-assistant.io/badges/storage.svg)](https://my.home-assistant.io/redirect/storage/)。
3. 选择 **移动数据盘**。
4. 从可用设备列表中选择该数据盘。
5. 选择 **移动**。
   - 根据数据量的大小，这可能需要一段时间。

### 使用 CLI 移动数据分区

要查看当前的数据盘，请使用：

```sh
$ ha os info
...
data_disk: /dev/mmcblk1p4
...
```

要获取 `datadisk` 可使用的潜在目标列表：

```sh
ha os datadisk list
```

要开始移动到新数据盘，请使用 `move` 命令：

```sh
ha os datadisk move /dev/sdx
```

系统将准备数据盘并立即重启。重启可能需要 10 分钟或更长时间，具体取决于新数据盘的速度；请耐心等待！

:::warning
使用 USB 连接的 SSD 可能会消耗相当多的电力。例如，在 Raspberry Pi 3 上，官方 Raspberry Pi 电源（PSU）只能提供 2.5A，这可能过于紧张。如果遇到问题，请使用功率更大的电源。或者使用带供电的 USB 集线器：将集线器连接到 Raspberry Pi 的一个 USB 接口，并将 SSD 连接到集线器。在这种设置下，集线器的电源将为所连接的设备供电。
:::

### 将外部数据盘迁移到另一个系统

本节介绍如何将外部数据盘从一个系统移动到另一个系统。
如果以下情况符合您的使用场景，这可能是一个可行的选择：

- 您已经有一个正在使用外部数据盘的、正常运行的 Home Assistant 实例（系统 1）。
- 您有另一个新的 Home Assistant 实例（系统 2）。
- 您现在想在系统 2 上使用系统 1 的数据盘。

目标是将数据从系统 1 迁移到系统 2。一种方法是[恢复备份](/home-assistant/common-tasks/general/backups/#restoring-a-backup)。另一种方法是移动数据盘。如果您的外部磁盘上有大量数据，或者您的外部磁盘比新系统拥有更大的存储容量，这可能是一个值得考虑的选项。

#### 前提条件

- 一个使用外部数据盘的 Home Assistant 实例（系统 1）
- 一个您想将外部数据盘移动到其上的 Home Assistant 实例（系统 2）

#### 将外部数据盘迁移到另一个系统

要将外部数据盘从一个系统迁移到另一个系统，请按照以下步骤操作：

1. [为两个系统创建备份](/home-assistant/common-tasks/general/backups/)，并将这些备份存储在另一个系统上（并非严格必要，但为以防万一建议这样做，至少对重要数据而言）。
2. 关闭系统 1 并取出数据盘。
3. 确保系统 2 已安装 Home Assistant OS，并且 Home Assistant 已启动并运行。此时 Home Assistant 正在使用启动盘（如 SD 卡）上的数据盘（分区）。
4. 确保系统 2 已完成基本的[入门引导](/home-assistant/getting-started/onboarding/)步骤，包括自动发现设备的最后几个步骤。
5. 将外部磁盘插入系统 2，然后前往 [![Open **Settings** > **System** in your Home Assistant instance.](https://my.home-assistant.io/badges/system_dashboard.svg)](https://my.home-assistant.io/redirect/system_dashboard/)。接着，选择右上角的电源 [mdi:power] 图标，选择 **更多选项**，然后选择 **重启系统**。
   结果：将显示一个修复问题 **检测到多个数据盘**。
   - 出现该修复问题是因为系统 2 现在看到了两个名称相同的文件系统。重启期间，会与现有数据盘发生名称冲突，因为无法确定应使用哪个文件系统。这可能导致系统随机选择其中一个。因此您必须做出决定。
6. 打开该修复问题并选择以下选项之一：
   - 选择 **使用检测到的数据盘代替当前系统**。
     - 这将覆盖系统 2 当前的文件系统，改用您的外部数据盘。
     - 您将无法再访问当前的 Home Assistant 数据。它将被标记为非活动数据盘。
   - 如果您改变了使用外部数据盘的想法：
     - 拔出外部数据盘。
     - 如果由于某种原因无法拔出外部数据盘，请选择 **标记为非活动数据盘（重命名文件系统）**。
       - 这可确保重启后不会发生名称冲突。
       - 这也意味着您无法使用存储在外部磁盘上的文件系统。
       - 您将继续使用系统 2 当前的文件系统。

<!-- Accessing Home Assistant from the commandline-->
## 通过命令行使用 Home Assistant

在 [SSH 应用](/home-assistant/common-tasks/os/#installing-and-using-the-ssh-app) 的命令行中，你可以使用 `ha` 命令来获取日志、查看已连接硬件的详细信息等。

### Home Assistant

```bash
ha core check
ha core info
ha core logs
ha core options
ha core rebuild
ha core restart
ha core restart --safe-mode
ha core start
ha core stats
ha core stop
ha core update
```

### Supervisor

```bash
ha supervisor info
ha supervisor logs
ha supervisor reload
ha supervisor update
```

### 主机

```bash
ha host reboot
ha host shutdown
```

### 硬件

```bash
ha hardware info
ha hardware audio
```

### 使用示例

要将 Home Assistant 更新到特定版本，请使用以下命令：

```bash
ha core update --version x.y.z
```

将 `x.y.z` 替换为你想要的版本，例如 `--version 2026.12.0`。

你可以输入 `ha help` 来更好地了解 CLI 的功能：

```txt
The Home Assistant CLI is a small and simple command line utility that allows
you to control and configure different aspects of Home Assistant

Usage:
  ha [command]

Available Commands:
  apps              Install, update, remove and configure Home Assistant apps
  audio             Audio device handling.
  authentication    Authentication for Home Assistant users.
  available-updates Provides information about current pending updates
  backups           Create, restore and remove backups
  banner            Prints the CLI Home Assistant banner along with some useful information
  cli               Get information, update or configure the Home Assistant cli backend
  completion        Generate the autocompletion script for the specified shell
  core              Provides control of the Home Assistant Core
  dns               Get information, update or configure the Home Assistant DNS server
  docker            Docker backend specific for info and OCI configuration
  hardware          Provides hardware information about your system
  help              Help about any command
  host              Control the host/system that Home Assistant is running on
  info              Provides a general Home Assistant information overview
  jobs              Get information and manage running jobs
  mounts            Get information, update or configure mounts in Supervisor
  multicast         Get information, update or configure the Home Assistant Multicast
  network           Network specific for updating, info and configuration imports
  observer          Get information, update or configure the Home Assistant observer
  os                Operating System specific for updating, info and configuration imports
  refresh-updates   Reload stores and version information
  resolution        Resolution center of Supervisor, show issues and suggest solutions
  security          Get information and manage security functionality
  store             Install and update Home Assistant apps and manage stores
  supervisor        Monitor, control and configure the Home Assistant Supervisor
  time              Get information or configure Home Assistant OS time settings

Flags:
      --api-token string   Home Assistant Supervisor API token
      --config string      Optional config file (default is $HOME/.homeassistant.yaml)
      --endpoint string    Endpoint for Home Assistant Supervisor (default is 'supervisor')
  -h, --help               help for ha
      --log-level string   Log level (defaults to WARN)
      --no-progress        Disable the progress spinner
      --raw-json           Output raw JSON from the API

Use "ha [command] --help" for more information about a command.
```

### 控制台访问

你也可以通过直接连接的键盘和显示器（即控制台）访问 Home Assistant Operating System。

#### 从命令行清除数据盘

在 Home Assistant Operating System 中，`ha os datadisk wipe` 命令会清除数据盘。该命令会删除所有用户数据以及 Home Assistant Core、Supervisor 和所有已安装的应用。

命令 `ha os datadisk wipe` 会将数据分区（无论是 eMMC 内部分区、SD 卡，还是外接的数据盘）标记为在下次重启时清除。该命令会自动重启系统。重启后，数据将被清除。随后系统继续启动，并重新安装所有 Home Assistant 组件的最新版本。

`ha os datadisk wipe` 命令只能在本地终端中运行。请连接显示器和键盘并使用终端。

某些系统配有可清除数据盘的重置按钮。能否使用该按钮取决于你的系统：

- 如果你的 Home Assistant Yellow 搭载 Raspberry Pi Compute Module 5，请使用上述命令行步骤。
- 如果你的 Home Assistant Yellow 搭载 Raspberry Pi Compute Module 4，则有一个用于清除数据盘的红色硬件按钮。请按照[重置 Home Assistant Yellow](https://support.nabucasa.com/hc/articles/25463622043165) 中的步骤操作。
- 如果你的 Home Assistant Green，则有一个用于清除数据盘的黑色硬件按钮。请按照[重置 Home Assistant Green](https://support.nabucasa.com/hc/en-us/articles/25161225495837) 中的步骤操作。

#### 从命令行列出所有用户

在 Home Assistant Operating System 中，`ha auth list` 命令会列出你的 Home Assistant 中注册的所有用户。

`ha auth list` 命令只能在本地终端中运行。请连接显示器和键盘并使用终端。
