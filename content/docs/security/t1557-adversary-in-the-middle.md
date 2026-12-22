---
title: Adversary-in-the-Middle
subtitle: They sit between two parties and read or change what passes.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:you send
eye:in the middle
server:you think it is direct
:::

## How it works

Attackers may attempt to position themselves between two or more networked devices using an adversary-in-the-middle (AiTM) technique to support follow-on behaviors such as [Network Sniffing](/docs/security/t1040-network-sniffing), [Transmitted Data Manipulation](/docs/security/t1565-data-manipulation), or replay attacks ([Exploitation for Credential Access](/docs/security/t1212-exploitation-for-credential-access)). By abusing features of common networking protocols that can determine the flow of network traffic (e.g. ARP, DNS, LLMNR, etc.), attackers may force a device to communicate through an attacker controlled system so they can collect information or perform additional actions.

For example, attackers may manipulate victim DNS settings to enable other malicious activities such as preventing/redirecting users from accessing legitimate sites and/or pushing additional malware. Attackers may also manipulate DNS and use their position to intercept user credentials, including access tokens ([Steal Application Access Token](/docs/security/t1528-steal-application-access-token)) and session cookies ([Steal Web Session Cookie](/docs/security/t1539-steal-web-session-cookie)). [Downgrade Attack](/docs/security/t1689-downgrade-attack)s can also be used to establish an AiTM position, such as by negotiating a less secure, deprecated, or weaker version of communication protocol (SSL/TLS) or encryption algorithm.

::: details The longer story
Attackers may also use the AiTM position to attempt to monitor and/or modify traffic, such as in [Transmitted Data Manipulation](/docs/security/t1565-data-manipulation). Attackers can set up a position similar to AiTM to prevent traffic from flowing to the appropriate destination, potentially to impair defenses and/or in support of a [Network Denial of Service](/docs/security/t1498-network-denial-of-service).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: you send"]) --> B["in the middle"]
    B --> C["you think it is direct"]
    B -. "you can notice it in" .-> D[/"File Modification"/]
    A -. "you can limit it with" .-> E{{"Disable or Remove Feature or Program"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can use Inveigh to conduct name service poisoning for credential theft and associated relay attacks. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can sniff plaintext network credentials and use NBNS Spoofing to poison name services. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) can use Inveigh to conduct name service poisoning for credential theft and associated relay attacks. |
| [evilginx2](https://attack.mitre.org/software/S9003) | Tool | [evilginx2](https://attack.mitre.org/software/S9003) has the ability to act as an adversary-in-the-middle (AiTM) relay between a legitimate website and a phished user to capture all transmitted data including usernames, passwords, authentication tokens, and session cookies and tokens. |
| [Impacket](https://attack.mitre.org/software/S0357) | Tool | [Impacket](https://attack.mitre.org/software/S0357) modules like ntlmrelayx and smbrelayx can be used in conjunction with [Network Sniffing](/docs/security/t1040-network-sniffing) and [Name Resolution Poisoning and SMB Relay](/docs/security/t1557-adversary-in-the-middle) to gather NetNTLM credentials for [Brute Force](/docs/security/t1110-brute-force) or relay attacks that can gain code execution. |

## What to collect so you can see it

- File Modification
- Network Traffic Content
- Windows Registry Key Modification
- Network Connection Creation

## The different ways

- **Name Resolution Poisoning and SMB Relay** (T1557.001): By responding to LLMNR/NBT-NS/mDNS network traffic, attackers may spoof an authoritative source for name resolution to force communication with an attacker controlled system.
- **ARP Cache Poisoning** (T1557.002): Attackers may poison Address Resolution Protocol (ARP) caches to position themselves between the communication of two or more networked devices.
- **DHCP Spoofing** (T1557.003): Attackers may redirect network traffic to attacker-owned systems by spoofing Dynamic Host Configuration Protocol (DHCP) traffic and acting as a malicious DHCP server on the victim network.
- **Evil Twin** (T1557.004): Attackers may host seemingly genuine Wi-Fi access points to deceive users into connecting to malicious networks as a way of supporting follow-on behaviors such as Network Sniffing, Transmitted Data Manipulation, or Input Capture.

## Where it has shown up

- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) included interception of HTTP traffic to victim devices to identify and parse command and control information sent to the device.
- [Kimsuky](https://attack.mitre.org/groups/G0094) has used modified versions of PHProxy to examine web traffic between the victim and the accessed website.
- [Mustang Panda](https://attack.mitre.org/groups/G0129) leveraged a captive portal hijack that redirected the victim to a webpage that prompted the victim to download a malicious payload.

## How you would notice

- **Windows:** Detects suspicious DNS/ARP poisoning attempts, unauthorized modifications to registry/network configuration, or abnormal TLS downgrade activity. Correlates changes in system configuration with subsequent unusual network flows or authentication events.
- **Linux:** Detects unauthorized edits to /etc/hosts, /etc/resolv.conf, or suspicious ARP broadcasts. Correlates file modifications with subsequent unexpected network sessions or service creation.
- **macOS:** Detects unauthorized edits to system configuration profiles, unexpected certificate trust changes, or abnormal ARP/DNS patterns indicative of interception.

## What helps

- **Disable or Remove Feature or Program:** Disable legacy network protocols that may be used   to intercept network traffic if applicable, especially those that are not needed within an environment.
- **Encrypt Sensitive Information:** Ensure that all wired and/or wireless traffic is encrypted appropriately. Use best practices for authentication protocols, such as Kerberos, and ensure web traffic that may contain credentials is protected by SSL/TLS.
- **Filter Network Traffic:** Use network appliances and host-based security software to block network traffic that is not necessary within the environment, such as legacy protocols that may be leveraged for AiTM conditions.
- **Limit Access to Resource Over Network:** Limit access to network infrastructure and resources that can be used to reshape traffic or otherwise produce AiTM conditions.
- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that can identify traffic patterns indicative of AiTM activity can be used to mitigate activity at the network level.
- **Network Segmentation:** Network segmentation can be used to isolate infrastructure components that do not require broad network access. This may mitigate, or at least alleviate, the scope of AiTM activity.
- **User Training:** Train users to be suspicious about certificate errors. Attackers may use their own certificates in an attempt to intercept HTTPS traffic. Certificate errors may arise when the application’s certificate does not match the one expected by the host.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1557](https://attack.mitre.org/techniques/T1557) |
| **Tactic** | [Credential Access](/docs/security/tactic-credential-access), [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.DS Data security, PR.IR Infrastructure resilience, DE.CM Continuous monitoring, PR.AT Awareness and training |
| **D3FEND** | File Encryption, Disk Encryption, Message Encryption, Network Traffic Filtering, Network Isolation, Network Traffic Analysis |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
