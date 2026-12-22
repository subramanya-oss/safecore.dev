---
title: Audio Capture
subtitle: They switch on the microphone and listen.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
bug:malware
phone:microphone
chat:your words
:::

## How it works

An attacker can use a computer's peripheral devices (e.g., microphones and webcams) or applications (e.g., voice and video call services) to capture audio recordings for the purpose of listening into sensitive conversations to gather information.

Malware or scripts may be used to interact with the devices through an available API provided by the operating system or an application to capture audio. Audio files may be written to disk and exfiltrated later.

## The flow

```mermaid
flowchart TD
    A(["Attacker: malware"]) --> B["microphone"]
    B --> C["your words"]
    B -. "you can notice it in" .-> D[/"File Creation"/]
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [Pupy](https://attack.mitre.org/software/S0192) | Tool | [Pupy](https://attack.mitre.org/software/S0192) can record sound with the microphone. |
| [Remcos](https://attack.mitre.org/software/S0332) | Tool | [Remcos](https://attack.mitre.org/software/S0332) can capture data from the system’s microphone. |
| [PowerSploit](https://attack.mitre.org/software/S0194) | Tool | [PowerSploit](https://attack.mitre.org/software/S0194)'s `Get-MicrophoneAudio` Exfiltration module can record system microphone audio. |
| [Imminent Monitor](https://attack.mitre.org/software/S0434) | Tool | [Imminent Monitor](https://attack.mitre.org/software/S0434) has a remote microphone monitoring capability. |
| [InvisiMole](https://attack.mitre.org/software/S0260) | Malware | [InvisiMole](https://attack.mitre.org/software/S0260) can record sound using input audio devices. |

## What to collect so you can see it

- File Creation
- Process Access
- Process Creation
- File Access

## Where it has shown up

- [APT37](https://attack.mitre.org/groups/G0067) has used an audio capturing utility known as SOUNDWAVE that captures microphone input.
- [VOID MANTICORE](https://attack.mitre.org/groups/G1055) has gathered audio during a Zoom session.
- [Attor](https://attack.mitre.org/software/S0438)'s has a plugin that is capable of recording audio using available input sound devices.

## How you would notice

- **Windows:** Unusual or unauthorized processes accessing microphone APIs (e.g., winmm.dll, avrt.dll) followed by audio file writes to user-accessible or temp directories.
- **Linux:** Processes accessing ALSA/PulseAudio devices or executing audio capture binaries like 'arecord', followed by file creation or suspicious child process spawning.
- **macOS:** Processes invoking AVFoundation or CoreAudio frameworks, accessing input devices via TCC logs or Unified Logs, followed by writing AIFF/WAV/MP3 files to disk.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1123](https://attack.mitre.org/techniques/T1123) |
| **Tactic** | [Collection](/docs/security/tactic-collection) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring |
| **D3FEND** | No close countermeasure picked |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Linux, macOS, Windows |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
