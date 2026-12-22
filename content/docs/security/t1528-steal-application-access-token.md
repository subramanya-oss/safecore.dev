---
title: Steal Application Access Token
subtitle: They steal the tokens that apps use to act for you.
updated: Dec 22, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
eye:grabs
tag:app token
cloud:your account
:::

## How it works

Attackers can steal application access tokens as a means of acquiring credentials to access remote systems and resources.

Application access tokens are used to make authorized API requests on behalf of a user or service and are commonly used as a way to access resources in cloud and container-based applications and software-as-a-service (SaaS).  Attackers who steal account API tokens in cloud and containerized environments may be able to access data and perform actions with the permissions of these accounts, which can lead to privilege escalation and further compromise of the environment.

::: details The longer story
For example, in Kubernetes environments, processes running inside a container may communicate with the Kubernetes API server using service account tokens. If a container is compromised, an attacker may be able to steal the container’s token and thereby gain access to Kubernetes API commands.

Similarly, instances within continuous-development / continuous-integration (CI/CD) pipelines will often use API tokens to authenticate to other services for testing and deployment. If these pipelines are compromised, attackers may be able to steal these tokens and use their privileges.

In Azure, an attacker who compromises a resource with an attached Managed Identity, such as an Azure VM, can request short-lived tokens through the Azure Instance Metadata Service (IMDS). These tokens can then facilitate unauthorized actions or further access to other Azure services, bypassing typical credential-based authentication.

Token theft can also occur through social engineering, in which case user action may be required to grant access. OAuth is one commonly implemented framework that issues tokens to users for access to systems. An application desiring access to cloud-based services or protected APIs can gain entry using OAuth 2.0 through a variety of authorization protocols. An example commonly-used sequence is Microsoft's Authorization Code Grant flow. An OAuth access token enables a third-party application to interact with resources containing user data in the ways requested by the application without obtaining user credentials.

Attackers can use OAuth authorization by constructing a malicious application designed to be granted access to resources with the target user's OAuth token. The attacker will need to complete registration of their application with the authorization server, for example Microsoft Identity Platform using Azure Portal, the Visual Studio IDE, the command-line interface, PowerShell, or REST API calls. Then, they can send a [Spearphishing Link](/docs/security/t1566-phishing) to the target user to entice them to grant access to the application. Once the OAuth access token is granted, the application can gain potentially long-term access to features of the user account through [Application Access Token](/docs/security/t1550-use-alternate-authentication-material).

Application access tokens may function within a limited lifetime, limiting how long an attacker can use the stolen token. However, in some cases, attackers can also steal application refresh tokens, allowing them to obtain new access tokens without prompting the user.
:::

## The flow

```mermaid
flowchart TD
    A(["Attacker: grabs"]) --> B["app token"]
    B --> C["your account"]
    B -. "you can notice it in" .-> D[/"Application Log Content"/]
    A -. "you can limit it with" .-> E{{"Audit"}}
```

## Tools and how they are used

| Tool | Kind | How it is used here |
| --- | --- | --- |
| [AADInternals](https://attack.mitre.org/software/S0677) | Tool | [AADInternals](https://attack.mitre.org/software/S0677) can steal users’ access tokens via phishing emails containing malicious links. |
| [TruffleHog](https://attack.mitre.org/software/S9009) | Tool | [TruffleHog](https://attack.mitre.org/software/S9009) has gathered access tokens and API tokens from CI/CD pipeline solutions and repositories. |
| [Peirates](https://attack.mitre.org/software/S0683) | Tool | [Peirates](https://attack.mitre.org/software/S0683) gathers Kubernetes service account tokens using a variety of techniques. |
| [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) | Malware | [Mini Shai-Hulud](https://attack.mitre.org/software/S9043) has stolen application access tokens and other tokens to include those associated with CI/CD. |
| [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) | Malware | [TeamPCP Cloud Stealer](https://attack.mitre.org/software/S9041) can read runner.worker process memory to extract plaintext tokens. |

## What to collect so you can see it

- Application Log Content
- File Access
- Cloud Service Enumeration
- Cloud Service Modification

## Where it has shown up

- [Leviathan](https://attack.mitre.org/groups/G0065) abused access to compromised appliances to collect JSON Web Tokens (JWTs), used for creating virtual desktop sessions, during [Leviathan Australian Intrusions](https://attack.mitre.org/campaigns/C0049).
- [APT28](https://attack.mitre.org/groups/G0007) has used several malicious applications to steal user OAuth access tokens including applications masquerading as "Google Defender" "Google Email Protection," and "Google Scanner" for Gmail users. They also targeted Yahoo users with applications masquerading as "Delivery Service" and "McAfee Email Protection".
- [APT29](https://attack.mitre.org/groups/G0016) uses stolen tokens to access victim accounts, without needing a password.

## How you would notice

- **Containers:** Access and retrieval of container service account tokens followed by unauthorized API requests using those tokens to interact with the Kubernetes API server or internal services.
- **IaaS:** Token retrieval from instance metadata endpoints such as AWS IMDS or Azure IMDS, followed by API usage using the obtained token from non-standard applications.
- **Identity Provider:** Unusual OAuth app registration followed by user-granted OAuth tokens and subsequent high-privilege resource access via those tokens.

## What helps

- **Audit:** Administrators should audit all cloud and container accounts to ensure that they are necessary and that the permissions granted to them are appropriate.  Additionally, administrators should perform an audit of all OAuth applications and the permissions they have been granted to access organizational data. This should be done extensively on all applications to establish a baseline, followed up on with periodic audits of new or updated applications. Suspicious applications should be investigated and removed.
- **Restrict Web-Based Content:** Administrators can block end-user consent to OAuth applications, disabling users from authorizing third-party apps through OAuth 2.0 and forcing administrative consent for all requests. They can also block end-user registration of applications by their users, to reduce risk. A Cloud Access Security Broker can also be used to ban applications. Azure offers a couple of enterprise policy settings in the Azure Management Portal that may help: "Users -> User settings -> App registrations: Users can register applications" can be set to "no" to prevent users from registering new applications. "Enterprise applications -> User settings -> Enterprise applications: Users can consent to apps accessing company data on their behalf" can be set to "no" to prevent users from consenting to allow third-party multi-tenant applications
- **User Account Management:** Enforce role-based access control to limit accounts to the least privileges they require. A Cloud Access Security Broker (CASB) can be used to set usage policies and manage user permissions on cloud applications to prevent access to application access tokens. In Kubernetes applications, set “automountServiceAccountToken: false” in the YAML specification of pods that do not require access to service account tokens.
- **User Training:** Users need to be trained to not authorize third-party applications they don’t recognize. The user should pay particular attention to the redirect URL: if the URL is a misspelled or convoluted sequence of words related to an expected service or SaaS application, the website is likely trying to spoof a legitimate service. Users should also be cautious about the permissions they are granting to apps. For example, offline access and access to read emails should excite higher suspicions because attackers can use SaaS APIs to discover credentials and other sensitive communications.

## Where it fits

| Framework | Reference |
| --- | --- |
| **ATT&CK** | [T1528](https://attack.mitre.org/techniques/T1528) |
| **Tactic** | [Credential Access](/docs/security/tactic-credential-access) |
| **NIST CSF 2.0** | DE.CM Continuous monitoring, PR.PS Platform security, PR.AA Identity and access control, PR.AT Awareness and training |
| **D3FEND** | Platform Monitoring, Network Traffic Filtering, User Account Permissions |
| **ATLAS** | No direct AI counterpart listed |
| **Platforms** | Containers, IaaS, Identity Provider, Office Suite, SaaS |

The ATLAS links come from MITRE. The CSF and D3FEND entries are suggestions made for these lessons, based on the mitigations above; neither MITRE nor NIST publishes them.

---

Based on [MITRE ATT&CK](https://attack.mitre.org/) v20.1, lightly edited. © The MITRE Corporation, reproduced and distributed with the permission of The MITRE Corporation.
