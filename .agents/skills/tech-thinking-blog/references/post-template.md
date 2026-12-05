# Post template

Copy the skeleton, delete sections that do not apply, and fill the rest. Bilingual paragraphs use `English · 中文`. Single-language posts drop the second half.

````markdown
---
title: <Topic and outcome> | <中文標題>
date: <YYYY-MM-DD>
tags: <Tech1, Tech2, 中文標籤>
---

<Paragraph 1: the question this post answers, in one or two sentences.> · <中文>

<Paragraph 2: the system or situation, the scale assumption, what stays unchanged.> · <中文>

**In short:** <recommendation, headline cost or trade-off, key assumption.> · **簡單講：** <中文>

## Starting point: where the current setup breaks · 起點：現有架構哪裡出問題

```mermaid
flowchart TB
    ...current state...
```

- **<Problem 1>.** <One sentence.> · **<問題 1>。** <中文>
- ...

<One sentence naming the nature of the problems, for example architecture rather than language.> · <中文>

## The core idea · 核心想法

<The single change that gives the most benefit, and how it works.> · <中文>

## The plan: <N> steps · 分階段路線

<Table: stage, what changes, capacity or scale served, cost, main bottleneck. One row for "today".>

<Which stage is the real target at the assumed scale, and why.> · <中文>

## Where it ends up: the target architecture · 最終架構

```mermaid
flowchart TB
    ...target state...
```

- <Benefit tied to a specific part of the diagram.> · <中文>

## Why <choice>, and not something else · 為什麼選 <choice>

<Table: option, strength, weakness. Two to four real alternatives.>

<Why this pick. Whether the choice is reversible.> · <中文>

## What has to change to implement it · 實作前要先處理的事

- **<Area, for example sessions>.** <What breaks and what to do.> · <中文>

## Migration and rollback · 遷移與回滾

<Table: move, how, rollback. One row per risky move.>

<Habits that apply to all moves: timing, DNS TTL, written rollback steps.> · <中文>

## What it costs · 成本

<Table: line items by variant, with a total row. State the pricing region in one line below.>

- <Fixed vs variable costs.> · <中文>
- <What scaling or optimisation really saves.> · <中文>

## Testing and measuring · 如何驗證

<Table: metric, how to measure, why it matters.>

<Test scenarios as a short list. Pass criteria are written before the test.> · <中文>

## Security and monitoring · 安全與監控

- <Short, concrete items.> · <中文>

## Extension: <optional bigger alternative> · 延伸話題：<…>

<Short. Why not now, rough cost, when to revisit.> · <中文>

## Summary · 總結

- <Four to five bullets that mirror "In short" and the key lessons.> · <中文>
````

For component and Mermaid syntax, see `format-guide.md`.
