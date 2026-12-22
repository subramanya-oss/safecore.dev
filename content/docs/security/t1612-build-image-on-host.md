---
title: Build Image on Host
subtitle: They build a harmful image right on your host, to avoid download checks.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
wrench:builds
server:your host
box:their image
:::

## How it works

Attackers may build a container image directly on a host to bypass defenses that monitor for the retrieval of malicious images from a public registry. A remote `build` request may be sent to the Docker API that includes a Dockerfile that pulls a vanilla base image, such as alpine, from a public or local registry and then builds a custom image upon it.

An attacker may take advantage of that `build` API to build a custom image on the host that includes malware downloaded from their C2 server, and then they may use [Deploy Container](/docs/security/t1610-deploy-container) using that custom image. If the base image is pulled from a public registry, defenses will likely not detect the image as malicious since it’s a vanilla image. If the base image already resides in a local registry, the pull may be considered even less suspicious since the image is already in the environment.

## The flow

```mermaid
flowchart TD
    A(["Attacker: builds"]) --> B["your host"]
    B --> C["their image"]
    B -. "you can notice it in" .-> D[/"Image Creation"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

ATT&CK records no particular tool for this one. It is usually done with ordinary system features or by hand.

## What to collect so you can see it

- Image Creation
- Network Connection Creation

## How you would notice

- **Containers:** Detection of container image build activity directly on the host using Docker or Kubernetes APIs. Defenders may observe Docker build requests, anomalous Dockerfile instructions (such as downloading code from unknown IPs), or creation of new images followed by immediate deployment. This behavior chain typically consists of an unexpected image creation event correlated with outbound network communication to non-standard or untrusted destinations.

## What helps

- **Audit:** Audit images deployed within the environment to ensure they do not contain any malicious components.
- **Limit Access to Resource Over Network:** Limit communications with the container service to local Unix sockets or remote access via SSH. Require secure port access to communicate with the APIs over TLS by disabling unauthenticated access to the Docker API on port 2375. Instead, communicate with the Docker API over TLS on port 2376.
- **Network Segmentation:** Deny direct remote access to internal systems through the use of network proxies, gateways, and firewalls.
- **Privileged Account Management:** Ensure containers are not running as root by default. In Kubernetes environments, consider defining Pod Security Standards that prevent pods from running privileged containers.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1612](https://attack.mitre.org/techniques/T1612) |
| **Tactic** | [Stealth](/docs/security/tactic-stealth) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.IR Infrastructure resilience, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, Network Isolation, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Containers |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
