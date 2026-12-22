---
title: Drive-by Compromise
subtitle: You visit a bad or hacked website and it attacks your browser.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
globe:booby-trapped page
laptop:you visit
bug:infected
:::

## How it works

Attackers may gain access to a system through a user visiting a website over the normal course of browsing. Multiple ways of delivering exploit code to a browser exist (i.e., [Drive-by Target](/docs/security/t1608-stage-capabilities)), including:

* A legitimate website is compromised, allowing attackers to inject malicious code

::: details The longer story
* Script files served to a legitimate website from a publicly writeable cloud storage bucket are modified by an attacker

* Malicious ads are paid for and served through legitimate ad providers (i.e., [Malvertising](/docs/security/t1583-acquire-infrastructure))

* Built-in web application interfaces that allow user-controllable content are leveraged for the insertion of malicious scripts or iFrames (e.g., cross-site scripting)

Browser push notifications may also be abused by attackers and leveraged for malicious code injection via [User Execution](/docs/security/t1204-user-execution). By clicking "allow" on browser push notifications, users may be granting a website permission to run JavaScript code on their browser.

Often the website used by an attacker is one visited by a specific community, such as government, a particular industry, or a particular region, where the goal is to compromise a specific user or set of users based on a shared interest. This kind of targeted campaign is often referred to a strategic web compromise or watering hole attack. There are several known examples of this occurring.

Typical drive-by compromise process:

1. A user visits a website that is used to host the attacker controlled content.

2. Scripts automatically execute, typically searching versions of the browser and plugins for a potentially vulnerable version. The user may be required to assist in this process by enabling scripting, notifications, or active website components and ignoring warning dialog boxes.

3. Upon finding a vulnerable version, exploit code is delivered to the browser.

4. If exploitation is successful, the attacker will gain code execution on the user's system unless other protections are in place. In some cases, a second visit to the website after the initial scan is required before exploit code is delivered.

Unlike [Exploit Public-Facing Application](/docs/security/t1190-exploit-public-facing-application), the focus of this technique is to exploit software on a client endpoint upon visiting a website. This will commonly give an attacker access to systems on the internal network instead of external systems that may be in a DMZ.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: booby-trapped page"]) --> B["you visit"]
    B --> C["infected"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"Application Isolation and Sandboxing"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Vidar](https://attack.mitre.org/software/S9050) | Malware | [Vidar](https://attack.mitre.org/software/S9050) has been distributed via malicious advertisements when users searched for “Notepad++.” |
| [Grandoreiro](https://attack.mitre.org/software/S0531) | Malware | [Grandoreiro](https://attack.mitre.org/software/S0531) has used compromised websites and Google Ads to bait victims into downloading its installer. |
| [REvil](https://attack.mitre.org/software/S0496) | Malware | [REvil](https://attack.mitre.org/software/S0496) has infected victim machines through compromised websites and exploit kits. |
| [IcedID](https://attack.mitre.org/software/S0483) | Malware | [IcedID](https://attack.mitre.org/software/S0483) has cloned legitimate websites/applications to distribute the malware. |
| [Bundlore](https://attack.mitre.org/software/S0482) | Malware | [Bundlore](https://attack.mitre.org/software/S0482) has been spread through malicious advertisements on websites. |

## What to collect so you can see it

- Application Log Content
- Process Creation
- File Creation
- Network Traffic Content

## Where it has shown up

- During the [3CX Supply Chain Attack](https://attack.mitre.org/campaigns/C0057), [AppleJeus](https://attack.mitre.org/groups/G1049) compromised the `www.tradingtechnologies[.]com` website hosting a hidden IFRAME to exploit visitors, two months before the site was known to deliver a compromised version of the X_TRADER software package.
- During [C0010](https://attack.mitre.org/campaigns/C0010), UNC3890 actors likely established a watering hole that was hosted on a login page of a legitimate Israeli shipping company that was active until at least November 2021.
- During [Operation Dust Storm](https://attack.mitre.org/campaigns/C0016), the threat actors used a watering hole attack on a popular software reseller to exploit the then-zero-day Internet Explorer vulnerability CVE-2014-0322.

## How you would notice

- **Windows:** Correlated evidence of anomalous browser/network behavior (suspicious external resource fetches and script injection patterns) followed by atypical child processes, ephemeral execution contexts, memory modification or process injection, and unexpected file drops. Defender sees network requests to previously unseen/suspicious domains or resources + browser process spawning unusual children or loading unsigned modules + file writes or registry changes shortly after those requests.
- **Linux:** Correlated evidence of browser or webview fetches to uncommon domains or mutated JS resources (proxy/NGFW logs + Zeek/HTTP logs) followed by unexpected interpreters or script engines executing (python, ruby, sh) spawned from browser processes or user sessions, rapid on-disk staging in /tmp, and outbound connections that deviate from baseline. Defender sees: uncommon resource fetch → short-lived child process executions from user browser context → file writes in temp directories → anomalous outbound C2-like connections.
- **macOS:** Correlated evidence where Safari/Chrome/WebKit-based processes issue network requests for uncommon or obfuscated JS resources followed by spawning of script interpreters, launchd or ad-hoc binaries, unusual child processes, or dynamic library loads into browser processes. Defender sees: proxy/HTTP logs with suspicious resource content + unifiedlogs/ASL showing browser/plugin crashes or extension loads + process events indicating child process creation and file writes to /var/folders or /tmp shortly after the fetch.

## What helps

- **Application Isolation and Sandboxing:** Browser sandboxes can be used to mitigate some of the impact of exploitation, but sandbox escapes may still exist. Other types of virtualization and application microsegmentation may also mitigate the impact of client-side exploitation. The risks of additional exploits and weaknesses in implementation may still exist for these types of systems.
- **Exploit Protection:** Security applications that look for behavior used during exploitation such as Windows Defender Exploit Guard (WDEG) and the Enhanced Mitigation Experience Toolkit (EMET) can be used to mitigate some exploitation behavior. Control flow integrity checking is another way to potentially identify and stop a software exploit from occurring. Many of these protections depend on the architecture and target application binary for compatibility.
- **Restrict Web-Based Content:** Adblockers can help prevent malicious code served through ads from executing in the first place. Script blocking extensions can also help to prevent the execution of JavaScript. Consider disabling browser push notifications from certain applications and browsers.
- **Update Software:** Ensuring that all browsers and plugins are kept updated can help prevent the exploit phase of this technique. Use modern browsers with security features turned on.
- **User Training:** Train users to be aware of access or manipulation attempts by an attacker to reduce the risk of successful spearphishing, social engineering, and other techniques that involve user interaction.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1189](https://attack.mitre.org/techniques/T1189) |
| **Tactic** | [Initial Access](/docs/security/tactic-initial-access) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.AT Awareness and training |
| **D3FEND** | Network Traffic Filtering, Software Update |
| **ATLAS** | [Drive-by Compromise](https://atlas.mitre.org/techniques/AML.T0078) |
| **Platforms** | Identity Provider, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
