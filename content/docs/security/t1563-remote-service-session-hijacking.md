---
title: Remote Service Session Hijacking
subtitle: They take over a remote session that is already open.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
eye:finds
link:live session
door:steps in
:::

## How it works

Attackers may take control of preexisting sessions with remote services to move laterally in an environment. Users may use valid credentials to log into a service specifically designed to accept remote connections, such as telnet, SSH, and RDP. When a user logs into a service, a session will be established that will allow them to maintain a continuous interaction with that service.

Attackers may commandeer these sessions to carry out actions on remote systems. [Remote Service Session Hijacking](/docs/security/t1563-remote-service-session-hijacking) differs from use of [Remote Services](/docs/security/t1021-remote-services) because it hijacks an existing session rather than creating a new session using [Valid Accounts](/docs/security/t1078-valid-accounts).

## The flow

```mermaid
flowchart TD
    A(["Attacker: finds"]) --> B["live session"]
    B --> C["steps in"]
    B -. "you can notice it in" .-> D[/"Logon Session Creation"/]
    A -. "you can limit it with" .-> E{{"Disable or Remove Feature or Program"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [WannaCry](https://attack.mitre.org/software/S0366) | Malware | [WannaCry](https://attack.mitre.org/software/S0366) enumerates current remote desktop sessions and tries to execute the malware on each session. |
| [MEDUSA](https://attack.mitre.org/software/S1220) | Malware | [MEDUSA](https://attack.mitre.org/software/S1220) can be configured to capture SSH credentials via SSH hijacking. |

## What to collect so you can see it

- Logon Session Creation
- Process Creation
- Network Connection Creation
- Command Execution

## The different ways

- **SSH Hijacking** (T1563.001): Attackers may hijack a legitimate user's SSH session to move laterally within an environment.
- **RDP Hijacking** (T1563.002): Attackers may hijack a legitimate user’s remote desktop session to move laterally within an environment.

## How you would notice

- **Windows:** Detection of anomalous RDP or remote service session activity where a logon session is hijacked rather than newly created. Indicators include mismatched user credentials vs. active session tokens, service session takeovers without corresponding successful logon events, or RDP shadowing activity without user consent.
- **Linux:** Detection of SSH/Telnet session hijacking via discrepancies between authentication logs and active session tables. Attacker behavior includes reusing or stealing active PTY sessions, attaching to screen/tmux, or issuing commands without corresponding login events.
- **macOS:** Detection of hijacked VNC or SSH sessions on macOS where attackers take over an existing session rather than authenticating directly. Indicators include process execution from active sessions without new logon events, manipulation of TTY sessions, or anomalous network activity tied to dormant sessions.

## What helps

- **Disable or Remove Feature or Program:** Disable the remote service (ex: SSH, RDP, etc.) if it is unnecessary.
- **Network Segmentation:** Enable firewall rules to block unnecessary traffic between network security zones within a network.
- **Password Policies:** Set and enforce secure password policies for accounts.
- **Privileged Account Management:** Do not allow remote access to services as a privileged account unless necessary.
- **User Account Management:** Limit remote user permissions if remote access is necessary.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1563](https://attack.mitre.org/techniques/T1563) |
| **Tactic** | [Lateral Movement](/docs/security/tactic-lateral-movement) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.IR Infrastructure resilience, PR.AA Identity and access control |
| **D3FEND** | Network Isolation, Strong Password Policy, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
