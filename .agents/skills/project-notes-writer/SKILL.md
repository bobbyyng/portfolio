---
name: project-notes-writer
description: Write or rewrite a portfolio "project note" for a personal website or blog — a page describing a past work project (system, feature, or platform you built or maintained), optionally bilingual English and Traditional Chinese. Use this skill whenever the user wants to turn a rough project description, an old resume bullet list, or a draft write-up into a polished project page, asks to review a project page's section order, or asks to "add more depth" to a contribution. Distinct from tech-thinking-blog, which is for opinion/analysis blog posts about a technical decision, not for describing a past project.
---

# Project Notes Writer

This skill produces a project page for a developer's personal portfolio site: a factual account of a project the user worked on, what they built, and what they learned. It is not a blog essay — it has no "question it answers", no narrative arc. It is closer to an expanded, honest resume entry.

The examples behind this skill are five real project pages rewritten over several rounds of feedback: a tutorial school admission system, an education centre admission system, a herbal brand website, a WooCommerce e-commerce platform, and a D365 reporting project. The lessons from those rounds are captured below.

## Two kinds of request

This skill handles two different jobs. Tell them apart before doing anything else, since they call for different output.

**A. Write or rewrite a page.** The user wants the file itself produced or changed ("rewrite this", "add X to it", "make it bilingual"). Follow the **Write/Rewrite Workflow** below.

**B. Review a page without rewriting it.** The user asks something like "is the section order OK?", "what should I add?", "does this need more depth anywhere?" — they want your judgment back in the chat, not a new file. Follow the **Review Workflow** below. Do not produce or edit a file for this unless the user then says to go ahead.

**C. Check consistency across several project pages.** The user shares a list or links to more than one of their own project pages (e.g. a tag index, a site menu) and wants them checked together — not just one page in isolation. Follow `references/consistency-across-pages.md`. This catches issues a single-page review misses: the same architecture re-explained on every related page, inconsistent ownership statements, naming drift, mismatched tag/slug conventions, and uneven depth between similar projects.

## Write/Rewrite Workflow

1. **Gather the material.** Read whatever the user supplied (an old project page, bullet notes, a resume section). Identify: what the project is, who the client/employer was, what the user's role actually was, what already existed before the user joined (if anything), and what the user built or fixed.
2. **Settle ownership first.** This is the most important step. Before writing a single section, work out what the user designed versus what they inherited (an existing architecture, a tech stack chosen by someone else, a system built before they joined). Never let the prose imply authorship of a decision the user did not make. If this is unclear, ask.
3. **Pick the structure** from `references/page-template.md`. Not every project needs every section — a report-development project has no "System Overview", a project with inherited infrastructure does.
4. **Write the page** following `references/style-rules.md`.
5. **Run `references/review-checklist.md`** before delivering.
6. **Deliver** as a `.md` file in `/mnt/user-data/outputs/` and present it. Keep the reply short: structure in one line, what was cut or added, and anything the user should verify or supply (a number, a confirmation of a technical detail).

## Review Workflow

Use this when the user asks about section order, what's missing, or whether a page needs more depth, without asking for a rewrite.

1. **Check the order** against `references/page-template.md`'s section order notes: overview first with ownership resolved, system overview (if any) before contributions, contributions as the bulk, skills near the end, any "what I'd do differently" section late. Call out anything out of place and why.
2. **Check for gaps**, in priority order (see `references/suggestion-bank.md` for the full reasoning and examples):
   - A contribution written as a feature list with no sense of what made it hard — suggest a concrete challenge-and-solution example, and ask the user for the real detail rather than inventing one.
   - A missing "before/after" or outcome signal, where the user has one to give (without inventing numbers).
   - A missing architecture diagram, only where a real system/flow exists to show.
   - A missing ownership statement, if the page doesn't yet make clear what was inherited vs. built.
3. **Do not propose padding.** Don't suggest a section just to lengthen the page (e.g. a diagram with nothing to show, a generic "lessons learned" with no real content). If nothing is genuinely missing, say so.
4. **Ask before writing.** When you identify a gap that needs the user's own knowledge (a real example, a number, a technical detail), ask for it in one short question rather than guessing or fabricating. End by asking which gap they want filled first, rather than writing unprompted.

## Key files

| File | Purpose |
|---|---|
| `references/style-rules.md` | The rules that separate a strong project page from a thin or overclaiming one. |
| `references/page-template.md` | Section skeleton with guidance on when each section applies. |
| `references/review-checklist.md` | Checklist to run before delivering a written/rewritten page. |
| `references/suggestion-bank.md` | What to look for when reviewing a page's section order and completeness, with the reasoning behind each suggestion. |
| `references/consistency-across-pages.md` | What to check when the user shares several of their project pages together, rather than one in isolation. |
| `references/example-page.md` | One finished example (the tutorial school admission system) for reference, never to copy content from. |
