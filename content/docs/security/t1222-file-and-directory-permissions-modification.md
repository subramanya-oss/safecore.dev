---
title: File and Directory Permissions Modification
subtitle: They change file permissions so they can touch what was off limits.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:changes rights
lock:protected file
file:now open
:::

## How it works

Attackers may modify file or directory permissions/attributes to evade access control lists (ACLs) and access protected files. File and directory permissions are commonly managed by ACLs configured by the file or directory owner, or users with the appropriate permissions. File and directory ACL implementations vary by platform, but generally explicitly designate which users or groups can perform which actions (read, write, execute, etc.).

Modifications may include changing specific access rights, which may require taking ownership of a file or directory and/or elevated permissions depending on the file or directory’s existing permissions. This may enable malicious activity such as modifying, replacing, or deleting specific files or directories. Specific file and directory modifications may be a required step for many techniques, such as establishing Persistence via [Accessibility Features](/docs/security/t1546-event-triggered-execution), [Boot or Logon Initialization Scripts](/docs/security/t1037-boot-or-logon-initialization-scripts), [Unix Shell Configuration Modification](/docs/security/t1546-event-triggered-execution), or tainting/hijacking other instrumental binary/configuration files via [Hijack Execution Flow](/docs/security/t1574-hijack-execution-flow).

::: details The longer story
Attackers may also change permissions of symbolic links. For example, malware (particularly ransomware) may modify symbolic links and associated settings to enable access to files from local shortcuts with remote paths.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: changes rights"]) --> B["protected file"]
    B --> C["now open"]
    B -. "you can notice it in" .-> D[/"File Metadata"/]
    A -. "you can limit it with" .-> E{{"Privileged Account Management"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Diskpart](https://attack.mitre.org/software/S9002) | Tool | [Diskpart](https://attack.mitre.org/software/S9002) can be used to display, set, or clear attributes of a disk or volume. |
| [Vidar](https://attack.mitre.org/software/S9050) | Malware | [Vidar](https://attack.mitre.org/software/S9050) has used `icacls` to modify file permissions. |
| [Qilin](https://attack.mitre.org/software/S1242) | Malware | [Qilin](https://attack.mitre.org/software/S1242) can use symbolic links to redirect file paths for remote and local objects and can use  `chmod +x` to make its payload binary executable. |
| [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) | Malware | [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has modified the ownership and access control settings to ensure it has unrestricted write access to target file paths prior to encryption.  [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has leveraged the `takeown`, `icacls` and `attrib` commands to modify permissions on files and folders. |
| [Grandoreiro](https://attack.mitre.org/software/S0531) | Malware | [Grandoreiro](https://attack.mitre.org/software/S0531) can modify the binary ACL to prevent security tools from running. |

## What to collect so you can see it

- File Metadata
- Command Execution
- Process Creation
- Active Directory Object Modification

## The different ways

- **Windows Permissions** (T1222.001): Attackers may modify file or directory permissions/attributes to evade access control lists (ACLs) and access protected files.
- **Linux and Mac Permissions** (T1222.002): Attackers may modify file or directory permissions/attributes to evade access control lists (ACLs) and access protected files.

## Where it has shown up

- [Qilin](https://attack.mitre.org/software/S1242) can use symbolic links to redirect file paths for remote and local objects and can use  `chmod +x` to make its payload binary executable.

## How you would notice

- **Windows:** Sequential behavioral chain of privilege escalation through permission modification: (1) Process creation of permission-modifying utilities (icacls, takeown, attrib, cacls), (2) Correlation with unusual user context or timing, (3) DACL modification events targeting sensitive files/directories, (4) Subsequent file access or modification attempts indicating successful privilege bypass
- **Linux:** Behavioral sequence of unauthorized privilege escalation via permission modification: (1) chmod/chown/setfacl process execution with suspicious parameters, (2) Targeting of critical system files or unusual permission values, (3) Correlation with non-privileged user context or unusual timing patterns, (4) Follow-on file access indicating successful permission bypass
- **macOS:** macOS-specific permission modification behavioral chain: (1) chmod/chown/chflags process execution, (2) System Integrity Protection (SIP) bypass attempts, (3) Extended attribute (xattr) modifications, (4) Unified log correlation with file system events, (5) Subsequent access to previously restricted resources

## What helps

- **Privileged Account Management:** Ensure critical system files as well as those known to be abused by attackers have restrictive permissions and are owned by an appropriately privileged account, especially if access is not required by users nor will inhibit system functionality.
- **Restrict File and Directory Permissions:** Applying more restrictive permissions to files and directories could prevent attackers from modifying their access control lists. Additionally, ensure that user settings regarding local and remote symbolic links are properly set or disabled where unneeded.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1222](https://attack.mitre.org/techniques/T1222) |
| **Tactic** | [Defense Impairment](/docs/security/tactic-defense-impairment) |
| **NIST CSF 2.0** | PR.AA Identity and access control |
| **D3FEND** | User Account Permissions, Local File Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
