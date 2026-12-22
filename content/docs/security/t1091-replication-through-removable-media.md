---
title: Replication Through Removable Media
subtitle: They spread malware on USB sticks and other removable drives.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:copies itself
usb:a stick
laptop:next machine
:::

## How it works

Attackers may move onto systems, possibly those on disconnected or air-gapped networks, by copying malware to removable media and taking advantage of Autorun features when the media is inserted into a system and executes. In the case of Lateral Movement, this may occur through modification of executable files stored on removable media or by copying malware and renaming it to look like a legitimate file to trick users into executing it on a separate system. In the case of Initial Access, this may occur through manual manipulation of the media, modification of systems used to initially format the media, or modification to the media's firmware itself.

Mobile devices may also be used to infect PCs with malware if connected via USB. This infection may be achieved using devices (Android, iOS, etc.) and, in some instances, USB charging cables. For example, when a smartphone is connected to a system, it may appear to be mounted similar to a USB-connected disk drive. If malware that is compatible with the connected system is on the mobile device, the malware could infect the machine (especially if Autorun features are enabled).

## The flow

```mermaid
flowchart TD
    A(["Attacker: copies itself"]) --> B["a stick"]
    B --> C["next machine"]
    B -. "you can notice it in" .-> D[/"Drive Creation"/]
    A -. "you can limit it with" .-> E{{"Behavior Prevention on Endpoint"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [QakBot](https://attack.mitre.org/software/S0650) | Malware | [QakBot](https://attack.mitre.org/software/S0650) has the ability to use removable drives to spread through compromised networks. |
| [PlugX](https://attack.mitre.org/software/S0013) | Malware | [PlugX](https://attack.mitre.org/software/S0013) has copied itself to infected removable drives for propagation to other victim devices. |
| [Stuxnet](https://attack.mitre.org/software/S0603) | Malware | [Stuxnet](https://attack.mitre.org/software/S0603) can propagate via removable media using an autorun.inf file or the CVE-2010-2568 LNK vulnerability. |
| [Raspberry Robin](https://attack.mitre.org/software/S1130) | Malware | [Raspberry Robin](https://attack.mitre.org/software/S1130) has historically used infected USB media to spread to new victims. |
| [Ramsay](https://attack.mitre.org/software/S0458) | Malware | [Ramsay](https://attack.mitre.org/software/S0458) can spread itself by infecting other portable executable files on removable drives. |

## What to collect so you can see it

- Drive Creation
- File Creation
- Process Creation
- File Access

## Where it has shown up

- [APT28](https://attack.mitre.org/groups/G0007) uses a tool to infect connected USB devices and transmit itself to air-gapped computers when the infected USB device is inserted.
- [Aoqin Dragon](https://attack.mitre.org/groups/G1007) has used a dropper that employs a worm infection strategy using a removable device to breach a secure network environment.
- [Darkhotel](https://attack.mitre.org/groups/G0012)'s selective infector modifies executables stored on removable media as a method of spreading across computers.

## How you would notice

- **Windows:** Execution of files originating from removable media after drive mount, with correlation to file write activity, autorun usage, or lateral spread via staged tools.

## What helps

- **Behavior Prevention on Endpoint:** On Windows 10, enable Attack Surface Reduction (ASR) rules to block unsigned/untrusted executable files (such as .exe, .dll, or .scr) from running from USB removable drives.
- **Disable or Remove Feature or Program:** Disable Autorun if it is unnecessary. Disallow or restrict removable media at an organizational policy level if it is not required for business operations.
- **Limit Hardware Installation:** Limit the use of USB devices and removable media within a network.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1091](https://attack.mitre.org/techniques/T1091) |
| **Tactic** | [Initial Access](/docs/security/tactic-initial-access), [Lateral Movement](/docs/security/tactic-lateral-movement) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security |
| **D3FEND** | Process Analysis |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
