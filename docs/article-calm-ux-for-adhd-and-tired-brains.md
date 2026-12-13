---
title: "Designing Low-Cognitive-Load UI for Tired Brains: 28 Practical Checks and an Open-Source Linter"
published: true
description: "Lessons from building a 23-language everyday platform and 1,265 plain-language guides in Sweden, plus a free MIT checklist and CLI linter."
tags: a11y, ux, webdev, opensource
---

Most accessibility reviews stop at color contrast and ARIA labels. Those matter, yet a screen can score 100 in Lighthouse and still overwhelm a tired reader in five seconds.

While building [Gennay](https://gennay.com/en/product) in Sweden, along with [1,265 everyday guides in 23 languages](https://gennay.com/en/guides) and [eight free browser tools](https://gennay.com/en/tools), we wrote down the small interface checks that actually reduce cognitive fatigue for ADHD and stressed adult (18+) users.

We published the full 28-point checklist and a small Node.js Markdown linter under the MIT license at [github.com/gennay-tech/calm-ux-checklist](https://github.com/gennay-tech/calm-ux-checklist).

## Four Checks That Make an Immediate Difference

### 1. Keep paragraphs under 65 words
Dense walls of prose punish readers whose working memory is already full. Our CI script flags any paragraph longer than 65 words so writers split long explanations into scannable blocks with concrete examples.

### 2. Use color to show the next action
Instead of decorative gradients, we link a response card to the exact action button below it using the same accent color. Readers spot what to tap next without scanning the whole screen.

### 3. Shrink the first step to two minutes
Asking for a long profile before giving value causes people to quit before they begin. One physical micro-step, like the browser-local [1-Step Task Unblocker](https://gennay.com/en/tools/step-unblocker) or [2-Minute ADHD Starter](https://gennay.com/en/tools/adhd-two-minute-starter), turns stall into motion.

### 4. Keep motion optional and boundaries explicit
Respect `prefers-reduced-motion`, avoid fake urgency countdowns, and state clearly what a tool does and does not replace.

## Run the Linter Locally or in GitHub Actions

```bash
git clone https://github.com/gennay-tech/calm-ux-checklist.git
node calm-ux-checklist/scripts/check-plain-language.mjs ./docs
```

The script has zero external dependencies and exits non-zero when it finds walls of text or filler marketing phrases.

If you build interfaces for neurodivergent users or maintain plain-language docs, pull requests and real-world feedback on the checklist are very welcome.
