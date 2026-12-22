---
title: Discovery
subtitle: The attacker looks around to learn what is there.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:asks
server:your systems
list:a map
:::

## The idea

The attacker is trying to figure out your environment.

Discovery consists of techniques an attacker may use to gain knowledge about the system and internal network. These techniques help attackers observe the environment and orient themselves before deciding how to act. They also allow attackers to explore what they can control and what’s around their entry point to discover how it could benefit their current objective. Native operating system tools are often used toward this post-compromise information-gathering objective.

## The 34 techniques

| Technique | In plain words |
| --- | --- |
| [Account Discovery](/docs/security/t1087-account-discovery) | They list the accounts that exist. |
| [Application Window Discovery](/docs/security/t1010-application-window-discovery) | They look at which windows are open to learn what you are doing. |
| [Browser Information Discovery](/docs/security/t1217-browser-information-discovery) | They read your bookmarks and history. |
| [Cloud Infrastructure Discovery](/docs/security/t1580-cloud-infrastructure-discovery) | They list the servers, disks and snapshots in your cloud. |
| [Cloud Service Dashboard](/docs/security/t1538-cloud-service-dashboard) | They click through your cloud console to learn what you have. |
| [Cloud Service Discovery](/docs/security/t1526-cloud-service-discovery) | They find which cloud services you use. |
| [Cloud Storage Object Discovery](/docs/security/t1619-cloud-storage-object-discovery) | They list what is inside your cloud storage. |
| [Container and Resource Discovery](/docs/security/t1613-container-and-resource-discovery) | They list your containers and clusters. |
| [Debugger Evasion](/docs/security/t1622-debugger-evasion) | Their malware notices debuggers and changes its behaviour. |
| [Device Driver Discovery](/docs/security/t1652-device-driver-discovery) | They check which drivers are installed. |
| [Domain Trust Discovery](/docs/security/t1482-domain-trust-discovery) | They map which domains trust each other. |
| [File and Directory Discovery](/docs/security/t1083-file-and-directory-discovery) | They browse folders to learn where things are kept. |
| [Group Policy Discovery](/docs/security/t1615-group-policy-discovery) | They read Group Policy to learn the rules and find gaps. |
| [Local Storage Discovery](/docs/security/t1680-local-storage-discovery) | They look at local disks and volumes. |
| [Log Enumeration](/docs/security/t1654-log-enumeration) | They read your logs to learn how you work and what you see. |
| [Network Service Discovery](/docs/security/t1046-network-service-discovery) | They check which services on the network will answer. |
| [Network Share Discovery](/docs/security/t1135-network-share-discovery) | They look for shared folders across the network. |
| [Network Sniffing](/docs/security/t1040-network-sniffing) | They listen to network traffic to pick out secrets. |
| [Password Policy Discovery](/docs/security/t1201-password-policy-discovery) | They read your password rules so their guessing fits them. |
| [Peripheral Device Discovery](/docs/security/t1120-peripheral-device-discovery) | They check which devices are plugged in. |
| [Permission Groups Discovery](/docs/security/t1069-permission-groups-discovery) | They find out which groups exist and who is in them. |
| [Process Discovery](/docs/security/t1057-process-discovery) | They list running programs, including your security tools. |
| [Query Registry](/docs/security/t1012-query-registry) | They read the Windows Registry to learn how the machine is set up. |
| [Remote System Discovery](/docs/security/t1018-remote-system-discovery) | They look for other computers they can reach from here. |
| [Software Discovery](/docs/security/t1518-software-discovery) | They list installed software, especially security products. |
| [System Information Discovery](/docs/security/t1082-system-information-discovery) | They check the operating system, version and hardware. |
| [System Location Discovery](/docs/security/t1614-system-location-discovery) | They work out which country or region a machine is in. |
| [System Network Configuration Discovery](/docs/security/t1016-system-network-configuration-discovery) | They check the machine's network settings to see where it sits. |
| [System Network Connections Discovery](/docs/security/t1049-system-network-connections-discovery) | They list current network connections to see who talks to whom. |
| [System Owner/User Discovery](/docs/security/t1033-system-owner-user-discovery) | They find out who is logged in and who owns the machine. |
| [System Service Discovery](/docs/security/t1007-system-service-discovery) | They list the background services to see what is running. |
| [System Time Discovery](/docs/security/t1124-system-time-discovery) | They check the clock and time zone, often to time their moves. |
| [Virtual Machine Discovery](/docs/security/t1673-virtual-machine-discovery) | They look for virtual machines. |
| [Virtualization/Sandbox Evasion](/docs/security/t1497-virtualization-sandbox-evasion) | Their malware checks whether it is being studied, and behaves if so. |

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
