---
title: Forced Authentication
subtitle: They trick your computer into sending its login proof to them.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
mail:a lure
laptop:auto login
key:your hash
:::

## How it works

Attackers may gather credential material by invoking or forcing a user to automatically provide authentication information through a mechanism in which they can intercept that information.

The Server Message Block (SMB) protocol is commonly used in Windows networks for authentication and communication between systems for access to resources and file sharing. When a Windows system attempts to connect to an SMB resource it will automatically attempt to authenticate and send credential information for the current user to the remote system. This behavior is typical in enterprise environments so that users do not need to enter credentials to access network resources.

::: details The longer story
Web Distributed Authoring and Versioning (WebDAV) is also typically used by Windows systems as a backup protocol when SMB is blocked or fails. WebDAV is an extension of HTTP and will typically operate over TCP ports 80 and 443.

Attackers may take advantage of this behavior to gain access to user account hashes through forced SMB/WebDAV authentication. An attacker can send an attachment to a user through spearphishing that contains a resource link to an external server controlled by the attacker  (i.e. [Template Injection](/docs/security/t1221-template-injection)), or place a specially crafted file on navigation path for privileged accounts (e.g. .SCF file placed on desktop) or on a publicly accessible share to be accessed by victim(s). When the user's system accesses the untrusted resource, it will attempt authentication and send information, including the user's hashed credentials, over SMB to the attacker-controlled server. With access to the credential hash, an attacker can perform off-line [Brute Force](/docs/security/t1110-brute-force) cracking to gain access to plaintext credentials.

There are several different ways this can occur. Some specifics from in-the-wild use include:

* A spearphishing attachment containing a document with a resource that is automatically loaded when the document is opened (i.e. [Template Injection](/docs/security/t1221-template-injection)). The document can include, for example, a request similar to `file[:]//[remote address]/Normal.dotm` to trigger the SMB request.

* A modified .LNK or .SCF file with the icon filename pointing to an external reference such as `\\[remote address]\pic.png` that will force the system to load the resource when the icon is rendered to repeatedly gather credentials.

Alternatively, by leveraging the `EfsRpcOpenFileRaw` function, an attacker can send SMB requests to a remote system's MS-EFSRPC interface and force the victim computer to initiate an authentication procedure and share its authentication details. The Encrypting File System Remote Protocol (EFSRPC) is a protocol used in Windows networks for maintenance and management operations on encrypted data that is stored remotely to be accessed over a network. Utilization of `EfsRpcOpenFileRaw` function in EFSRPC is used to open an encrypted object on the server for backup or restore. Attackers can collect this data and abuse it as part of an NTLM relay attack to gain access to remote systems on the same internal network.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: a lure"]) --> B["auto login"]
    B --> C["your hash"]
    B -. "you can notice it in" .-> D[/"File Creation"/]
    A -. "you can limit it with" .-> E{{"Filter Network Traffic"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [EnvyScout](https://attack.mitre.org/software/S0634) | Malware | [EnvyScout](https://attack.mitre.org/software/S0634) can use protocol handlers to coax the operating system to send NTLMv2 authentication responses to attacker-controlled infrastructure. |

## What to collect so you can see it

- File Creation
- File Modification
- Network Traffic Content
- Network Traffic Flow

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code with attempting to use PetitPotam and Printerbug as NTLM relay attacks.
- [DarkHydrus](https://attack.mitre.org/groups/G0079) used [Template Injection](/docs/security/t1221-template-injection) to launch an authentication window for users to enter their credentials.
- [Dragonfly](https://attack.mitre.org/groups/G0035) has gathered hashed user credentials over SMB using spearphishing attachments with external resource links and by modifying .LNK file icon resources to collect credentials from virtualized systems.

## How you would notice

- **Windows:** Attacker stages a lure that references a remote resource (e.g., LNK/SCF/Office template). When the user opens/renders the file or a shell enumerates icons, the host automatically attempts SMB or WebDAV authentication to the attacker host. The chain is: (1) lure file is created or modified in a user-exposed location → (2) user or system accesses the lure → (3) host makes outbound NTLM (SMB 139/445 or WebDAV over 80/443) to an untrusted destination → (4) repeated attempts from multiple users/hosts or from privileged workstations.

## What helps

- **Filter Network Traffic:** Block SMB traffic from exiting an enterprise network with egress filtering or by blocking TCP ports 139, 445 and UDP port 137. Filter or block WebDAV protocol traffic from exiting the network. If access to external resources over SMB and WebDAV is necessary, then traffic should be tightly limited with allowlisting.
- **Password Policies:** Use strong passwords to increase the difficulty of credential hashes from being cracked if they are obtained.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1187](https://attack.mitre.org/techniques/T1187) |
| **Tactic** | [Credential Access](/docs/security/tactic-credential-access) |
| **NIST CSF 2.0** | PR.IR Infrastructure resilience, PR.AA Identity and access control |
| **D3FEND** | Network Traffic Filtering, Strong Password Policy |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
