---
title: Office Application Startup
subtitle: They add something that runs when your office program opens.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:add-in
laptop:office app
bug:runs again
:::

## How it works

Attackers may use Microsoft Office-based applications for persistence between startups. Microsoft Office is a fairly common application suite on Windows-based operating systems within an enterprise network. There are multiple mechanisms that can be used with Office for persistence when an Office-based application is started; this can include the use of Office Template Macros and add-ins.

A variety of features have been discovered in Outlook that can be abused to obtain persistence, such as Outlook rules, forms, and Home Page. These persistence mechanisms can work within Outlook or be used through Office 365.

## The flow

```mermaid
flowchart TD
    A(["Attacker: add-in"]) --> B["office app"]
    B --> C["runs again"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"Behavior Prevention on Endpoint"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Ruler](https://attack.mitre.org/software/S0358) | Tool | [Ruler](https://attack.mitre.org/software/S0358) can be used to automate the abuse of Outlook Rules to establish persistence. |
| [Cobalt Strike](https://attack.mitre.org/software/S0154) | Malware | [Cobalt Strike](https://attack.mitre.org/software/S0154) has the ability to use an Excel Workbook to execute additional code by enabling Office to trust macros and execute code without user permission. |
| [Bisonal](https://attack.mitre.org/software/S0268) | Malware | [Bisonal](https://attack.mitre.org/software/S0268) has been loaded through a `.wll` extension added to the ` %APPDATA%\microsoft\word\startup\` repository. |
| [LunarMail](https://attack.mitre.org/software/S1142) | Malware | [LunarMail](https://attack.mitre.org/software/S1142) has the ability to use Outlook add-ins for persistence. |
| [BackConfig](https://attack.mitre.org/software/S0475) | Malware | [BackConfig](https://attack.mitre.org/software/S0475) has the ability to use hidden columns in Excel spreadsheets to store executable files or commands for VBA macros. |

## What to collect so you can see it

- Application Log Content
- Process Creation
- File Creation
- Windows Registry Key Modification

## The different ways

- **Office Template Macros** (T1137.001): Attackers may abuse Microsoft Office templates to obtain persistence on a compromised system.
- **Office Test** (T1137.002): Attackers may abuse the Microsoft Office "Office Test" Registry key to obtain persistence on a compromised system.
- **Outlook Forms** (T1137.003): Attackers may abuse Microsoft Outlook forms to obtain persistence on a compromised system.
- **Outlook Home Page** (T1137.004): Attackers may abuse Microsoft Outlook's Home Page feature to obtain persistence on a compromised system.
- **Outlook Rules** (T1137.005): Attackers may abuse Microsoft Outlook rules to obtain persistence on a compromised system.
- **Add-ins** (T1137.006): Attackers may abuse Microsoft Office add-ins to obtain persistence on a compromised system.

## Where it has shown up

- [APT32](https://attack.mitre.org/groups/G0050) have replaced Microsoft Outlook's VbaProject.OTM file to install a backdoor macro for persistence.
- [Gamaredon Group](https://attack.mitre.org/groups/G0047) has inserted malicious macros into existing documents, providing persistence when they are reopened. [Gamaredon Group](https://attack.mitre.org/groups/G0047) has loaded the group's previously delivered VBA project by relaunching Microsoft Outlook with the `/altvba` option, once the Application.Startup event is received.

## How you would notice

- **Windows:** Office-based persistence via Office template macros, Outlook forms/rules/homepage, or registry-persistent scripts. Attacker modifies registry keys or Office application directories to load malicious scripts at startup.
- **Office Suite:** Startup-based persistence mechanisms within Microsoft Office Suite like template macros and home page redirects being configured through internal automation or client-side settings.

## What helps

- **Behavior Prevention on Endpoint:** On Windows 10, enable Attack Surface Reduction (ASR) rules to prevent Office applications from creating child processes and from writing potentially malicious executable content to disk.
- **Disable or Remove Feature or Program:** Follow Office macro security best practices suitable for your environment. Disable Office VBA macros from executing. Disable Office add-ins. If they are required, follow best practices for securing them by requiring them to be signed and disabling user notification for allowing add-ins. For some add-ins types (WLL, VBA) additional mitigation is likely required as disabling add-ins in the Office Trust Center does not disable WLL nor does it prevent VBA code from executing.
- **Software Configuration:** For the Office Test method, create the Registry key used to execute it and set the permissions to "Read Control" to prevent easy access to the key without administrator permissions or requiring Privilege Escalation.
- **Update Software:** For the Outlook methods, blocking macros may be ineffective as the Visual Basic engine used for these features is separate from the macro scripting engine. Microsoft has released patches to try to address each issue. Ensure KB3191938 which blocks Outlook Visual Basic and displays a malicious code warning, KB4011091 which disables custom forms by default, and KB4011162 which removes the legacy Home Page feature, are applied to systems.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1137](https://attack.mitre.org/techniques/T1137) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security |
| **D3FEND** | Process Analysis, Software Update |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows, Office Suite |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
