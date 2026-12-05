# Page template

Not every section applies to every project. Use judgment based on what the project actually involved.

```markdown
---
title: <Project name> | <中文名稱>
description: "<One or two sentences: what the project is and what the user did, in both languages>"
tags: <Tech1, Tech2, ...>
startDate: <year or date>
endDate: <year or date>
sorting: <number>
cover: <path>
---

## Project Overview · 項目概覽

<What the project is, who the client is, and — critically — whether the user joined an
existing system or built it from scratch. If existing, say so plainly in the first or
second sentence.>

<Optionally: role, period, stack — either as a short bullet list or folded into prose,
per the user's preference.>

<Optionally: "What I did day to day" — only if it doesn't just repeat the contributions below.>

## System Overview · 系統概覽   <!-- only if there's a real architecture to show -->

<One or two sentences on the architecture. If inherited, say so again here:
"This is the setup I inherited, and it was not my choice.">

```mermaid
flowchart LR
    ...
```

## Key Contributions · 主要貢獻

### <Contribution name>

<One to three sentences. Match depth to what the user wants: a light overview
("each case has its own rule, so we used X and Y to handle it") or a short
challenge-and-solution ("the slow part was Z, so we built W") when the user gives
concrete technical detail.>

### <Contribution name>
...

## Technical Skills Demonstrated · 用到的技術

- <Skill tied to something actually described above, not a generic list>
- ...

## Related Reading · 相關文章   <!-- only if there's a genuinely relevant linked post -->

<One sentence, plus a link component if the site supports one.>
```

## Section order notes

- Project Overview always comes first, and always resolves ownership (inherited vs. built by the user) before anything else.
- System Overview (if used) comes right after the overview, before any contribution detail, so the reader has the mental model before the specifics.
- Key Contributions is the bulk of the page. Order contributions roughly by significance or by narrative flow (foundational work before smaller features), not by the order they happened to be listed in the source material.
- Technical Skills comes near the end, as a short summary — not a second feature list.
- Any "what I'd do differently" or stack-opinion section (see style-rules) goes after Key Contributions and before Technical Skills, and only when the user explicitly offers that opinion.
