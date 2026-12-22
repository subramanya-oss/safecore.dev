---
title: Defacement
subtitle: They change what your site or screen shows, to send a message.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:edits
globe:your site
chat:their message
:::

## How it works

Attackers may modify visual content available internally or externally to an enterprise network, thus affecting the integrity of the original content. Reasons for [Defacement](/docs/security/t1491-defacement) include delivering messaging, intimidation, or claiming (possibly false) credit for an intrusion. Disturbing or offensive images may be used as a part of [Defacement](/docs/security/t1491-defacement) to cause user discomfort, or to pressure compliance with accompanying messages.

## The flow

```mermaid
flowchart TD
    A(["Attacker: edits"]) --> B["your site"]
    B --> C["their message"]
    B -. "you can notice it in" .-> D[/"File Modification"/]
    A -. "you can limit it with" .-> E{{"Data Backup"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) has the ability to modify the desktop wallpaper. |
| [Qilin](https://attack.mitre.org/software/S1242) | Malware | [Qilin](https://attack.mitre.org/software/S1242) can set the wallpaper on compromised hosts to display a ransom message in each encrypted folder. |
| [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) | Malware | [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has the ability to change the system’s desktop wallpaper using a bitmap image file stored as `%TEMP%\gentlemen.bmp`. |
| [Black Basta](https://attack.mitre.org/software/S1070) | Malware | [Black Basta](https://attack.mitre.org/software/S1070) has set the desktop wallpaper on victims' machines to display a ransom note. |
| [BlackCat](https://attack.mitre.org/software/S1068) | Malware | [BlackCat](https://attack.mitre.org/software/S1068) can change the desktop wallpaper on compromised hosts. |

## What to collect so you can see it

- File Modification
- Process Creation
- Application Log Content
- Network Traffic Content

## The different ways

- **Internal Defacement** (T1491.001): An attacker may deface systems internal to an organization in an attempt to intimidate or mislead users, thus discrediting the integrity of the systems.
- **External Defacement** (T1491.002): An attacker may deface systems external to an organization in an attempt to deliver messaging, intimidate, or otherwise mislead an organization or users.

## How you would notice

- **Windows:** Attacker modifies website or application-hosted content via unauthorized file changes or script injections, often by exploiting web servers or CMS access.
- **Linux:** Attacker gains shell access or uploads a malicious script to deface hosted web content in Nginx, Apache, or other services.
- **macOS:** Attacker modifies internal or external site content through manipulated application bundles, hosted content, or web server configs.

## What helps

- **Data Backup:** Consider implementing IT disaster recovery plans that contain procedures for taking regular data backups that can be used to restore organizational data. Ensure backups are stored off system and is protected from common methods attackers may use to gain access and destroy the backups to prevent recovery.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1491](https://attack.mitre.org/techniques/T1491) |
| **Tactic** | [Impact](/docs/security/tactic-impact) |
| **NIST CSF 2.0** | PR.DS Data security |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, IaaS, Linux, macOS, ESXi |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
