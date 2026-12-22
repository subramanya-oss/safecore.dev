---
title: User Execution
subtitle: They persuade you to run it yourself.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
mail:convincing lure
people:you click
bug:it runs
:::

## How it works

An attacker may rely upon specific actions by a user to gain execution. Users may be subjected to social engineering to get them to execute malicious code by, for example, opening a malicious document file or link. These user actions will typically be observed as follow-on behavior from forms of [Phishing](/docs/security/t1566-phishing).

While [User Execution](/docs/security/t1204-user-execution) frequently occurs shortly after Initial Access it may occur at other phases of an intrusion, such as when an attacker places a file in a shared directory or on a user's desktop hoping that a user will click on it. This activity may also be seen shortly after [Internal Spearphishing](/docs/security/t1534-internal-spearphishing).

::: details The longer story
Attackers may also deceive users into performing actions such as:

* Enabling [Remote Access Tools](/docs/security/t1219-remote-access-tools), allowing direct control of the system to the attacker

* Running malicious JavaScript in their browser, allowing attackers to [Steal Web Session Cookie](/docs/security/t1539-steal-web-session-cookie)s

* Downloading and executing malware for [User Execution](/docs/security/t1204-user-execution)

* Coerceing users to copy, paste, and execute malicious code manually

For example, tech support scams can be facilitated through [Phishing](/docs/security/t1566-phishing), vishing, or various forms of user interaction. Attackers can use a combination of these methods, such as spoofing and promoting toll-free numbers or call centers that are used to direct victims to malicious websites, to deliver and execute payloads containing malware or [Remote Access Tools](/docs/security/t1219-remote-access-tools).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: convincing lure"]) --> B["you click"]
    B --> C["it runs"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"Behavior Prevention on Endpoint"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) has been executed by luring victims into opening malicious email attachments including Excel files. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) has gained execution through users opening malicious documents. |
| [AsyncRAT](https://attack.mitre.org/software/S1087) | Tool | [AsyncRAT](https://attack.mitre.org/software/S1087) has been executed through victims opening malicious file attachments. |
| [CSPY Downloader](https://attack.mitre.org/software/S0527) | Tool | [CSPY Downloader](https://attack.mitre.org/software/S0527) has been delivered via malicious documents with embedded macros. |
| [CARROTBALL](https://attack.mitre.org/software/S0465) | Tool | [CARROTBALL](https://attack.mitre.org/software/S0465) has been executed through users being lured into opening malicious e-mail attachments. |

## What to collect so you can see it

- Application Log Content
- File Creation
- Process Creation
- Network Connection Creation

## The different ways

- **Malicious Link** (T1204.001): An attacker may rely upon a user clicking a malicious link to gain execution.
- **Malicious File** (T1204.002): An attacker may rely upon a user opening a malicious file to gain execution.
- **Malicious Image** (T1204.003): Attackers may rely on a user running a malicious image to facilitate execution.
- **Malicious Copy and Paste** (T1204.004): An attacker may rely upon a user copying and pasting code to gain execution.
- **Malicious Library** (T1204.005): Attackers may rely on a user installing a malicious library to facilitate execution.

## Where it has shown up

- [Water Curupira Pikabot Distribution](https://attack.mitre.org/campaigns/C0037) requires users to interact with malicious attachments to start [Pikabot](https://attack.mitre.org/software/S1145) installation.
- [LAPSUS$](https://attack.mitre.org/groups/G1004) has recruited target organization employees or contractors who provide credentials and approve an associated MFA prompt, or install remote management software onto a corporate workstation, allowing [LAPSUS$](https://attack.mitre.org/groups/G1004) to take control of an authenticated system.
- [Scattered Spider](https://attack.mitre.org/groups/G1015) has impersonated organization IT and helpdesk staff to instruct victims to execute commercial remote access tools to gain initial access.

## How you would notice

- **Windows:** Cause→effect chain: (1) User-facing app (Office/PDF/archiver/browser) records an open/click or abnormal event, then (2) a downloaded file is created in a user-writable path and/or decompressed, (3) the parent user app spawns a living-off-the-land binary (e.g., powershell/cmd/mshta/rundll32/msiexec/wscript/expand/zip) or installer, and (4) immediate outbound HTTP(S)/DNS/SMB from the same lineage.
- **Linux:** Cause→effect chain: (1) User app/browser/archiver logs an open/click or abnormal exit, (2) new executable/script/archive extracted into $HOME/Downloads, /tmp, or ~/.cache, (3) parent app spawns shell/interpreter (bash/sh/python/node/curl/wget) or desktop file, and (4) new outbound connection(s) from the child lineage.
- **macOS:** Cause→effect chain: (1) unified logs show application open/click or crash for Safari/Chrome/Office/Preview/archiver, (2) file write/extraction into ~/Downloads, /private/var/folders/* or ~/Library, (3) parent app spawns osascript/bash/zsh/curl/python or opens a quarantined app with Gatekeeper prompts, (4) network egress from child.

## What helps

- **Behavior Prevention on Endpoint:** On Windows 10, enable Attack Surface Reduction (ASR) rules to prevent executable files from running unless they meet a prevalence, age, or trusted list criteria and to prevent Office applications from creating potentially malicious executable content by blocking malicious code from being written to disk. Note: cloud-delivered protection must be enabled to use certain rules.
- **Execution Prevention:** Application control may be able to prevent the running of executables masquerading as other files.
- **Limit Software Installation:** Where possible, consider requiring developers to pull from internal repositories containing verified and approved packages rather than from external ones.
- **Network Intrusion Prevention:** If a link is being visited by a user, network intrusion prevention systems and systems designed to scan and remove malicious downloads can be used to block activity.
- **Restrict Web-Based Content:** If a link is being visited by a user, block unknown or unused files in transit by default that should not be downloaded or by policy from suspicious sites as a best practice to prevent some vectors, such as .scr, .exe, .pif, .cpl, etc. Some download scanning devices can open and analyze compressed and encrypted formats, such as zip and rar that may be used to conceal malicious files.
- **User Training:** Use user training as a way to bring awareness to common phishing and spearphishing techniques and how to raise suspicion for potentially malicious events.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1204](https://attack.mitre.org/techniques/T1204) |
| **Tactic** | [Execution](/docs/security/tactic-execution) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AT Awareness and training |
| **D3FEND** | Process Analysis, Executable Allowlisting, Executable Denylisting, Network Traffic Analysis, Network Traffic Filtering |
| **ATLAS** | [Malicious Link](https://atlas.mitre.org/techniques/AML.T0011.003) |
| **Platforms** | Linux, Windows, macOS, IaaS, Containers |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
