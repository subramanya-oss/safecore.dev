---
title: Template Injection
subtitle: A clean-looking document fetches its harmful template when opened.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:document
cloud:remote template
bug:loads
:::

## How it works

Attackers may create or modify references in user document templates to conceal malicious code or force authentication attempts. For example, Microsoft’s Office Open XML (OOXML) specification defines an XML-based format for Office documents (.docx, xlsx, .pptx) to replace older binary formats (.doc, .xls, .ppt). OOXML files are packed together ZIP archives compromised of various XML files, referred to as parts, containing properties that collectively define how a document is rendered.

Properties within parts may reference shared public resources accessed via online URLs. For example, template properties may reference a file, serving as a pre-formatted document blueprint, that is fetched when the document is loaded.

::: details The longer story
Attackers may abuse these templates to initially conceal malicious code to be executed via user documents. Template references injected into a document may enable malicious payloads to be fetched and executed when the document is loaded. These documents can be delivered via other techniques such as [Phishing](/docs/security/t1566-phishing) and/or [Taint Shared Content](/docs/security/t1080-taint-shared-content) and may evade static detections since no typical indicators (VBA macro, script, etc.) are present until after the malicious payload is fetched. Examples have been seen in the wild where template injection was used to load malicious code containing an exploit.

Attackers may also modify the `*\template` control word within an .rtf file to similarly conceal then download malicious code. This legitimate control word value is intended to be a file destination of a template file resource that is retrieved and loaded when an .rtf file is opened. However, attackers may alter the bytes of an existing .rtf file to insert a template control word field to include a URL resource of a malicious payload.

This technique may also enable [Forced Authentication](/docs/security/t1187-forced-authentication) by injecting an SMB/HTTPS (or other credential prompting) URL and triggering an authentication attempt.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: document"]) --> B["remote template"]
    B --> C["loads"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Antivirus/Antimalware"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [WarzoneRAT](https://attack.mitre.org/software/S0670) | Malware | [WarzoneRAT](https://attack.mitre.org/software/S0670) has been install via template injection through a malicious DLL embedded within a template RTF in a Word document. |
| [Chaes](https://attack.mitre.org/software/S0631) | Malware | [Chaes](https://attack.mitre.org/software/S0631) changed the template target of the settings.xml file embedded in the Word document and populated that field with the downloaded URL of the next payload. |

## What to collect so you can see it

- Process Creation
- Network Connection Creation

## Where it has shown up

- During [Frankenstein](https://attack.mitre.org/campaigns/C0001), the threat actors used trojanized documents that retrieved remote templates from an attacker-controlled website.
- During [Operation Dream Job](https://attack.mitre.org/campaigns/C0022), [Lazarus Group](https://attack.mitre.org/groups/G0032) used DOCX files to retrieve a malicious document template/DOTM file.
- [APT28](https://attack.mitre.org/groups/G0007) used weaponized Microsoft Word documents abusing the remote template function to retrieve a malicious macro.

## How you would notice

- **Windows:** Detection of Office or document viewer processes (e.g., winword.exe) initiating network connections to remote templates or executing scripts due to manipulated template references (e.g., embedded in .docx, .rtf, or .dotm files), followed by suspicious child process creation (e.g., PowerShell).

## What helps

- **Antivirus/Antimalware:** Network/Host intrusion prevention systems, antivirus, and detonation chambers can be employed to prevent documents from fetching and/or executing malicious payloads.
- **Disable or Remove Feature or Program:** Consider disabling Microsoft Office macros/active content to prevent the execution of malicious payloads in documents, though this setting may not mitigate the [Forced Authentication](/docs/security/t1187-forced-authentication) use for this technique.
- **Network Intrusion Prevention:** Network/Host intrusion prevention systems, antivirus, and detonation chambers can be employed to prevent documents from fetching and/or executing malicious payloads.
- **User Training:** Train users to identify social engineering techniques and spearphishing emails that could be used to deliver malicious documents.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1221](https://attack.mitre.org/techniques/T1221) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AT Awareness and training |
| **D3FEND** | File Analysis, Network Traffic Analysis, Network Traffic Filtering |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
