---
title: Credential Access
subtitle: The attacker steals passwords, keys and tokens.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
search:hunts
lock:where they are kept
key:taken
:::

## The idea

The attacker is trying to steal account names and passwords.

Credential Access consists of techniques for stealing credentials like account names and passwords. Techniques used to get credentials include keylogging or credential dumping. Using legitimate credentials can give attackers access to systems, make them harder to detect, and provide the opportunity to create more accounts to help achieve their goals.

## The 18 techniques

| Technique | In plain words |
| --- | --- |
| [Adversary-in-the-Middle](/docs/security/t1557-adversary-in-the-middle) | They sit between two parties and read or change what passes. |
| [Brute Force](/docs/security/t1110-brute-force) | They try password after password until one works. |
| [Credentials from Password Stores](/docs/security/t1555-credentials-from-password-stores) | They raid password managers, browsers and keychains. |
| [Exploitation for Credential Access](/docs/security/t1212-exploitation-for-credential-access) | They exploit a bug to get hold of credentials. |
| [Forced Authentication](/docs/security/t1187-forced-authentication) | They trick your computer into sending its login proof to them. |
| [Forge Web Credentials](/docs/security/t1606-forge-web-credentials) | They forge cookies or tokens that your service accepts. |
| [Input Capture](/docs/security/t1056-input-capture) | They record what you type or enter. |
| [Modify Authentication Process](/docs/security/t1556-modify-authentication-process) | They change the login process to let themselves through. |
| [Multi-Factor Authentication Interception](/docs/security/t1111-multi-factor-authentication-interception) | They intercept the second factor, such as a code or a smart card. |
| [Multi-Factor Authentication Request Generation](/docs/security/t1621-multi-factor-authentication-request-generation) | They spam approval prompts until someone taps yes. |
| [Network Sniffing](/docs/security/t1040-network-sniffing) | They listen to network traffic to pick out secrets. |
| [OS Credential Dumping](/docs/security/t1003-os-credential-dumping) | They pull saved passwords and password hashes out of the operating system. |
| [Steal Application Access Token](/docs/security/t1528-steal-application-access-token) | They steal the tokens that apps use to act for you. |
| [Steal Application Specific Passwords](/docs/security/t1697-steal-application-specific-passwords) | They steal app passwords that skip the second factor. |
| [Steal Web Session Cookie](/docs/security/t1539-steal-web-session-cookie) | They steal the cookie that keeps you signed in. |
| [Steal or Forge Authentication Certificates](/docs/security/t1649-steal-or-forge-authentication-certificates) | They steal or forge certificates that prove identity. |
| [Steal or Forge Kerberos Tickets](/docs/security/t1558-steal-or-forge-kerberos-tickets) | They steal or forge Kerberos tickets to act as someone else. |
| [Unsecured Credentials](/docs/security/t1552-unsecured-credentials) | They find passwords left lying around in files and settings. |

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
