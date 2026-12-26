# KubeJS Scripts

A collection of standalone KubeJS scripts and mod compatibility fixes created while playing various modpacks.

## Scripts Included

| Script | Folder | Tested On | Description |
| :--- | :--- | :--- | :--- |
| [aether_pipe_capabilities.js](kubejs/startup_scripts/aether_pipe_capabilities.js) | [startup_scripts](kubejs/startup_scripts) | • MC 1.21.1 <br/>• NeoForge - 21.1.267 <br/>• The Aether 1.21.1-1.5.10 | Attaches item transfer capabilities to Aether machines so modded pipes can insert/extract items ([Issue #2825](https://github.com/The-Aether-Team/The-Aether/issues/2825)). |

## Installation

1. Download the `.js` file(s) you need.
2. Place them into the matching folder inside your Minecraft instance (`kubejs/startup_scripts/`, `kubejs/server_scripts/`, or `kubejs/client_scripts/`).
3. Restart the game (required for `startup_scripts`) or run `/reload` in-game for `server_scripts`.

## License & Modpack Permissions

All scripts in this repository are licensed under the **[Mozilla Public License 2.0 (MPL-2.0)](LICENSE)**.

- **Modpack developers:** You are free to include these scripts in public or private modpacks (CurseForge, Modrinth, etc.) without open-sourcing the rest of your modpack.
- **Modifications:** If you edit any of these `.js` files and redistribute them, those modified files must remain open source under **MPL-2.0** with the copyright and license header intact.
