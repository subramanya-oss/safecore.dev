---
title: Unsecured Credentials
subtitle: They find passwords left lying around in files and settings.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:hunts
file:config and scripts
key:plain secrets
:::

## How it works

Attackers may search compromised systems to find and obtain insecurely stored credentials. These credentials can be stored and/or misplaced in many locations on a system, including plaintext files (e.g. [Shell History](/docs/security/t1552-unsecured-credentials)), operating system or application-specific repositories (e.g. [Credentials in Registry](/docs/security/t1552-unsecured-credentials)),  or other specialized files/artifacts (e.g. [Private Keys](/docs/security/t1552-unsecured-credentials)).

## The flow

```mermaid
flowchart TD
    A(["Attacker: hunts"]) --> B["config and scripts"]
    B --> C["plain secrets"]
    B -. "you can notice it in" .-> D[/"File Access"/]
    A -. "you can limit it with" .-> E{{"Active Directory Configuration"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can use modules like `Invoke-SessionGopher` to extract private key and session information. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) has a module that can extract cached GPP passwords. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can use Lazagne for harvesting credentials. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) contains modules for searching for passwords in local and remote files. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194) has several modules that search the Windows Registry for stored credentials: `Get-UnattendedInstallFile`, `Get-Webconfig`, `Get-ApplicationHost`, `Get-SiteListPassword`, `Get-CachedGPPPassword`, and `Get-RegistryAutoLogon`. |

## What to collect so you can see it

- File Access
- Command Execution
- Process Creation
- User Account Authentication

## The different ways

- **Credentials In Files** (T1552.001): Attackers may search local file systems and remote file shares for files containing insecurely stored credentials.
- **Credentials in Registry** (T1552.002): Attackers may search the Registry on compromised systems for insecurely stored credentials.
- **Shell History** (T1552.003): Attackers may search the command history on compromised systems for insecurely stored credentials.
- **Private Keys** (T1552.004): Attackers may search for private key certificate files on compromised systems for insecurely stored credentials.
- **Cloud Instance Metadata API** (T1552.005): Attackers may attempt to access the Cloud Instance Metadata API to collect credentials and other sensitive data.
- **Group Policy Preferences** (T1552.006): Attackers may attempt to find unsecured credentials in Group Policy Preferences (GPP).
- **Container API** (T1552.007): Attackers may gather credentials via APIs within a containers environment.
- **Chat Messages** (T1552.008): Attackers may directly collect unsecured credentials stored or passed through user communication services.

## Where it has shown up

- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker tasked Claude Code with attempting to search for credentials through the webshell.
- [Leviathan](https://attack.mitre.org/groups/G0065) gathered credentials hardcoded in binaries located on victim devices during [Leviathan Australian Intrusions](https://attack.mitre.org/campaigns/C0049).
- [NIMBUS MANTICORE](https://attack.mitre.org/groups/G1059) has obtained credentials from internal service ticketing systems.

## How you would notice

- **Windows:** Unusual access to bash history, registry credentials paths, or private key files by unauthorized or scripting tools, with correlated file and process activity.
- **Linux:** Reading of sensitive files like .bash_history, /etc/shadow, or private key directories by unauthorized users or unusual processes.
- **macOS:** Unusual access to ~/Library/Keychains, ~/.bash_history, or Terminal command history by unauthorized processes or users.

## What helps

- **Active Directory Configuration:** Remove vulnerable Group Policy Preferences.
- **Audit:** Preemptively search for files containing passwords or other credentials and take actions to reduce the exposure risk when found.
- **Encrypt Sensitive Information:** When possible, store keys on separate cryptographic hardware instead of on the local system.
- **Filter Network Traffic:** Limit access to the Instance Metadata API. A properly configured Web Application Firewall (WAF) may help prevent external attackers from exploiting Server-side Request Forgery (SSRF) attacks that allow access to the Cloud Instance Metadata API.
- **Limit Access to Resource Over Network:** Limit network access to sensitive services, such as the Instance Metadata API.
- **Operating System Configuration:** There are multiple methods of preventing a user's command history from being flushed to their .bash_history file, including use of the following commands: `set +o history` and `set -o history` to start logging again; `unset HISTFILE` being added to a user's .bash_rc file; and `ln -s /dev/null ~/.bash_history` to write commands to `/dev/null`instead.
- **Password Policies:** Use strong passphrases for private keys to make cracking difficult. Do not store credentials within the Registry. Establish an organizational policy that prohibits password storage in files.
- **Privileged Account Management:** If it is necessary that software must store credentials in the Registry, then ensure the associated accounts have limited permissions so they cannot be abused if obtained by an attacker.
- **Restrict File and Directory Permissions:** Restrict file shares to specific directories with access only to necessary users.
- **Update Software:** Apply patch KB2962486 which prevents credentials from being stored in GPPs.
- **User Training:** Ensure that developers and system administrators are aware of the risk associated with having plaintext passwords in software configuration files that may be left on endpoint systems or servers.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1552](https://attack.mitre.org/techniques/T1552) |
| **Tactic** | [Credential Access](/docs/security/tactic-credential-access) |
| **NIST CSF 2.0** | PR.AA Identity and access control, DE.CM Continuous monitoring, PR.DS Data security, PR.IR Infrastructure resilience, PR.PS Platform security, PR.AT Awareness and training |
| **D3FEND** | User Account Permissions, Platform Monitoring, File Encryption, Disk Encryption, Message Encryption, Network Traffic Filtering, Network Isolation, Strong Password Policy, Local File Permissions, Software Update |
| **ATLAS** | [Unsecured Credentials](https://atlas.mitre.org/techniques/AML.T0055) |
| **Platforms** | Windows, SaaS, IaaS, Linux, macOS, Containers, Network Devices, Office Suite, Identity Provider |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
