---
title: Supply Chain Compromise
subtitle: They tamper with software or hardware before it reaches you.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:poisons
box:a trusted delivery
laptop:you install it
:::

## How it works

Attackers may manipulate products or product delivery mechanisms prior to receipt by a final consumer for the purpose of data or system compromise.

Supply chain compromise can take place at any stage of the supply chain including:

::: details The longer story
* Manipulation of development tools

* Manipulation of a development environment

* Manipulation of source code repositories (public or private)

* Manipulation of source code in open-source dependencies

* Manipulation of software update/distribution mechanisms

* Compromised/infected system images (removable media infected at the factory)

* Replacement of legitimate software with modified versions

* Sales of modified/counterfeit products to legitimate distributors

* Shipment interdiction

While supply chain compromise can impact any component of hardware or software, attackers looking to gain execution have often focused on malicious additions to legitimate software in software distribution or update channels. Attackers may limit targeting to a desired victim set or distribute malicious software to a broad set of consumers but only follow up with specific victims. Popular open-source projects that are used as dependencies in many applications may also be targeted as a means to add malicious code to users of the dependency.

In some cases, attackers may conduct “second-order” supply chain compromises by leveraging the access gained from an initial supply chain compromise to further compromise a software component. This may allow the threat actor to spread to even more victims.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: poisons"]) --> B["a trusted delivery"]
    B --> C["you install it"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Application Developer Guidance"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) | Malware | [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has published itself on compromised victim code repositories to propagate malicious versions of packages to other victims. |
| [GlassWorm](https://attack.mitre.org/software/S9010) | Malware | [GlassWorm](https://attack.mitre.org/software/S9010) has spread through Visual Studio extensions.  [GlassWorm](https://attack.mitre.org/software/S9010) has also spread through JavaScript projects hosted on Github. |
| [Lumma Stealer](https://attack.mitre.org/software/S1213) | Malware | [Lumma Stealer](https://attack.mitre.org/software/S1213) has been delivered through cracked software downloads. |
| [Shai-Hulud](https://attack.mitre.org/software/S9008) | Malware | [Shai-Hulud](https://attack.mitre.org/software/S9008) has published itself on compromised code repository maintainers within infected packages in attempts to propagate to other victims.  [Shai-Hulud](https://attack.mitre.org/software/S9008) has also modified versions of code packages. |
| [XCSSET](https://attack.mitre.org/software/S0658) | Malware | [XCSSET](https://attack.mitre.org/software/S0658) adds malicious code to a host's Xcode projects by enumerating CocoaPods `target_integrator.rb` files under the `/Library/Ruby/Gems` folder or enumerates all `.xcodeproj` folders under a given directory. [XCSSET](https://attack.mitre.org/software/S0658) then downloads a script and Mach-O file into the Xcode project folder. |

## What to collect so you can see it

- Process Creation
- File Metadata
- Network Traffic Flow
- Module Load

## The different ways

- **Compromise Software Dependencies and Development Tools** (T1195.001): Attackers may manipulate software dependencies and development tools prior to receipt by a final consumer for the purpose of data or system compromise.
- **Compromise Software Supply Chain** (T1195.002): Attackers may manipulate application software prior to receipt by a final consumer for the purpose of data or system compromise.
- **Compromise Hardware Supply Chain** (T1195.003): Attackers may manipulate hardware components in products prior to receipt by a final consumer for the purpose of data or system compromise.

## Where it has shown up

- [Ember Bear](https://attack.mitre.org/groups/G1003) has compromised information technology providers and software developers providing services to targets of interest, building initial access to ultimate victims at least in part through compromise of service providers that work with the victim organizations.
- [OilRig](https://attack.mitre.org/groups/G0049) has leveraged compromised organizations to conduct supply chain attacks on government entities.
- [Sandworm Team](https://attack.mitre.org/groups/G0034) staged compromised versions of legitimate software installers on forums to achieve initial, untargetetd access in victim environments.

## How you would notice

- **Windows:** 1) New or updated software is delivered/installed from atypical sources or with signature/hash mismatches; 2) installer/updater writes binaries to unexpected paths or replaces existing signed files; 3) first run causes unsigned/abnormally signed modules to load or child processes to execute, optionally followed by network egress to new destinations.
- **Linux:** 1) Package manager or curl/wget installs/upgrades from non-approved repos or unsigned packages; 2) new ELF written into PATH directories or replacement of existing binaries/libraries; 3) first run leads to unexpected child processes or outbound connections.
- **macOS:** 1) pkg/notarization installs from atypical sources or with Gatekeeper/AMFI warnings; 2) new Mach-O written into /Applications or ~/Library paths or substitution of signed components; 3) first run from installer spawns unsigned children or exfil.

## What helps

- **Application Developer Guidance:** Application developers should be cautious when selecting third-party libraries to integrate into their application. Additionally, where possible, developers should lock software dependencies to specific versions rather than pulling the latest version on build.
- **Boot Integrity:** Use secure methods to boot a system and verify the integrity of the operating system and loading mechanisms.
- **Limit Software Installation:** Where possible, consider requiring developers to pull from internal repositories containing verified and approved packages rather than from external ones.
- **Update Software:** A patch management process should be implemented to check unused dependencies, unmaintained and/or previously vulnerable dependencies, unnecessary features, components, files, and documentation.
- **User Account Management:** Implement robust user account management practices to limit permissions associated with software execution. Ensure that software runs with the lowest necessary privileges, avoiding the use of root or administrator accounts when possible. By restricting permissions, you can minimize the risk of propagation and unauthorized actions in the event of a supply chain compromise, reducing the attack surface for attackers to exploit within compromised systems.
- **Vulnerability Scanning:** Continuous monitoring of vulnerability sources and the use of automatic and manual code review tools should also be implemented as well.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1195](https://attack.mitre.org/techniques/T1195) |
| **Tactic** | [Initial Access](/docs/security/tactic-initial-access) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.AA Identity and access control, ID.RA Risk assessment |
| **D3FEND** | Executable Allowlisting, Software Update, User Account Permissions |
| **ATLAS** | [Supply Chain Compromise](https://atlas.mitre.org/techniques/AML.T0010), [Hardware](https://atlas.mitre.org/techniques/AML.T0010.000), [Software](https://atlas.mitre.org/techniques/AML.T0010.001) |
| **Platforms** | Linux, Windows, macOS, SaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
