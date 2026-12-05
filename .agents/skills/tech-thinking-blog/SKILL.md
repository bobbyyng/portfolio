---
name: tech-thinking-blog
description: Write or rewrite a technical "thinking note" blog post (architecture, infrastructure, migration, cost, tooling or design-decision write-ups) as a polished markdown file, optionally bilingual English and Traditional Chinese. Use this skill whenever the user wants to turn notes, a plan, a design doc, a ticket or a rough draft into a blog post, says a draft reads like a "plan", "spec" or "coding plan" instead of a blog, or asks to improve, restructure, shorten or publish a technical write-up on their blog, even if they never say the word "skill". Also use it for AWS, cloud, DevOps, backend or system-design posts that compare options, estimate costs, or propose a staged rollout.
---

# Tech Thinking Blog

Produces a technical blog post that reads like a clear line of reasoning, not like a task list or a spec. A "thinking note" answers one question and shows how the author got to the answer. The reader finishes knowing what was decided, why, what it costs, what could go wrong, and how to check it worked.

## Files in this skill

Read them in this order. Each one is short.

| File | Read it when |
|---|---|
| `references/style-rules.md` | Always, before writing. It holds the rules that make a post read like a blog. |
| `references/post-template.md` | Always. It holds the section skeleton to fill in. |
| `references/format-guide.md` | When the post is bilingual or uses blog components, tables or Mermaid diagrams. |
| `references/review-checklist.md` | Always, after writing and before delivering. |
| `references/example-post.md` | When you want to see what a finished post looks like. Use it for quality and structure, never copy its content. |

## Workflow

1. **Gather the material.** Read whatever the user supplied (draft, notes, document). Pull out the central question, the current state, the constraints (budget, scale, team size), the options considered, the decision, and any numbers.
2. **Settle unknowns.** Ask at most one short question, and only if something blocks the draft (for example the language, or whether the blog supports special components). Otherwise state your assumptions in one line and proceed. If the user gave a scale or budget figure, use it everywhere.
3. **Pick the structure** from `references/post-template.md`. Drop sections that do not apply and add sections the topic needs.
4. **Write the post** following `references/style-rules.md` and `references/format-guide.md`.
5. **Run `references/review-checklist.md`** and fix every problem it finds.
6. **Deliver** the post as a `.md` file in `/mnt/user-data/outputs/` and present it. Keep the reply short: where the file is, what you cut or added, and the assumptions or derived numbers the user should verify.
