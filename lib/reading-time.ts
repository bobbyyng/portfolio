/**
 * Rough reading-time estimate that works for mixed EN/ZH markdown content.
 * English words count ~200 wpm; CJK characters count ~350 cpm, so we blend
 * both signals instead of relying on whitespace-only word splitting.
 */
export function estimateReadingMinutes(content: string): number {
  const plain = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/<[^>]+>/g, " ");

  const cjkMatches = plain.match(/[\u3400-\u9fff\uF900-\uFAFF]/g) ?? [];
  const cjkCount = cjkMatches.length;

  const latinWords = plain
    .replace(/[\u3400-\u9fff\uF900-\uFAFF]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

  const minutes = latinWords / 200 + cjkCount / 350;
  return Math.max(1, Math.round(minutes));
}
