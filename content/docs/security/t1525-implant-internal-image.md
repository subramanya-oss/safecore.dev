---
title: Implant Internal Image
subtitle: They poison a cloud or container image so new machines start infected.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:plants
box:base image
server:every copy
:::

## How it works

Attackers may implant cloud or container images with malicious code to establish persistence after gaining access to an environment. Amazon Web Services (AWS) Amazon Machine Images (AMIs), Google Cloud Platform (GCP) Images, and Azure Images as well as popular container runtimes such as Docker can be implanted or backdoored. Unlike [Upload Malware](/docs/security/t1608-stage-capabilities), this technique focuses on attackers implanting an image in a registry within a victim’s environment. Depending on how the infrastructure is provisioned, this could provide persistent access if the infrastructure provisioning tool is instructed to always use the latest image.

A tool has been developed to facilitate planting backdoors in cloud container images. If an attacker has access to a compromised AWS instance, and permissions to list the available container images, they may implant a backdoor such as a [Web Shell](/docs/security/t1505-server-software-component).

## The flow

```mermaid
flowchart TD
    A(["Attacker: plants"]) --> B["base image"]
    B --> C["every copy"]
    B -. "you can notice it in" .-> D[/"Image Creation"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Image Creation
- Image Modification
- Instance Start

## How you would notice

- **Containers:** Implantation of malicious code into container images followed by registry push and use in new deployments.
- **IaaS:** Creation or modification of cloud virtual machine images (AMIs, custom images) with persistence mechanisms, followed by infrastructure provisioning that uses these implanted images.

## What helps

- **Audit:** Periodically check the integrity of images and containers used in cloud deployments to ensure they have not been modified to include malicious software.
- **Code Signing:** Several cloud service providers support content trust models that require container images be signed by trusted sources.
- **Privileged Account Management:** Limit permissions associated with creating and modifying platform images or containers based on the principle of least privilege.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1525](https://attack.mitre.org/techniques/T1525) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | IaaS, Containers |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
