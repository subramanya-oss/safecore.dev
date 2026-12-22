---
title: Communication Through Removable Media
subtitle: They pass messages to cut-off machines using removable drives.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:orders
usb:carried by hand
laptop:offline machine
:::

## How it works

Attackers can perform command and control between compromised hosts on potentially disconnected networks using removable media to transfer commands from system to system. Both systems would need to be compromised, with the likelihood that an Internet-connected system was compromised first and the second through lateral movement by [Replication Through Removable Media](/docs/security/t1091-replication-through-removable-media). Commands and files would be relayed from the disconnected system to the Internet-connected system to which the attacker has direct access.

## The flow

```mermaid
flowchart TD
    A(["Attacker: orders"]) --> B["carried by hand"]
    B --> C["offline machine"]
    B -. "you can notice it in" .-> D[/"Drive Creation"/]
    A -. "you can limit it with" .-> E{{"Disable or Remove Feature or Program"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [CHOPSTICK](https://attack.mitre.org/software/S0023) | Malware | Part of [APT28](https://attack.mitre.org/groups/G0007)'s operation involved using [CHOPSTICK](https://attack.mitre.org/software/S0023) modules to copy itself to air-gapped machines, using files written to USB sticks to transfer data and command traffic. |
| [USBStealer](https://attack.mitre.org/software/S0136) | Malware | [USBStealer](https://attack.mitre.org/software/S0136) drops commands for a second victim onto a removable media drive inserted into the first victim, and commands are executed when the drive is inserted into the second victim. |

## What to collect so you can see it

- Drive Creation
- File Creation
- Process Creation

## Where it has shown up

- [APT28](https://attack.mitre.org/groups/G0007) uses a tool that captures information from air-gapped computers via an infected USB and transfers it to network-connected computer when the USB is inserted.
- Part of [APT28](https://attack.mitre.org/groups/G0007)'s operation involved using [CHOPSTICK](https://attack.mitre.org/software/S0023) modules to copy itself to air-gapped machines, using files written to USB sticks to transfer data and command traffic.
- [USBStealer](https://attack.mitre.org/software/S0136) drops commands for a second victim onto a removable media drive inserted into the first victim, and commands are executed when the drive is inserted into the second victim.

## How you would notice

- **Windows:** Behavioral sequence where removable media is mounted, files are written/updated, and subsequently read/executed on a separate host, suggesting removable-media relay communication.
- **Linux:** Detection of file write-access to USB-mount directories (e.g., /media/, /run/media/) followed by same-file access or execution on another host.
- **macOS:** Correlates removable volume mounts (disk arbitration) with file I/O events on that volume, followed by same file execution shortly after insert.

## What helps

- **Disable or Remove Feature or Program:** Disable Autoruns if it is unnecessary.
- **Operating System Configuration:** Disallow or restrict removable media at an organizational policy level if they are not required for business operations.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1092](https://attack.mitre.org/techniques/T1092) |
| **Tactic** | [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | PR.PS Platform security |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
