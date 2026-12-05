# Suggestion bank for reviews

Use this when the user asks "is the order OK?" or "what should I add?" without asking for a rewrite. These are the gaps worth raising, in the order they tend to matter, with the reasoning so you can judge whether each applies to the page in front of you.

## 1. A contribution that reads as a feature list

**Symptom:** a bullet or paragraph lists what was built ("supported X, added Y, handled Z") with no sense of what made it non-trivial.

**Why it matters:** this is the single biggest lever for making a page read as evidence of skill rather than a resume bullet restated in sentences.

**What to suggest:** pick the one or two contributions most likely to have a real story behind them (usually the most technically central one, not the simplest), and ask the user for the concrete detail — what was slow, what conflicted, what was ambiguous — rather than guessing. Do not invent a plausible-sounding challenge; ask.

**Depth note:** only propose expanding one at a time, and only propose going as deep as the user has signaled they want elsewhere on the page. If they've kept everything else light, suggesting a long technical breakdown for one section will read as inconsistent — say so if you notice it.

## 2. No outcome or before/after signal

**Symptom:** the page describes what was built but never what changed as a result (faster, fewer manual steps, fewer errors, more capacity).

**Why it matters:** a reader (hiring manager, client) weighs "built a discount engine" less than "replaced a process that needed manual double-checking".

**What to suggest:** ask if the user has a real before/after they can state, even approximately and without a precise number ("used to take noticeably longer", "staff no longer needed to..."). Never propose a fabricated number — if the user offers to have you "make one up", decline and explain that an invented number is something a reader may later ask them to defend.

## 3. No architecture or flow diagram, where one would actually help

**Symptom:** the project involves multiple services, an API boundary, or a non-trivial data flow, but the page has no diagram.

**Why it matters:** a short Mermaid diagram often does more work than a paragraph for a reader skimming a portfolio.

**When NOT to suggest it:** pure feature-addition projects inside one existing system (e.g. a reporting project, a single-service codebase with no real architecture to show). Suggesting a diagram here produces padding, not clarity — don't.

## 4. Ownership not resolved early

**Symptom:** the page doesn't make clear, in the first section, whether the system/architecture was inherited or built by the user.

**Why it matters:** this is the most damaging gap to leave unaddressed — see `style-rules.md`. If the material suggests the user joined an existing project, and the page doesn't say so plainly near the top, this should be raised before any other suggestion.

## 5. Section order issues worth flagging

- Contributions appearing before the reader knows the system's shape (no overview/system-overview first).
- A "what I'd do differently" or stack-opinion aside placed mid-contributions rather than after them — it interrupts the flow of what was actually built.
- The same fact present in more than one section (overview repeats contributions, which repeat the skills list).
- A long section on infrastructure the user didn't build, taking up more space than the actual contributions.

## What never to suggest

- Adding a section purely to lengthen the page.
- A generic "lessons learned" or "future improvements" section with no specific content behind it.
- Any number, metric, or outcome the user hasn't stated — not even as a placeholder "for the user to fill in" with a realistic-sounding example value attached.
