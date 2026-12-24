---
title: SPARK and Ada
subtitle: Prove there are no run-time errors before the program ever runs.
updated: Dec 24, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
file:Ada code
gear:GNATprove
shield:proved
:::

A firmware engineer asks, "can this index ever go out of bounds?" Testing answers "it has not yet". **SPARK**, a restricted part of [Ada](/docs/verification/safety-critical), is built so a tool can answer "never".

## Example: the middle of a range

The promise goes in the specification file, `mid_pkg.ads`.

```ada
package Mid_Pkg with SPARK_Mode is
   type Index is range 0 .. 1_000_000;

   function Mid (Lo, Hi : Index) return Index
     with Pre  => Lo <= Hi,
          Post => Mid'Result in Lo .. Hi;
end Mid_Pkg;
```

The body goes in `mid_pkg.adb`.

```ada
package body Mid_Pkg with SPARK_Mode is
   function Mid (Lo, Hi : Index) return Index is
   begin
      return Lo + (Hi - Lo) / 2;
   end Mid;
end Mid_Pkg;
```

With a project file in place, run `gnatprove -P your_project.gpr`. It tries to show the promise holds, and also that nothing overflows or divides by zero.

## Where it has gone

NVIDIA adopted SPARK for some of its most security-sensitive firmware, moving away from C for those parts. AdaCore [tells the story](https://www.adacore.com/case-studies/nvidia-adoption-of-spark-new-era-in-security-critical-software-development): the team that proposed it called the idea "fairly heretical".

You do not have to prove everything. Teams start by proving the absence of run-time errors in the riskiest module and go further only where it pays. The cost is that SPARK leaves out parts of Ada, and existing C has to be rewritten.
