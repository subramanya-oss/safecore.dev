---
title: Hardware Additions
subtitle: They plug an unexpected device into your equipment.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
usb:rogue device
chip:your hardware
door:a way in
:::

## How it works

Attackers may physically introduce computer accessories, networking hardware, or other computing devices into a system or network that can be used as a vector to gain access. Rather than just connecting and distributing payloads via removable storage (i.e. [Replication Through Removable Media](/docs/security/t1091-replication-through-removable-media)), more robust hardware additions can be used to introduce new functionalities and/or features into a system that can then be abused.

While public references of usage by threat actors are scarce, many red teams/penetration testers use hardware additions for initial access. Commercial and open source products can be leveraged with capabilities such as passive network tapping, network traffic modification (i.e. [Adversary-in-the-Middle](/docs/security/t1557-adversary-in-the-middle)), keystroke injection, kernel memory reading via DMA, addition of new wireless access points to an existing network, and others.

## The flow

```mermaid
flowchart TD
    A(["Attacker: rogue device"]) --> B["your hardware"]
    B --> C["a way in"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"Limit Access to Resource Over Network"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Application Log Content
- Drive Creation
- Network Traffic Flow
- Process Creation

## Where it has shown up

- [DarkVishnya](https://attack.mitre.org/groups/G0105) physically connected Bash Bunny, Raspberry Pi, netbooks, and inexpensive laptops to the target organization's environment to access the company’s local network.

## How you would notice

- **Windows:** Chain: (1) a new external device is recognized by Windows (USB/Thunderbolt/PCIe) or a new block device appears; (2) within a short window, the same user/session spawns processes or the OS mounts a new volume; (3) optional follow-on activity such as HID keystroke injection, DMA driver load, or new network interface MAC on DHCP. Correlate Security EID 6416 / Kernel-PnP with sysmon and DHCP/network metadata.
- **Linux:** Chain: (1) udev / kernel logs show hot-plug (USB/Thunderbolt/PCIe); (2) block device created by udisks/diskarbitration; (3) optional: new network interface or DHCP lease observed. Correlate /var/log/messages|syslog, auditd SYSCALL open/creat on /dev, and DHCP/Zeek.
- **macOS:** Chain: (1) unified logs report IOUSBHost/IOThunderbolt device arrival; (2) diskarbitrationd attaches a new volume; (3) optional: config profile manipulation or new network interface MAC obtains a lease. Correlate unifiedlogs (subsystems: IOUSBHost, IOKit, diskarbitrationd), FSEvents, and DHCP/Zeek.

## What helps

- **Limit Access to Resource Over Network:** Establish network access control policies, such as using device certificates and the 802.1x standard. Restrict use of DHCP to registered devices to prevent unregistered devices from communicating with trusted systems.
- **Limit Hardware Installation:** Block unknown devices and accessories by endpoint security configuration and monitoring agent.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1200](https://attack.mitre.org/techniques/T1200) |
| **Tactic** | [Initial Access](/docs/security/tactic-initial-access) |
| **NIST CSF 2.0** | PR.IR Infrastructure resilience, PR.PS Platform security |
| **D3FEND** | Network Isolation |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, Linux, macOS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
