---
title: Stealth
subtitle: The attacker hides what they are doing.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
mask:disguise
shield:slips past
eye:sees nothing
:::

## The idea

The attacker is trying to hide and conceal their actions, appearing as normal behavior.

Stealth consists of techniques that reduce the likelihood of detection by blending in with legitimate activity or minimizing observable signals. These techniques are characterized by concealment behaviors, such as avoiding, obfuscating, or mimicking normal operations, without modifying security controls or compromising collection and monitoring feeds. The goal is to remain indistinguishable from benign activity while leaving defensive systems intact.

## The 31 techniques

| Technique | In plain words |
| --- | --- |
| [Access Token Manipulation](/docs/security/t1134-access-token-manipulation) | They borrow another user's access pass to act with their rights. |
| [Anti-Automation Evasion](/docs/security/t1696-anti-automation-evasion) | They get around checks meant to keep bots out. |
| [BITS Jobs](/docs/security/t1197-bits-jobs) | They misuse Windows' background download service to fetch or run things. |
| [Build Image on Host](/docs/security/t1612-build-image-on-host) | They build a harmful image right on your host, to avoid download checks. |
| [Debugger Evasion](/docs/security/t1622-debugger-evasion) | Their malware notices debuggers and changes its behaviour. |
| [Delay Execution](/docs/security/t1678-delay-execution) | They wait before acting, so short checks miss them. |
| [Deobfuscate/Decode Files or Information](/docs/security/t1140-deobfuscate-decode-files-or-information) | They unpack their hidden code at the moment it is needed. |
| [Direct Volume Access](/docs/security/t1006-direct-volume-access) | They read the disk directly, going around the usual file protections. |
| [Execution Guardrails](/docs/security/t1480-execution-guardrails) | Their malware only runs when it sees the right target. |
| [Exploitation for Stealth](/docs/security/t1211-exploitation-for-stealth) | They exploit a bug to slip past monitoring. |
| [Hide Artifacts](/docs/security/t1564-hide-artifacts) | They use system features to hide files, windows or accounts. |
| [Hijack Execution Flow](/docs/security/t1574-hijack-execution-flow) | They make a normal program load their code instead of the real one. |
| [Indicator Removal](/docs/security/t1070-indicator-removal) | They delete the traces that would give them away. |
| [Indirect Command Execution](/docs/security/t1202-indirect-command-execution) | They get a harmless tool to run commands for them. |
| [Masquerading](/docs/security/t1036-masquerading) | They dress up something harmful to look like something trusted. |
| [Obfuscated Files or Information](/docs/security/t1027-obfuscated-files-or-information) | They scramble their code or files so scanners cannot read them. |
| [Pre-OS Boot](/docs/security/t1542-pre-os-boot) | They hide in code that runs before the operating system. |
| [Process Injection](/docs/security/t1055-process-injection) | They slip their code inside another running program. |
| [Reflective Code Loading](/docs/security/t1620-reflective-code-loading) | They load code straight into memory, never touching the disk. |
| [Rootkit](/docs/security/t1014-rootkit) | They hide inside the system so it lies about what is running. |
| [Selective Exclusion](/docs/security/t1679-selective-exclusion) | They deliberately skip certain files or machines. |
| [Social Engineering](/docs/security/t1684-social-engineering) | They manipulate a person into doing what they want. |
| [System Binary Proxy Execution](/docs/security/t1218-system-binary-proxy-execution) | They use a trusted built-in program to run their code. |
| [System Script Proxy Execution](/docs/security/t1216-system-script-proxy-execution) | They use a trusted signed script to run their own code. |
| [Template Injection](/docs/security/t1221-template-injection) | A clean-looking document fetches its harmful template when opened. |
| [Traffic Signaling](/docs/security/t1205-traffic-signaling) | They hide a door that only opens for a secret knock. |
| [Trusted Developer Utilities Proxy Execution](/docs/security/t1127-trusted-developer-utilities-proxy-execution) | They run their code through a trusted developer tool. |
| [Unused/Unsupported Cloud Regions](/docs/security/t1535-unused-unsupported-cloud-regions) | They run things in cloud regions nobody is watching. |
| [Valid Accounts](/docs/security/t1078-valid-accounts) | They simply sign in with a real account. |
| [Virtualization/Sandbox Evasion](/docs/security/t1497-virtualization-sandbox-evasion) | Their malware checks whether it is being studied, and behaves if so. |
| [XSL Script Processing](/docs/security/t1220-xsl-script-processing) | They hide code inside an XML style sheet. |

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
