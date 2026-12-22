---
title: Stage Capabilities
subtitle: They put their tools online, ready for the attack.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
box:uploads
cloud:hosting
bug:waiting
:::

## How it works

Attackers may upload, install, or otherwise set up capabilities that can be used during targeting. To support their operations, an attacker may need to take capabilities they developed ([Develop Capabilities](/docs/security/t1587-develop-capabilities)) or obtained ([Obtain Capabilities](/docs/security/t1588-obtain-capabilities)) and stage them on infrastructure under their control. These capabilities may be staged on infrastructure that was previously purchased/rented by the attacker ([Acquire Infrastructure](/docs/security/t1583-acquire-infrastructure)) or was otherwise compromised by them ([Compromise Infrastructure](/docs/security/t1584-compromise-infrastructure)). Capabilities may also be staged on web services, such as GitHub or Pastebin, or on Platform-as-a-Service (PaaS) offerings that enable users to easily provision applications.

Staging of capabilities can aid the attacker in a number of initial access and post-compromise behaviors, including (but not limited to):

::: details The longer story
* Staging web resources necessary to conduct [Drive-by Compromise](/docs/security/t1189-drive-by-compromise) when a user browses to a site.

* Staging web resources for a link target to be used with spearphishing.

* Uploading malware or tools to a location accessible to a victim network to enable [Ingress Tool Transfer](/docs/security/t1105-ingress-tool-transfer).

* Installing a previously acquired SSL/TLS certificate to use to encrypt command and control traffic (ex: [Asymmetric Cryptography](/docs/security/t1573-encrypted-channel) with [Web Protocols](/docs/security/t1071-application-layer-protocol)).
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: uploads"]) --> B["hosting"]
    B --> C["waiting"]
    B -. "you can notice it in" .-> D[/"Response Content"/]
    A -. "you can limit it with" .-> E{{"Pre-compromise"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Shai-Hulud](https://attack.mitre.org/software/S9008) | Malware | [Shai-Hulud](https://attack.mitre.org/software/S9008) has published malicious gzip-compressed tarball (.tgz) following modification of packages within compromised accounts. [Shai-Hulud](https://attack.mitre.org/software/S9008) has also modified packages within compromised accounts. |

## What to collect so you can see it

- Response Content

## The different ways

- **Upload Malware** (T1608.001): Attackers may upload malware to third-party or attacker controlled infrastructure to make it accessible during targeting.
- **Upload Tool** (T1608.002): Attackers may upload tools to third-party or attacker controlled infrastructure to make it accessible during targeting.
- **Install Digital Certificate** (T1608.003): Attackers may install SSL/TLS certificates that can be used during targeting.
- **Drive-by Target** (T1608.004): Attackers may prepare an operational environment to infect systems that visit a website over the normal course of browsing.
- **Link Target** (T1608.005): Attackers may put in place resources that are referenced by a link that can be used during targeting.
- **SEO Poisoning** (T1608.006): Attackers may poison mechanisms that influence search engine optimization (SEO) to further lure staged capabilities towards potential victims.
- **AI Result Poisoning** (T1608.007): Attackers may manipulate publicly accessible web content to influence generative AI systems or AI-powered search engines into retrieving, citing, or recommending attacker-controlled information.

## Where it has shown up

- [Mustang Panda](https://attack.mitre.org/groups/G0129) has used servers under their control to validate tracking pixels sent to phishing victims.

## How you would notice

- **PRE:** If infrastructure or patterns in malware, tooling, certificates, or malicious web content have been previously identified, internet scanning may uncover when an attacker has staged their capabilities. Much of this activity will take place outside the visibility of the target organization, making detection of this behavior difficult. Detection efforts may be focused on related stages of the attacker lifecycle, such as initial access and post-compromise behaviors.

## What helps

- **Pre-compromise:** This technique cannot be easily mitigated with preventive controls since it is based on behaviors performed outside of the scope of enterprise defenses and controls.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1608](https://attack.mitre.org/techniques/T1608) |
| **Tactic** | [Resource Development](/docs/security/tactic-resource-development) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
