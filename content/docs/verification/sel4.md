---
title: seL4, a proved microkernel
subtitle: An operating system kernel whose C code is proved to match its specification.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:a specification
chip:the kernel
lock:kept apart
:::

If the kernel has a bug, nothing above it is safe. A **microkernel** keeps that core small: it mostly controls who may use which memory and who may talk to whom. [seL4](https://sel4.systems) is one small enough to prove.

## What was proved

```mermaid
flowchart TD
  A[Abstract specification: what it should do] -->|proof| B[Executable specification]
  B -->|proof| C[C implementation]
```

The 2009 work proved that the C code does what the specification says, using [Isabelle](/docs/verification/isabelle). The proofs are [public](https://github.com/seL4/l4v).

The size tells you the price: roughly **10,000 lines of C**, and a later paper counts about **480,000 lines** of proof and specification maintained alongside it.

## What was assumed

The original paper states it plainly: the compiler, the assembly code, the boot code, the management of caches and the hardware were assumed to be correct. A proof always stands on something. Good ones say on what.

## Where it is used

It is aimed at systems that must keep trusted and untrusted parts apart, such as vehicles and defence equipment. In DARPA's HACMS programme it was used to protect the software of an autonomous helicopter.

## What to take from it

You will probably not verify a kernel. You can copy the idea: make the part that must not fail **small**, separate it from everything else, and spend your checking there.
