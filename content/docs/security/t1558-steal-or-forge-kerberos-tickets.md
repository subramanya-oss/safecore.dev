---
title: Steal or Forge Kerberos Tickets
subtitle: They steal or forge Kerberos tickets to act as someone else.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
tag:a ticket
door:trusted without password
server:access
:::

## How it works

Attackers may attempt to subvert Kerberos authentication by stealing or forging Kerberos tickets to enable [Pass the Ticket](/docs/security/t1550-use-alternate-authentication-material). Kerberos is an authentication protocol widely used in modern Windows domain environments. In Kerberos environments, referred to as “realms”, there are three basic participants: client, service, and Key Distribution Center (KDC). Clients request access to a service and through the exchange of Kerberos tickets, originating from KDC, they are granted access after having successfully authenticated. The KDC is responsible for both authentication and ticket granting.  Attackers may attempt to abuse Kerberos by stealing tickets or forging tickets to enable unauthorized access.

On Windows, the built-in `klist` utility can be used to list and analyze cached Kerberos tickets.

## The flow

```mermaid
flowchart TD
    A(["Attacker: a ticket"]) --> B["trusted without password"]
    B --> C["access"]
    B -. "you can notice it in" .-> D[/"Logon Session Metadata"/]
    A -. "you can limit it with" .-> E{{"Active Directory Configuration"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Empire](https://attack.mitre.org/software/S0363) | Tool | [Empire](https://attack.mitre.org/software/S0363) can use its implementation of [Mimikatz](https://attack.mitre.org/software/S0002) to obtain and use golden tickets. |
| [SILENTTRINITY](https://attack.mitre.org/software/S0692) | Tool | [SILENTTRINITY](https://attack.mitre.org/software/S0692) contains a module to conduct Kerberoasting. |
| [Brute Ratel C4](https://attack.mitre.org/software/S1063) | Tool | [Brute Ratel C4](https://attack.mitre.org/software/S1063) can decode Kerberos 5 tickets and convert it to hashcat format for subsequent cracking. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194)'s `Invoke-Kerberoast` module can request service tickets and return crackable ticket hashes. |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can be used to forge Kerberos tickets using the password hash of the AZUREADSSOACC account. |

## What to collect so you can see it

- Logon Session Metadata
- Process Access
- File Access
- Active Directory Credential Request

## The different ways

- **Golden Ticket** (T1558.001): Attackers who have the KRBTGT account password hash may forge Kerberos ticket-granting tickets (TGT), also known as a golden ticket.
- **Silver Ticket** (T1558.002): Attackers who have the password hash of a target service account (e.g.
- **Kerberoasting** (T1558.003): Attackers may abuse a valid Kerberos ticket-granting ticket (TGT) or sniff network traffic to obtain a ticket-granting service (TGS) ticket that may be vulnerable to Brute Force.
- **AS-REP Roasting** (T1558.004): Attackers may reveal credentials of accounts that have disabled Kerberos preauthentication by Password Cracking Kerberos messages.
- **Ccache Files** (T1558.005): Attackers may attempt to steal Kerberos tickets stored in credential cache files (or ccache).

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers used the [Rubeus](https://attack.mitre.org/software/S1071) tool to forge a Diamond Ticket that is a modified legitimate Kerberos ticket.
- [Akira](https://attack.mitre.org/groups/G1024) have used scripts to dump Kerberos authentication credentials.

## How you would notice

- **Windows:** Detects anomalous Kerberos activity such as forged or stolen tickets by correlating malformed fields in logon events, RC4-encrypted TGTs, or TGS requests without corresponding TGT requests. Also detects suspicious processes accessing LSASS memory for ticket extraction.
- **Linux:** Detects suspicious access to SSSD secrets database and Kerberos key material indicating ticket theft or replay attempts. Correlates anomalous file access with unusual Kerberos service ticket requests.
- **macOS:** Detects attempts to forge or replay Kerberos tickets by monitoring Unified Logs for anomalous kinit/klist activity and correlating unusual authentication sequences.

## What helps

- **Active Directory Configuration:** For containing the impact of a previously generated golden ticket, reset the built-in KRBTGT account password twice, which will invalidate any existing golden tickets that have been created with the KRBTGT hash and other Kerberos tickets derived from it. For each domain, change the KRBTGT account password once, force replication, and then change the password a second time. Consider rotating the KRBTGT account password every 180 days.
- **Audit:** Perform audits or scans of systems, permissions, insecure software, insecure configurations, etc. to identify potential weaknesses.
- **Credential Access Protection:** On Linux systems, protect resources with Security Enhanced Linux (SELinux) by defining entry points, process types, and file labels.
- **Encrypt Sensitive Information:** Enable AES Kerberos encryption (or another stronger encryption algorithm), rather than RC4, where possible.
- **Password Policies:** Ensure strong password length (ideally 25+ characters) and complexity for service accounts and that these passwords periodically expire. Also consider using Group Managed Service Accounts or another third party product such as password vaulting.
- **Privileged Account Management:** Limit domain admin account permissions to domain controllers and limited servers. Delegate other admin functions to separate accounts. Limit service accounts to minimal required privileges, including membership in privileged groups such as Domain Administrators.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1558](https://attack.mitre.org/techniques/T1558) |
| **Tactic** | [Credential Access](/docs/security/tactic-credential-access) |
| **NIST CSF 2.0** | PR.AA Identity and access control, DE.CM Continuous monitoring, PR.DS Data security |
| **D3FEND** | User Account Permissions, Platform Monitoring, File Encryption, Disk Encryption, Message Encryption, Strong Password Policy |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
