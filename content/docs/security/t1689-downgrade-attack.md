---
title: Downgrade Attack
subtitle: They force a system back to a weaker, older method.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:forces
clock:old version
lock:easier to break
:::

## How it works

Attackers may downgrade or use a version of system features that may be outdated, vulnerable, and/or does not support updated security controls. Downgrade attacks typically take advantage of a system’s backward compatibility to force it into less secure modes of operation.

Attackers may downgrade and use various less-secure versions of features of a system, such as [Command and Scripting Interpreter](/docs/security/t1059-command-and-scripting-interpreter) or even network protocols that can be abused to enable [Adversary-in-the-Middle](/docs/security/t1557-adversary-in-the-middle) or [Network Sniffing](/docs/security/t1040-network-sniffing). For example, [PowerShell](/docs/security/t1059-command-and-scripting-interpreter) versions 5+ includes Script Block Logging (SBL), which can record executed script content. However, attackers may attempt to execute a previous version of PowerShell that does not support SBL with the intent to impair defenses while running malicious scripts that may have otherwise been detected.

::: details The longer story
Attackers may similarly target network traffic to downgrade from an encrypted HTTPS connection to an unsecured HTTP connection that exposes network data in clear text. On Windows systems, attackers may downgrade the boot manager to a vulnerable version that bypasses Secure Boot, granting the ability to disable various operating system security mechanisms.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: forces"]) --> B["old version"]
    B --> C["easier to break"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Disable or Remove Feature or Program"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) can downgrade NTLM to capture NTLM hashes. |
| [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) | Malware | [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has used the following command to re-enable SMB1: `Enable-WindowsOptionalFeature -Online -FeatureName SMB1Protocol -NoRestart`. |
| [BlackByte Ransomware](https://attack.mitre.org/software/S1180) | Malware | [BlackByte Ransomware](https://attack.mitre.org/software/S1180) enables SMBv1 during execution. |

## What to collect so you can see it

- Process Creation
- Process Metadata
- Windows Registry Key Modification
- Command Execution

## Where it has shown up

- During [FrostyGoop Incident](https://attack.mitre.org/campaigns/C0041), the attacker downgraded firmware on victim devices to impair visibility into the process environment.
- [BlackByte Ransomware](https://attack.mitre.org/software/S1180) enables SMBv1 during execution.
- [SILENTTRINITY](https://attack.mitre.org/software/S0692) can downgrade NTLM to capture NTLM hashes.

## How you would notice

- **Windows:** Detection of processes launching downgraded PowerShell versions (e.g., v2) or other legacy binaries that lack logging or security features. Correlates command-line arguments, process metadata, and version fields. Monitors registry changes to Defender or HVCI keys that could indicate intentional downgrades.
- **Linux:** Monitors execution of older or legacy interpreters (e.g., python2, bash with restricted history logging), downgrade of TLS/SSL configurations, or forced fallback to unencrypted protocols. Detects suspicious reconfiguration of kernel modules or boot loaders to reduce integrity controls.
- **macOS:** Detection of execution of legacy scripting runtimes (e.g., older versions of Python, Bash, or PowerShell Core) lacking auditing. Monitoring for changes to EFI or system boot files indicative of downgrade-based persistence or bypass of integrity features.

## What helps

- **Disable or Remove Feature or Program:** Consider removing previous versions of tools that are unnecessary to the environment when possible.
- **Software Configuration:** Consider implementing policies on internal web servers, such HTTP Strict Transport Security, that enforce the use of HTTPS/network traffic encryption to prevent insecure connections.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1689](https://attack.mitre.org/techniques/T1689) |
| **Tactic** | [Defense Impairment](/docs/security/tactic-defense-impairment) |
| **NIST CSF 2.0** | PR.PS Platform security |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | macOS, Windows, Linux |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
