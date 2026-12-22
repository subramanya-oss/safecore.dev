---
title: Cloud Administration Command
subtitle: They use cloud management features to run commands on your machines.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
key:cloud rights
cloud:management API
terminal:runs commands
:::

## How it works

Attackers may abuse cloud management services to execute commands within virtual machines. Resources such as AWS Systems Manager, Azure RunCommand, and Runbooks allow users to remotely run scripts in virtual machines by leveraging installed virtual machine agents.

If an attacker gains administrative access to a cloud environment, they may be able to abuse cloud management services to execute commands in the environment’s virtual machines. Additionally, an attacker that compromises a service provider or delegated administrator account may similarly be able to use a [Trusted Relationship](/docs/security/t1199-trusted-relationship) to execute commands in connected virtual machines.

## The flow

```mermaid
flowchart TD
    A(["Attacker: cloud rights"]) --> B["management API"]
    B --> C["runs commands"]
    B -. "you can notice it in" .-> D[/"Command Execution"/]
    A -. "you can limit it with" .-> E{{"Privileged Account Management"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can execute commands on Azure virtual machines using the VM agent. |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) can run commands on EC2 instances using AWS Systems Manager Run Command. |

## What to collect so you can see it

- Command Execution
- Script Execution
- Process Creation

## Where it has shown up

- [APT29](https://attack.mitre.org/groups/G0016) has used Azure Run Command and Azure Admin-on-Behalf-of (AOBO) to execute code on virtual machines.
- [VOID MANTICORE](https://attack.mitre.org/groups/G1055) has abused built-in remote wipe or factory reset commands to wipe devices managed within an organization’s Cloud management solution impacting laptops, servers, and mobile devices.
- [AADInternals](https://attack.mitre.org/software/S0677) can execute commands on Azure virtual machines using the VM agent.

## How you would notice

- **IaaS:** Monitor for suspicious use of cloud-native administrative command services (e.g., AWS Systems Manager Run Command, Azure RunCommand, GCP OS Config) to execute code inside VMs. Detect anomalies such as commands/scripts executed by unexpected users, execution outside of maintenance windows, or commands initiated by service accounts not normally tied to administration. Correlate cloud control-plane activity logs with host-level execution (process creation, script execution) to validate if commands materialized inside the guest OS.

## What helps

- **Privileged Account Management:** Limit the number of cloud accounts with permissions to remotely execute commands on virtual machines, and ensure that these are not used for day-to-day operations. In Azure, limit the number of accounts with the roles Azure Virtual Machine Contributer and above, and consider using temporary Just-in-Time (JIT) roles to avoid permanently assigning privileged access to virtual machines.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1651](https://attack.mitre.org/techniques/T1651) |
| **Tactic** | [Execution](/docs/security/tactic-execution) |
| **NIST CSF 2.0** | PR.AA Identity and access control |
| **D3FEND** | User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
