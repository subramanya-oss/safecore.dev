---
title: Subvert Trust Controls
subtitle: They tamper with the checks that decide what is trusted.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:edits
shield:trust settings
bug:now trusted
:::

## How it works

Attackers may undermine security controls that will either warn users of untrusted activity or prevent execution of untrusted programs. Operating systems and security products may contain mechanisms to identify programs or websites as possessing some level of trust. Examples of such features would include a program being allowed to run because it is signed by a valid code signing certificate, a program prompting the user with a warning because it has an attribute set from being downloaded from the Internet, or getting an indication that you are about to connect to an untrusted site.

Attackers may attempt to subvert these trust mechanisms. The method attackers use will depend on the specific mechanism they seek to subvert. Attackers may conduct [File and Directory Permissions Modification](/docs/security/t1222-file-and-directory-permissions-modification) or [Modify Registry](/docs/security/t1112-modify-registry) in support of subverting these controls. Attackers may also create or steal code signing certificates to acquire trust on target systems.

## The flow

```mermaid
flowchart TD
    A(["Attacker: edits"]) --> B["trust settings"]
    B --> C["now trusted"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Execution Prevention"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [QuasarRAT](https://attack.mitre.org/software/S0262) | Tool | A [QuasarRAT](https://attack.mitre.org/software/S0262) .dll file is digitally signed by a certificate from AirVPN. |
| [evilginx2](https://attack.mitre.org/software/S9003) | Tool | [evilginx2](https://attack.mitre.org/software/S9003) has obtained a valid SSL/TLS certificate from LetsEncrypt to provide responses to Automatic Certificate Management Environment (ACME) challenges. |
| [CSPY Downloader](https://attack.mitre.org/software/S0527) | Tool | [CSPY Downloader](https://attack.mitre.org/software/S0527) has come signed with revoked certificates. |
| [certutil](https://attack.mitre.org/software/S0160) | Tool | [certutil](https://attack.mitre.org/software/S0160) can be used to install browser root certificates as a precursor to performing [Adversary-in-the-Middle](/docs/security/t1557-adversary-in-the-middle) between connections to banking websites. Example command: `certutil -addstore -f -user ROOT ProgramData\cert512121.der`. |
| [Cobalt Strike](https://attack.mitre.org/software/S0154) | Malware | [Cobalt Strike](https://attack.mitre.org/software/S0154) can use self signed Java applets to execute signed applet attacks. |

## What to collect so you can see it

- Process Creation
- File Metadata
- Command Execution
- Windows Registry Key Modification

## The different ways

- **Gatekeeper Bypass** (T1553.001): Attackers may modify file attributes and subvert Gatekeeper functionality to evade user prompts and execute untrusted programs.
- **Code Signing** (T1553.002): Attackers may create, acquire, or steal code signing materials to sign their malware or tools.
- **SIP and Trust Provider Hijacking** (T1553.003): Attackers may tamper with SIP and trust provider components to mislead the operating system and application control tools when conducting signature validation checks.
- **Install Root Certificate** (T1553.004): Attackers may install a root certificate on a compromised system to avoid warnings when connecting to attacker controlled web servers.
- **Mark-of-the-Web Bypass** (T1553.005): Attackers may abuse specific file formats to subvert Mark-of-the-Web (MOTW) controls.
- **Code Signing Policy Modification** (T1553.006): Attackers may modify code signing policies to enable execution of unsigned or self-signed code.

## Where it has shown up

- [Axiom](https://attack.mitre.org/groups/G0001) has used digital certificates to deliver malware.
- [Shai-Hulud](https://attack.mitre.org/software/S9008) has suppressed victim NPM warnings using `process[“exit’](0x0);` which results in having all errors exit with code 0.

## How you would notice

- **Windows:** Detection correlates abnormal installation or modification of root or code-signing certificates, creation/modification of suspicious registry keys for trust providers, and unusual module loads from non-standard locations. Identifies unsigned or improperly signed executables bypassing trust prompts, combined with persistence artifacts.
- **Linux:** Detection monitors extended attribute manipulation (xattr) to strip quarantine or trust metadata, anomalous installation of root certificates in /etc/ssl or /usr/local/share/ca-certificates, and unauthorized modification of system trust stores. Correlates with unexpected process execution involving package managers or custom certificate utilities.
- **macOS:** Detection monitors modification of code signing attributes, Gatekeeper/quarantine flags, and insertion of new trust certificates via security add-trusted-cert. Identifies attacker use of xattr to strip quarantine flags from downloaded binaries. Correlates with abnormal module loads bypassing SIP protections.

## What helps

- **Execution Prevention:** System settings can prevent applications from running that haven't been downloaded through the Apple Store (or other legitimate repositories) which can help mitigate some of these issues. Also enable application control solutions such as AppLocker and/or Device Guard to block the loading of malicious content.
- **Operating System Configuration:** Windows Group Policy can be used to manage root certificates and the `Flags` value of `HKLM\\SOFTWARE\\Policies\\Microsoft\\SystemCertificates\\Root\\ProtectedRoots` can be set to 1 to prevent non-administrator users from making further root installations into their own HKCU certificate store.
- **Privileged Account Management:** Manage the creation, modification, use, and permissions associated to privileged accounts, including SYSTEM and root.
- **Restrict Registry Permissions:** Ensure proper permissions are set for Registry hives to prevent users from modifying keys related to SIP and trust provider components. Components may still be able to be hijacked to suitable functions already present on disk if malicious modifications to Registry keys are not prevented.
- **Software Configuration:** HTTP Public Key Pinning (HPKP) is one method to mitigate potential [Adversary-in-the-Middle](/docs/security/t1557-adversary-in-the-middle) situations where and attacker uses a mis-issued or fraudulent certificate to intercept encrypted communications by enforcing use of an expected certificate.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1553](https://attack.mitre.org/techniques/T1553) |
| **Tactic** | [Defense Impairment](/docs/security/tactic-defense-impairment) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | Executable Allowlisting, Executable Denylisting, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
