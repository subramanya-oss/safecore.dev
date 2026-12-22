---
title: Remote Services
subtitle: They log in to other machines through normal remote access tools.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
key:stolen login
server:another machine
door:moves in
:::

## How it works

Attackers may use [Valid Accounts](/docs/security/t1078-valid-accounts) to log into a service that accepts remote connections, such as telnet, SSH, and VNC. The attacker may then perform actions as the logged-on user.

In an enterprise environment, servers and workstations can be organized into domains. Domains provide centralized identity management, allowing users to log in using one set of credentials across the entire network. If an attacker is able to obtain a set of valid domain credentials, they could log in to many different machines using remote access protocols such as secure shell (SSH) or remote desktop protocol (RDP). They could also log in to accessible SaaS or IaaS services, such as those that federate their identities to the domain, or management platforms for internal virtualization environments such as VMware vCenter.

::: details The longer story
Legitimate applications (such as [Software Deployment Tools](/docs/security/t1072-software-deployment-tools) and other administrative programs) may use [Remote Services](/docs/security/t1021-remote-services) to access remote hosts. For example, Apple Remote Desktop (ARD) on macOS is native software used for remote management. ARD leverages a blend of protocols, including [VNC](/docs/security/t1021-remote-services) to send the screen and control buffers and [SSH](/docs/security/t1021-remote-services) for secure file transfer. Attackers can abuse applications such as ARD to gain remote code execution and perform lateral movement. In versions of macOS prior to 10.14, an attacker can escalate an SSH session to an ARD session which enables an attacker to accept TCC (Transparency, Consent, and Control) prompts without user interaction and gain access to data.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: stolen login"]) --> B["another machine"]
    B --> C["moves in"]
    B -. "you can notice it in" .-> D[/"Logon Session Creation"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) contains modules for executing commands over SSH as well as in-memory VNC agent injection. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) tracks `TrustedHosts` and can move laterally to these targets via WinRM. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can enable/disable RDP connection and can start a remote desktop session using a browser web socket client. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) has the ability to use RPC for lateral movement. |
| [Koadic](https://attack.mitre.org/software/S0250) | Tool | [Koadic](https://attack.mitre.org/software/S0250) can enable remote desktop on the victim's machine. |

## What to collect so you can see it

- Logon Session Creation
- Process Creation
- Network Connection Creation
- Command Execution

## The different ways

- **Remote Desktop Protocol** (T1021.001): Attackers may use Valid Accounts to log into a computer using the Remote Desktop Protocol (RDP).
- **SMB/Windows Admin Shares** (T1021.002): Attackers may use Valid Accounts to interact with a remote network share using Server Message Block (SMB).
- **Distributed Component Object Model** (T1021.003): Attackers may use Valid Accounts to interact with remote machines by taking advantage of Distributed Component Object Model (DCOM).
- **SSH** (T1021.004): Attackers may use Valid Accounts to log into remote machines using Secure Shell (SSH).
- **VNC** (T1021.005): Attackers may use Valid Accounts to remotely control machines using Virtual Network Computing (VNC).
- **Windows Remote Management** (T1021.006): Attackers may use Valid Accounts to interact with remote systems using Windows Remote Management (WinRM).
- **Cloud Services** (T1021.007): Attackers may log into accessible cloud services within a compromised environment using Valid Accounts that are synchronized with or federated to on-premises user identities.
- **Direct Cloud VM Connections** (T1021.008): Attackers may use Valid Accounts to log directly into accessible cloud hosted compute infrastructure through cloud native methods.

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code with attempting to connect to other systems via FTP.
- [Aquatic Panda](https://attack.mitre.org/groups/G0143) used remote scheduled tasks to install malicious software on victim systems during lateral movement actions.
- [Ember Bear](https://attack.mitre.org/groups/G1003) uses valid network credentials gathered through credential harvesting to move laterally within victim networks, often employing the [Impacket](https://attack.mitre.org/software/S0357) framework to do so.

## How you would notice

- **Windows:** Logon via RDP or WMI by a user account followed by uncommon command execution, file manipulation, or lateral network connections.
- **Linux:** SSH session from new source IP followed by interactive shell or privilege escalation (e.g., sudo, su) and outbound lateral connection.
- **macOS:** Remote login via ARD or SSH followed by screensharingd process activity or modification of TCC-protected files.

## What helps

- **Audit:** Perform audits or scans of systems, permissions, insecure software, insecure configurations, etc. to identify potential weaknesses.
- **Disable or Remove Feature or Program:** If remote services, such as the ability to make direct connections to cloud virtual machines, are not required, disable these connection types where feasible. On ESXi servers, consider enabling lockdown mode, which disables direct access to an ESXi host and requires that the host be managed remotely using vCenter.
- **Limit Access to Resource Over Network:** Prevent unnecessary remote access to file shares, hypervisors, sensitive systems, etc. Mechanisms to limit access may include use of network concentrators, RDP gateways, etc.
- **Multi-factor Authentication:** Use multi-factor authentication on remote service logons where possible.
- **Password Policies:** Do not reuse local administrator account passwords across systems. Ensure password complexity and uniqueness such that the passwords cannot be cracked or guessed.
- **User Account Management:** Limit the accounts that may use remote services. Limit the permissions for accounts that are at higher risk of compromise; for example, configure SSH so users can only run specific programs.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1021](https://attack.mitre.org/techniques/T1021) |
| **Tactic** | [Lateral Movement](/docs/security/tactic-lateral-movement) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.IR Infrastructure resilience, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, Network Isolation, Multi-factor Authentication, Strong Password Policy, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows, IaaS, ESXi |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
