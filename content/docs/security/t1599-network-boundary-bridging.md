---
title: Network Boundary Bridging
subtitle: They get control of a border device and open a path through it.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:reconfigures
shield:border device
door:path open
:::

## How it works

Attackers may bridge network boundaries by compromising perimeter network devices or internal devices responsible for network segmentation. Breaching these devices may enable an attacker to bypass restrictions on traffic routing that otherwise separate trusted and untrusted networks.

Devices such as routers and firewalls can be used to create boundaries between trusted and untrusted networks.  They achieve this by restricting traffic types to enforce organizational policy in an attempt to reduce the risk inherent in such connections.  Restriction of traffic can be achieved by prohibiting IP addresses, layer 4 protocol ports, or through deep packet inspection to identify applications.  To participate with the rest of the network, these devices can be directly addressable or transparent, but their mode of operation has no bearing on how the attacker can bypass them when compromised.

::: details The longer story
When an attacker takes control of such a boundary device, they can bypass its policy enforcement to pass normally prohibited traffic across the trust boundary between the two separated networks without hinderance.  By achieving sufficient rights on the device, an attacker can reconfigure the device to allow the traffic they want, allowing them to then further achieve goals such as command and control via [Multi-hop Proxy](/docs/security/t1090-proxy) or exfiltration of data via [Traffic Duplication](/docs/security/t1020-automated-exfiltration). Attackers may also target internal devices responsible for network segmentation and abuse these in conjunction with [Internal Proxy](/docs/security/t1090-proxy) to achieve the same goals.  In the cases where a border device separates two separate organizations, the attacker can also facilitate lateral movement into new victim environments.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: reconfigures"]) --> B["border device"]
    B --> C["path open"]
    B -. "you can notice it in" .-> D[/"Network Traffic Flow"/]
    A -. "you can limit it with" .-> E{{"Credential Access Protection"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Network Traffic Flow
- Network Traffic Content

## The different ways

- **Network Address Translation Traversal** (T1599.001): Attackers may bridge network boundaries by modifying a network device’s Network Address Translation (NAT) configuration.

## Where it has shown up

- [Indian Critical Infrastructure Intrusions](https://attack.mitre.org/campaigns/C0043) involved the use of [FRP](https://attack.mitre.org/software/S1144) to bridge network boundaries and overcome NAT. [Indian Critical Infrastructure Intrusions](https://attack.mitre.org/campaigns/C0043) also involved the use of VPN tunnels with a potentially compromised MSP entity allowing for direct access to critical infrastructure entity networks.
- [APT41](https://attack.mitre.org/groups/G0096) used `NATBypass` to bypass firewall restrictions and to access compromised systems via RDP.
- [Salt Typhoon](https://attack.mitre.org/groups/G1045) has abused peer connections to exfiltrate data.

## How you would notice

- **Network Devices:** From a defender’s perspective, suspicious bridging is observed when network devices begin allowing traffic that contradicts existing segmentation or access policies. Observable behaviors include sudden modifications to ACLs or firewall rules, unusual cross-boundary traffic flows (e.g., east-west communications across separated VLANs), or simultaneous ingress/egress anomalies. Multi-event correlation is key: configuration changes on a router/firewall followed by unexpected traffic patterns, especially from unusual sources, is a strong indicator of compromise.

## What helps

- **Credential Access Protection:** Some embedded network devices are capable of storing passwords for local accounts in either plain-text or encrypted formats.  Ensure that, where available, local passwords are always encrypted, per vendor recommendations.
- **Filter Network Traffic:** Upon identifying a compromised network device being used to bridge a network boundary, block the malicious packets using an unaffected network device in path, such as a firewall or a router that has not been compromised.  Continue to monitor for additional activity and to ensure that the blocks are indeed effective.
- **Multi-factor Authentication:** Use multi-factor authentication for user and privileged accounts. Most embedded network devices support TACACS+ and/or RADIUS.  Follow vendor prescribed best practices for hardening access control.
- **Password Policies:** Refer to NIST guidelines when creating password policies.
- **Privileged Account Management:** Restrict administrator accounts to as few individuals as possible, following least privilege principles.  Prevent credential overlap across systems of administrator and privileged accounts, particularly between network and non-network platforms, such as servers or endpoints.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1599](https://attack.mitre.org/techniques/T1599) |
| **Tactic** | [Defense Impairment](/docs/security/tactic-defense-impairment) |
| **NIST CSF 2.0** | PR.AA Identity and access control, PR.IR Infrastructure resilience |
| **D3FEND** | Network Traffic Filtering, Multi-factor Authentication, Strong Password Policy, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Network Devices |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
