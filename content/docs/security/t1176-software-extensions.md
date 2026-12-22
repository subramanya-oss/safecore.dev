---
title: Software Extensions
subtitle: They use a malicious browser or editor extension to stay and spy.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
box:extension
globe:your browser
eye:watching
:::

## How it works

Attackers may abuse software extensions to establish persistent access to victim systems. Software extensions are modular components that enhance or customize the functionality of software applications, including web browsers, Integrated Development Environments (IDEs), and other platforms. Extensions are typically installed via official marketplaces, app stores, or manually loaded by users, and they often inherit the permissions and access levels of the host application.

Malicious extensions can be introduced through various methods, including social engineering, compromised marketplaces, or direct installation by users or by attackers who have already gained access to a system. Malicious extensions can be named similarly or identically to benign extensions in marketplaces. Security mechanisms in extension marketplaces may be insufficient to detect malicious components, allowing attackers to bypass automated scanners or exploit trust established during the installation process. Attackers may also abuse benign extensions to achieve their objectives, such as using legitimate functionality to tunnel data or bypass security controls.

::: details The longer story
The modular nature of extensions and their integration with host applications make them an attractive target for attackers seeking to exploit trusted software ecosystems. Detection can be challenging due to the inherent trust placed in extensions during installation and their ability to blend into normal application workflows.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: extension"]) --> B["your browser"]
    B --> C["watching"]
    B -. "you can notice it in" .-> D[/"File Creation"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Grandoreiro](https://attack.mitre.org/software/S0531) | Malware | [Grandoreiro](https://attack.mitre.org/software/S0531) can use malicious browser extensions to steal cookies and other user information. |
| [Lumma Stealer](https://attack.mitre.org/software/S1213) | Malware | [Lumma Stealer](https://attack.mitre.org/software/S1213) has installed a malicious browser extension to target Google Chrome, Microsoft Edge, Opera and Brave browsers for the purpose of stealing data. |
| [Mispadu](https://attack.mitre.org/software/S1122) | Malware | [Mispadu](https://attack.mitre.org/software/S1122) uses malicious Google Chrome browser extensions to steal financial data. |
| [Bundlore](https://attack.mitre.org/software/S0482) | Malware | [Bundlore](https://attack.mitre.org/software/S0482) can install malicious browser extensions that are used to hijack user searches. |
| [OSX/Shlayer](https://attack.mitre.org/software/S0402) | Malware | [OSX/Shlayer](https://attack.mitre.org/software/S0402) can install malicious Safari browser extensions to serve ads. |

## What to collect so you can see it

- File Creation
- Process Creation
- Network Traffic Flow
- Windows Registry Key Modification

## The different ways

- **Browser Extensions** (T1176.001): Attackers may abuse internet browser extensions to establish persistent access to victim systems.
- **IDE Extensions** (T1176.002): Attackers may abuse an integrated development environment (IDE) extension to establish persistent access to victim systems.

## How you would notice

- **Windows:** Installation or execution of a malicious browser or IDE extension, followed by abnormal registry entries or outbound network connections from the host application
- **macOS:** Installation of configuration profiles or plist entries associated with malicious or unauthorized browser extensions
- **Linux:** Manual or script-based installation of extension-like modules into browser config directories or IDE plugin paths, followed by suspicious network activity

## What helps

- **Audit:** Ensure extensions that are installed are the intended ones, as many malicious extensions may masquerade as legitimate ones.
- **Execution Prevention:** Set an extension allow or deny list as appropriate for your security policy.
- **Limit Software Installation:** Only install extensions from trusted sources that can be verified.
- **Update Software:** Ensure operating systems and software are using the most current version.
- **User Training:** Train users to minimize extension use, and to only install trusted extensions.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1176](https://attack.mitre.org/techniques/T1176) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AT Awareness and training |
| **D3FEND** | Platform Monitoring, Executable Allowlisting, Executable Denylisting, Software Update |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
