---
title: Service Stop
subtitle: They stop important services.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:stop
gear:a service
flame:outage
:::

## How it works

Attackers may stop or disable services on a system to render those services unavailable to legitimate users. Stopping critical services or processes can inhibit or stop response to an incident or aid in the attacker's overall objectives to cause damage to the environment.

Attackers may accomplish this by disabling individual services of high importance to an organization, such as `MSExchangeIS`, which will make Exchange content inaccessible. In some cases, attackers may stop or disable many or all services to render systems unusable. Services or processes may not allow for modification of their data stores while running. Attackers may stop services or processes to conduct [Data Destruction](/docs/security/t1485-data-destruction) or [Data Encrypted for Impact](/docs/security/t1486-data-encrypted-for-impact) on the data stores of services like Exchange and SQL Server, or on virtual machines hosted on ESXi infrastructure.

::: details The longer story
Threat actors may also disable or stop service in cloud environments. For example, by leveraging the `DisableAPIServiceAccess` API in AWS, a threat actor may prevent the service from creating service-linked roles on new accounts in the AWS Organization.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: stop"]) --> B["a service"]
    B --> C["outage"]
    B -. "you can notice it in" .-> D[/"Service Metadata"/]
    A -. "you can limit it with" .-> E{{"Network Segmentation"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Vidar](https://attack.mitre.org/software/S9050) | Malware | [Vidar](https://attack.mitre.org/software/S9050) has used the function `TerminateProcess` to terminate processes. [Vidar](https://attack.mitre.org/software/S9050) has forcefully terminated a process named Devil.exe using the command `C:\Windows\System32\cmd.exe” /c taskkill /im Devil.exe /f`. |
| [Qilin](https://attack.mitre.org/software/S1242) | Malware | [Qilin](https://attack.mitre.org/software/S1242) can terminate specific services on compromised hosts. |
| [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) | Malware | [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has terminated active processes on the victim device. [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has stopped Windows services using `sc config <service name> start=disabled`, `net stop <service name>` and `sc stop <service name>`. [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has also disabled running processes using the `taskkill` command for specified processes. |
| [InvisibleFerret](https://attack.mitre.org/software/S1245) | Malware | [InvisibleFerret](https://attack.mitre.org/software/S1245) has terminated Chrome and Brave browsers using the `taskkill` command on Windows and the `killall` command on other systems such as Linux and macOS. [InvisibleFerret](https://attack.mitre.org/software/S1245) has also used it’s `ssh_kill` command to terminate Chrome and Brave browser processes. |
| [REvil](https://attack.mitre.org/software/S0496) | Malware | [REvil](https://attack.mitre.org/software/S0496) has the capability to stop services and kill processes. |

## What to collect so you can see it

- Service Metadata
- Process Creation
- Logon Session Metadata
- Service Creation

## Where it has shown up

- [Indrik Spider](https://attack.mitre.org/groups/G0119) has used [PsExec](https://attack.mitre.org/software/S0029) to stop services prior to the execution of ransomware.
- [Kimsuky](https://attack.mitre.org/groups/G0094) has disabled actively running virtual environments using the `KillMe` function to include VMware, Microsoft Hypervisors, and VirtualBox.
- [LAPSUS$](https://attack.mitre.org/groups/G1004) has shut down virtual machines from within a victim's on-premise VMware ESXi infrastructure.

## How you would notice

- **Windows:** Attacker disables or stops critical services (e.g., Exchange, SQL, AV, endpoint monitoring) using native utilities or API calls, often preceding destructive actions (T1485, T1486). Behavioral chain: Elevated execution context + stop-service or sc.exe or ChangeServiceConfigW + terminated or disabled service + possible follow-up file manipulation.
- **Linux:** Attacker executes systemctl or service stop targeting high-value services (e.g., mysql, sshd), possibly followed by rm or shred against data stores. Behavioral chain: sudo/su usage + stop command + /var/log/messages or syslog entries + file access/delete.
- **macOS:** Use of launchctl to stop services or kill critical background processes (e.g., securityd, com.apple.*), typically followed by command-line tools like rm or diskutil. Behavioral chain: Terminal or remote shell + launchctl bootout/disable + process termination + follow-on modification.

## What helps

- **Network Segmentation:** Operate intrusion detection, analysis, and response systems on a separate network from the production environment to lessen the chances that an attacker can see and interfere with critical response functions.
- **Out-of-Band Communications Channel:** Develop and enforce security policies that include the use of out-of-band communication channels for critical communications during a security incident.
- **Restrict File and Directory Permissions:** Ensure proper process and file permissions are in place to inhibit attackers from disabling or interfering with critical services.
- **Restrict Registry Permissions:** Ensure proper registry permissions are in place to inhibit attackers from disabling or interfering with critical services.
- **User Account Management:** Limit privileges of user accounts and groups so that only authorized administrators can interact with service changes and service configurations.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1489](https://attack.mitre.org/techniques/T1489) |
| **Tactic** | [Impact](/docs/security/tactic-impact) |
| **NIST CSF 2.0** | PR.IR Infrastructure resilience, RS.CO Response communication, PR.AA Identity and access control |
| **D3FEND** | Network Isolation, Local File Permissions, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, IaaS, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
