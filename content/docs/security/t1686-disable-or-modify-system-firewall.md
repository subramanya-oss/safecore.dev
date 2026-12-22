---
title: Disable or Modify System Firewall
subtitle: They turn off or loosen the firewall.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:edits
shield:firewall
door:traffic allowed
:::

## How it works

Attackers may disable or modify host-based or network firewalls to impair defensive mechanisms and enable further action. Once an attacker has gathered sufficient privileges, they can tamper with firewall services, policies, or rule sets to remove restrictions on inbound or outbound traffic. For example, this may include turning off firewall profiles, altering existing rules to permit previously blocked ports or protocols, or adding new rules that create covert communication paths (e.g., adding a new firewall rule for a well-known protocol (such as RDP) using a non-traditional and potentially less secure port).

Attackers may disable or modify firewalls using different behaviors, depending on the platform. For example, in ESXi, firewall rules may be modified directly via the esxcli (e.g., via esxcli network firewall set) or via the vCenter user interface.

## The flow

```mermaid
flowchart TD
    A(["Attacker: edits"]) --> B["firewall"]
    B --> C["traffic allowed"]
    B -. "you can notice it in" .-> D[/"Command Execution"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Pacu](https://attack.mitre.org/software/S1091) | Tool | [Pacu](https://attack.mitre.org/software/S1091) can allowlist IP addresses in AWS GuardDuty. |
| [netsh](https://attack.mitre.org/software/S0108) | Tool | [netsh](https://attack.mitre.org/software/S0108) can be used to disable local firewall settings. |
| [InvisiMole](https://attack.mitre.org/software/S0260) | Malware | [InvisiMole](https://attack.mitre.org/software/S0260) has a command to disable routing and the Firewall on the victim’s machine. |
| [PlugX](https://attack.mitre.org/software/S0013) | Malware | [PlugX](https://attack.mitre.org/software/S0013) has modified local firewall rules on victim machines to enable a random, high-number listening port for subsequent access and C2 activity. |
| [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) | Malware | [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has modified windows firewall rules to allow for discovery actions using `netsh advfirewall firewall set rule group=”Network Discovery” new enable=Yes` and using the PowerShell command `-Command Get-NetFirewall Rule -DisplayGroup “Network Discovery” / Enable-NetFirewallRule`. [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has also modified firewall rules to allow remote desktop access using the command `netsh firewall set service type remotedesktop mode enable` or `netsh advfirewall firewall set rule group="remote desktop" new enable=Yes`. [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has also deactivated Windows firewall rules using the command ` netsh advfirewall set allprofiles state off`. [The Gentlemen Ransomware](https://attack.mitre.org/software/S9051) has disabled the Windows Firewall settings using the PowerShell cmdlet `powershell -Command Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled False`. |

## What to collect so you can see it

- Command Execution
- Process Creation
- Firewall Rule Modification
- Windows Registry Key Modification

## The different ways

- **Cloud Firewall** (T1686.001): Attackers may disable or modify a firewall within a cloud environment to bypass controls that limit access to cloud resources.
- **Network Device Firewall** (T1686.002): Attackers may disable network device-based firewall mechanisms entirely or add, delete, or modify particular rules to bypass controls limiting network usage.
- **Windows Host Firewall** (T1686.003): Attackers may disable or modify the Windows host firewall to bypass controls limiting network usage.

## Where it has shown up

- [Leviathan](https://attack.mitre.org/groups/G0065) modified system firewalls to add two open listening ports on 9998 and 9999 during [Leviathan Australian Intrusions](https://attack.mitre.org/campaigns/C0049).
- During the [SolarWinds Compromise](https://attack.mitre.org/campaigns/C0024), [APT29](https://attack.mitre.org/groups/G0016) used `netsh` to configure firewall rules that limited certain UDP outbound packets.
- [APT38](https://attack.mitre.org/groups/G0082) have created firewall exemptions on specific ports, including ports 443, 6443, 8443, and 9443.

## How you would notice

- **Windows:** Detection of firewall tampering by monitoring processes executing netsh, PowerShell Set-NetFirewallProfile, or sc stop mpssvc. Registry modifications under HKLM\SYSTEM\CurrentControlSet\Services\SharedAccess\Parameters\FirewallPolicy also indicate adversarial actions.
- **Linux:** Detection of iptables, nftables, or firewalld rule modifications. Correlation of sudden drops in active firewall rules with suspicious processes suggests adversarial evasion.
- **macOS:** Detection of PF firewall rule modifications via pfctl, socketfilterfw, or defaults write to com.apple.alf. Attackers often disable firewall profiles entirely or whitelist malicious processes.

## What helps

- **Audit:** Routinely check account role permissions to ensure only expected users and roles have permission to modify system firewalls.
- **Restrict File and Directory Permissions:** Ensure proper process and file permissions are in place to prevent attackers from disabling or modifying firewall settings.
- **Restrict Registry Permissions:** Ensure proper Registry permissions are in place to prevent attackers from disabling or modifying firewall settings.
- **User Account Management:** Ensure proper user permissions are in place to prevent attackers from disabling or modifying firewall settings.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1686](https://attack.mitre.org/techniques/T1686) |
| **Tactic** | [Defense Impairment](/docs/security/tactic-defense-impairment) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, Local File Permissions, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
