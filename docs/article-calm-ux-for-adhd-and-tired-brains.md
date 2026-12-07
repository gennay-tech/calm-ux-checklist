---
title: "Designing Calm UI for Tired Brains: 28 Practical Checks (and a Zero-Dep Linter)"
published: false
description: "What we learned building a 24-language neurodivergent-friendly app and 1,320 plain-language guides — plus an open-source MIT checklist and CLI linter."
tags: a11y, ux, adhd, webdev
---

When someone opens your product at 10 p.m. with an overloaded working memory, every extra decision feels ten times heavier than it did in Figma at 10 a.m.

While building [Gennay](https://gennay.com/en/product) in Sweden — alongside [1,320 everyday guides across 24 languages](https://gennay.com/en/guides) and [free browser-local everyday helpers](https://gennay.com/en/tools) — we found that most "accessibility" reviews stop at contrast ratios and ARIA attributes. Those are essential, yet a page can score 100 on Lighthouse and still exhaust someone with ADHD, burnout, or anxiety in five seconds.

So we open-sourced our working **Calm UX Checklist** and zero-dependency Markdown plain-language linter under the MIT license: [github.com/gennay-tech/calm-ux-checklist](https://github.com/gennay-tech/calm-ux-checklist).

## 4 Patterns That Cut Cognitive Load Immediately

### 1. Cap paragraphs before readers bounce
Long walls of text punish readers with depleted executive function. Our CI linter flags any paragraph over **65 words** and encourages clear visual anchors, bullets, and concrete examples.

### 2. Color-code continuation, not decoration
Color works best when it carries meaning consistently: linking a reply card directly to the next action button of the same color removes the mental tax of scanning a whole screen for "what do I tap next?"

### 3. Shrink the first step to two physical minutes
Whether you are building onboarding or a habit flow, asking for a full profile or a 10-step setup stops people before they start. One concrete physical move (like the [1-Step Task Unblocker](https://gennay.com/en/tools/step-unblocker)) turns paralysis into motion.

### 4. Respect `prefers-reduced-motion` and predictable boundaries
Never gate basic reading behind forced animations, fake urgency timers, or surprise pop-ups. Keep limits explicit — especially when your product touches daily life, stress, or communication.

## Try the Zero-Dependency Linter in CI

```bash
git clone https://github.com/gennay-tech/calm-ux-checklist.git
node calm-ux-checklist/scripts/check-plain-language.mjs ./docs
```

*(Once published to npm, you can also run `npx calm-ux-lint ./docs` directly in GitHub Actions.)*

Contributions, translations, and real-world neurodivergent UX feedback are warmly welcome in the repository.
