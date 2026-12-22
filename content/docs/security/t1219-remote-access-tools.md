---
title: Remote Access Tools
subtitle: They install ordinary remote-support software and use it for control.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
box:support tool
laptop:your machine
eye:remote control
:::

## How it works

An attacker may use legitimate remote access tools to establish an interactive command and control channel within a network. Remote access tools create a session between two trusted hosts through a graphical interface, a command line interaction, a protocol tunnel via development or management software, or hardware-level access such as KVM (Keyboard, Video, Mouse) over IP solutions. Desktop support software (usually graphical interface) and remote management software (typically command line interface) allow a user to control a computer remotely as if they are a local user inheriting the user or software permissions. This software is commonly used for troubleshooting, software installation, and system management. Attackers may similarly abuse response features included in EDR and other defensive tools that enable remote access.

Remote access tools may be installed and used post-compromise as an alternate communications channel for redundant access or to establish an interactive remote desktop session with the target system. It may also be used as a malware component to establish a reverse connection or back-connect to a service or attacker-controlled system.

::: details The longer story
Installation of many remote access tools may also include persistence (e.g., the software's installation routine creates a [Windows Service](/docs/security/t1543-create-or-modify-system-process)). Remote access modules/features may also exist as part of otherwise existing software (e.g., Google Chrome’s Remote Desktop).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: support tool"]) --> B["your machine"]
    B --> C["remote control"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Disable or Remove Feature or Program"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [TrickBot](https://attack.mitre.org/software/S0266) | Malware | [TrickBot](https://attack.mitre.org/software/S0266) uses vncDll module to remote control the victim machine. |
| [Qilin](https://attack.mitre.org/software/S1242) | Malware | [Qilin](https://attack.mitre.org/software/S1242) can use the Splashtop remote management service (SRManager.exe) to execute the Linux ransomware binary directly on Windows systems. |
| [RTM](https://attack.mitre.org/software/S0148) | Malware | [RTM](https://attack.mitre.org/software/S0148) has the capability to download a VNC module from command and control (C2). |
| [InvisibleFerret](https://attack.mitre.org/software/S1245) | Malware | [InvisibleFerret](https://attack.mitre.org/software/S1245) has used remote access software including AnyDesk client through the “adc” module. [InvisibleFerret](https://attack.mitre.org/software/S1245) has also downloaded the AnyDesk client should it not already exist on the compromised host by searching for `C:/Program Files(x86)/AnyDesk/AnyDesk.exe`. |
| [Hildegard](https://attack.mitre.org/software/S0601) | Malware | [Hildegard](https://attack.mitre.org/software/S0601) has established tmate sessions for C2 communications. |

## What to collect so you can see it

- Process Creation
- File Creation
- Network Connection Creation
- Service Creation

## The different ways

- **IDE Tunneling** (T1219.001): Attackers may abuse Integrated Development Environment (IDE) software with remote development features to establish an interactive command and control channel on target systems within a network.
- **Remote Desktop Software** (T1219.002): An attacker may use legitimate desktop support software to establish an interactive command and control channel to target systems within networks.
- **Remote Access Hardware** (T1219.003): An attacker may use legitimate remote access hardware to establish an interactive command and control channel to target systems within networks.

## Where it has shown up

- During [Night Dragon](https://attack.mitre.org/campaigns/C0002), threat actors used several remote administration tools as persistent infiltration channels.
- During [Operation AkaiRyū](https://attack.mitre.org/campaigns/C0060), [MirrorFace](https://attack.mitre.org/groups/G1054) used remote access tools including PuTTY.
- [Akira](https://attack.mitre.org/groups/G1024) uses legitimate utilities such as AnyDesk and PuTTy for maintaining remote access to victim environments.

## How you would notice

- **Windows:** Chain of remote access tool behavior: (1) initial execution of remote-control/assist agent or GUI under user context; (2) persistence via service or autorun; (3) long-lived outbound connection/tunnel to external infrastructure; (4) interactive control signals such as shell or file-manager child processes spawned by the RAT parent.
- **Linux:** Sequence of RAT agent execution, systemd persistence, and long-lived external egress; optional interactive shells spawned from the agent.
- **macOS:** Electron/GUI or headless RAT execution followed by LaunchAgent/Daemon persistence and persistent external connections; interactive children (osascript/sh/curl) spawned by parent.

## What helps

- **Disable or Remove Feature or Program:** Consider disabling unnecessary remote connection functionality, including both unapproved software installations and specific features built into supported applications.
- **Execution Prevention:** Use application control to mitigate installation and use of unapproved software that can be used for remote access.
- **Filter Network Traffic:** Properly configure firewalls, application firewalls, and proxies to limit outgoing traffic to sites and services used by remote access software.
- **Limit Hardware Installation:** Block the use of IP-based KVM devices within the network if they are not required.
- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures may be able to prevent traffic to remote access services.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1219](https://attack.mitre.org/techniques/T1219) |
| **Tactic** | [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.IR Infrastructure resilience, DE.CM Continuous monitoring |
| **D3FEND** | Executable Allowlisting, Executable Denylisting, Network Traffic Filtering, Network Traffic Analysis |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
