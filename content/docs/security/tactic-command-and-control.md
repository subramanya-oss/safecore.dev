---
title: Command and Control
subtitle: The attacker talks to the systems they control.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:sends orders
globe:over the internet
laptop:obeys
:::

## The idea

The attacker is trying to communicate with compromised systems to control them.

Command and Control consists of techniques that attackers may use to communicate with systems under their control within a victim network. Attackers commonly attempt to mimic normal, expected traffic to avoid detection. There are many ways an attacker can establish command and control with various levels of stealth depending on the victim’s network structure and defenses.

## The 18 techniques

| Technique | In plain words |
| --- | --- |
| [Application Layer Protocol](/docs/security/t1071-application-layer-protocol) | They hide their commands inside everyday web, mail or DNS traffic. |
| [Communication Through Removable Media](/docs/security/t1092-communication-through-removable-media) | They pass messages to cut-off machines using removable drives. |
| [Content Injection](/docs/security/t1659-content-injection) | They inject harmful content into traffic on its way to you. |
| [Data Encoding](/docs/security/t1132-data-encoding) | They encode their traffic so it is harder to read. |
| [Data Obfuscation](/docs/security/t1001-data-obfuscation) | They disguise their messages so the traffic looks like ordinary noise. |
| [Dynamic Resolution](/docs/security/t1568-dynamic-resolution) | Their malware works out new server addresses as it goes. |
| [Encrypted Channel](/docs/security/t1573-encrypted-channel) | They encrypt their command traffic so you cannot read it. |
| [Fallback Channels](/docs/security/t1008-fallback-channels) | If one line to their server is cut, they switch to a spare. |
| [Hide Infrastructure](/docs/security/t1665-hide-infrastructure) | They hide their servers behind other services. |
| [Ingress Tool Transfer](/docs/security/t1105-ingress-tool-transfer) | Once inside, they download more of their tools. |
| [Multi-Stage Channels](/docs/security/t1104-multi-stage-channels) | They use one server for the first contact and another for the rest. |
| [Non-Application Layer Protocol](/docs/security/t1095-non-application-layer-protocol) | They talk to their server using low-level protocols that are rarely watched. |
| [Non-Standard Port](/docs/security/t1571-non-standard-port) | They use an unusual port for a familiar protocol. |
| [Protocol Tunneling](/docs/security/t1572-protocol-tunneling) | They wrap one kind of traffic inside another. |
| [Proxy](/docs/security/t1090-proxy) | They bounce traffic through a middle machine to hide where it comes from. |
| [Remote Access Tools](/docs/security/t1219-remote-access-tools) | They install ordinary remote-support software and use it for control. |
| [Traffic Signaling](/docs/security/t1205-traffic-signaling) | They hide a door that only opens for a secret knock. |
| [Web Service](/docs/security/t1102-web-service) | They use popular online services to pass instructions back and forth. |

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
