---
title: Design tokens are a contract, not a palette
description: A token layer earns its keep when it names decisions instead of values — and when nothing in the codebase is allowed to skip it.
date: 2026-02-09
tags:
  - Frontend
  - Design systems
  - CSS
draft: false
---

Most token files are a colour picker with extra steps. `--blue-500`, `--blue-600`, forty more, and every component reaching past them for the one hex value it actually wanted. That layer is not a system. It is a list.

A token layer works when it names *decisions*. Not "this blue" but "the colour of a primary surface".

## Two tiers, and only the second is public

Primitives are the raw scale — the greys, the accent ramp, the spacing steps. Semantics are what components are allowed to reference:

```css
:root {
  /* tier 1 — primitives, never used in a component */
  --warm-100: #f7f7f4;
  --warm-900: #26251e;

  /* tier 2 — semantics, the only public surface */
  --color-canvas: var(--warm-100);
  --color-ink: var(--warm-900);
}

[data-theme="dark"] {
  --color-canvas: var(--warm-1000);
  --color-ink: var(--warm-100);
}
```

Dark mode falls out of this for free. Nothing in a component changes, because a component never named a grey — it named a role. If a theme swap requires touching component files, the token layer is decorative.

## A token that gets bypassed is worse than no token

The failure mode is not a missing token, it is a token that exists alongside a hardcoded value doing the same job. Now you have two sources of truth and no way to know which one a given screen used.

Make it visible in review:

```bash
# hex values outside the token file
rg --glob '!app/globals.css' -n '#[0-9a-fA-F]{3,8}\b' components/
```

Zero results, or a comment explaining the exception. There is no third state.

## Name by role, and let the awkward names teach you

`--color-ink-muted` survives a redesign. `--color-grey-medium` becomes a lie the moment the greys shift warm.

The naming pressure is doing real work: when you cannot find a role name for a value, that is usually the signal that the value is arbitrary. A one-off `--color-card-border-hover-secondary` is not a naming problem to solve — it is a design inconsistency the token layer just surfaced for free.

| Instead of | Name the role | Why |
| --- | --- | --- |
| `--grey-400` | `--color-ink-faint` | Survives a palette change |
| `--space-24` | `--spacing-section` | Says what the rhythm is for |
| `--radius-8` | `--radius-md` | Scale position, not a pixel count |

## Type and motion belong here too

Tokens usually stop at colour, which leaves the two things most responsible for a system feeling incoherent completely unmanaged.

```css
--text-body: 0.9375rem;
--text-body--line-height: 1.6;

--duration-base: 260ms;
--ease-out-soft: cubic-bezier(0.22, 1, 0.36, 1);
```

One easing curve across every transition is most of what people mean when they say an interface feels "designed". Three curves chosen independently by three components is most of what they mean when they say it feels off and cannot explain why.

> The value of a token is not that it can change. It is that everything referencing it changes together.

## The test

Change one semantic token and see how much moves. If the answer is "one component", it was a variable. If the answer is "every surface that shares that role", it was a token.
