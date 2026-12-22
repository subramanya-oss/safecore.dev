---
title: External Remote Services
subtitle: They come in through your own remote access, such as a VPN.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
key:credentials
door:VPN or RDP
server:your network
:::

## How it works

Attackers may use external-facing remote services to initially access and/or persist within a network. Remote services such as VPNs, Citrix, and other access mechanisms allow users to connect to internal enterprise network resources from external locations. There are often remote service gateways that manage connections and credential authentication for these services. Services such as [Windows Remote Management](/docs/security/t1021-remote-services) and [VNC](/docs/security/t1021-remote-services) can also be used externally.

Access to [Valid Accounts](/docs/security/t1078-valid-accounts) to use the service is often a requirement, which could be obtained through credential pharming or by obtaining the credentials from users after compromising the enterprise network. Access to remote services may be used as a redundant or persistent access mechanism during an operation.

::: details The longer story
Access may also be gained through an exposed service that doesn’t require authentication. In containerized environments, this may include an exposed Docker API, Kubernetes API server, kubelet, or web application such as the Kubernetes dashboard.

Attackers may also establish persistence on network by configuring a Tor hidden service on a compromised system. Attackers may use the tool `ShadowLink` to facilitate the installation and configuration of the Tor hidden service. Tor hidden service is then accessible via the Tor network because `ShadowLink` sets up a .onion address on the compromised system. `ShadowLink` may be used to forward any inbound connections to RDP, allowing the attackers to have remote access. Attackers may get `ShadowLink` to persist on a system by masquerading it as an MS Defender application.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: credentials"]) --> B["VPN or RDP"]
    B --> C["your network"]
    B -. "you can notice it in" .-> D[/"Network Connection Creation"/]
    A -. "you can limit it with" .-> E{{"Disable or Remove Feature or Program"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Mafalda](https://attack.mitre.org/software/S1060) | Malware | [Mafalda](https://attack.mitre.org/software/S1060) can establish an SSH connection from a compromised host to a server. |
| [Hildegard](https://attack.mitre.org/software/S0601) | Malware | [Hildegard](https://attack.mitre.org/software/S0601) was executed through an unsecure kubelet that allowed anonymous access to the victim environment. |
| [Kinsing](https://attack.mitre.org/software/S0599) | Malware | [Kinsing](https://attack.mitre.org/software/S0599) was executed in an Ubuntu container deployed via an open Docker daemon API. |
| [Doki](https://attack.mitre.org/software/S0600) | Malware | [Doki](https://attack.mitre.org/software/S0600) was executed through an open Docker daemon API port. |
| [Linux Rabbit](https://attack.mitre.org/software/S0362) | Malware | [Linux Rabbit](https://attack.mitre.org/software/S0362) attempts to gain access to the server via SSH. |

## What to collect so you can see it

- Network Connection Creation
- Application Log Content
- Logon Session Metadata
- User Account Authentication

## Where it has shown up

- During the [2015 Ukraine Electric Power Attack](https://attack.mitre.org/campaigns/C0028), [Sandworm Team](https://attack.mitre.org/groups/G0034) installed a modified Dropbear SSH client as the backdoor to target systems.
- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), threat actors leveraged the FortiGate VPN interface that was exposed to the internet to gain access to the victim environment.
- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) used WebVPN sessions commonly associated with Clientless SSLVPN services to communicate to compromised devices.

## How you would notice

- **Windows:** Unusual or unauthorized external remote access attempts (e.g., RDP, VPN, Citrix) → repeated failed logins followed by a successful session from uncommon geolocations or outside business hours → subsequent internal lateral movement or data exfiltration activities.
- **Linux:** Repeated SSH, VPN, or RDP gateway authentication attempts from external IPs → subsequent successful logon → remote shell or lateral movement activity (e.g., scp/sftp).
- **macOS:** Unexpected inbound or outbound VNC/SSH/Screen Sharing connections from external sources → repeated failed logins followed by success → remote interactive sessions or abnormal file transfers.

## What helps

- **Disable or Remove Feature or Program:** Disable or block remotely available services that may be unnecessary.
- **Limit Access to Resource Over Network:** Limit access to remote services through centrally managed concentrators such as VPNs and other managed remote access systems.
- **Multi-factor Authentication:** Use strong two-factor or multi-factor authentication for remote service accounts to mitigate an attacker's ability to use stolen credentials, but be aware of [Multi-Factor Authentication Interception](/docs/security/t1111-multi-factor-authentication-interception) techniques for some two-factor authentication implementations.
- **Network Segmentation:** Deny direct remote access to internal systems through the use of network proxies, gateways, and firewalls.
- **Restrict Web-Based Content:** Restrict all traffic to and from public Tor nodes.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1133](https://attack.mitre.org/techniques/T1133) |
| **Tactic** | [Initial Access](/docs/security/tactic-initial-access), [Persistence](/docs/security/tactic-persistence) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.IR Infrastructure resilience, PR.AA Identity and access control |
| **D3FEND** | Network Isolation, Multi-factor Authentication, Network Traffic Filtering |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Containers, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
