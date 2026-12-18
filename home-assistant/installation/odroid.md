> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# ODROID

## 安装 Home Assistant Operating System

Home Assistant Operating System 已安装并可访问后，您可以继续进行入门设置。

<a href="/home-assistant/getting-started/onboarding/" class="link-card next-step">
    <div class="material-card text">
        <p><iconify-icon inline icon=""></iconify-icon>&nbsp;&nbsp;Onboarding</p>
        <svg viewBox="0 0 24 24"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" /></svg>

```
</div>
```

</a>

## 刷写 ODROID-N2+

通过板子正面的 USB-OTG 接口将设备直接连接到电脑，即可将 Home Assistant 刷写到 ODROID-N2+。该设备内置 Petitboot 引导加载程序，可使 ODROID-N2+ 的存储器像 U 盘一样显示。

_所有这些说明同样适用于 ODROID-N2（非 plus 版本）。_

### 所需物品

要使用 Petitboot 和 OTG-USB 刷写 eMMC，您需要以下物品：

- HDMI 线缆和显示器
- USB 键盘
- USB 2.0 转 micro-USB 线缆
- 如果您的板子来自 Home Assistant Blue：需要 2 号内六角扳手来打开外壳

### 启用 SPI 启动模式

要启用 SPI 启动模式：

1. 拔掉电源线，关闭 ODROID-N2+ 的电源。

2. 拆下外壳。

   ![拆下外壳后的照片](/home-assistant/images/hassio/screenshots/case-removed.jpg)

3. 找到启动模式切换开关，将其从 MMC 拨到 SPI。

   ![SPI 切换开关的照片](/home-assistant/images/hassio/screenshots/toggle_spi.jpg)

4. 通过板子正面的 USB-OTG 端口将 ODROID-N2+ 直接连接到电脑。

5. 将 USB 键盘和显示器（通过 HDMI）连接到您的 ODROID-N2+。

6. 插上电源线，为 ODROID-N2+ 通电。

### 启用 U 盘模式

ODROID-N2+ 设置为 SPI 启动模式并通电后，会启动进入终端。要启用 U 盘模式：

1. 从菜单中选择 `Exit to shell`。

   ![退出到 shell](/home-assistant/images/hassio/screenshots/exit-shell.png)

:::note
使用命令行时，可能会返回以下消息：
`can't access tty; job control turned off.`
您可以放心忽略此消息并继续进行安装
:::

1. 在控制台中使用以下命令确认存储设备节点：

   ```bash
   ls /dev/mmc*
   ```

2. 使用 `ums` 命令将 ODROID-N2+ 上的存储设备设置为大容量存储设备（USB 大容量存储模式）。
   这会将 ODROID-N2+ 和 OTG 配置为读卡器：

   ```bash
   ums /dev/mmcblk0
   ```

### 刷写 Home Assistant

1. 通过 ODROID-N2+ 正面的 micro-USB 端口将 ODROID-N2+ 连接到电脑。

2. 当 ODROID-N2 被识别为 USB 连接的存储设备后，您可以使用 [Etcher](https://www.balena.io/etcher/) 刷写 eMMC。
   - 使用适用于 [ODROID-N2+](https://github.com/home-assistant/operating-system/releases/download//haos_odroid-n2-.img.xz) 的最新稳定版 Home Assistant OS（haos_odroid-n2-.img.xz）。
   - 在 Balena 中，使用**从文件刷写**。**从 URL 刷写**并非在所有系统上都能使用。

3. 刷写过程完成后，将 ODROID-N2+ 从电脑上断开。
   - 拔掉电源线。
   - 拔掉 USB 和 HDMI 线缆。
   - 确保将启动模式切换开关拨回 MMC。

4. 将 ODROID 装回外壳。

5. 使用以太网线缆将 ODROID-N2+ 连接到网络，确保可以访问互联网，然后插上电源。

6. 如果您的路由器支持 mDNS，您可以通过 `http://homeassistant.local`. 访问您的安装实例
   - 如果您的网络不支持 mDNS，则必须使用 ODROID-N2+ 的 IP 地址来代替 `homeassistant.local`。例如，`http://192.168.0.9`.
   - 您应该可以在路由器的管理界面中找到 ODROID-N2+ 的 IP 地址。
   - 如果 Home Assistant 未使用默认的 http 端口，请在地址后添加 `:8123`。例如，`http://homeassistant.local:8123`.

7. 继续[入门引导](/home-assistant/getting-started/onboarding/index.md)。

## 刷写 ODROID-M1S

通过开发板正面的 USB-OTG 接口将设备直接连接到电脑，即可将 Home Assistant 刷写到 ODROID-M1S 上。
与其他 ODROID 开发板不同，M1S 没有用于安装可选 <abbr title="embedded MultiMediaCard">eMMC</abbr> 模块的插槽。它也没有用于存放专用引导加载程序的独立闪存芯片。
相反，M1S 直接在板上焊接了一个内置的 64GB <abbr title="embedded MultiMediaCard">eMMC</abbr>，默认情况下其中存放着引导加载程序。本指南将向您介绍如何将 Home Assistant Operating System 安装到内置的 <abbr title="embedded MultiMediaCard">eMMC</abbr> 上。

<ins>**警告：</ins> 安装 Home Assistant OS 会将 <abbr title="embedded MultiMediaCard">eMMC</abbr> 上的固件和 <abbr title="secondary program loader">SPL</abbr> 替换为 Home Assistant OS 提供的主线版本。因此，将无法再使用带有 EMMC2UMS 镜像的 SD 卡，因为主线 <abbr title="secondary program loader">SPL</abbr> 目前（2024 年 2 月）与 EMMC2UMS 镜像中的 U-Boot 不兼容。这对正常使用没有任何影响，只是如果您想恢复到 Hardkernel 提供的操作系统，过程会更加复杂（参见 [HK Recovery](#hk-recovery)）。**

### 您需要准备什么

要使用 <abbr title="USB-On-The-Go">USB-OTG</abbr> 刷写您的 <abbr title="embedded MultiMediaCard">eMMC</abbr>，您需要准备以下物品：

- 一张小容量 SD 卡
- 另一台电脑
- USB 2.0 转 micro-USB 数据线
- 特殊的 Hardkernel eMMC 转 USB 大容量存储镜像

### 启动进入大容量存储模式

（这些步骤与官方 [Hardkernel wiki](https://wiki.odroid.com/odroid-m1s/getting_started/os_installation_guide?redirect=1#install_over_usb_from_pc) 页面上的步骤完全相同。）

1. 下载 [ODROID-M1S_EMMC2UMS.img](https://dn.odroid.com/RK3566/ODROID-M1S/Installer/ODROID-M1S_EMMC2UMS.img)。
2. 使用 [balena Etcher](https://www.balena.io/etcher/) 或其他工具将 UMS 工具刷写到 SD 卡上。
   - 使用**从文件刷写**。**从 URL 刷写**并非在所有系统上都能使用。
     （balena Etcher 会提示刷写过程中出了点问题。您可以忽略此消息）
3. 将该 SD 卡插入您的 ODROID-M1S 并启动。

### 刷写 Home Assistant M1S

1. 下载适用于 [ODROID-M1S](https://github.com/home-assistant/operating-system/releases/download//haos_odroid-m1s-.img.xz) 的最新稳定版 Home Assistant OS。
2. 除了要刷写的 HAOS 镜像不同（M1S 版本而非 N2+ 版本）之外，您可以按照[此处](/home-assistant/installation/odroid/index.md#flashing-home-assistant)的 N2+ 分步刷写指南进行操作。

#### _HK Recovery_

如果您想将 M1S 恢复到 Hardkernel 的初始状态，就必须恢复 HK 的引导加载程序。
要将 eMMC 重新刷写为您选择的操作系统，一种可靠的方法是使用 Home Assistant OS 刷写 EMMC2UMS 镜像，该镜像会将 ODROID-M1S 变成 USB 大容量存储设备。刷写 EMMC2UMS 镜像后，您就可以再次刷写任何操作系统。您需要一根 micro USB 数据线将 ODROID-M1S 连接到电脑。

注意：这些命令会导致您当前的 Home Assistant OS 安装无法启动！

使用本地终端（HDMI/键盘）访问系统控制台。在 Home Assistant CLI（命令行）中，输入 `login` 进入 root shell，然后使用 `curl` 下载镜像，并使用 `dd` 将其写入 eMMC 块设备：

```sh
curl -L -A "Mozilla/5.0" https://dn.odroid.com/RK3566/ODROID-M1S/Installer/ODROID-M1S_EMMC2UMS.img | sudo dd of=/dev/mmcblk0 bs=4M status=progress conv=fsync
```

这样，在取出 SD 卡后，设备将在下次启动时进入 UMS 模式。按照[从电脑通过 USB 安装](https://wiki.odroid.com/odroid-m1s/getting_started/os_installation_guide#install_over_usb_from_pc)的说明安装其他操作系统。

[generic-x86-64]: https://github.com/home-assistant/operating-system/releases/download//haos_generic-x86-64-.img.xz

## 安装 Home Assistant Container

以下说明适用于在您自行管理的容器环境中运行 Home Assistant Container 的安装方式。任何兼容 [OCI](https://opencontainers.org/) 的运行时都可以使用，但本指南将重点介绍使用 Docker 进行安装。

:::note
此安装类型**无法使用应用**。如果您想使用应用，则需要使用其他安装类型。推荐使用 Home Assistant Operating System。请查看[安装类型概览表](/home-assistant/installation/index.md#about-installation-types)以了解各类型之间的差异。
:::

:::important
<b>前提条件</b>
本指南假设您已经设置好操作系统并安装了容器运行时（如 Docker）。

如果您使用 Docker，则需要 Docker Engine 23.0.0 或更高版本。Docker _Desktop_ 无法使用；您必须使用 Docker _Engine_。
:::

### 平台安装

使用 Docker 安装非常简单。请调整以下命令，使得：

- `/PATH_TO_YOUR_CONFIG` 指向您希望存储配置并运行它的文件夹。请确保保留 `:/config` 部分。
- `MY_TIME_ZONE` 是一个 [tz 数据库名称](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)，例如 `TZ=America/Los_Angeles`。
- D-Bus 是可选的，但如果您计划使用[蓝牙集成](/home-assistant/integrations/bluetooth.md)，则是必需的。

  ```bash
    docker run -d \
      --name homeassistant \
      --privileged \
      --restart=unless-stopped \
      --stop-timeout 60 \
      -e TZ=MY_TIME_ZONE \
      -v /PATH_TO_YOUR_CONFIG:/config \
      -v /run/dbus:/run/dbus:ro \
      --network=host \
      {{ site.installation.container }}:{{ include.tag | default: 'stable' }}
  ```

````bash
    # 如果返回 "Image is up to date"，则可以到此为止
    docker pull {{ site.installation.container }}:{{ include.tag | default: 'stable' }}
    ```

```bash
    # 停止正在运行的容器
    docker stop homeassistant
    ```

```bash
    # 将其从 Docker 的容器列表中移除
    docker rm homeassistant
    ```

```bash
    # 最后，启动一个新容器
    docker run -d \
      --name homeassistant \
      --restart=unless-stopped \
      --stop-timeout 60 \
      --privileged \
      -e TZ=MY_TIME_ZONE \
      -v /PATH_TO_YOUR_CONFIG:/config \
      -v /run/dbus:/run/dbus:ro \
      --network=host \
      {{ site.installation.container }}:{{ include.tag | default: 'stable' }}
    ```

Home Assistant Container 运行后，应可通过 `http://<host>:8123` 访问 Home Assistant（将 <host> 替换为系统的主机名或 IP 地址）。您可以继续进行初始设置。

<a href="/home-assistant/getting-started/onboarding/" class="link-card next-step">
    <div class="material-card text">
        <p><iconify-icon inline icon=""></iconify-icon>&nbsp;&nbsp;Onboarding</p>
        <svg viewBox="0 0 24 24"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" /></svg>

    </div>
</a>

### 重启 Home Assistant

如果您更改了配置，则必须重启服务器。为此您有 3 种选择。

1. 前往 [![Open **Settings** > **System** in your Home Assistant instance.](https://my.home-assistant.io/badges/system_dashboard.svg)](https://my.home-assistant.io/redirect/system_dashboard/)。在右上角，选择电源 [mdi:power] 图标，选择**重启 Home Assistant**，然后选择**重启**。
2. 前往 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，选择**重启 Home Assistant** 动作(`homeassistant.restart`)，然后选择**执行动作**。
3. 从终端重启。

有关应用更改的其他方式（例如无需重启的快速重载），请参阅[重载、重启、重新启动和关闭](/home-assistant/common-tasks/general/restarting/#which-option-to-use)。

### 留出时间进行正常关闭

当容器停止或重启时，Docker 会发送 `SIGTERM`，然后在超时后强制停止容器，默认超时为 10 秒。Home Assistant 可能需要更长时间来关闭其数据库。如果它在完成之前被停止，下次启动时会记录如下警告：

```txt
Ended unfinished session
The system could not validate that the sqlite3 database at //config/home-assistant_v2.db was shutdown cleanly
````

要给关闭过程更多时间，请增加超时时间：

超时是一个上限，而不是延迟：一旦 Home Assistant 退出，Docker 就会继续执行。

:::note
此设置在容器创建时生效，因此重启现有容器会保留其创建时的超时设置。在 `compose.yaml` 中更改该值后，`docker compose up -d` 会重新创建容器，因为其配置已发生更改。如果容器未被重新创建，请使用 `docker compose up -d --force-recreate`。使用 Docker CLI 时，请移除容器并使用新选项重新运行。
:::

### Docker compose

:::tip
`docker compose` 应该[已经安装](https://www.docker.com/blog/announcing-compose-v2-general-availability/)在您的系统上。如果没有，您可以[手动](https://docs.docker.com/compose/install/linux/)安装。
:::

随着 Docker 命令变得越来越复杂，切换到 `docker compose` 可能更为合适，并且支持在故障或系统重启时自动重启。创建一个 `compose.yaml` 文件：

```yaml
  services:
    homeassistant:
      container_name: homeassistant
      image: "{{ include.image | default: site.installation.container }}:{{ include.tag | default: 'stable' }}"
      volumes:
        - /PATH_TO_YOUR_CONFIG:/config
        - /etc/localtime:/etc/localtime:ro
        - /run/dbus:/run/dbus:ro
      restart: unless-stopped
      stop_grace_period: 60s
      privileged: true
      network_mode: host
      environment:
        TZ: Europe/Amsterdam
```

通过运行以下命令启动：

```bash
docker compose up -d
```

Home Assistant Container 运行后，应可通过 `http://<host>:8123` 访问 Home Assistant（将 <host> 替换为系统的主机名或 IP 地址）。您可以继续进行初始设置。

<a href="/home-assistant/getting-started/onboarding/" class="link-card next-step">
    <div class="material-card text">
        <p><iconify-icon inline icon=""></iconify-icon>&nbsp;&nbsp;Onboarding</p>
        <svg viewBox="0 0 24 24"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" /></svg>

```
</div>
```

</a>

### 暴露设备

要使用 Zigbee 或其他需要访问设备的集成，您需要将相应的设备映射到容器中。确保运行容器的用户具有访问 `/dev/tty*` 文件的正确权限，然后将设备映射添加到您的容器指令中：

### 优化

Home Assistant Container 使用替代的内存分配库 [jemalloc](http://jemalloc.net/)，以实现更好的内存管理和 Python 运行时加速。

由于所使用的 jemalloc 配置可能会在页大小大于 4K 的某些硬件（如某些特定的基于 ARM64 的 SoC）上引发问题，因此可以通过传入环境变量 `DISABLE_JEMALLOC`（任意值）来禁用它，例如：

错误消息 `<jemalloc>: Unsupported system page size` 是一个已知的迹象。

_我们通过本文章中的链接获得的购买会收取佣金。_
