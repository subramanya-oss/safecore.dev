---
title: Collection
subtitle: The attacker gathers the data they came for.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:picks
folder:your files
box:packed up
:::

## The idea

The attacker is trying to gather data of interest to their goal.

Collection consists of techniques attackers may use to gather information and the sources information is collected from that are relevant to following through on the attacker's objectives. Frequently, the next goal after collecting data is to either steal (exfiltrate) the data or to use the data to gain more information about the target environment. Common target sources include various drive types, browsers, audio, video, and email. Common collection methods include capturing screenshots and keyboard input.

## The 17 techniques

| Technique | In plain words |
| --- | --- |
| [Adversary-in-the-Middle](/docs/security/t1557-adversary-in-the-middle) | They sit between two parties and read or change what passes. |
| [Archive Collected Data](/docs/security/t1560-archive-collected-data) | They zip and often encrypt data before sending it. |
| [Audio Capture](/docs/security/t1123-audio-capture) | They switch on the microphone and listen. |
| [Automated Collection](/docs/security/t1119-automated-collection) | They use scripts to gather data without lifting a finger. |
| [Browser Session Hijacking](/docs/security/t1185-browser-session-hijacking) | They take over your open browser session. |
| [Clipboard Data](/docs/security/t1115-clipboard-data) | They read what you copy to the clipboard. |
| [Data Staged](/docs/security/t1074-data-staged) | They pile the data up in one place before taking it. |
| [Data from Cloud Storage](/docs/security/t1530-data-from-cloud-storage) | They take data straight from cloud storage. |
| [Data from Configuration Repository](/docs/security/t1602-data-from-configuration-repository) | They pull the configuration of network devices. |
| [Data from Information Repositories](/docs/security/t1213-data-from-information-repositories) | They mine wikis, code and document stores for useful information. |
| [Data from Local System](/docs/security/t1005-data-from-local-system) | They search the computer itself for files worth stealing. |
| [Data from Network Shared Drive](/docs/security/t1039-data-from-network-shared-drive) | They collect files from shared network drives. |
| [Data from Removable Media](/docs/security/t1025-data-from-removable-media) | They copy files from USB sticks and other plug-in drives. |
| [Email Collection](/docs/security/t1114-email-collection) | They collect your email. |
| [Input Capture](/docs/security/t1056-input-capture) | They record what you type or enter. |
| [Screen Capture](/docs/security/t1113-screen-capture) | They take pictures of your screen. |
| [Video Capture](/docs/security/t1125-video-capture) | They switch on the camera and record. |

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
