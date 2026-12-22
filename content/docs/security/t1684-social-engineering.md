---
title: Social Engineering
subtitle: They manipulate a person into doing what they want.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:persuades
people:a person
door:lets them in
:::

## How it works

Attackers may use social engineering techniques to influence users to take actions that result in unauthorized access, approval of changes, disclosure of sensitive information, or execution of attacker-supplied instructions (i.e., introduction of malicious payloads or software), while minimizing technical indicators.

Attackers may use trust-building methods across multiple channels (e.g., executive, vendor, or help desk scenarios, including AI-enabled voice interactions) to prompt user-authorized actions such as password resets, MFA changes, financial approvals, or the disclosure of sensitive information. Attackers may also use common business communications and workflows such as email, collaboration platforms, voice communications, recruiting processes, help desk interactions, and SaaS consent mechanisms to make malicious requests appear routine and legitimate.

::: details The longer story
Additionally, attackers have persuaded victims to take actions through references of current events, harnessing relevant themes to the work role or the organizations mission. For example, attackers may use scare tactics (i.e., threaten repercussions for non-compliance) or otherwise incite victims’ emotions to generate a sense of urgency to take action.

This technique may include common social engineering patterns such as [Phishing](/docs/security/t1566-phishing) and [Spearphishing Voice](/docs/security/t1566-phishing), often supported by convincing and targeted narratives.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: persuades"]) --> B["a person"]
    B --> C["lets them in"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"Account Use Policies"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [NPPSPY](https://attack.mitre.org/software/S1131) | Tool | [NPPSPY](https://attack.mitre.org/software/S1131) creates a network listener using the misspelled label `logincontroll` recorded to the Registry key `HKLM\\SYSTEM\\CurrentControlSet\\Control\\NetworkProvider\\Order`. |
| [RustyWater](https://attack.mitre.org/software/S9037) | Malware | [RustyWater](https://attack.mitre.org/software/S9037) has impersonated TMCell (Altyn Asyr CJSC), the primary mobile operator in Turkmenistan, sending phishing emails with the email domain `info@tmcell`. |
| [TRUSTTRAP](https://attack.mitre.org/software/S9064) | Malware | [TRUSTTRAP](https://attack.mitre.org/software/S9064) has a function to prompt the user with a fake popup that impersonates the Microsoft Outlook login window. |

## What to collect so you can see it

- Application Log Content
- Network Connection Creation
- Command Execution
- File Modification

## The different ways

- **Impersonation** (T1684.001): Attackers may impersonate a trusted person or organization to persuade and trick a target into performing some action on their behalf.
- **Email Spoofing** (T1684.002): Attackers may fake, or spoof, a sender’s identity by modifying the value of relevant email headers to establish contact with victims under false pretenses.

## Where it has shown up

- [ShinyHunters](https://attack.mitre.org/groups/G1057) has used social engineering to demand payment from victims.

## How you would notice

- **Linux:** Detects users executing commands copied from chats, tickets, or emails, including curl|bash patterns, shell script launches from temp directories, credential changes, or SSH key additions shortly after communication events.
- **Windows:** Detects user execution of newly received content or instructions shortly after external communication, including script launches, Office child process spawning, browser-to-script execution chains, or credential prompts followed by new logon sessions.
- **SaaS:** Detects consent grants, password resets, role changes, external sharing, or token creation shortly after user interaction with messages, invites, or help desk workflows. Emphasis is placed on unusual requester relationships, new device context, or off-hours approvals.

## What helps

- **Account Use Policies:** Adds verification for helpdesk resets, approvals, and app consents commonly targeted by impersonation.
- **Audit:** Enables correlation of email/identity/SaaS/endpoint activity that appears legitimate.
- **User Training:** Reduces success of phishing/vishing/impersonation and modern “human interface” lures.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1684](https://attack.mitre.org/techniques/T1684) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | PR.AA Identity and access control, DE.CM Continuous monitoring, PR.AT Awareness and training |
| **D3FEND** | Platform Monitoring |
| **ATLAS** | [Impersonation](https://atlas.mitre.org/techniques/AML.T0073) |
| **Platforms** | Linux, macOS, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
