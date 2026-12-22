---
title: Domain Trust Discovery
subtitle: They map which domains trust each other.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:asks
link:trust links
list:paths across
:::

## How it works

Attackers may attempt to gather information on domain trust relationships that may be used to identify lateral movement opportunities in Windows multi-domain/forest environments. Domain trusts provide a mechanism for a domain to allow access to resources based on the authentication procedures of another domain. Domain trusts allow the users of the trusted domain to access resources in the trusting domain. The information discovered may help the attacker conduct [SID-History Injection](/docs/security/t1134-access-token-manipulation), [Pass the Ticket](/docs/security/t1550-use-alternate-authentication-material), and [Kerberoasting](/docs/security/t1558-steal-or-forge-kerberos-tickets). Domain trusts can be enumerated using the `DSEnumerateDomainTrusts()` Win32 API call, .NET methods, and LDAP. The Windows utility [Nltest](https://attack.mitre.org/software/S0359) is known to be used by attackers to enumerate domain trusts.

## The flow

```mermaid
flowchart TD
    A(["Attacker: asks"]) --> B["trust links"]
    B --> C["paths across"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) has modules for enumerating domain trusts. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) can use LDAP queries and `nltest /domain_trusts` for domain trust discovery. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) has modules for enumerating domain trusts. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194) has modules such as `Get-NetDomainTrust` and `Get-NetForestTrust` to enumerate domain and forest trusts. |
| [BloodHound](https://attack.mitre.org/software/S0521) | Tool | [BloodHound](https://attack.mitre.org/software/S0521) has the ability to map domain trusts and identify misconfigurations for potential abuse. |

## What to collect so you can see it

- Process Creation
- Module Load
- Process Access
- Command Execution

## Where it has shown up

- During [C0015](https://attack.mitre.org/campaigns/C0015), the threat actors used the command `nltest /domain_trusts /all_trusts` to enumerate domain trusts.
- [Leviathan](https://attack.mitre.org/groups/G0065) performed Active Directory enumeration of victim environments during [Leviathan Australian Intrusions](https://attack.mitre.org/campaigns/C0049).
- During the [SolarWinds Compromise](https://attack.mitre.org/campaigns/C0024), [APT29](https://attack.mitre.org/groups/G0016) used the `Get-AcceptedDomain` PowerShell cmdlet to enumerate accepted domains through an Exchange Management Shell. They also used [AdFind](https://attack.mitre.org/software/S0552) to enumerate domains and to discover trust between federated domains.

## How you would notice

- **Windows:** Attacker uses nltest, PowerShell, or Win32/.NET API to enumerate domain trust relationships (via DSEnumerateDomainTrusts, GetAllTrustRelationships, or LDAP queries), followed by discovery or authentication staging.

## What helps

- **Audit:** Map the trusts within existing domains/forests and keep trust relationships to a minimum.
- **Network Segmentation:** Employ network segmentation for sensitive domains..

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1482](https://attack.mitre.org/techniques/T1482) |
| **Tactic** | [Discovery](/docs/security/tactic-discovery) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.IR Infrastructure resilience |
| **D3FEND** | Platform Monitoring, Network Isolation |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
