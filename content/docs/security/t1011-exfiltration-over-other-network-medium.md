---
title: Exfiltration Over Other Network Medium
subtitle: They send data out over a second route, such as Bluetooth or a phone link.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:data
phone:side channel
globe:gone
:::

## How it works

Attackers may attempt to exfiltrate data over a different network medium than the command and control channel. If the command and control network is a wired Internet connection, the exfiltration may occur, for example, over a WiFi connection, modem, cellular data connection, Bluetooth, or another radio frequency (RF) channel.

Attackers may choose to do this if they have sufficient access or proximity, and the connection might not be secured or defended as well as the primary Internet-connected channel because it is not routed through the same enterprise network.

## The flow

```mermaid
flowchart TD
    A(["Attacker: data"]) --> B["side channel"]
    B --> C["gone"]
    B -. "you can notice it in" .-> D[/"Network Traffic Content"/]
    A -. "you can limit it with" .-> E{{"Disable or Remove Feature or Program"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Flame](https://attack.mitre.org/software/S0143) | Malware | [Flame](https://attack.mitre.org/software/S0143) has a module named BeetleJuice that contains Bluetooth functionality that may be used in different ways, including transmitting encoded information from the infected system over the Bluetooth protocol, acting as a Bluetooth beacon, and identifying other Bluetooth devices in the vicinity. |

## What to collect so you can see it

- Network Traffic Content
- Network Connection Creation
- File Creation
- Command Execution

## The different ways

- **Exfiltration Over Bluetooth** (T1011.001): Attackers may attempt to exfiltrate data over Bluetooth rather than the command and control channel.

## How you would notice

- **Windows:** Execution of file transfer or network access activity through non-primary interfaces (e.g., WiFi, Bluetooth, cellular) by processes not typically associated with such behavior (e.g., rundll32, powershell, regsvr32).
- **Linux:** Use of `rfkill`, `nmcli`, or low-level tools (e.g., `iw`, `hcitool`, `pppd`) to enable alternate interfaces followed by data transfer via non-primary NICs.
- **macOS:** AppleScript or system calls to activate WiFi/Bluetooth interfaces (`networksetup`, `blueutil`), followed by exfiltration via AirDrop, cloud sync, or network socket.

## What helps

- **Disable or Remove Feature or Program:** Disable WiFi connection, modem, cellular data connection, Bluetooth, or another radio frequency (RF) channel in local computer security settings or by group policy if it is not needed within an environment.
- **Operating System Configuration:** Prevent the creation of new network adapters where possible.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1011](https://attack.mitre.org/techniques/T1011) |
| **Tactic** | [Exfiltration](/docs/security/tactic-exfiltration) |
| **NIST CSF 2.0** | PR.PS Platform security |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
