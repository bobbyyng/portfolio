# Style rules

## Never claim authorship the user does not have
If an architecture, a tech stack, or a system already existed before the user joined, say so explicitly and early — usually in the project overview, in one sentence ("The system was already running, and its architecture was built by my colleagues" / "This infrastructure was not my choice"). Do this even if the user does not ask for it, whenever the material suggests they joined an existing project. Getting this wrong is the single most damaging mistake in a project page, because it misrepresents the user's actual experience.

Likewise, do not upgrade a team effort into a solo one. If the user says "we decided" or "the team designed", keep the plural. If a feature needed coordination with colleagues, say so rather than implying the user built everything alone.

## Match contribution depth to what the user actually describes
When the user says "just a light intro, not too detailed", keep it to one or two sentences: what varies by case, and the general approach (e.g. "each course type has its own rules, so we used SQL and data structures built around them" — no worked example, no flowchart, no table of cases).

When the user gives a concrete technical detail (a slow query, a specific table design, a specific constraint), expand that one contribution with a short challenge-and-solution shape: what was slow or hard, why, and what was built to fix it. Do not invent additional structure (tables, diagrams, multi-step flows) the user did not ask for just because the topic could support it — ask first, or keep it to prose.

## Never fabricate a number
Do not invent performance figures, timings, counts of reports/users/savings, or outcomes the user has not stated. If the user gives a number ("about 30 seconds"), use it with appropriate hedging ("could take around"). If they don't have one, write the qualitative direction only ("noticeably faster", "no longer needed to query historical orders") and, in the reply (not the page), suggest how they could measure it if they want a number later. If a user asks you to "make one up", decline and explain why: an invented number is a verifiable-sounding claim a reader (e.g. an interviewer) may ask about, and the user won't be able to back it up.

## Avoid repeating the same fact across sections
A common issue in first drafts: the same responsibility or achievement listed in a "Responsibilities" bullet list, again in "Key Contributions", and again in "Technical Skills". Each fact should appear once, in the section that is the best fit. Prefer folding a short "what I did day to day" list into the project overview rather than giving it a standalone section, when it mostly restates the contributions below it.

## Give each major contribution a reason it was hard, not just what it does
A contribution written as a feature list ("built X, added Y, supported Z") reads flat. Where the user's material supports it, reframe each contribution around what made it non-trivial: conflicting rules across cases, a performance bottleneck, a cross-team coordination problem, an unclear requirement. This is what turns a resume bullet into something a reader learns from. But keep this proportional to what the user wants (see the depth-matching rule above) — a light mention of "why it was hard" in one sentence is often enough.

## Only add a system/architecture diagram when there is a real system to show
A Mermaid diagram belongs in a project page when there's a non-trivial flow (multiple services, an API boundary, a data flow). Skip it for projects that are purely feature work inside an existing single system (e.g. a reporting project, a one-off script). Forcing a diagram where there isn't one reads as padding.

## Keep front matter and tags consistent with the final content
If the rewrite adds or removes a technology (for example, adds "REST API" as a tag because APIs turned out to be central, or removes a claimed skill with no support in the text), update tags/description to match. The description field should summarize what the user actually did, not oversell it.

## Do not add bullet lists of role/period/stack unless the user wants that format
Some users prefer this metadata folded directly into the overview prose, not as a separate bullet block. If the user asks to remove it, do so, and do not reintroduce it in later rewrites of the same page.

## Bilingual format
When the page is bilingual (English and Traditional Chinese): every paragraph, bullet, heading, and table cell carries both languages in the pattern `English · 中文`, separated by ` · `. Headings: `## English · 中文`. Front matter title: `English | 中文`. Keep technical terms (D365, SSRS, EC2, WooCommerce) in English inside the Chinese text. Both halves must say the same thing — never add detail to only one language.
