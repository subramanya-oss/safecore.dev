---
title: System Location Discovery
subtitle: They work out which country or region a machine is in.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:checks
globe:location
list:go or stop
:::

## How it works

Attackers may gather information in an attempt to calculate the geographical location of a victim host. Attackers may use the information from [System Location Discovery](/docs/security/t1614-system-location-discovery) during automated discovery to shape follow-on behaviors, including whether or not the attacker fully infects the target and/or attempts specific actions.

Attackers may attempt to infer the location of a system using various system checks, such as time zone, keyboard layout, and/or language settings. Windows API functions such as `GetLocaleInfoW` can also be used to determine the locale of the host. In cloud environments, an instance's availability zone may also be discovered by accessing the instance metadata service from the instance.

::: details The longer story
Attackers may also attempt to infer the location of a victim host using IP addressing, such as via online geolocation IP-lookup services.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: checks"]) --> B["location"]
    B --> C["go or stop"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can identify the location of targeted devices. |
| [QuasarRAT](https://attack.mitre.org/software/S0262) | Tool | [QuasarRAT](https://attack.mitre.org/software/S0262) can determine the country a victim host is located in. |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) queries system locale information during execution. Later versions of [DarkGate](https://attack.mitre.org/software/S1111) query `GetSystemDefaultLCID` for locale information to determine if the malware is executing in Russian-speaking countries. |
| [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) | Malware | [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has discovered the compromised systems location through a query of the system timezone configuration and the locale settings. |
| [Vidar](https://attack.mitre.org/software/S9050) | Malware | [Vidar](https://attack.mitre.org/software/S9050) has used the `EnumSystemLocalesW` function to enumerate installed or supported locales on the victim machine. [Vidar](https://attack.mitre.org/software/S9050) has also used a GET request to ip-api[.]com, resolving the victim's public IP address and country. |

## What to collect so you can see it

- Process Creation
- OS API Execution
- Command Execution
- Network Traffic Content

## The different ways

- **System Language Discovery** (T1614.001): Attackers may attempt to gather information about the system language of a victim to infer the geographical location of that host.

## Where it has shown up

- [SideCopy](https://attack.mitre.org/groups/G1008) has identified the country location of a compromised host.
- [Volt Typhoon](https://attack.mitre.org/groups/G1017) has obtained the victim's system current location.
- [Amadey](https://attack.mitre.org/software/S1025) does not run any tasks or install additional malware if the victim machine is based in Russia.

## How you would notice

- **Windows:** Unusual process or API usage attempting to query system locale, timezone, or keyboard layout (e.g., calls to GetLocaleInfoW, GetTimeZoneInformation). Detection can be enhanced by correlating with processes not typically associated with system configuration queries, such as unknown binaries or scripts.
- **Linux:** Detection of commands accessing locale, timezone, or language settings such as 'locale', 'timedatectl', or parsing /etc/timezone. Anomalous execution by unusual users or automation scripts should be flagged.
- **macOS:** Detection of system calls or commands accessing system locale (e.g., 'defaults read -g AppleLocale', 'systemsetup -gettimezone'). Correlate with unusual parent processes or execution contexts.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1614](https://attack.mitre.org/techniques/T1614) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
