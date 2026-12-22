---
title: Abuse Elevation Control Mechanism
subtitle: They abuse the system's own elevation prompts to get more power.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:asks nicely
shield:elevation control
key:admin
:::

## How it works

Attackers may circumvent mechanisms designed to control privilege elevation to gain higher-level permissions. Most modern systems contain native elevation control mechanisms that are intended to limit privileges that a user can perform on a machine. Authorization has to be granted to specific users to perform tasks that can be considered of higher risk. An attacker can perform several methods to take advantage of built-in control mechanisms to escalate privileges on a system.

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks nicely"]) --> B["elevation control"]
    B --> C["admin"]
    B -. "you can notice it in" .-> D[/"Process Metadata"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) includes various modules to attempt to bypass UAC for escalation of privileges. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) contains a number of modules that can bypass UAC, including through Window's Device Manager, Manage Optional Features, and an image hijack on the `.msc` file extension. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can bypass Windows UAC through either DLL hijacking, eventvwr, or appPaths. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) has a command for UAC bypassing. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) can use multiple methods to bypass UAC. |

## What to collect so you can see it

- Process Metadata
- Process Creation
- OS API Execution
- User Account Modification

## The different ways

- **Setuid and Setgid** (T1548.001): An attacker may abuse configurations where an application has the setuid or setgid bits set to get code running in a different (and possibly more privileged) user’s context.
- **Bypass User Account Control** (T1548.002): Attackers may bypass UAC mechanisms to elevate process privileges on a system.
- **Sudo and Sudo Caching** (T1548.003): Attackers may perform sudo caching and/or use the sudoers file to elevate privileges.
- **Elevated Execution with Prompt** (T1548.004): Attackers may use the AuthorizationExecuteWithPrivileges API to escalate privileges by prompting the user for credentials.
- **Temporary Elevated Cloud Access** (T1548.005): Attackers may abuse permission configurations that allow them to gain temporarily elevated access to cloud resources.
- **TCC Manipulation** (T1548.006): Attackers can manipulate or abuse the Transparency, Consent, & Control (TCC) service or database to grant malicious executables elevated permissions.

## Where it has shown up

- [UNC3886](https://attack.mitre.org/groups/G1048) has used vSphere Installation Bundles (VIBs) that contained modified descriptor XML files with the `acceptance-level` set to `partner` which allowed for privilege escalation.
- [Raspberry Robin](https://attack.mitre.org/software/S1130) implements a variation of the `ucmDccwCOMMethod` technique abusing the Windows AutoElevate backdoor to bypass UAC while elevating privileges.

## How you would notice

- **Windows:** Correlate registry modifications (e.g., UAC bypass registry keys), unusual parent-child process relationships (e.g., control.exe spawning cmd.exe), and unsigned elevated process executions with non-standard tokens or elevation flags.
- **Linux:** Monitor audit logs for setuid/setgid bit changes, executions where UID ≠ EUID (indicative of sudo or privilege escalation), and high-integrity binaries launched by unprivileged users.
- **macOS:** Detect execution of `/usr/libexec/security_authtrampoline` or use of AuthorizationExecuteWithPrivileges API, and monitor process lineage for unusual launches of GUI apps with escalated privileges.

## What helps

- **Audit:** Check for common UAC bypass weaknesses on Windows systems to be aware of the risk posture and address issues where appropriate.
- **Execution Prevention:** System settings can prevent applications from running that haven't been downloaded from legitimate repositories which may help mitigate some of these issues. Not allowing unsigned applications from being run may also mitigate some risk.
- **Operating System Configuration:** Applications with known vulnerabilities or known shell escapes should not have the setuid or setgid bits set to reduce potential damage if an application is compromised. Additionally, the number of programs with setuid or setgid bits set should be minimized across a system. Ensuring that the sudo tty_tickets setting is enabled will prevent this leakage across tty sessions.
- **Privileged Account Management:** Remove users from the local administrator group on systems. By requiring a password, even if an attacker can get terminal access, they must know the password to run anything in the sudoers file. Setting the timestamp_timeout to 0 will require the user to input their password every time sudo is executed.
- **Restrict File and Directory Permissions:** The sudoers file should be strictly edited such that passwords are always required and that users can't spawn risky processes as users with higher privilege.
- **Update Software:** Perform regular software updates to mitigate exploitation risk.
- **User Account Control:** Although UAC bypass techniques exist, it is still prudent to use the highest enforcement level for UAC when possible and mitigate bypass opportunities that exist with techniques such as [DLL](/docs/security/t1574-hijack-execution-flow).
- **User Account Management:** Limit the privileges of cloud accounts to assume, create, or impersonate additional roles, policies, and permissions to only those required. Where just-in-time access is enabled, consider requiring manual approval for temporary elevation of privileges.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1548](https://attack.mitre.org/techniques/T1548) |
| **Tactic** | [Privilege Escalation](/docs/security/tactic-privilege-escalation) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, Executable Allowlisting, Executable Denylisting, User Account Permissions, Local File Permissions, Software Update |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows, IaaS, Office Suite, Identity Provider |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
