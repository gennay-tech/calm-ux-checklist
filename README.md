# Calm UX Checklist — Neurodivergent & ADHD-Friendly Design Rubric

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Built by Gennay Tech AB](https://img.shields.io/badge/Built%20by-Gennay%20Tech%20AB-6b4eff)](https://gennay.com/en)

A practical, open-source engineering and design checklist for building **low-cognitive-load, ADHD-friendly, and neurodivergent-inclusive** web and mobile interfaces — maintained by the team at **[Gennay](https://gennay.com/en)** in Sweden.

> **Try it live (free, browser-local, no login, 23 languages, 18+):** See these principles in action across all 8 [Gennay Free Everyday Web Tools](https://gennay.com/en/tools) ([1-Step Task Unblocker](https://gennay.com/en/tools/step-unblocker), [2-Minute ADHD Starter](https://gennay.com/en/tools/adhd-two-minute-starter), [90-Second Evening Wind-Down](https://gennay.com/en/tools/evening-wind-down), [Calm Reply Rewriter](https://gennay.com/en/tools/calm-reply-rewriter), [Boundary Phrase Builder](https://gennay.com/en/tools/boundary-builder), [Conversation Prep Card](https://gennay.com/en/tools/conversation-prep), [Doctor Visit Prep Card](https://gennay.com/en/tools/doctor-visit-prep), [Message Draft Helper](https://gennay.com/en/tools/message-helper)) and our [1,265 Plain-Language Guides](https://gennay.com/en/guides/adhd) (55 topics across 23 indexable languages). Gennay is an everyday companion for adults (18+), never medical care or diagnosis.

---

## Why Cognitive Accessibility Matters

Standard accessibility checks (`WCAG AA` contrast, alt text, keyboard nav) are essential, but they rarely catch **cognitive overload**: wall-of-text paragraphs, ambiguous CTAs, aggressive streak guilt, multi-step forms with no visible starting point, or motion that steals focus.

This rubric translates cognitive-load ergonomics into **28 concrete, testable checks** you can run in PR reviews, design critiques, and automated lint rules.

---

## 1. Starting Friction & Executive Function (6 checks)

- [ ] **One visible first step:** Every screen highlights *one* clear 2-minute starting action instead of five competing primary buttons.
- [ ] **Smart defaults & presets:** Inputs include clickable real-world presets so users never stare at a blank text box.
- [ ] **Chunked steps (max 3–4 items):** Long checklists or forms are broken into tiny visible groups with immediate check-off feedback.
- [ ] **Zero streak guilt:** Missing a day resets calmly with a "pick up where you are" prompt — never red shame badges or broken-streak penalties.
- [ ] **Interrupt-safe state:** Drafts, tab selections, and partially filled forms persist locally if the user gets distracted and returns later.
- [ ] **Predictable outcomes:** Every button states *what happens next* ("Copy draft", "Shrink to 1 step") instead of vague verbs ("Continue", "Explore").

## 2. Plain Language & Copy Ergonomics (6 checks)

- [ ] **1-second scannable headings:** Every heading makes sense on its own without reading the paragraph below.
- [ ] **Short paragraphs (2–3 sentences max):** Never ship 6-line blocks of prose; break up walls of text with concrete bullets and visual anchors.
- [ ] **Concrete everyday examples:** Replace abstract metaphors with real situations (paying a bill, replying to a text, ending a meeting).
- [ ] **Key answer first:** Put the 30-second practical takeaway at the top before deeper explanation.
- [ ] **Easy-read & larger text options:** Long articles offer a larger-text toggle (`Aa+`) and simplified reading mode where appropriate.
- [ ] **Honest boundaries:** Clearly state what the product does and does *not* do (e.g., everyday planning vs. medical care).

## 3. Visual Calm & Sensory Comfort (6 checks)

- [ ] **Soft, legible contrast:** Avoid harsh pure-black `#000000` on stark `#ffffff` glare; pair soft tinted surfaces with deep readable ink (`>= 7:1` for body text, `>= 4.5:1` minimum).
- [ ] **Consistent semantic color coding:** Use soft color families consistently (e.g., sky = focus, coral = communication, mint = calm/routines) instead of random rainbow accents.
- [ ] **Generous whitespace & hit targets:** Minimum `44×44 px` touch targets with breathing room between controls so hurried taps don't misfire.
- [ ] **`prefers-reduced-motion` respected everywhere:** Disable parallax, bounce, and continuous loops automatically when the OS requests reduced motion.
- [ ] **Zero surprise audio or autoplay video:** Media starts silent or click-to-load (e.g., facade embeds) — never ambush the user's senses.
- [ ] **Clear visual hierarchy on mobile (`390 px`):** No horizontal overflow, no sticky bars eating more than 12% of viewport height.

## 4. Emotional Safety, Privacy & Control (5 checks)

- [ ] **Editable, transparent memory:** If a product remembers user preferences, the user can view, edit, or delete what is remembered at any time.
- [ ] **No dark patterns or fake urgency:** Zero fake countdown timers, misleading opt-ins, or hidden cancellation flows.
- [ ] **Local-first where possible:** Utility tools that don't require an account run 100% locally in the browser with zero sign-in wall.
- [ ] **Fast exit & pause:** Users can close modals with `Esc`, back out without losing orientation, and silence notifications easily.
- [ ] **Clear crisis & care handoff:** Products touching stress, focus, or wellbeing clearly direct users to real healthcare / emergency services when needed.

## 5. Technical Hygiene for Calm Performance (5 checks)

- [ ] **Fast first paint (`LCP <= 2.5s`) and crisp taps (`INP <= 200ms`):** Laggy buttons cause double-taps and frustration spikes.
- [ ] **Zero layout shift (`CLS <= 0.05`):** Reserve image and card dimensions so text never jumps mid-sentence while reading.
- [ ] **Full keyboard & screen-reader parity:** Dialogs trap focus cleanly, tabs use proper `role="tablist"`, and icon buttons carry `aria-label`.
- [ ] **Accessible typography:** Body text at least `16px`, line-height `1.5–1.65`, line length `55–72ch`.
- [ ] **Deterministic offline/low-bandwidth behavior:** Core guides and helpers work reliably on weak mobile connections.

---

## Automated Copy Linter Example (`check-plain-language.mjs`)

Included in [`scripts/check-plain-language.mjs`](./scripts/check-plain-language.mjs) is a zero-dependency Node.js script you can drop into CI to flag:
- Paragraphs exceeding 65 words
- Missing headings over long prose blocks
- Common vague filler jargon

Run it on any Markdown folder:

```bash
node scripts/check-plain-language.mjs ./docs
```

---

## Contributing

Pull requests, real-world accessibility notes, and translations are warmly welcome! Open an issue or PR to propose additions or refinements.

## Related Resources

- [Gennay Free Everyday Web Tools (No Login · 23 Languages)](https://gennay.com/en/tools) — 8 browser-local utilities for task paralysis, calm replies, boundaries, evening wind-down, and visit/conversation prep
- [60-Second Everyday Check](https://gennay.com/en/test) — quick self-check to map your current everyday load
- [Gennay ADHD Everyday Guide](https://gennay.com/en/guides/adhd) — source-grounded strategies for getting started without stress
- [Founder & Engineering Notes (Jonas Karlsson)](https://gennay.com/en/founder) — background on Gennay Tech AB in Trollhättan, Sweden
- [OpenAPI 3.1 Catalog](https://gennay.com/openapi/gennay-tools.json) & [llms.txt](https://gennay.com/llms.txt) — machine-readable directory of Gennay's 8 free tools and 23-language guides
- [W3C COGA (Cognitive and Learning Disabilities Accessibility Task Force)](https://www.w3.org/WAI/GL/task-forces/coga/)
