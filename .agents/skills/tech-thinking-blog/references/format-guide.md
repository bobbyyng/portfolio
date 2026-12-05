# Format guide

Settle these four things before writing.

## 1. Language
Match the user. If they want English and Traditional Chinese:
- Put English first, then ` · `, then the Chinese, in the same paragraph, bullet or table cell.
- Keep technical terms (Fargate, RDS, SQS) in English inside the Chinese text.
- Write the Chinese as standard written Traditional Chinese, even if the user chats in Cantonese.
- Headings follow the same pattern: `## English · 中文`.
- The front matter title uses ` | ` between the two languages.
- Both halves must say the same thing. Do not add detail to only one language.

If the post is single-language, drop the second half everywhere.

## 2. Front matter
```yaml
---
title: <English title> | <中文標題>
date: <today, YYYY-MM-DD>
tags: <Tech1, Tech2, 中文標籤>
---
```

## 3. Blog components
If the user's blog uses components such as `<Table />` or `<ProsCons />`, keep that syntax exactly, with `{ en, zh }` objects for bilingual cells:

```jsx
<Table
  caption={{ en: "Caption", zh: "標題" }}
  columns={[
    { key: "a", header: { en: "Column A", zh: "欄 A" } },
    { key: "b", header: { en: "Column B", zh: "欄 B" } },
  ]}
  data={[
    { a: { en: "Cell", zh: "儲存格" }, b: { en: "About 10", zh: "約 10" } },
  ]}
/>
```

- Escape double quotes inside strings as `\"`.
- Keep one row object per line so edits stay small.
- If you are not sure the blog supports components, use plain markdown tables instead.

## 4. Mermaid diagrams
- Use `flowchart TB`.
- Label nodes with both languages: `A[English<br/>中文]`.
- Quote subgraph titles: `subgraph E["Title · 標題"]`.
- Database nodes use `[( )]`. Dashed links use `-.->`, and a label with spaces or punctuation must be quoted.
- Avoid parentheses and commas in unquoted labels.
- Keep each diagram small enough to read on a phone.
