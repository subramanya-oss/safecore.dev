---
title: Browser Session Hijacking
subtitle: They take over your open browser session.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
globe:your browser
tag:live session
door:acts as you
:::

## How it works

Attackers may take advantage of security vulnerabilities and inherent functionality in browser software to change content, modify user-behaviors, and intercept information as part of various browser session hijacking techniques.

A specific example is when an attacker injects software into a browser that allows them to inherit cookies, HTTP sessions, and SSL client certificates of a user then use the browser as a way to pivot into an authenticated intranet. Executing browser-based behaviors such as pivoting may require specific process permissions, such as `SeDebugPrivilege` and/or high-integrity/administrator rights.

::: details The longer story
Another example involves pivoting browser traffic from the attacker's browser through the user's browser by setting up a proxy which will redirect web traffic. This does not alter the user's traffic in any way, and the proxy connection can be severed as soon as the browser is closed. The attacker assumes the security context of whichever browser process the proxy is injected into. Browsers typically create a new process for each tab that is opened and permissions and certificates are separated accordingly. With these permissions, an attacker could potentially browse to any resource on an intranet, such as [Sharepoint](/docs/security/t1213-data-from-information-repositories) or webmail, that is accessible through the browser and which the browser has sufficient permissions. Browser pivoting may also bypass security provided by 2-factor authentication.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: your browser"]) --> B["live session"]
    B --> C["acts as you"]
    B -. "you can notice it in" .-> D[/"Logon Session Metadata"/]
    A -. "you can limit it with" .-> E{{"User Account Management"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [evilginx2](https://attack.mitre.org/software/S9003) | Tool | [evilginx2](https://attack.mitre.org/software/S9003) can inject custom POST arguments into requests to silently enable "Remember Me" options during authentication to stay logged in across browser sessions. |
| [Cobalt Strike](https://attack.mitre.org/software/S0154) | Malware | [Cobalt Strike](https://attack.mitre.org/software/S0154) can perform browser pivoting and inject into a user's browser to inherit cookies, authenticated HTTP sessions, and client SSL certificates. |
| [QakBot](https://attack.mitre.org/software/S0650) | Malware | [QakBot](https://attack.mitre.org/software/S0650) can use advanced web injects to steal web banking credentials. |
| [TrickBot](https://attack.mitre.org/software/S0266) | Malware | [TrickBot](https://attack.mitre.org/software/S0266) uses web injects and browser redirection to trick the user into providing their login credentials on a fake or modified web page. |
| [Grandoreiro](https://attack.mitre.org/software/S0531) | Malware | [Grandoreiro](https://attack.mitre.org/software/S0531) can monitor browser activity for online banking actions and display full-screen overlay images to block user access to the intended site or present additional data fields. |

## What to collect so you can see it

- Logon Session Metadata
- User Account Metadata
- Logon Session Creation
- Process Access

## Where it has shown up

- [Kimsuky](https://attack.mitre.org/groups/G0094) has the ability to use form-grabbing to extract emails and passwords from web data forms.
- [Agent Tesla](https://attack.mitre.org/software/S0331) has the ability to use form-grabbing to extract data from web data forms.
- [Carberp](https://attack.mitre.org/software/S0484) has captured credentials when a user performs login through a SSL session.

## How you would notice

- **Windows:** Attacker gains high integrity or special privileges (e.g., SeDebugPrivilege), locates a running browser process, opens it with write/inject rights, and modifies it (e.g., CreateRemoteThread / DLL load) to inherit cookies/tokens or establish a browser pivot. Optional step: create a new logon session or use explicit credentials, then drive the victim browser to intranet resources.

## What helps

- **User Account Management:** Since browser pivoting requires a high integrity process to launch from, restricting user permissions and addressing Privilege Escalation and [Bypass User Account Control](/docs/security/t1548-abuse-elevation-control-mechanism) opportunities can limit the exposure to this technique.
- **User Training:** Close all browser sessions regularly and when they are no longer needed.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1185](https://attack.mitre.org/techniques/T1185) |
| **Tactic** | [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | PR.AA Identity and access control, PR.AT Awareness and training |
| **D3FEND** | User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
