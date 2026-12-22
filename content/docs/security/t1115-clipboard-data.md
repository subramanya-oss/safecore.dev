---
title: Clipboard Data
subtitle: They read what you copy to the clipboard.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
eye:watches
list:clipboard
key:copied secret
:::

## How it works

Attackers may collect data stored in the clipboard from users copying information within or between applications.

For example, on Windows attackers can access clipboard data by using `clip.exe` or `Get-Clipboard`. Additionally, attackers may monitor then replace users’ clipboard with their data (e.g., [Transmitted Data Manipulation](/docs/security/t1565-data-manipulation)).

::: details The longer story
macOS and Linux also have commands, such as `pbpaste`, to grab clipboard contents.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: watches"]) --> B["clipboard"]
    B --> C["copied secret"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can harvest clipboard data on both Windows and macOS systems. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can monitor Clipboard text and can use `System.Windows.Forms.Clipboard.GetText()` to collect data from the clipboard. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) steals and modifies data from the clipboard. |
| [Koadic](https://attack.mitre.org/software/S0250) | Tool | [Koadic](https://attack.mitre.org/software/S0250) can retrieve the current content of the user clipboard. |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) starts a thread on execution that captures clipboard data and logs it to a predefined log file. |

## What to collect so you can see it

- Process Creation
- Process Access

## Where it has shown up

- During [Operation Wocao](https://attack.mitre.org/campaigns/C0014), threat actors collected clipboard data in plaintext.
- [APT38](https://attack.mitre.org/groups/G0082) used a Trojan called KEYLIME to collect data from the clipboard.
- [APT39](https://attack.mitre.org/groups/G0087) has used tools capable of stealing contents of the clipboard.

## How you would notice

- **Windows:** Detection of clipboard access via OS utilities (e.g., clip.exe, Get-Clipboard) by non-interactive or abnormal parent processes, potentially chained with staging or exfiltration commands.
- **macOS:** Detection of pbpaste/pbcopy clipboard access by processes without terminal sessions or linked to launch agents, potentially staged for collection.
- **Linux:** Detection of xclip or xsel access to clipboard buffers outside of user terminal context, especially when chained to staging (gzip, base64) or network exfiltration (curl, scp).

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1115](https://attack.mitre.org/techniques/T1115) |
| **Tactic** | [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
