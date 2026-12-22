---
title: Modify Authentication Process
subtitle: They change the login process to let themselves through.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:patches
door:login check
key:master way in
:::

## How it works

Attackers may modify authentication mechanisms and processes to access user credentials or enable otherwise unwarranted access to accounts. The authentication process is handled by mechanisms, such as the Local Security Authentication Server (LSASS) process and the Security Accounts Manager (SAM) on Windows, pluggable authentication modules (PAM) on Unix-based systems, and authorization plugins on MacOS systems, responsible for gathering, storing, and validating credentials. By modifying an authentication process, an attacker may be able to authenticate to a service or system without using [Valid Accounts](/docs/security/t1078-valid-accounts).

Attackers may maliciously modify a part of this process to either reveal credentials or bypass authentication mechanisms. Compromised credentials or access may be used to bypass access controls placed on various resources on systems within the network and may even be used for persistent access to remote systems and externally available services, such as VPNs, Outlook Web Access and remote desktop.

## The flow

```mermaid
flowchart TD
    A(["Attacker: patches"]) --> B["login check"]
    B --> C["master way in"]
    B -. "you can notice it in" .-> D[/"Process Access"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can create a backdoor in KeePass using a malicious config file and in TortoiseSVN using a registry hook. |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can inject a malicious DLL (`PTASpy`) into the `AzureADConnectAuthenticationAgentService` to backdoor Azure AD Pass-Through Authentication. |
| [Remsec](https://attack.mitre.org/software/S0125) | Malware | [Remsec](https://attack.mitre.org/software/S0125) harvests plain-text credentials as a password filter registered on domain controllers. |
| [Ebury](https://attack.mitre.org/software/S0377) | Malware | [Ebury](https://attack.mitre.org/software/S0377) can intercept private keys using a trojanized `ssh-add` function. |
| [Skidmap](https://attack.mitre.org/software/S0468) | Malware | [Skidmap](https://attack.mitre.org/software/S0468) has the ability to replace the pam_unix.so file on an infected machine with its own malicious version that accepts a specific backdoor password for all users. |

## What to collect so you can see it

- Process Access
- File Modification
- Cloud Service Modification
- User Account Modification

## The different ways

- **Domain Controller Authentication** (T1556.001): Attackers may patch the authentication process on a domain controller to bypass the typical authentication mechanisms and enable access to accounts.
- **Password Filter DLL** (T1556.002): Attackers may register malicious password filter dynamic link libraries (DLLs) into the authentication process to acquire user credentials as they are validated.
- **Pluggable Authentication Modules** (T1556.003): Attackers may modify pluggable authentication modules (PAM) to access user credentials or enable otherwise unwarranted access to accounts.
- **Network Device Authentication** (T1556.004): Attackers may use Patch System Image to hard code a password in the operating system, thus bypassing of native authentication mechanisms for local accounts on network devices.
- **Reversible Encryption** (T1556.005): An attacker may abuse Active Directory authentication encryption properties to gain access to credentials on Windows systems.
- **Multi-Factor Authentication** (T1556.006): Attackers may disable or modify multi-factor authentication (MFA) mechanisms to enable persistent access to compromised accounts.
- **Hybrid Identity** (T1556.007): Attackers may patch, modify, or otherwise backdoor cloud authentication processes that are tied to on-premises user identities to bypass typical authentication mechanisms, access credentials, and enable persistent access to accounts.
- **Network Provider DLL** (T1556.008): Attackers may register malicious network provider dynamic link libraries (DLLs) to capture cleartext user credentials during the authentication process.
- **Conditional Access Policies** (T1556.009): Attackers may disable or modify conditional access policies to enable persistent access to compromised accounts.

## Where it has shown up

- [ArcaneDoor](https://attack.mitre.org/campaigns/C0046) included modification of the AAA process to bypass authentication mechanisms.
- [FIN13](https://attack.mitre.org/groups/G1016) has replaced legitimate KeePass binaries with trojanized versions to collect passwords from numerous applications.
- [Salt Typhoon](https://attack.mitre.org/groups/G1045) has modified the Authentication, Authorization, and Accounting (AAA) configurations forcing devices to use less secure authentication methods and to send information to their infrastructure.

## How you would notice

- **Windows:** Detects modification of LSASS and authentication DLLs, suspicious registry changes to password filter packages, and abnormal process access to lsass.exe. Correlates registry modifications, DLL loads, and process handle access events.
- **Linux:** Detects modification of PAM configuration files, unauthorized new PAM modules, and suspicious process execution accessing PAM-related binaries. Correlates file modification events in /etc/pam.d/ with process execution of unauthorized binaries.
- **macOS:** Detects unauthorized additions or changes to /Library/Security/SecurityAgentPlugins and suspicious process activity attempting to hook authentication APIs. Correlates file modifications with abnormal plugin loads in authentication flows.

## What helps

- **Audit:** Review authentication logs to ensure that mechanisms such as enforcement of MFA are functioning as intended. Periodically review the hybrid identity solution in use for any discrepancies. For example, review all Pass Through Authentication (PTA) agents in the Azure Management Portal to identify any unwanted or unapproved ones. If ADFS is in use, review DLLs and executable files in the AD FS and Global Assembly Cache directories to ensure that they are signed by Microsoft. Note that in some cases binaries may be catalog-signed, which may cause the file to appear unsigned when viewing file properties. Periodically review for new and unknown network provider DLLs within the Registry (`HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\<NetworkProviderName>\NetworkProvider\ProviderPath`). Ensure only valid network provider DLLs are registered. The name of these can be found in the Registry key at `HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\NetworkProvider\Order`, and have corresponding service subkey pointing to a DLL at `HKEY_LOCAL_MACHINE\SYSTEM\CurrentC ontrolSet\Services\<NetworkProviderName>\NetworkProvider`.
- **Multi-factor Authentication:** Integrating multi-factor authentication (MFA) as part of organizational policy can greatly reduce the risk of an attacker gaining control of valid credentials that may be used for additional tactics such as initial access, lateral movement, and collecting information. MFA can also be used to restrict access to cloud resources and APIs.
- **Operating System Configuration:** Ensure only valid password filters are registered. Filter DLLs must be present in Windows installation directory (`C:\Windows\System32\` by default) of a domain controller and/or local computer with a corresponding entry in `HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\Lsa\Notification Packages`. Starting in Windows 11 22H2, the `EnableMPRNotifications` policy can be disabled through Group Policy or through a configuration service provider to prevent Winlogon from sending credentials to network providers.
- **Password Policies:** Ensure that `AllowReversiblePasswordEncryption` property is set to disabled unless there are application requirements.
- **Privileged Account Management:** Audit domain and local accounts as well as their permission levels routinely to look for situations that could allow an attacker to gain wide access by obtaining credentials of a privileged account. These audits should also include if default accounts have been enabled, or if new local accounts are created that have not be authorized. Follow best practices for design and administration of an enterprise network to limit privileged account use across administrative tiers. Limit access to the root account and prevent users from modifying protected components through proper privilege separation (ex SELinux, grsecurity, AppArmor, etc.) and limiting Privilege Escalation opportunities. Limit on-premises accounts with access to the hybrid identity solution in place. For example, limit Azure AD Global Administrator accounts to only those required, and ensure that these are dedicated cloud-only accounts rather than hybrid ones.
- **Privileged Process Integrity:** Enabled features, such as Protected Process Light (PPL), for LSA.
- **Restrict File and Directory Permissions:** Restrict write access to the `/Library/Security/SecurityAgentPlugins` directory.
- **Restrict Registry Permissions:** Restrict Registry permissions to disallow the modification of sensitive Registry keys such as `HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\NetworkProvider\Order`.
- **User Account Management:** Ensure that proper policies are implemented to dictate the the secure enrollment and deactivation of authentication mechanisms, such as MFA, for user accounts.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1556](https://attack.mitre.org/techniques/T1556) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence), [Defense Impairment](/docs/security/tactic-defense-impairment), [Credential Access](/docs/security/tactic-credential-access) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.AA Identity and access control, PR.PS Platform security |
| **D3FEND** | Platform Monitoring, Multi-factor Authentication, Strong Password Policy, User Account Permissions, Local File Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS, Identity Provider, Linux, macOS, Network Devices, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
