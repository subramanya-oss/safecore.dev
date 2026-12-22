---
title: Deploy Container
subtitle: They start a container of their own on your platform.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
box:their image
server:your host
bug:runs
:::

## How it works

Attackers may deploy a container into an environment to facilitate execution or evade defenses. In some cases, attackers may deploy a new container to execute processes associated with a particular image or deployment, such as processes that execute or download malware. In others, an attacker may deploy a new container configured without network rules, user limitations, etc. to bypass existing defenses within the environment. In Kubernetes environments, an attacker may attempt to deploy a privileged or vulnerable container into a specific node to [Escape to Host](/docs/security/t1611-escape-to-host) and access other containers running on the node.

Containers can be deployed by various means, such as via Docker's `create` and `start` APIs or via a web application such as the Kubernetes dashboard or Kubeflow. In Kubernetes environments, containers may be deployed through workloads such as ReplicaSets or DaemonSets, which can allow containers to be deployed across multiple nodes. Attackers may deploy containers based on retrieved or built malicious images or from benign images that download and execute malicious payloads at runtime.

## The flow

```mermaid
flowchart TD
    A(["Attacker: their image"]) --> B["your host"]
    B --> C["runs"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Peirates](https://attack.mitre.org/software/S0683) | Tool | [Peirates](https://attack.mitre.org/software/S0683) can deploy a pod that mounts its node’s root file system, then execute a command to create a reverse shell on the node. |
| [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) | Malware | [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) can deploy a pod in Kubernetes containers to run a script to establish persistence. |
| [Kinsing](https://attack.mitre.org/software/S0599) | Malware | [Kinsing](https://attack.mitre.org/software/S0599) was run through a deployed Ubuntu container. |
| [Doki](https://attack.mitre.org/software/S0600) | Malware | [Doki](https://attack.mitre.org/software/S0600) was run through a deployed container. |

## What to collect so you can see it

- Application Log Content
- Container Start
- Process Creation
- Network Traffic Content

## Where it has shown up

- [Salt Typhoon](https://attack.mitre.org/groups/G1045) has enabled Linux containers in victim network device environments using `guestshell enable`.
- [TeamPCP](https://attack.mitre.org/groups/G1056) has deployed privileged DaemonSets to delete files on targeted Kubernetes clusters.
- [TeamTNT](https://attack.mitre.org/groups/G0139) has deployed different types of containers into victim environments to facilitate execution. [TeamTNT](https://attack.mitre.org/groups/G0139) has also transferred cryptocurrency mining software to Kubernetes clusters discovered within local IP address ranges.

## How you would notice

- **Containers:** Remote/API driven creation **and** start of a container whose image is not on an allow‑list (or is tagged `latest`), executed by a non-admin principal, and/or started with risky runtime attributes (e.g., `--privileged`, host PID/NET namespaces, sensitive host path mounts, capability adds). Correlates *create* ➜ *start* ➜ first network/process actions from that container within a short time window.

## What helps

- **Audit:** Scan images before deployment, and block those that are not in compliance with security policies. In Kubernetes environments, the admission controller can be used to validate images after a container deployment request is authenticated but before the container is deployed.
- **Limit Access to Resource Over Network:** Limit communications with the container service to managed and secured channels, such as local Unix sockets or remote access via SSH. Require secure port access to communicate with the APIs over TLS by disabling unauthenticated access to the Docker API, Kubernetes API Server, and container orchestration web applications. In Kubernetes clusters deployed in cloud environments, use native cloud platform features to restrict the IP ranges that are permitted to access to API server. Where possible, consider enabling just-in-time (JIT) access to the Kubernetes API to place additional restrictions on access.
- **Network Segmentation:** Deny direct remote access to internal systems through the use of network proxies, gateways, and firewalls.
- **User Account Management:** Enforce the principle of least privilege by limiting container dashboard access to only the necessary users. When using Kubernetes, avoid giving users wildcard permissions or adding users to the `system:masters` group, and use `RoleBindings` rather than `ClusterRoleBindings` to limit user privileges to specific namespaces.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1610](https://attack.mitre.org/techniques/T1610) |
| **Tactic** | [Execution](/docs/security/tactic-execution) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.IR Infrastructure resilience, PR.AA Identity and access control |
| **D3FEND** | Platform Monitoring, Network Isolation, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Containers |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
