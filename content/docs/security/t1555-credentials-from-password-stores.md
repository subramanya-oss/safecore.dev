---
title: Credentials from Password Stores
subtitle: They raid password managers, browsers and keychains.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:opens
lock:password store
key:all of them
:::

## How it works

Attackers may search for common password storage locations to obtain user credentials. Passwords are stored in several places on a system, depending on the operating system or application holding the credentials. There are also specific applications and services that store passwords to make them easier for users to manage and maintain, such as password managers and cloud secrets vaults. Once credentials are obtained, they can be used to perform lateral movement and access restricted information.

## The flow

```mermaid
flowchart TD
    A(["Attacker: opens"]) --> B["password store"]
    B --> C["all of them"]
    B -. "you can notice it in" .-> D[/"File Access"/]
    A -. "you can limit it with" .-> E{{"Password Policies"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) uses the command `/usr/bin/security dump-keychain -d` to read the keychain credential. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can collect clear text web credentials for Internet Explorer/Edge. |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can use Lazagne for harvesting credentials. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) can decrypt passwords stored in the RDCMan configuration file. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194) contains a collection of Exfiltration modules that can harvest credentials from Windows vault credential objects. |

## What to collect so you can see it

- File Access
- Process Creation
- Process Access
- Cloud Service Enumeration

## The different ways

- **Keychain** (T1555.001): Attackers may acquire credentials from Keychain.
- **Securityd Memory** (T1555.002): An attacker with root access may gather credentials by reading securityd’s memory. securityd is a service/daemon responsible for implementing security protocols such as encryption and authorization.
- **Credentials from Web Browsers** (T1555.003): Attackers may acquire credentials from web browsers by reading files specific to the target browser.
- **Windows Credential Manager** (T1555.004): Attackers may acquire credentials from the Windows Credential Manager.
- **Password Managers** (T1555.005): Attackers may acquire user credentials from third-party password managers.
- **Cloud Secrets Management Stores** (T1555.006): Attackers may acquire credentials from cloud-native secret management solutions such as AWS Secrets Manager, GCP Secret Manager, Azure Key Vault, and Terraform Vault.

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers configured a native CLI to gather a targeted elevated users password using `grep`.
- During the [AI-Assisted Breach of Mexico's Government Infrastructure](https://attack.mitre.org/campaigns/C0064), the attacker extracted credentials from a database and tested those passwords against victim environments and services.
- During the [SolarWinds Compromise](https://attack.mitre.org/campaigns/C0024), [APT29](https://attack.mitre.org/groups/G0016) used account credentials they obtained to attempt access to Group Managed Service Account (gMSA) passwords.

## How you would notice

- **Windows:** Monitors suspicious access to password stores such as LSASS, DPAPI, Windows Credential Manager, or browser credential databases. Detects anomalous process-to-process access (e.g., Mimikatz accessing LSASS) and correlation of credential store file reads with execution of non-standard processes.
- **Linux:** Detects access to known password store files (e.g., /etc/shadow, GNOME Keyring, KWallet, browser credential databases). Monitors anomalous process read attempts and suspicious API calls that attempt to extract stored credentials.
- **macOS:** Monitors Keychain database access and suspicious invocations of security and osascript utilities. Correlates process execution with attempts to dump or unlock Keychain data.

## What helps

- **Password Policies:** The password for the user's login keychain can be changed from the user's login password. This increases the complexity for an attacker because they need to know an additional password. Organizations may consider weighing the risk of storing credentials in password stores and web browsers. If system, software, or web browser credential disclosure is a significant concern, technical controls, policy, and user training may be used to prevent storage of credentials in improper locations.
- **Privileged Account Management:** Limit the number of accounts and services with permission to query information from password stores to only those required. Ensure that accounts and services with permissions to query password stores only have access to the secrets they require.
- **Update Software:** Perform regular software updates to mitigate exploitation risk.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1555](https://attack.mitre.org/techniques/T1555) |
| **Tactic** | [Credential Access](/docs/security/tactic-credential-access) |
| **NIST CSF 2.0** | PR.AA Identity and access control, PR.PS Platform security |
| **D3FEND** | Strong Password Policy, User Account Permissions, Software Update |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS, Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
