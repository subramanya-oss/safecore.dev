---
title: System Service Discovery
subtitle: They list the background services to see what is running.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:asks
gear:services
list:an inventory
:::

## How it works

Attackers may try to gather information about registered local system services. Attackers may obtain information about services using tools as well as OS utility commands such as `sc query`, `tasklist /svc`, `systemctl --type=service`, and `net start`. Attackers may also gather information about schedule tasks via commands such as `schtasks` on Windows or `crontab -l` on Linux and macOS.

Attackers may use the information from [System Service Discovery](/docs/security/t1007-system-service-discovery) during automated discovery to shape follow-on behaviors, including whether or not the attacker fully infects the target and/or attempts specific actions.

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["services"]
    B --> C["an inventory"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can search for modifiable services that could be used for privilege escalation. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) can enumerate service and service permission information. |
| [Net](https://attack.mitre.org/software/S0039) | Tool | The `net start` command can be used in [Net](https://attack.mitre.org/software/S0039) to find information about Windows services. |
| [Tasklist](https://attack.mitre.org/software/S0057) | Tool | [Tasklist](https://attack.mitre.org/software/S0057) can be used to discover services running on a system. |
| [Cobalt Strike](https://attack.mitre.org/software/S0154) | Malware | [Cobalt Strike](https://attack.mitre.org/software/S0154) can enumerate services on compromised hosts. |

## What to collect so you can see it

- Process Creation
- Command Execution

## Where it has shown up

- During [Operation CuckooBees](https://attack.mitre.org/campaigns/C0012), the threat actors used the `net start` command as part of their initial reconnaissance.
- During [Operation Wocao](https://attack.mitre.org/campaigns/C0014), threat actors used the `tasklist` command to search for one of its backdoors.
- [APT1](https://attack.mitre.org/groups/G0006) used the commands `net start` and `tasklist` to get a listing of the services on the system.

## How you would notice

- **Windows:** Enumeration of services via native CLI tools (e.g., `sc query`, `tasklist /svc`, `net start`) or API calls via PowerShell and WMI.
- **Linux:** Execution of service management commands like `systemctl list-units`, `service --status-all`, or direct reading of `/etc/init.d`.
- **macOS:** Discovery via launchctl commands, or process enumeration using `ps aux | grep com.apple.` to identify daemons and services.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1007](https://attack.mitre.org/techniques/T1007) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
