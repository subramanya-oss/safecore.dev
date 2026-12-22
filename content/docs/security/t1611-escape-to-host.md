---
title: Escape to Host
subtitle: They break out of a container onto the host machine.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:exploit
box:container wall
server:the host
:::

## How it works

Attackers may break out of a container or virtualized environment to gain access to the underlying host. This can allow an attacker access to other containerized or virtualized resources from the host level or to the host itself. In principle, containerized / virtualized resources should provide a clear separation of application functionality and be isolated from the host environment.

There are multiple ways an attacker may escape from a container to a host environment. Examples include creating a container configured to mount the host’s filesystem using the bind parameter, which allows the attacker to drop payloads and execute control utilities such as cron on the host; utilizing a privileged container to run commands or load a malicious kernel module on the underlying host; or abusing system calls such as `unshare` and `keyctl` to escalate privileges and steal secrets.

::: details The longer story
Additionally, an attacker may be able to exploit a compromised container with a mounted container management socket, such as `docker.sock`, to break out of the container via a [Container Administration Command](/docs/security/t1609-container-administration-command). Attackers may also escape via [Exploitation for Privilege Escalation](/docs/security/t1068-exploitation-for-privilege-escalation), such as exploiting vulnerabilities in global symbolic links to access the root directory of a host machine.

In ESXi environments, an attacker may exploit a vulnerability to escape from a virtual machine into the hypervisor.

Gaining access to the host may provide the attacker with the opportunity to achieve follow-on objectives, such as establishing persistence, moving laterally within the environment, accessing other containers or virtual machines running on the host, or setting up a command and control channel on the host.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: exploit"]) --> B["container wall"]
    B --> C["the host"]
    B -. "you can notice it in" .-> D[/"Process Creation"/]
    A -. "you can limit it with" .-> E{{"Application Isolation and Sandboxing"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Peirates](https://attack.mitre.org/software/S0683) | Tool | [Peirates](https://attack.mitre.org/software/S0683) can gain a reverse shell on a host node by mounting the Kubernetes hostPath. |
| [Hildegard](https://attack.mitre.org/software/S0601) | Malware | [Hildegard](https://attack.mitre.org/software/S0601) has used the BOtB tool that can break out of containers. |
| [Doki](https://attack.mitre.org/software/S0600) | Malware | [Doki](https://attack.mitre.org/software/S0600)’s container was configured to bind the host root directory. |
| [Siloscape](https://attack.mitre.org/software/S0623) | Malware | [Siloscape](https://attack.mitre.org/software/S0623) maps the host’s C drive to the container by creating a global symbolic link to the host through the calling of `NtSetInformationSymbolicLink`. |

## What to collect so you can see it

- Process Creation
- Container Creation
- Volume Modification
- OS API Execution

## Where it has shown up

- [TeamTNT](https://attack.mitre.org/groups/G0139) has deployed privileged containers that mount the filesystem of victim machine.
- [Doki](https://attack.mitre.org/software/S0600)’s container was configured to bind the host root directory.
- [Hildegard](https://attack.mitre.org/software/S0601) has used the BOtB tool that can break out of containers.

## How you would notice

- **Containers:** Detection of container escape attempts via bind mounts, privileged containers, or abuse of docker.sock. Defenders may observe anomalous volume mount configurations (e.g., hostPath to / or /proc), unexpected privileged container launches, or use of container administration commands to access host resources. These events typically correlate with subsequent process execution on the host outside of normal container isolation.
- **Linux:** Detection of Linux container escape attempts via syscalls (`unshare`, `keyctl`, `mount`) or process execution outside container namespaces. Defenders may correlate unusual system calls from containerized processes with subsequent process creation on the host or modification of host resources.
- **Windows:** Detection of Windows container escape attempts by observing processes accessing host directories, symbolic link abuse, or privilege escalation attempts. Defenders may detect anomalous process execution with access to system-level directories outside of container boundaries.

## What helps

- **Application Isolation and Sandboxing:** Consider utilizing seccomp, seccomp-bpf, or a similar solution that restricts certain system calls such as mount. In Kubernetes environments, consider defining Pod Security Standards that limit container access to host process namespaces, the host network, and the host file system.
- **Disable or Remove Feature or Program:** Remove unnecessary tools and software from containers.
- **Execution Prevention:** Use read-only containers, read-only file systems, and minimal images when possible to prevent the running of commands. Where possible, also consider using application control and software restriction tools (such as those provided by SELinux) to restrict access to files, processes, and system calls in containers.
- **Privileged Account Management:** Ensure containers are not running as root by default and do not use unnecessary privileges or mounted components. In Kubernetes environments, consider defining Pod Security Standards that prevent pods from running privileged containers.
- **Update Software:** Ensure that hosts are kept up-to-date with security patches.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1611](https://attack.mitre.org/techniques/T1611) |
| **Tactic** | [Privilege Escalation](/docs/security/tactic-privilege-escalation) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.AA Identity and access control |
| **D3FEND** | Executable Allowlisting, Executable Denylisting, User Account Permissions, Software Update |
| **ATLAS** | [Escape to Host](https://atlas.mitre.org/techniques/AML.T0105) |
| **Platforms** | Windows, Linux, Containers, ESXi |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
