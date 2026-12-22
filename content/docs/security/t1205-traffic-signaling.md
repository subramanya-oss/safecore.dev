---
title: Traffic Signaling
subtitle: They hide a door that only opens for a secret knock.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
chat:secret signal
lock:closed port
door:opens
:::

## How it works

Attackers may use traffic signaling to hide open ports or other malicious functionality used for persistence or command and control. Traffic signaling involves the use of a magic value or sequence that must be sent to a system to trigger a special response, such as opening a closed port or executing a malicious task. This may take the form of sending a series of packets with certain characteristics before a port will be opened that the attacker can use for command and control. Usually this series of packets consists of attempted connections to a predefined sequence of closed ports (i.e. [Port Knocking](/docs/security/t1205-traffic-signaling)), but can involve unusual flags, specific strings, or other unique characteristics. After the sequence is completed, opening a port may be accomplished by the host-based firewall, but could also be implemented by custom software.

Attackers may also communicate with an already open port, but the service listening on that port will only respond to commands or trigger other malicious functionality if passed the appropriate magic value(s).

::: details The longer story
The observation of the signal packets to trigger the communication can be conducted through different methods. One means, originally implemented by Cd00r, is to use the libpcap libraries to sniff for the packets in question. Another method leverages raw sockets, which enables the malware to use ports that are already open for use by other programs.

On network devices, attackers may use crafted packets to enable [Network Device Authentication](/docs/security/t1556-modify-authentication-process) for standard services offered by the device such as telnet.  Such signaling may also be used to open a closed service port such as telnet, or to trigger module modification of malware implants on the device, adding, removing, or changing malicious capabilities.  Attackers may use crafted packets to attempt to connect to one or more (open or closed) ports, but may also attempt to connect to a router interface, broadcast, and network address IP on the same port to achieve their goals and objectives.  To enable this traffic signaling on embedded devices, attackers must first achieve and use [Patch System Image](/docs/security/t1601-modify-system-image) due to the monolithic nature of the architecture.

Attackers may also use the Wake-on-LAN feature to turn on powered off systems. Wake-on-LAN is a hardware feature that allows a powered down system to be powered on, or woken up, by sending a magic packet to it. Once the system is powered on, it may become a target for lateral movement.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: secret signal"]) --> B["closed port"]
    B --> C["opens"]
    B -. "you can notice it in" .-> D[/"Network Connection Creation"/]
    A -. "you can limit it with" .-> E{{"Disable or Remove Feature or Program"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) | Malware | [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has examined commit messages for a keyword followed by base64 encoded segments to validate communications and to execute subsequent actions to include exfiltration. |
| [TONESHELL](https://attack.mitre.org/software/S1239) | Malware | [TONESHELL](https://attack.mitre.org/software/S1239) has used a magic value in C2 communications and only executes in memory when response packets match specific values. |
| [Mafalda](https://attack.mitre.org/software/S1060) | Malware | [Mafalda](https://attack.mitre.org/software/S1060) can use port-knocking to authenticate itself to another implant called Cryshell to establish an indirect connection to the C2 server. |
| [Uroburos](https://attack.mitre.org/software/S0022) | Malware | [Uroburos](https://attack.mitre.org/software/S0022) can intercept the first client to server packet in the 3-way TCP handshake to determine if the packet contains the correct unique value for a specific [Uroburos](https://attack.mitre.org/software/S0022) implant. If the value does not match, the packet and the rest of the TCP session are passed to the legitimate listening application. |
| [PUBLOAD](https://attack.mitre.org/software/S1228) | Malware | [PUBLOAD](https://attack.mitre.org/software/S1228) has used a magic value in C2 communications and only executes in memory when response packets match specific values of 17 03 03.  [PUBLOAD](https://attack.mitre.org/software/S1228) has also used magic bytes consisting of 46 77 4d. |

## What to collect so you can see it

- Network Connection Creation
- Network Traffic Flow
- Process Creation
- Command Execution

## The different ways

- **Port Knocking** (T1205.001): Attackers may use port knocking to hide open ports used for persistence or command and control.
- **Socket Filters** (T1205.002): Attackers may attach filters to a network socket to monitor then activate backdoors used for persistence or command and control.

## Where it has shown up

- During [Cutting Edge](https://attack.mitre.org/campaigns/C0029), threat actors sent a magic 48-byte sequence to enable the PITSOCK backdoor to communicate via the `/tmp/clientsDownload.sock` socket.
- During [RedPenguin](https://attack.mitre.org/campaigns/C0056), [UNC3886](https://attack.mitre.org/groups/G1048) leveraged malware capable of inpecting packets for a magic-string to activate backdoor functionalities.
- [Kimsuky](https://attack.mitre.org/groups/G0094) has used [TRANSLATEXT](https://attack.mitre.org/software/S1201) to redirect clients to legitimate Gmail, Naver or Kakao pages if the clients connect with no parameters.

## How you would notice

- **Windows:** A remote host sends a short sequence of failed connection attempts (RST/ICMP unreachable) to a set of closed ports. Within a brief window the endpoint (a) adds/enables a firewall rule or (b) a sniffer-backed process begins listening or opens a new socket, after which a successful connection occurs. Also detects Wake-on-LAN magic packets seen on local segment.
- **Linux:** Closed-port knock sequence from a remote IP followed by on-host firewall change (iptables/nftables) or daemon starts listening (socket open) and a successful TCP/UDP connect. Optional detection of libpcap/raw-socket sniffers spawning to watch for secret values.
- **macOS:** Remote knock sequence followed by PF/socketfilterfw rule update or a background process listening on a new port; then a successful TCP session. Also flags WoL magic packets on local segment.

## What helps

- **Disable or Remove Feature or Program:** Disable Wake-on-LAN if it is not needed within an environment.
- **Filter Network Traffic:** Mitigation of some variants of this technique could be achieved through the use of stateful firewalls, depending upon how it is implemented.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1205](https://attack.mitre.org/techniques/T1205) |
| **Tactic** | [Persistence](/docs/security/tactic-persistence), [Stealth](/docs/security/tactic-stealth), [Command and Control](/docs/security/tactic-command-and-control) |
| **NIST CSF 2.0** | PR.PS Platform security, PR.IR Infrastructure resilience |
| **D3FEND** | Network Traffic Filtering |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Network Devices, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
