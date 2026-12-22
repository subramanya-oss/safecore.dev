---
title: Defense Impairment
subtitle: The attacker weakens or switches off the protections.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:tampers
shield:your defences
flame:broken
:::

## The idea

The attacker is trying to break security mechanisms, pipelines, and tooling so defenders can’t see or trust what’s happening.

Defense Impairment consists of techniques that degrade, disable, or undermine the effectiveness and trustworthiness of security controls and monitoring mechanisms. These techniques are characterized by direct interference with defensive systems. The goal is to reduce defenders’ ability to detect, interpret, or respond to attacker activity.

## The 18 techniques

| Technique | In plain words |
| --- | --- |
| [Disable or Modify System Firewall](/docs/security/t1686-disable-or-modify-system-firewall) | They turn off or loosen the firewall. |
| [Disable or Modify Tools](/docs/security/t1685-disable-or-modify-tools) | They switch off or cripple your security tools. |
| [Domain or Tenant Policy Modification](/docs/security/t1484-domain-or-tenant-policy-modification) | They change central policy so every machine obeys them. |
| [Downgrade Attack](/docs/security/t1689-downgrade-attack) | They force a system back to a weaker, older method. |
| [Exploitation for Defense Impairment](/docs/security/t1687-exploitation-for-defense-impairment) | They exploit a bug to knock out a protection. |
| [File and Directory Permissions Modification](/docs/security/t1222-file-and-directory-permissions-modification) | They change file permissions so they can touch what was off limits. |
| [Modify Authentication Process](/docs/security/t1556-modify-authentication-process) | They change the login process to let themselves through. |
| [Modify Cloud Compute Infrastructure](/docs/security/t1578-modify-cloud-compute-infrastructure) | They create, change or delete cloud machines to suit themselves. |
| [Modify Cloud Resource Hierarchy](/docs/security/t1666-modify-cloud-resource-hierarchy) | They rearrange your cloud accounts to escape your controls. |
| [Modify Registry](/docs/security/t1112-modify-registry) | They edit the Windows Registry to hide, persist or change behaviour. |
| [Modify System Image](/docs/security/t1601-modify-system-image) | They modify a network device's operating system. |
| [Network Boundary Bridging](/docs/security/t1599-network-boundary-bridging) | They get control of a border device and open a path through it. |
| [Plist File Modification](/docs/security/t1647-plist-file-modification) | They edit a macOS settings file so their code runs. |
| [Prevent Command History Logging](/docs/security/t1690-prevent-command-history-logging) | They stop your shell from recording their commands. |
| [Rogue Domain Controller](/docs/security/t1207-rogue-domain-controller) | They register a fake domain controller to push changes. |
| [Safe Mode Boot](/docs/security/t1688-safe-mode-boot) | They reboot into Safe Mode, where many protections are off. |
| [Subvert Trust Controls](/docs/security/t1553-subvert-trust-controls) | They tamper with the checks that decide what is trusted. |
| [Weaken Encryption](/docs/security/t1600-weaken-encryption) | They weaken the encryption so traffic can be read. |

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
