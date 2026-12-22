---
title: Boot or Logon Initialization Scripts
subtitle: They add a script that runs whenever the machine starts or someone logs in.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:a script
power:at startup
bug:runs again
:::

## How it works

Attackers may use scripts automatically executed at boot or logon initialization to establish persistence. Initialization scripts can be used to perform administrative functions, which may often execute other programs or send information to an internal logging server. These scripts can vary based on operating system and whether applied locally or remotely.

Attackers may use these scripts to maintain persistence on a single system. Depending on the access configuration of the logon scripts, either local credentials or an administrator account may be necessary.

::: details The longer story
An attacker may also be able to escalate their privileges since some boot or logon initialization scripts run with higher privileges.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: a script"]) --> B["at startup"]
    B --> C["runs again"]
    B -. "you can notice it in" .-> D[/"File Modification"/]
    A -. "you can limit it with" .-> E{{"Restrict File and Directory Permissions"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) | Malware | [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has used the domain’s NETLOGON share to distribute the malicious payload to all domain-joined systems. |
| [Attor](https://attack.mitre.org/software/S0438) | Malware | [Attor](https://attack.mitre.org/software/S0438)'s dispatcher can establish persistence via adding a Registry key with a logon script `HKEY_CURRENT_USER\Environment "UserInitMprLogonScript" `. |
| [Zebrocy](https://attack.mitre.org/software/S0251) | Malware | [Zebrocy](https://attack.mitre.org/software/S0251) performs persistence with a logon script via adding to the Registry key `HKCU\Environment\UserInitMprLogonScript`. |
| [jRAT](https://attack.mitre.org/software/S0283) | Malware | [jRAT](https://attack.mitre.org/software/S0283) can list and manage startup entries. |
| [SPAWNCHIMERA](https://attack.mitre.org/software/S9024) | Malware | [SPAWNCHIMERA](https://attack.mitre.org/software/S9024) has modified the boot process files within `/tmp/coreboot_fs/bin/init` to establish persistence. |

## What to collect so you can see it

- File Modification
- Process Creation
- Script Execution
- Windows Registry Key Modification

## The different ways

- **Logon Script (Windows)** (T1037.001): Attackers may use Windows logon scripts automatically executed at logon initialization to establish persistence.
- **Login Hook** (T1037.002): Attackers may use a Login Hook to establish persistence executed upon user logon.
- **Network Logon Script** (T1037.003): Attackers may use network logon scripts automatically executed at logon initialization to establish persistence.
- **RC Scripts** (T1037.004): Attackers may establish persistence by modifying RC scripts, which are executed during a Unix-like system’s startup.
- **Startup Items** (T1037.005): Attackers may use startup items automatically executed at boot initialization to establish persistence.

## Where it has shown up

- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) used malicious boot scripts to install the [Line Runner](https://attack.mitre.org/software/S1188) backdoor on victim devices.
- [APT29](https://attack.mitre.org/groups/G0016) has hijacked legitimate application-specific startup scripts to enable malware to execute on system startup.
- [APT41](https://attack.mitre.org/groups/G0096) used a hidden shell script in `/etc/rc.d/init.d` to use the `ADORE.XSEC`backdoor and `Adore-NG` rootkit.

## How you would notice

- **Windows:** Monitoring modification and execution of user or system logon scripts such as in registry Run keys or startup folders.
- **Linux:** Detection of changes or execution of shell initialization scripts like .bashrc, .profile, or /etc/profile for persistence.
- **macOS:** Monitoring for modification and execution of login hook scripts or LaunchAgents/LaunchDaemons used for persistence.

## What helps

- **Restrict File and Directory Permissions:** Restrict write access to logon scripts to specific administrators.
- **Restrict Registry Permissions:** Ensure proper permissions are set for Registry hives to prevent users from modifying keys for logon scripts that may lead to persistence.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1037](https://attack.mitre.org/techniques/T1037) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence), [Privilege Escalation](/docs/security/tactic-privilege-escalation) |
| **NIST CSF 2.0** | PR.AA Identity and access control |
| **D3FEND** | Local File Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
