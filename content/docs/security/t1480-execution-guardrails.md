---
title: Execution Guardrails
subtitle: Their malware only runs when it sees the right target.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:checks
search:is this it?
power:only then
:::

## How it works

Attackers may use execution guardrails to constrain execution or actions based on attacker supplied and environment specific conditions that are expected to be present on the target. Guardrails ensure that a payload only executes against an intended target and reduces collateral damage from an attacker’s campaign. Values an attacker can provide about a target system or environment to use as guardrails may include specific network share names, attached physical devices, files, joined Active Directory (AD) domains, and local/external IP addresses.

Guardrails can be used to prevent exposure of capabilities in environments that are not intended to be compromised or operated within. This use of guardrails is distinct from typical [Virtualization/Sandbox Evasion](/docs/security/t1497-virtualization-sandbox-evasion). While use of [Virtualization/Sandbox Evasion](/docs/security/t1497-virtualization-sandbox-evasion) may involve checking for known sandbox values and continuing with execution only if there is no match, the use of guardrails will involve checking for an expected target-specific value and only continuing with execution if there is such a match.

::: details The longer story
Attackers may identify and block certain user-agents to evade defenses and narrow the scope of their attack to victims and platforms on which it will be most effective. A user-agent self-identifies data such as a user's software application, operating system, vendor, and version. Attackers may check user-agents for operating system identification and then only serve malware for the exploitable software while ignoring all other operating systems.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: checks"]) --> B["is this it?"]
    B --> C["only then"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Do Not Mitigate"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [evilginx2](https://attack.mitre.org/software/S9003) | Tool | [evilginx2](https://attack.mitre.org/software/S9003) can reject requests to phishing URLs if the User-Agent of the visitor doesn't match the allowlist REGEX filter for a specific lure. |
| [InvisiMole](https://attack.mitre.org/software/S0260) | Malware | [InvisiMole](https://attack.mitre.org/software/S0260) can use Data Protection API to encrypt its components on the victim’s computer, to evade detection, and to make sure the payload can only be decrypted and loaded on one specific compromised computer. |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) uses per-victim links for hosting malicious archives, such as ZIP files, in services such as SharePoint to prevent other entities from retrieving them. |
| [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) | Malware | [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has used execution guardrails to prevent operating in restricted geolocations to include Russia by checking the devices language and terminating when a forbidden value is detected. [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has also used designated instructions that execute when victim hosts match geolocations to include wiping victim devices when the device is determined to be located within Iran or Israel. |
| [Vidar](https://attack.mitre.org/software/S9050) | Malware | If a debugger or analysis environment is detected, [Vidar](https://attack.mitre.org/software/S9050) has triggered a memory access violation exception, terminating its process by calling `RtlExitUserProcess`. |

## What to collect so you can see it

- Process Creation
- Command Execution
- User Account Authentication
- Network Connection Creation

## The different ways

- **Environmental Keying** (T1480.001): Attackers may environmentally key payloads or other features of malware to evade defenses and constraint execution to a specific target environment.
- **Mutual Exclusion** (T1480.002): Attackers may constrain execution or actions based on the presence of a mutex associated with malware.

## Where it has shown up

- [Mustang Panda](https://attack.mitre.org/groups/G0129) included the use of Cloudflare geofencing mechanisms to limit payload download activity during [RedDelta Modified PlugX Infection Chain Operations](https://attack.mitre.org/campaigns/C0047).
- [APT-C-36](https://attack.mitre.org/groups/G0099) has used geolocation filtering in malware delivery to redirect traffic not coming from a targeted region or country, such as Ecuador or Colombia, to legitimate sites.
- [APT38](https://attack.mitre.org/groups/G0082) has leveraged file discovery actions to determine if a predetermined file is present prior to execution to prevent redundant execution on a compromised device.

## How you would notice

- **Windows:** Windows environmental validation behavioral chain: (1) Rapid system discovery reconnaissance through WMI queries, registry enumeration, and network share discovery, (2) Environment-specific artifact collection (hostname, domain, IP addresses, installed software, hardware identifiers), (3) Cryptographic operations or conditional logic based on collected environmental values, (4) Selective payload execution contingent on environmental validation results, (5) Temporal correlation between discovery activities and subsequent execution or network communication
- **Linux:** Linux environmental validation behavioral chain: (1) Intensive system enumeration through command execution (uname, hostname, ifconfig, lsblk, mount), (2) File system reconnaissance targeting specific paths, network configurations, and installed packages, (3) Process and user enumeration to validate target environment characteristics, (4) Conditional script execution or binary activation based on environmental criteria, (5) Network connectivity validation and external IP address resolution for geolocation verification
- **macOS:** macOS environmental validation behavioral chain: (1) System profiling through system_profiler, sysctl, and hardware discovery commands, (2) Network interface and configuration enumeration for geolocation and network environment validation, (3) Application installation and version discovery for software environment fingerprinting, (4) Security feature detection (SIP, Gatekeeper, XProtect status), (5) Conditional payload execution based on macOS-specific environmental criteria and System Integrity Protection bypass validation

## What helps

- **Do Not Mitigate:** [Execution Guardrails](/docs/security/t1480-execution-guardrails) likely should not be mitigated with preventative controls because it may protect unintended targets from being compromised. If targeted, efforts should be focused on preventing attacker tools from running earlier in the chain of activity and on identifying subsequent malicious behavior if compromised.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1480](https://attack.mitre.org/techniques/T1480) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
