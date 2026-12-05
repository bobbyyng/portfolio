# Consistency across multiple project pages

A portfolio site lists several project pages under the same tag (for example, several PHP projects). Once more than one page exists, a new concern appears that a single-page review doesn't cover: do the pages agree with each other, and do they avoid duplicating the same explanation.

Use this reference whenever the user shares a list of their project pages (a site menu, a tag index, several URLs) or asks you to look at more than one project page together.

## What to check across pages

1. **Shared infrastructure is described once, not re-explained each time.** If two projects run on the same inherited setup (for example, two admission systems both built on the same EC2 + Yii2 + MySQL base), the second page should refer back to the first rather than re-explaining the architecture in full. A short line plus a link is enough: "This project shares the infrastructure described in <linked project>." Repeating the full System Overview section on every related page is the most common duplication issue.

2. **Ownership statements stay consistent.** If the user inherited an architecture on one project, and a related project reuses it, the ownership statement ("not my choice", "built by colleagues before I joined") must say the same thing both places. Don't let one page sound like the user designed it and another say they inherited it.

3. **Naming is consistent.** The same client, system, or component should be called the same thing across pages — watch for drift like "admission system" on one page and "enrolment platform" on another referring to the same thing, which confuses a reader comparing pages.

4. **Tags and slugs follow one pattern.** Check that tags (e.g. `PHP, Yii2, MySQL`) and URL slugs follow the same casing/format convention the user already uses elsewhere (e.g. kebab-case English slugs, consistent ordering of tags with the primary language/framework first). If the user gives a list of existing slugs, match that pattern for any new or renamed page rather than inventing a new convention.

5. **Cross-linking is used instead of restating.** When two projects are genuinely related (same client, shared codebase, one is a sequel or variant of another), suggest a short "Related Reading" link between them rather than letting the user duplicate content to make each page "stand alone". Only do this if the site has a link component already in use elsewhere (check the user's existing pages for one, e.g. `<LinkButton />`).

6. **Depth is comparable across similar projects.** If one project page has rich "challenge and solution" write-ups for its contributions and a similar project page is still a flat feature list, flag the imbalance — a reader comparing two admission-system projects side by side will notice the difference in depth.

## How to raise this with the user

When reviewing multiple pages, report findings grouped by the checks above (duplication, ownership, naming, tags/slugs, cross-linking, depth) rather than page by page — this makes patterns across the whole site visible rather than burying them in a per-page list. State clearly which pages are affected for each finding.

Do not rewrite pages as part of this check unless asked; this is a review capability, following the same write-vs-review split as the rest of the skill.
