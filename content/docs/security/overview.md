---
title: Cyber security
subtitle: How attacks work, how you would notice them and what helps.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:understand
eye:notice
shield:protect
:::

Every attack here has the same shape: someone wants something, and takes a series of steps to get it. ATT&CK calls the goal a **tactic** and the step a **technique**.

New here? Read [Active Scanning](/docs/security/active-scanning) first, then [Incident response](/docs/security/process-incident-response).

## The 15 goals of an attacker

| # | Tactic | In plain words |
| --- | --- | --- |
| 1 | [Reconnaissance](/docs/security/tactic-reconnaissance) | The attacker learns about the target before touching anything inside it. |
| 2 | [Resource Development](/docs/security/tactic-resource-development) | The attacker gets ready: servers, domains, accounts and tools. |
| 3 | [Initial Access](/docs/security/tactic-initial-access) | The attacker gets the first foothold inside. |
| 4 | [Execution](/docs/security/tactic-execution) | The attacker makes their code run on a system. |
| 5 | [Persistence](/docs/security/tactic-persistence) | The attacker arranges to stay, even after a restart or a password change. |
| 6 | [Privilege Escalation](/docs/security/tactic-privilege-escalation) | The attacker turns limited rights into more powerful ones. |
| 7 | [Stealth](/docs/security/tactic-stealth) | The attacker hides what they are doing. |
| 8 | [Defense Impairment](/docs/security/tactic-defense-impairment) | The attacker weakens or switches off the protections. |
| 9 | [Credential Access](/docs/security/tactic-credential-access) | The attacker steals passwords, keys and tokens. |
| 10 | [Discovery](/docs/security/tactic-discovery) | The attacker looks around to learn what is there. |
| 11 | [Lateral Movement](/docs/security/tactic-lateral-movement) | The attacker moves from one system to another. |
| 12 | [Collection](/docs/security/tactic-collection) | The attacker gathers the data they came for. |
| 13 | [Command and Control](/docs/security/tactic-command-and-control) | The attacker talks to the systems they control. |
| 14 | [Exfiltration](/docs/security/tactic-exfiltration) | The attacker takes data out. |
| 15 | [Impact](/docs/security/tactic-impact) | The attacker disrupts, destroys or locks up systems and data. |

Working with AI? See [Attacks on AI](/docs/security/attacks-on-ai).

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
