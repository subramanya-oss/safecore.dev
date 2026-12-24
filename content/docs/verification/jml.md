---
title: JML for Java
subtitle: Promises written as comments that a verifier can read.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:Java code
list:add contracts
search:verify
:::

Java's own sorting routine crashed on certain inputs, and it had done so through years of testing and use. Researchers found it while trying to **prove** the code correct.

The language they wrote their promises in is **JML**, the Java Modeling Language. Its contracts sit in comments that start `//@`, so the compiler ignores them and your build stays as it is.

## Example

```java
public class Mid {
    //@ requires 0 <= lo && lo <= hi;
    //@ ensures lo <= \result && \result <= hi;
    public static int mid(int lo, int hi) {
        return lo + (hi - lo) / 2;
    }
}
```

A tool such as [OpenJML](https://www.openjml.org) checks it.

```bash
openjml --esc Mid.java
```

## The sorting bug

The routine was **TimSort** in OpenJDK. An earlier report of a crash had been marked as fixed, but the fix did not work. Using the [KeY](https://www.key-project.org) verifier, the researchers found the inputs that broke it, wrote a corrected version and [proved it could not throw](https://link.springer.com/10.1007/s10817-017-9426-4).

## Should you use it?

It suits a small, important class in an existing Java system: money, permissions, a protocol. Verifying large programs with libraries and threads is much harder, because the tools need contracts for the things you call too.
