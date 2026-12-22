---
title: Container Administration Command
subtitle: They run commands through the container management service.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
terminal:orders
gear:container admin
box:runs inside
:::

## How it works

Attackers may abuse a container administration service to execute commands within a container. A container administration service such as the Docker daemon, the Kubernetes API server, or the kubelet may allow remote management of containers within an environment.

In Docker, attackers may specify an entrypoint during container deployment that executes a script or command, or they may use a command such as `docker exec` to execute a command within a running container. In Kubernetes, if an attacker has sufficient permissions, they may gain remote execution in a container in the cluster via interaction with the Kubernetes API server, the kubelet, or by running a command such as `kubectl exec`.

## The flow

```mermaid
flowchart TD
    A(["Attacker: orders"]) --> B["container admin"]
    B --> C["runs inside"]
    B -. "you can notice it in" .-> D[/"Command Execution"/]
    A -. "you can limit it with" .-> E{{"Disable or Remove Feature or Program"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Peirates](https://attack.mitre.org/software/S0683) | Tool | [Peirates](https://attack.mitre.org/software/S0683) can use `kubectl` or the Kubernetes API to run commands. |
| [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) | Malware | [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has used container administration commands to gather details of compromised hosts and gather credentials to include Kubernetes command-line utilities `kubectl get secrets`. |
| [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) | Malware | [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) can use `kubectl get secrets` to extract credentials from Kubernetes. |
| [CanisterWorm](https://attack.mitre.org/software/S9042) | Malware | [CanisterWorm](https://attack.mitre.org/software/S9042) can deploy privileged DaemonSets in Kubernetes clusters for data wiping using kubectl. |
| [Hildegard](https://attack.mitre.org/software/S0601) | Malware | [Hildegard](https://attack.mitre.org/software/S0601) was executed through the kubelet API run command and by executing commands on running containers. |

## What to collect so you can see it

- Command Execution
- Process Creation

## Where it has shown up

- [TeamTNT](https://attack.mitre.org/groups/G0139) executed [Hildegard](https://attack.mitre.org/software/S0601) through the kubelet API run command and by executing commands on running containers.
- [BACKUPOSINT v9.0 APEX PREDATOR](https://attack.mitre.org/software/S9045) can interact with and execute Docker and Kerberos commands.
- [CanisterWorm](https://attack.mitre.org/software/S9042) can deploy privileged DaemonSets in Kubernetes clusters for data wiping using kubectl.

## How you would notice

- **Containers:** Defenders may detect abuse of container administration commands by observing anomalous use of management utilities (`docker exec`, `kubectl exec`, or API calls to kubelet) correlated with unexpected process creation inside containers. Behavioral chains include unauthorized API requests followed by command execution within running pods or containers, often originating from unusual user accounts, automation scripts, or IP addresses outside the expected cluster management plane.

## What helps

- **Disable or Remove Feature or Program:** Remove unnecessary tools and software from containers.
- **Execution Prevention:** Use read-only containers, read-only file systems, and minimal images when possible to prevent the execution of commands. Where possible, also consider using application control and software restriction tools (such as those provided by SELinux) to restrict access to files, processes, and system calls in containers.
- **Limit Access to Resource Over Network:** Limit communications with the container service to managed and secured channels, such as local Unix sockets or remote access via SSH. Require secure port access to communicate with the APIs over TLS by disabling unauthenticated access to the Docker API and Kubernetes API Server. In Kubernetes clusters deployed in cloud environments, use native cloud platform features to restrict the IP ranges that are permitted to access to API server. Where possible, consider enabling just-in-time (JIT) access to the Kubernetes API to place additional restrictions on access.
- **Privileged Account Management:** Ensure containers are not running as root by default. In Kubernetes environments, consider defining Pod Security Standards that prevent pods from running privileged containers and using the `NodeRestriction` admission controller to deny the kublet access to nodes and pods outside of the node it belongs to.
- **User Account Management:** Enforce authentication and role-based access control on the container service to restrict users to the least privileges required. When using Kubernetes, avoid giving users wildcard permissions or adding users to the `system:masters` group, and use `RoleBindings` rather than `ClusterRoleBindings` to limit user privileges to specific namespaces.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1609](https://attack.mitre.org/techniques/T1609) |
| **Tactic** | [Execution](/docs/security/tactic-execution) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.IR Infrastructure resilience, PR.AA Identity and access control |
| **D3FEND** | Executable Allowlisting, Executable Denylisting, Network Isolation, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Containers |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
