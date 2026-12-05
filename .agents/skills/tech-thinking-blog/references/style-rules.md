# Style rules

These rules came from several rounds of feedback on a real post. Follow them in this order of importance.

## Lead with the question and the conclusion
The first two paragraphs say what question the post answers and what the system or situation is. Follow with a short "In short" paragraph that states the recommendation, the headline cost or trade-off, and the key assumption. A reader who stops there should still know the answer.

## State the main assumption early and use it everywhere
If the plan depends on scale (for example 10,000 users), say so in the opening and make every later number consistent with it. A conclusion that quietly changes because the scale changed is the most damaging flaw in a draft. Do not split the assumption into extra detail the user did not ask for (for example "20 schools of 500 each" when the user said "10,000 students").

## Do not invent drama
Never open with a made-up anecdote or emotional scene. Open with the technical question. A first-person voice is fine in small amounts ("I choose X because..."), but every fact must come from the user's material or well-known facts.

## Use one naming system
If the draft has "budget version", "full version" and "Step 1/2/3" for overlapping things, collapse them into one scheme. Define each name once, in one table, then reuse it.

## Build one spine, then hang details off it
The reading order that worked: starting point and problems, core idea, staged plan, target design, why this choice over the alternatives, what must change to implement it, migration and rollback, cost, how to verify, security and monitoring, optional extension, summary. Details that interrupt the spine (rare edge cases, side calculations) get shortened or moved to an extension section near the end.

## Show the "before" and the "after"
Include a diagram of the current state as well as the target. Without it, the reader cannot judge the change.

## Compare alternatives honestly
For each major choice, add a small table of two to four real alternatives with a strength and a weakness each, then the reason for the pick. Say when the choice is reversible. This is the part that turns a plan into thinking.

## Cover the unglamorous parts
These sections most separate a good post from a thin one, so add them whenever the topic involves a migration or an architecture change:
- what has to change in the code to make the design work (state, sessions, files, scheduled jobs, logs, config)
- the migration order, with a rollback for each risky move
- how success will be measured, and how the design will be stress tested

## Be honest about numbers
- Mark estimates as rough with "about" and ranges. State the pricing region or data source once, in a short line near the table. Do not add a dated disclaimer block at the top; the user explicitly did not want one.
- If you derive a number (for example doubling a line item), tell the user in your reply and soften it in the post ("about 155 or more").
- Check that totals add up and that any multiple (for example "2 to 4 times today") matches the figures it summarises.
- Do not state unverified facts about products, prices or limits. If unsure, hedge or leave it out, and tell the user what to verify.
- Label assumed numbers as assumptions (for example the share of users online at once).

## Cut what does not earn its place
- Merge tables that cover the same ground.
- Remove pros-and-cons boxes that repeat the summary.
- Shrink side topics (such as unrealistic availability targets) to one sentence, or drop them.
- A shorter post with a clear spine beats a longer one with everything in it.

## Keep the tone neutral and precise
Short sentences. Explain a term only the first time it appears, and only if the audience may not know it. Avoid hype and filler.
