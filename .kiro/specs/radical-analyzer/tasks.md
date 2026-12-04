# Radical Analyzer: Tasks

- [x] 1. Add `charIndex` to radical parts so every character of a word can pulse, not just the first (Req 1.1).
- [x] 2. Hand-authored two-part splits for characters with two meaningful halves (兄, 祖, 休, 海, 湯, 思, 熱, 校, 話, 姉, 妹, 娘, 好, 明, 新, 聞, 空, 港, 歌, 襖, …) (Req 2.1).
- [x] 3. Remove the synthetic "🧩 core component" pill that repeated the whole character (Req 2.1).
- [x] 4. Light self-radicals (車, 父, 子) as whole characters (Req 2.2).
- [x] 5. Move the tables out of `fix-clues.mjs` into the shared `src/shared/game/radicals.ts`; import it from the script, client and server (Req 4.1, 4.3).
- [x] 6. Add the 308-word integrity audit, including the 夫/女 forbidden pair and the "pool equals analyzer" check (Req 2.4, 4.2).
- [x] 7. Measure fallback coverage and expand the Kangxi table until no deck character uses a placeholder (178 → 37 → 0) (Req 1.2).
- [x] 8. Generator validation gate: `fix-clues.mjs` throws on missing parts or placeholder meanings (Req 4.4).
- [x] 9. Enclosure positions and `clip-path` masks (`wrap-bl`, `surround`, `box`, …) for characters that aren't simple left/right or top/bottom.
- [x] 10. Per-language meanings (`jaMeaning`/`zhMeaning`) shown by card direction (Req 2.5).
- [x] 11. Property-based tests: coverage, well-formed parts, determinism, concatenation independence, ordering (Req 1, 3).
