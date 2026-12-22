---
title: Active Scanning
subtitle: How attackers probe a system to learn what answers, and how to see it happening.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart active-scanning
A person walks along numbered doors, one per port. Two open, two are crossed out as closed, one is barred as filtered, and a watcher at a window raises an alert.
:::

Think of a server as a building and each **port** as a numbered door. A port is where one program listens for connections: SSH usually uses 22, a web server 80 or 443. Active scanning is knocking on the doors and writing down which ones answer.

| Field | Value |
| --- | --- |
| **MITRE ATT&CK ID** | T1595 |
| **Tactic** | Reconnaissance (TA0043), before any break-in |
| **Key trait** | It sends traffic to the target, so the target can see it |

## What the answers mean

To open a TCP connection, a client sends `SYN`. The reply tells the scanner the state of the port.

```mermaid
sequenceDiagram
    participant S as Scanner
    participant T as Target
    S->>T: SYN to port 22
    T-->>S: SYN/ACK (open)
    S->>T: SYN to port 443
    T-->>S: RST (closed)
    S->>T: SYN to port 3306
    Note over S,T: no reply (filtered)
```

| State | Reply | Meaning |
| --- | --- | --- |
| Open | `SYN/ACK` | A program is listening |
| Closed | `RST` | The host is there, but nothing listens |
| Filtered | Nothing, or ICMP "unreachable" | A firewall is probably dropping the probe |

The port numbers and states here are examples.

## The flow

```mermaid
flowchart TD
    A(["Attacker: chooses a target"]) --> B["sends probes"]
    B --> C["notes what answers"]
    B -. "you can notice it in" .-> D[/"Firewall and server logs"/]
    A -. "you can limit it with" .-> E{{"a default-deny firewall"}}
```

## Tools and how they are used

| Tool | Use it for |
| --- | --- |
| Nmap | Finding live hosts, open ports and service versions |
| OpenVAS or Nessus | Checking for known flaws |
| Gobuster | Guessing hidden paths from a word list |
| Suricata or Zeek | Defenders: spotting the scan on the network |

## Three kinds of scanning

| ID | Name | The question it answers |
| --- | --- | --- |
| T1595.001 | Scanning IP Blocks | Which addresses in a range are alive? |
| T1595.002 | Vulnerability Scanning | Does a version or setting match a known flaw? |
| T1595.003 | Wordlist Scanning | Which hidden pages or folders exist? |

## How it is done

> [!WARNING]
> Scan only machines you own or have written permission to test.

::: steps
1. Find live hosts
   `nmap -sn 192.168.56.0/24` checks which addresses respond. Use your own lab's range.
2. Find open ports
   `nmap -sT -p 1-1024 127.0.0.1` completes each connection. `sudo nmap -sS` sends only the `SYN` and never completes the handshake.
3. Identify services and versions
   `nmap -sV -p 22,80 127.0.0.1` compares each reply with known signatures.
4. Check for known flaws
   `nmap --script vuln 127.0.0.1`, or a scanner such as OpenVAS.
5. Guess hidden paths
   `gobuster dir -u http://127.0.0.1:8000 -w wordlist.txt` requests each word and keeps the ones that exist.
:::

## Try it on your machine

Start a small web server in one terminal:

```bash title="Terminal 1"
python3 -m http.server 8000 --bind 127.0.0.1
```

Scan it from another:

```bash title="Terminal 2"
nmap -sT -sV -p 22,80,8000 127.0.0.1
```

One run in a test container gave:

```text title="Result"
PORT     STATE  SERVICE VERSION
22/tcp   closed ssh
80/tcp   closed http
8000/tcp open   http    SimpleHTTPServer 0.6 (Python 3.13.18)
```

> [!NOTE]
> The scan reveals the software and its version. Terminal 1 also logs the requests, so the defender can see you.

## How to detect it

- One source touching many ports, or one port across many hosts, in a short time.
- Many refused or unanswered connections from one address.
- Bursts of `404 Not Found` responses, a sign of wordlist scanning.

Look in firewall and flow logs, web server logs, or an intrusion detection system such as Suricata or Zeek. Slow scans spread over days or many addresses can stay under simple limits.

## How to reduce the risk

You cannot stop strangers from knocking. You can limit what they learn.

- Close services you do not need, and make the firewall deny by default.
- Put SSH and databases behind a VPN or an allow list.
- Patch what must stay exposed, and remove version banners where you can.
- Remove unused pages and files, and rate-limit repeated requests.
- Scan yourself regularly, so you find an open door first.

## Check yourself

::: details A port gives no reply at all. Why?
A firewall is probably dropping the probe. The port is filtered.
:::

::: details Why is nmap -sS called a half-open scan?
It never completes the three-way handshake.
:::

::: details Your web log shows 2,000 404 errors from one address in a minute. What is it?
T1595.003, Wordlist Scanning.
:::

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1595](https://attack.mitre.org/techniques/T1595) |
| **Tactic** | [Reconnaissance](/docs/security/tactic-reconnaissance) |
| **NIST CSF 2.0** | ID.RA Risk assessment |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | [Active Scanning](https://atlas.mitre.org/techniques/AML.T0006) |
| **Platforms** | PRE |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.
