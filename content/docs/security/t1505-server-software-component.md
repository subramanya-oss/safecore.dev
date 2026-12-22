---
title: Server Software Component
subtitle: They add a backdoor to a server, such as a web shell.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:plants
server:web server
door:backdoor
:::

## How it works

Attackers may abuse legitimate extensible development features of servers to establish persistent access to systems. Enterprise server applications may include features that allow developers to write and install software or scripts to extend the functionality of the main application. Attackers may install malicious components to extend and abuse server applications.

## The flow

```mermaid
flowchart TD
    A(["Attacker: plants"]) --> B["web server"]
    B --> C["backdoor"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Stuxnet](https://attack.mitre.org/software/S0603) | Malware | [Stuxnet](https://attack.mitre.org/software/S0603) used xp_cmdshell to store and execute SQL code. |
| [SPAWNCHIMERA](https://attack.mitre.org/software/S9024) | Malware | [SPAWNCHIMERA](https://attack.mitre.org/software/S9024) has created web shells that facilitate actions on the victim host. |
| [LightNeuron](https://attack.mitre.org/software/S0395) | Malware | [LightNeuron](https://attack.mitre.org/software/S0395) has used a malicious Microsoft Exchange transport agent for persistence. |
| [IceApple](https://attack.mitre.org/software/S1022) | Malware | [IceApple](https://attack.mitre.org/software/S1022) is an IIS post-exploitation framework, consisting of 18 modules that provide several functionalities. |
| [P.A.S. Webshell](https://attack.mitre.org/software/S0598) | Malware | [P.A.S. Webshell](https://attack.mitre.org/software/S0598) can gain remote access and execution on target web servers. |

## What to collect so you can see it

- Process Creation
- Application Log Content
- Scheduled Job Creation
- Network Traffic Flow

## The different ways

- **SQL Stored Procedures** (T1505.001): Attackers may abuse SQL stored procedures to establish persistent access to systems.
- **Transport Agent** (T1505.002): Attackers may abuse Microsoft transport agents to establish persistent access to systems.
- **Web Shell** (T1505.003): Attackers may backdoor web servers with web shells to establish persistent access to systems.
- **IIS Components** (T1505.004): Attackers may install malicious components that run on Internet Information Services (IIS) web servers to establish persistence.
- **Terminal Services DLL** (T1505.005): Attackers may abuse components of Terminal Services to enable persistent access to systems.
- **vSphere Installation Bundles** (T1505.006): Attackers may abuse vSphere Installation Bundles (VIBs) to establish persistent access to ESXi hypervisors.

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker had Claude Code discover and use pre-established stored procedures to query the victim database.

## How you would notice

- **Windows:** Installation of malicious IIS/Apache/SQL server modules that later execute command-line interpreters or establish outbound connections.
- **Linux:** Abuse of extensible server modules (e.g., Apache, Nginx, Tomcat) to load rogue plugins that initiate bash, connect to C2, or spawn reverse shells.
- **macOS:** Malicious use of webserver plugins (e.g., for nginx, PHP, Node.js) that execute AppleScript or open network sockets.

## What helps

- **Audit:** Regularly check component software on critical services that attackers may target for persistence to verify the integrity of the systems and identify if unexpected changes have been made.
- **Boot Integrity:** Enabling secure boot allows validation of software and drivers during initial system boot.
- **Code Signing:** Ensure all application component binaries are signed by the correct application developers.
- **Disable or Remove Feature or Program:** Consider disabling software components from servers when possible to prevent abuse by attackers.
- **Privileged Account Management:** Do not allow administrator accounts that have permissions to add component software on these services to be used for day-to-day operations that may expose them to potential attackers on unprivileged systems.
- **Restrict Registry Permissions:** Consider using Group Policy to configure and block modifications to service and other critical server parameters in the Registry.
- **User Account Management:** Enforce the principle of least privilege by limiting privileges of user accounts so only authorized accounts can modify and/or add server software components.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1505](https://attack.mitre.org/techniques/T1505) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, Linux, macOS, Network Devices, ESXi |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
