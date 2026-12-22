---
title: Trusted Relationship
subtitle: They come in through a partner or supplier you already trust.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
key:breaks into partner
link:trusted link
server:your network
:::

## How it works

Attackers may breach or otherwise use organizations who have access to intended victims. Access through trusted third party relationship abuses an existing connection that may not be protected or receives less scrutiny than standard mechanisms of gaining access to a network.

Organizations often grant elevated access to second or third-party external providers to allow them to manage internal systems as well as cloud-based environments. Some examples of these relationships include IT services contractors, managed security providers, infrastructure contractors (e.g. HVAC, elevators, physical security). The third-party provider's access may be intended to be limited to the infrastructure being maintained, but may exist on the same network as the rest of the enterprise. As such, [Valid Accounts](/docs/security/t1078-valid-accounts) used by the other party for access to internal network systems may be compromised and used.

::: details The longer story
In Office 365 environments, organizations may grant Microsoft partners or resellers delegated administrator permissions. By compromising a partner or reseller account, an attacker may be able to use existing delegated administrator relationships or send new delegated administrator offers to clients to gain administrative control over the victim tenant.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: breaks into partner"]) --> B["trusted link"]
    B --> C["your network"]
    B -. "you can notice it in" .-> D[/"Logon Session Creation"/]
    A -. "you can limit it with" .-> E{{"Multi-factor Authentication"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Logon Session Creation
- Logon Session Metadata
- Application Log Content
- Network Traffic Content

## Where it has shown up

- During the [SolarWinds Compromise](https://attack.mitre.org/campaigns/C0024), [APT29](https://attack.mitre.org/groups/G0016) gained access through compromised accounts at cloud solution partners, and used compromised certificates issued by Mimecast to authenticate to Mimecast customer systems.
- Once [APT28](https://attack.mitre.org/groups/G0007) gained access to the DCCC network, the group then proceeded to use that access to compromise the DNC network.
- [APT29](https://attack.mitre.org/groups/G0016) has compromised IT, cloud services, and managed services providers to gain broad access to multiple customers for subsequent operations.

## How you would notice

- **Windows:** Behavioral chain: (1) a login from a third-party account or untrusted source network establishes an interactive/remote session; (2) the session acquires elevated privileges or accesses sensitive resources atypical for that account; (3) subsequent lateral movement or data access occurs from the same session/device. Correlate Windows logon events, token elevation/privileged use, and resource access with third-party context.
- **Linux:** Behavioral chain: (1) sshd or federated SSO logins from third-party networks or identities; (2) rapid sudo/su privilege elevation; (3) access to sensitive paths or east-west SSH. Correlate auth logs, process execution, and network flows.
- **macOS:** Behavioral chain: (1) third-party interactive login or mobileconfig-based device enrollment; (2) privilege use or admin group change; (3) lateral movement mounts/ssh. Correlate unified logs and network telemetry.

## What helps

- **Multi-factor Authentication:** Require MFA for all delegated administrator accounts.
- **Network Segmentation:** Network segmentation can be used to isolate infrastructure components that do not require broad network access.
- **User Account Management:** Properly manage accounts and permissions used by parties in trusted relationships to minimize potential abuse by the party and if the party is compromised by an attacker. In Office 365 environments, partner relationships and roles can be viewed under the “Partner Relationships” page.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1199](https://attack.mitre.org/techniques/T1199) |
| **Tactic** | [Initial Access](/docs/security/tactic-initial-access) |
| **NIST CSF 2.0** | PR.AA Identity and access control, PR.IR Infrastructure resilience |
| **D3FEND** | Multi-factor Authentication, Network Isolation, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS, Identity Provider, Linux, macOS, Office Suite, SaaS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
