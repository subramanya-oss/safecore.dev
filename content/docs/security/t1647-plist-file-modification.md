---
title: Plist File Modification
subtitle: They edit a macOS settings file so their code runs.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:edits
file:plist file
bug:runs
:::

## How it works

Attackers may modify property list files (plist files) to enable other malicious activity, while also potentially evading and bypassing system defenses. macOS applications use plist files, such as the `info.plist` file, to store properties and configuration settings that inform the operating system how to handle the application at runtime. Plist files are structured metadata in key-value pairs formatted in XML based on Apple's Core Foundation DTD. Plist files can be saved in text or binary format.

Attackers can modify key-value pairs in plist files to influence system behaviors, such as hiding the execution of an application (i.e. [Hidden Window](/docs/security/t1564-hide-artifacts)) or running additional commands for persistence (ex: [Launch Agent](/docs/security/t1543-create-or-modify-system-process)/[Launch Daemon](/docs/security/t1543-create-or-modify-system-process) or [Re-opened Applications](/docs/security/t1547-boot-or-logon-autostart-execution)).

::: details The longer story
For example, attackers can add a malicious application path to the `~/Library/Preferences/com.apple.dock.plist` file, which controls apps that appear in the Dock. Attackers can also modify the `LSUIElement` key in an application’s `info.plist` file  to run the app in the background. Attackers can also insert key-value pairs to insert environment variables, such as `LSEnvironment`, to enable persistence via [Dynamic Linker Hijacking](/docs/security/t1574-hijack-execution-flow).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: edits"]) --> B["plist file"]
    B --> C["runs"]
    B -. "you can notice it in" .-> D[/"File Modification"/]
    A -. "you can limit it with" .-> E{{"Application Developer Guidance"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [XCSSET](https://attack.mitre.org/software/S0658) | Malware | In older versions, [XCSSET](https://attack.mitre.org/software/S0658) uses the `plutil` command to modify the `LSUIElement`, `DFBundleDisplayName`, and `CFBundleIdentifier` keys in the `/Contents/Info.plist` file to change how [XCSSET](https://attack.mitre.org/software/S0658) is visible on the system. In later versions, [XCSSET](https://attack.mitre.org/software/S0658) leverages a third-party notarized `dockutil` tool to modify the `.plist` file responsible for presenting applications to the user in the Dock and LaunchPad to point to a malicious application. |
| [Cuckoo Stealer](https://attack.mitre.org/software/S1153) | Malware | [Cuckoo Stealer](https://attack.mitre.org/software/S1153) can create and populate property list (plist) files to enable execution. |

## What to collect so you can see it

- File Modification
- Process Creation
- Command Execution

## Where it has shown up

- [Cuckoo Stealer](https://attack.mitre.org/software/S1153) can create and populate property list (plist) files to enable execution.
- In older versions, [XCSSET](https://attack.mitre.org/software/S0658) uses the `plutil` command to modify the `LSUIElement`, `DFBundleDisplayName`, and `CFBundleIdentifier` keys in the `/Contents/Info.plist` file to change how [XCSSET](https://attack.mitre.org/software/S0658) is visible on the system. In later versions, [XCSSET](https://attack.mitre.org/software/S0658) leverages a third-party notarized `dockutil` tool to modify the `.plist` file responsible for presenting applications to the user in the Dock and LaunchPad to point to a malicious application.

## How you would notice

- **macOS:** Monitor for unexpected modifications of plist files in persistence or configuration directories (e.g., ~/Library/LaunchAgents, ~/Library/Preferences, /Library/LaunchDaemons). Detect when modifications are followed by execution of new or unexpected binaries. Track use of utilities such as defaults, plutil, or text editors making changes to Info.plist files. Correlate file modifications with subsequent process launches or service starts that reference the altered plist.

## What helps

- **Application Developer Guidance:** Ensure applications are using Apple's developer guidance which enables hardened runtime.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1647](https://attack.mitre.org/techniques/T1647) |
| **Tactic** | [Defense Impairment](/docs/security/tactic-defense-impairment) |
| **NIST CSF 2.0** | PR.PS Platform security |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | macOS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
