---
title: Create or Modify System Process
subtitle: They install or change a service so their code keeps running.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:installs
gear:system service
bug:always on
:::

## How it works

Attackers may create or modify system-level processes to repeatedly execute malicious payloads as part of persistence. When operating systems boot up, they can start processes that perform background system functions. On Windows and Linux, these system processes are referred to as services. On macOS, launchd processes known as [Launch Daemon](/docs/security/t1543-create-or-modify-system-process) and [Launch Agent](/docs/security/t1543-create-or-modify-system-process) are run to finish system initialization and load user specific parameters.

Attackers may install new services, daemons, or agents that can be configured to execute at startup or a repeatable interval to establish persistence. Similarly, attackers may modify existing services, daemons, or agents to achieve the same effect.

::: details The longer story
Services, daemons, or agents may be created with administrator privileges but executed under root/SYSTEM privileges. Attackers may use this functionality to create or modify system processes to escalate privileges.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: installs"]) --> B["system service"]
    B --> C["always on"]
    B -. "you can notice it in" .-> D[/"File Modification"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can use built-in modules to modify service binaries and restore them to their original state. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can establish persistence by creating a new service. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can be used to establish persistence using a systemd service. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can terminate, suspend, and resume a process by PID. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194) contains a collection of Privesc-PowerUp modules that can discover and replace/modify service binaries, paths, and configs. |

## What to collect so you can see it

- File Modification
- Command Execution
- Service Creation
- Process Creation

## The different ways

- **Launch Agent** (T1543.001): Attackers may create or modify launch agents to repeatedly execute malicious payloads as part of persistence.
- **Systemd Service** (T1543.002): Attackers may create or modify systemd services to repeatedly execute malicious payloads as part of persistence.
- **Windows Service** (T1543.003): Attackers may create or modify Windows services to repeatedly execute malicious payloads as part of persistence.
- **Launch Daemon** (T1543.004): Attackers may create or modify Launch Daemons to execute malicious payloads as part of persistence.
- **Container Service** (T1543.005): Attackers may create or modify container or container cluster management tools that run as daemons, agents, or services on individual hosts.

## Where it has shown up

- [Akira _v2](https://attack.mitre.org/software/S1194) can create a child process for encryption.
- [BOLDMOVE](https://attack.mitre.org/software/S1184) can free all resources and terminate itself on victim machines.
- [BRICKSTORM](https://attack.mitre.org/software/S9015) has created a new background session and has spawned a child process of a parent process when it determines it is not running in its intended state.

## How you would notice

- **Windows:** Detects command-line or API-based creation/modification of Windows Services via `sc.exe`, `powershell.exe`, `services.exe`, or `ChangeServiceConfig`. Looks for creation/modification of autostart services via registry changes, file drops to `System32\services`, and anomalous parent-child process trees.
- **Linux:** Detects creation or modification of `systemd` service units, addition of cron jobs that invoke binaries on boot, or suspicious writes to `/etc/init.d/`. Monitors `chmod +x` and `systemctl` execution paths, especially from non-root parent processes.
- **macOS:** Detects creation or modification of `LaunchDaemon` or `LaunchAgent` plist files under `/Library/LaunchDaemons/`, `~/Library/LaunchAgents/`, or similar. Monitors execution of `launchctl`, property list edits, and file permission changes.

## What helps

- **Audit:** Use auditing tools capable of detecting privilege and service abuse opportunities on systems within an enterprise and correct them.
- **Behavior Prevention on Endpoint:** On Windows 10, enable Attack Surface Reduction (ASR) rules to prevent an application from writing a signed vulnerable driver to the system. On Windows 10 and 11, enable Microsoft Vulnerable Driver Blocklist to assist in hardening against third party-developed drivers.
- **Code Signing:** Enforce registration and execution of only legitimately signed service drivers where possible.
- **Limit Software Installation:** Restrict software installation to trusted repositories only and be cautious of orphaned software packages.
- **Operating System Configuration:** Ensure that Driver Signature Enforcement is enabled to restrict unsigned drivers from being installed.
- **Privileged Account Management:** Manage the creation, modification, use, and permissions associated to privileged accounts, including SYSTEM and root.
- **Restrict File and Directory Permissions:** Restrict read/write access to system-level process files to only select privileged users who have a legitimate need to manage system services.
- **Software Configuration:** Where possible, consider enforcing the use of container services in rootless mode to limit the possibility of privilege escalation or malicious effects on the host running the container.
- **User Account Management:** Limit privileges of user accounts and groups so that only authorized administrators can interact with system-level process changes and service configurations.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1543](https://attack.mitre.org/techniques/T1543) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence), [Privilege Escalation](/docs/security/tactic-privilege-escalation) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, Process Analysis, Executable Allowlisting, User Account Permissions, Local File Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Containers, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
