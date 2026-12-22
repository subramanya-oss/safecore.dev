---
title: Internal Spearphishing
subtitle: From a hijacked inbox, they phish your colleagues.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
mail:from a colleague
people:coworkers
key:more logins
:::

## How it works

After they already have access to accounts or systems within the environment, attackers may use internal spearphishing to gain access to additional information or compromise other users within the same organization. Internal spearphishing is multi-staged campaign where a legitimate account is initially compromised either by controlling the user's device or by compromising the account credentials of the user. Attackers may then attempt to take advantage of the trusted internal account to increase the likelihood of tricking more victims into falling for phish attempts, often incorporating [Impersonation](/docs/security/t1684-social-engineering).

For example, attackers may use [Spearphishing Attachment](/docs/security/t1566-phishing) or [Spearphishing Link](/docs/security/t1566-phishing) as part of internal spearphishing to deliver a payload or redirect to an external site to capture credentials through [Input Capture](/docs/security/t1056-input-capture) on sites that mimic login interfaces.

::: details The longer story
Attackers may also use internal chat apps, such as Microsoft Teams, to spread malicious content or engage users in attempts to capture sensitive information and/or credentials.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: from a colleague"]) --> B["coworkers"]
    B --> C["more logins"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SameCoin](https://attack.mitre.org/software/S9030) | Malware | [SameCoin](https://attack.mitre.org/software/S9030) can send its Setup.exe file as an attachment to other addresses in the same compromised organization. |

## What to collect so you can see it

- Application Log Content
- Process Creation
- Network Traffic Content
- Logon Session Creation

## Where it has shown up

- During [Operation Dream Job](https://attack.mitre.org/campaigns/C0022), [Lazarus Group](https://attack.mitre.org/groups/G0032) conducted internal spearphishing from within a compromised organization.
- [APT-C-36](https://attack.mitre.org/groups/G0099) has used a compromised account to send a phishing email to an address likely used and monitored by the IT team within the same targeted organization.
- [Gamaredon Group](https://attack.mitre.org/groups/G0047) has used an Outlook VBA module on infected systems to send phishing emails with malicious attachments to other employees within the organization.

## How you would notice

- **Windows:** Sequence of internal email sent from a recently compromised user account (preceded by abnormal logon or device activity), with attachments or links leading to execution or credential harvesting. Defender observes: internal mail delivery to peers with high entropy attachments, followed by click events, process initiation, or credential prompts.
- **Linux:** Delivery of suspicious internal communication (e.g., Thunderbird, Evolution) using compromised internal accounts. Sequence of: unexpected user activity + mail transfer logs + download or execution of attachments.
- **macOS:** Abnormal Apple Mail use, including internal email relays followed by file execution or script events (e.g., attachments launched via Preview, terminal triggered from Mail.app)

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1534](https://attack.mitre.org/techniques/T1534) |
| **Tactic** | [Lateral Movement](/docs/security/tactic-lateral-movement) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
