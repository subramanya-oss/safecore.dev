---
title: What avionics already knew
subtitle: Ada, SPARK and writing software that is not allowed to fail.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
list:state the rule
gear:check the code
shield:show evidence
:::

If your web page crashes, someone presses reload. A flight control computer has no reload button. Teams building such software had to answer "how do you know it works?" long before AI wrote any of it.

## Ada: say what you mean

Ada lets you describe the values that make sense and the promises a function keeps.

```ada
with Ada.Text_IO; use Ada.Text_IO;

procedure Midpoint is
   type Index is range 0 .. 1_000_000;

   function Mid (Lo, Hi : Index) return Index
     with Pre  => Lo <= Hi,
          Post => Mid'Result in Lo .. Hi
   is
   begin
      return Lo + (Hi - Lo) / 2;
   end Mid;
begin
   Put_Line (Index'Image (Mid (10, 20)));
   Put_Line (Index'Image (Mid (20, 10)));   --  a caller breaks the rule
end Midpoint;
```

`Pre` is what the caller must promise. `Post` is what the function promises back. Build it with `gnatmake -gnata midpoint.adb` and the second call stops the program at the broken promise, instead of carrying a wrong number onward.

## SPARK: check before it ever runs

SPARK is a restricted part of Ada that a tool, GNATprove, can analyse. It tries to show that the promises hold for every input, without running the program. Teams usually climb in levels:

| Level | What is shown |
|---|---|
| Stone | The code stays inside the SPARK subset |
| Bronze | Data flows correctly and nothing is read before it is set |
| Silver | No run-time errors, such as overflow or reading past an array |
| Gold | Key properties you wrote are true |
| Platinum | The code fully meets its specification |

## The rule book

Software in civil aircraft is assessed against **DO-178C**. It grades each piece by how bad a failure would be, from level A (catastrophic) to level E (no safety effect), and asks for more evidence the higher you go. A supplement, **DO-333**, allows formal methods to stand in for some reviews and tests.

## A warning from 1996

The first Ariane 5 rocket was lost about 40 seconds into flight. Code reused from Ariane 4, written in Ada, converted a large number into a small integer that could not hold it. The older rocket never reached such values. The newer one did.

A strong language did not save it. The assumption about the input was wrong, and nobody had checked it against the new rocket.

## What to borrow

- Write down what each function expects and promises.
- Keep the evidence, not just the green tick.
- Check old assumptions again when code is reused. Code an assistant copied from somewhere else is reused code.
