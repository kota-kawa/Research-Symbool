# Development constraints
- Runtime is CPU-only deterministic HTML/CSS/Vanilla JavaScript. No model, embedding, ML classifier, API, remote code, or network. Coding agents may author code/knowledge offline at development time.
- Never encode benchmark question/answer pairs, inflate rule counts, conceal unknown/conflict, fabricate results, or read independent final labels during implementation.
- Update parser, knowledge and engine separately. Add counterexamples and tests. Re-run development evaluation and archive before/after with hashes. Do not tune against final data.
- Keep confidence null until independently calibrated. Forced answers retain original status.
- Run `node --test tests/engine.test.cjs`, `node scripts/build.cjs` and `node scripts/evaluate.cjs --development`. Document limitations and changes.
