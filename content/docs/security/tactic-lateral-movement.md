---
title: Lateral Movement
subtitle: The attacker moves from one system to another.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
key:what they hold
link:across the network
server:next machine
:::

## The idea

The attacker is trying to move through your environment.

Lateral Movement consists of techniques that attackers use to enter and control remote systems on a network. Following through on their primary objective often requires exploring the network to find their target, then pivoting through multiple systems and accounts to gain access to it. Attackers might install their own remote access tools to accomplish Lateral Movement or use legitimate credentials with native network and operating system tools, which may be stealthier.

## The 9 techniques

| Technique | In plain words |
| --- | --- |
| [Exploitation of Remote Services](/docs/security/t1210-exploitation-of-remote-services) | They exploit a flaw in an internal service to reach another machine. |
| [Internal Spearphishing](/docs/security/t1534-internal-spearphishing) | From a hijacked inbox, they phish your colleagues. |
| [Lateral Tool Transfer](/docs/security/t1570-lateral-tool-transfer) | They copy their tools from one machine to the next. |
| [Remote Service Session Hijacking](/docs/security/t1563-remote-service-session-hijacking) | They take over a remote session that is already open. |
| [Remote Services](/docs/security/t1021-remote-services) | They log in to other machines through normal remote access tools. |
| [Replication Through Removable Media](/docs/security/t1091-replication-through-removable-media) | They spread malware on USB sticks and other removable drives. |
| [Software Deployment Tools](/docs/security/t1072-software-deployment-tools) | They misuse the tool IT uses to install software everywhere. |
| [Taint Shared Content](/docs/security/t1080-taint-shared-content) | They plant harmful files in places colleagues share. |
| [Use Alternate Authentication Material](/docs/security/t1550-use-alternate-authentication-material) | They reuse a token or hash instead of the password. |

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
