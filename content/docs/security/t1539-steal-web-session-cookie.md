---
title: Steal Web Session Cookie
subtitle: They steal the cookie that keeps you signed in.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
eye:grabs
tag:session cookie
door:no password needed
:::

## How it works

An attacker may steal web application or service session cookies and use them to gain access to web applications or Internet services as an authenticated user without needing credentials. Web applications and services often use session cookies as an authentication token after a user has authenticated to a website.

Cookies are often valid for an extended period of time, even if the web application is not actively used. Cookies can be found on disk, in the process memory of the browser, and in network traffic to remote systems. Additionally, other applications on the targets machine might store sensitive authentication cookies in memory (e.g. apps which authenticate to cloud services). Session cookies can be used to bypasses some multi-factor authentication protocols.

::: details The longer story
There are several examples of malware targeting cookies from web browsers on the local system. Attackers may also steal cookies by injecting malicious JavaScript content into websites or relying on [User Execution](/docs/security/t1204-user-execution) by tricking victims into running malicious JavaScript in their browser.

There are also open source frameworks such as `Evilginx2` and `Muraena` that can gather session cookies through a malicious proxy (e.g., [Adversary-in-the-Middle](/docs/security/t1557-adversary-in-the-middle)) that can be set up by an attacker and used in phishing campaigns.

After an attacker acquires a valid cookie, they can then perform a [Web Session Cookie](/docs/security/t1550-use-alternate-authentication-material) technique to log in to the corresponding web application.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: grabs"]) --> B["session cookie"]
    B --> C["no password needed"]
    B -. "you can notice it in" .-> D[/"Process Access"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [evilginx2](https://attack.mitre.org/software/S9003) | Tool | [evilginx2](https://attack.mitre.org/software/S9003) can collect information on each session with a victim including the session cookie. |
| [QakBot](https://attack.mitre.org/software/S0650) | Malware | [QakBot](https://attack.mitre.org/software/S0650) has the ability to capture web session cookies. |
| [DarkGate](https://attack.mitre.org/software/S1111) | Malware | [DarkGate](https://attack.mitre.org/software/S1111) attempts to steal Opera cookies, if present, after terminating the related process. |
| [Vidar](https://attack.mitre.org/software/S9050) | Malware | [Vidar](https://attack.mitre.org/software/S9050) has extracted session cookies. |
| [Grandoreiro](https://attack.mitre.org/software/S0531) | Malware | [Grandoreiro](https://attack.mitre.org/software/S0531) can steal the victim's cookies to use for duplicating the active session from another device. |

## What to collect so you can see it

- Process Access
- File Modification
- File Access
- Process Creation

## Where it has shown up

- During the [SolarWinds Compromise](https://attack.mitre.org/campaigns/C0024), [APT29](https://attack.mitre.org/groups/G0016) stole Chrome browser cookies by copying the Chrome profile directories of targeted users.
- [APT42](https://attack.mitre.org/groups/G1044) has used custom malware to steal login and cookie data from common browsers.
- [Evilnum](https://attack.mitre.org/groups/G0120) can steal cookies and session information from browsers.

## How you would notice

- **Windows:** Detects suspicious access to browser session cookie storage (e.g., Chrome’s `Cookies` SQLite DB) or memory reads of browser processes. Anomalous injection or memory dump utilities targeting browser processes such as `chrome.exe`, `firefox.exe`, or `msedge.exe`.
- **Linux:** Detects access to known browser cookie files (e.g., `~/.mozilla/firefox/*.default/cookies.sqlite`, `~/.config/google-chrome/`) and suspicious reads of browser memory via `/proc/[pid]/mem` or ptrace.
- **macOS:** Detects unauthorized access to browser cookie paths (e.g., `~/Library/Application Support/Google/Chrome/Default/Cookies`) or `task_for_pid`/`vm_read` calls to Safari/Chrome memory space.

## What helps

- **Audit:** Implement auditing for authentication activities and user logins to detect the use of stolen session cookies. Monitor for impossible travel scenarios and anomalous behavior that could indicate the use of compromised session tokens or cookies.
- **Multi-factor Authentication:** Deploy hardware-based token (e.g., YubiKey or FIDO key), which incorporates the target login domain as part of the negotiation protocol, will prevent session cookie theft through proxy methods. Implement Conditional Access policies to only allow logins from trusted devices, such as those enrolled in Intune or joined via Hybrid/Entra. This mitigates the risk of session cookie replay attacks by ensuring that stolen tokens cannot be reused on unauthorized devices.
- **Restrict Web-Based Content:** Restrict or block web-based content that could be used to extract session cookies or credentials stored in browsers. Use browser security settings, such as disabling third-party cookies and restricting browser extensions, to limit the attack surface.
- **Software Configuration:** Configure browsers or tasks to regularly delete persistent cookies. Additionally, minimize the length of time a web cookie is viable to potentially reduce the impact of stolen cookies while also increasing the needed frequency of cookie theft attempts – providing defenders with additional chances at detection. For example, use non-persistent cookies to limit the duration a session ID will remain on the web client cache where an attacker could obtain it.
- **Update Software:** Regularly update web browsers, password managers, and all related software to the latest versions. Keeping software up-to-date reduces the risk of vulnerabilities being exploited by attackers to extract stored credentials or session cookies.
- **User Training:** Train users to identify aspects of phishing attempts where they're asked to enter credentials into a site that has the incorrect domain for the application they are logging into. Additionally, train users not to run untrusted JavaScript in their browser, such as by copying and pasting code or dragging and dropping bookmarklets.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1539](https://attack.mitre.org/techniques/T1539) |
| **Tactic** | [Credential Access](/docs/security/tactic-credential-access) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.AA Identity and access control, PR.PS Platform security, PR.AT Awareness and training |
| **D3FEND** | Platform Monitoring, Multi-factor Authentication, Network Traffic Filtering, Software Update |
| **ATLAS** | [Steal Web Session Cookie](https://atlas.mitre.org/techniques/AML.T0113) |
| **Platforms** | Linux, macOS, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
