---
title: OS Credential Dumping
subtitle: They pull saved passwords and password hashes out of the operating system.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
gear:runs a tool
chip:system memory
key:passwords
:::

## How it works

Attackers may attempt to dump credentials to obtain account login and credential material, normally in the form of a hash or a clear text password. Credentials can be obtained from OS caches, memory, or structures. Credentials can then be used to perform [Lateral Movement](https://attack.mitre.org/tactics/TA0008) and access restricted information.

Several of the tools mentioned in associated sub-techniques may be used by both attackers and professional security testers. Additional custom tools likely exist as well.

## The flow

```mermaid
flowchart TD
    A(["Attacker: runs a tool"]) --> B["system memory"]
    B --> C["passwords"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Active Directory Configuration"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) contains an implementation of [Mimikatz](https://attack.mitre.org/software/S0002) to gather credentials from memory. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can create a memory dump of LSASS via the `MiniDumpWriteDump Win32` API call. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can use Lazagne for harvesting credentials. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) contains an implementation of [Mimikatz](https://attack.mitre.org/software/S0002) to gather credentials from memory. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194) contains a collection of Exfiltration modules that can harvest credentials using [Mimikatz](https://attack.mitre.org/software/S0002). |

## What to collect so you can see it

- Process Creation
- File Access
- Process Access
- Active Directory Object Access

## The different ways

- **LSASS Memory** (T1003.001): Attackers may attempt to access credential material stored in the process memory of the Local Security Authority Subsystem Service (LSASS).
- **Security Account Manager** (T1003.002): Attackers may attempt to extract credential material from the Security Account Manager (SAM) database either through in-memory techniques or through the Windows Registry where the SAM database is stored.
- **NTDS** (T1003.003): Attackers may attempt to access or create a copy of the Active Directory domain database to steal credential information, as well as obtain other information about domain members such as devices, users, and access rights.
- **LSA Secrets** (T1003.004): Attackers with SYSTEM access to a host may attempt to access Local Security Authority (LSA) secrets, which can contain a variety of different credential materials, such as credentials for service accounts.
- **Cached Domain Credentials** (T1003.005): Attackers may attempt to access cached domain credentials used to allow authentication to occur in the event a domain controller is unavailable.
- **DCSync** (T1003.006): Attackers may attempt to access credentials and other sensitive information by abusing a Windows Domain Controller's application programming interface (API) to simulate the replication process from a remote domain controller using a technique called DCSync.
- **Proc Filesystem** (T1003.007): Attackers may gather credentials from the proc filesystem or /proc.
- **/etc/passwd and /etc/shadow** (T1003.008): Attackers may attempt to dump the contents of /etc/passwd and /etc/shadow to enable offline password cracking.

## Where it has shown up

- [APT28](https://attack.mitre.org/groups/G0007) regularly deploys both publicly available (ex: [Mimikatz](https://attack.mitre.org/software/S0002)) and custom password retrieval tools on victims.
- [APT32](https://attack.mitre.org/groups/G0050) used GetPassword_x64 to harvest credentials.
- [APT39](https://attack.mitre.org/groups/G0087) has used different versions of Mimikatz to obtain credentials.

## How you would notice

- **Windows:** Processes accessing LSASS memory or SAM registry hives outside of trusted security tools, often followed by file creation or lateral movement. Detects unauthorized access to sensitive OS subsystems for credential extraction.
- **Linux:** Processes opening /proc/*/mem or /proc/*/maps targeting credential-storing services like sshd or login. Behavior often includes high privilege escalation and memory inspection tools such as gcore or gdb.
- **macOS:** Unsigned processes accessing system memory or launching known credential scraping tools (e.g., osascript, dylib injections) to access the Keychain or sensitive memory regions.

## What helps

- **Active Directory Configuration:** Manage the access control list for “Replicating Directory Changes All” and other permissions associated with domain controller replication. Consider adding users to the "Protected Users" Active Directory security group. This can help limit the caching of users' plaintext credentials.
- **Behavior Prevention on Endpoint:** On Windows 10, enable Attack Surface Reduction (ASR) rules to secure LSASS and prevent credential stealing.
- **Credential Access Protection:** With Windows 10, Microsoft implemented new protections called Credential Guard to protect the LSA secrets that can be used to obtain credentials through forms of credential dumping. It is not configured by default and has hardware and firmware system requirements. It also does not protect against all forms of credential dumping.
- **Encrypt Sensitive Information:** Ensure Domain Controller backups are properly secured.
- **Operating System Configuration:** Consider disabling or restricting NTLM. Consider disabling WDigest authentication.
- **Password Policies:** Ensure that local administrator accounts have complex, unique passwords across all systems on the network.
- **Privileged Account Management:** Windows: Do not put user or admin domain accounts in the local administrator groups across systems unless they are tightly controlled, as this is often equivalent to having a local administrator account with the same password on all systems. Follow best practices for design and administration of an enterprise network to limit privileged account use across administrative tiers. Linux: Scraping the passwords from memory requires root privileges. Follow best practices in restricting access to privileged accounts to avoid hostile programs from accessing such sensitive regions of memory.
- **Privileged Process Integrity:** On Windows 8.1 and Windows Server 2012 R2, enable Protected Process Light for LSA.
- **User Training:** Limit credential overlap across accounts and systems by training users and administrators not to use the same password for multiple accounts.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1003](https://attack.mitre.org/techniques/T1003) |
| **Tactic** | [Credential Access](/docs/security/tactic-credential-access) |
| **NIST CSF 2.0** | PR.AA Identity and access control, DE.CM Continuous monitoring, PR.DS Data security, PR.PS Platform security, PR.AT Awareness and training |
| **D3FEND** | User Account Permissions, Process Analysis, File Encryption, Disk Encryption, Message Encryption, Strong Password Policy |
| **ATLAS** | [OS Credential Dumping](https://atlas.mitre.org/techniques/AML.T0090) |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
