---
title: Proxy
subtitle: They bounce traffic through a middle machine to hide where it comes from.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:traffic
server:middle man
mask:origin hidden
:::

## How it works

Attackers may use a connection proxy to direct network traffic between systems or act as an intermediary for network communications to a command and control server to avoid direct connections to their infrastructure. Many tools exist that enable traffic redirection through proxies or port redirection, including [HTRAN](https://attack.mitre.org/software/S0040), ZXProxy, and ZXPortMap. Attackers use these types of proxies to manage command and control communications, reduce the number of simultaneous outbound network connections, provide resiliency in the face of connection loss, or to ride over existing trusted communications paths between victims to avoid suspicion. Attackers may chain together multiple proxies to further disguise the source of malicious traffic.

Attackers can also take advantage of routing schemes in Content Delivery Networks (CDNs) to proxy command and control traffic.

## The flow

```mermaid
flowchart TD
    A(["Attacker: traffic"]) --> B["middle man"]
    B --> C["origin hidden"]
    B -. "you can notice it in" .-> D[/"Network Traffic Flow"/]
    A -. "you can limit it with" .-> E{{"Filter Network Traffic"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) uses the infected hosts as SOCKS5 proxies to allow for tunneling and proxying. |
| [PoshC2](https://attack.mitre.org/software/S0378) | Tool | [PoshC2](https://attack.mitre.org/software/S0378) contains modules that allow for use of proxies in command and control. |
| [QuasarRAT](https://attack.mitre.org/software/S0262) | Tool | [QuasarRAT](https://attack.mitre.org/software/S0262) can communicate over a reverse proxy using SOCKS5. |
| [Sliver](https://attack.mitre.org/software/S0633) | Tool | [Sliver](https://attack.mitre.org/software/S0633) has a built-in SOCKS5 proxying capability allowing for [Sliver](https://attack.mitre.org/software/S0633) clients to proxy network traffic through other clients within a victim network. |
| [AsyncRAT](https://attack.mitre.org/software/S1087) | Tool | [AsyncRAT](https://attack.mitre.org/software/S1087) can proxy C2 through a [Tor](https://attack.mitre.org/software/S0183) client. |

## What to collect so you can see it

- Network Traffic Flow
- Network Connection Creation
- Process Creation
- Command Execution

## The different ways

- **Internal Proxy** (T1090.001): Attackers may use an internal proxy to direct command and control traffic between two or more systems in a compromised environment.
- **External Proxy** (T1090.002): Attackers may use an external proxy to act as an intermediary for network communications to a command and control server to avoid direct connections to their infrastructure.
- **Multi-hop Proxy** (T1090.003): Attackers may chain together multiple proxies to disguise the source of malicious traffic.
- **Domain Fronting** (T1090.004): Attackers may take advantage of routing schemes in Content Delivery Networks (CDNs) and other services which host multiple domains to obfuscate the intended destination of HTTPS traffic or traffic tunneled through HTTPS.

## Where it has shown up

- During the [2025 Poland Wiper Attacks](https://attack.mitre.org/campaigns/C0063), the attackers used the rsocx tool identified as `r.exe` and `rsocx.exe` to tunnel within the internal infrastructure using a Reverse SOCKS Proxy.
- During [C0017](https://attack.mitre.org/campaigns/C0017), [APT41](https://attack.mitre.org/groups/G0096) used the Cloudflare CDN to proxy C2 traffic.
- During [C0027](https://attack.mitre.org/campaigns/C0027), [Scattered Spider](https://attack.mitre.org/groups/G1015) installed the open-source rsocx reverse proxy tool on a targeted ESXi appliance.

## How you would notice

- **Windows:** Suspicious process spawning (e.g., `rundll32`, `svchost`, `powershell`, or `netsh`) followed by network connection creation to internal hosts or uncommon external endpoints on high or non-standard ports.
- **Linux:** User-space tools (e.g., `socat`, `ncat`, `iptables`, `ssh`) used in non-standard ways to establish reverse shells, port-forwarding, or inter-host connections. Often chained with uncommon outbound destinations or SSH tunnels.
- **macOS:** AppleScript, LaunchAgents, or remote login services (`ssh`, `networksetup`) establishing proxy tunnels or dynamic port forwards to external IPs or alternate local hosts.

## What helps

- **Filter Network Traffic:** Traffic to known anonymity networks and C2 infrastructure can be blocked through the use of network allow and block lists. It should be noted that this kind of blocking may be circumvented by other techniques like [Domain Fronting](/docs/security/t1090-proxy).
- **Network Intrusion Prevention:** Network intrusion detection and prevention systems that use network signatures to identify traffic for specific attacker malware can be used to mitigate activity at the network level. Signatures are often for unique indicators within protocols and may be based on the specific C2 protocol used by a particular attacker or tool, and will likely be different across various malware families and versions. Attackers will likely change tool C2 signatures over time or construct protocols in such a way as to avoid detection by common defensive tools.
- **SSL/TLS Inspection:** If it is possible to inspect HTTPS traffic, the captures can be analyzed for connections that appear to be domain fronting.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1090](https://attack.mitre.org/techniques/T1090) |
| **Tactic** | [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | PR.IR Infrastructure resilience, DE.CM Continuous monitoring |
| **D3FEND** | Network Traffic Filtering, Network Traffic Analysis |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | ESXi, Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
