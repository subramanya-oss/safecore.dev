---
title: Modify System Image
subtitle: They modify a network device's operating system.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:patches
chip:device image
door:hidden control
:::

## How it works

Attackers may make changes to the operating system of embedded network devices to weaken defenses and provide new capabilities for themselves.  On such devices, the operating systems are typically monolithic and most of the device functionality and capabilities are contained within a single file.

To change the operating system, the attacker typically only needs to affect this one file, replacing or modifying it.  This can either be done live in memory during system runtime for immediate effect, or in storage to implement the change on the next boot of the network device.

## The flow

```mermaid
flowchart TD
    A(["Attacker: patches"]) --> B["device image"]
    B --> C["hidden control"]
    B -. "you can notice it in" .-> D[/"Command Execution"/]
    A -. "you can limit it with" .-> E{{"Boot Integrity"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [DRYHOOK](https://attack.mitre.org/software/S9013) | Malware | [DRYHOOK](https://attack.mitre.org/software/S9013) has modified the Ivanti Connect Secure VPN authentication Perl module `DSAuth.pm` by reading its contents in the buffer, then finding and replacing select lines of code. |
| [SYNful Knock](https://attack.mitre.org/software/S0519) | Malware | [SYNful Knock](https://attack.mitre.org/software/S0519) is malware that is inserted into a network device by patching the operating system image. |

## What to collect so you can see it

- Command Execution
- File Modification

## The different ways

- **Patch System Image** (T1601.001): Attackers may modify the operating system of a network device to introduce new capabilities or weaken existing defenses.
- **Downgrade System Image** (T1601.002): Attackers may install an older version of the operating system of a network device to weaken security.

## Where it has shown up

- [DRYHOOK](https://attack.mitre.org/software/S9013) has modified the Ivanti Connect Secure VPN authentication Perl module `DSAuth.pm` by reading its contents in the buffer, then finding and replacing select lines of code.

## How you would notice

- **Network Devices:** Defenders may observe attacker attempts to alter or replace a network device’s operating system image through anomalous CLI commands, unexpected firmware updates, integrity check failures, or mismatches in version and checksum validation. Suspicious behavior includes modification of image files on storage, OS version output inconsistent with baselines, unexpected reloads or reboots after image replacement, and changes to boot configuration that load non-standard system images.

## What helps

- **Boot Integrity:** Some vendors of embedded network devices provide cryptographic signing to ensure the integrity of operating system images at boot time.  Implement where available, following vendor guidelines.
- **Code Signing:** Many vendors provide digitally signed operating system images to validate the integrity of the software used on their platform.  Make use of this feature where possible to prevent and/or detect attempts by attackers to compromise the system image.
- **Credential Access Protection:** Some embedded network devices are capable of storing passwords for local accounts in either plain-text or encrypted formats.  Ensure that, where available, local passwords are always encrypted, per vendor recommendations.
- **Multi-factor Authentication:** Use multi-factor authentication for user and privileged accounts. Most embedded network devices support TACACS+ and/or RADIUS.  Follow vendor prescribed best practices for hardening access control.
- **Password Policies:** Refer to NIST guidelines when creating password policies.
- **Privileged Account Management:** Restrict administrator accounts to as few individuals as possible, following least privilege principles.  Prevent credential overlap across systems of administrator and privileged accounts, particularly between network and non-network platforms, such as servers or endpoints.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1601](https://attack.mitre.org/techniques/T1601) |
| **Tactic** | [Defense Impairment](/docs/security/tactic-defense-impairment) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | Multi-factor Authentication, Strong Password Policy, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Network Devices |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
