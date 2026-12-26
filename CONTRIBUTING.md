# Contributing to Math Atlas

A well-chosen counterexample is a useful contribution. So is a clearer diagram label, a corrected caption or a new proof.

## Choose a channel

- [Ask for a hint](https://github.com/dmoliveira/math-atlas/discussions/categories/q-a) with the lesson link, what you tried and the first step that stopped making sense.
- [Share a project](https://github.com/dmoliveira/math-atlas/discussions/categories/show-and-tell) with your assumptions, model, result and one limitation. Put full solutions in a collapsible spoiler.
- [Report a correction](https://github.com/dmoliveira/math-atlas/issues/new?template=correction.yml) with the exact question and a small reproducible example.
- [Propose a topic](https://github.com/dmoliveira/math-atlas/discussions/categories/ideas) with its prerequisites and an experiment a student could try.

Read the [community guidelines](CODE_OF_CONDUCT.md). Discussions are public. Keep progress backups, names of students, personal notes and graded assessment material private.

## Author a small change

1. Fork the repository, create a topic branch and follow the [local setup](README.md#development).
2. Start with the relevant file in [src/content](src/content). Keep IDs stable because links, audio, bookmarks and backups use them. Explain the idea in everyday language, work an example in steps, and include a check that distinguishes plausible misconceptions.
3. For a calculation, return the prompt, exact numerical value, hint and reasoning. Exercise both parameters over their full ranges. The checker accepts decimals and fractions with three-decimal precision. Add a reference computation to [the maths checks](tests/mathematics.test.ts) and check wording at extreme values.
4. For visual changes, include meaningful labels and a text description of what changes. Make controls usable with a keyboard. Try a phone width, print preview and a reduced-motion setting. When the spoken words change, follow the [media guide](docs/media.md) to keep audio, film and transcript aligned.
5. Use original text and examples. Cite external material at the relevant step. Include the licence and origin of any new assets. Leave local model files, caches, secret keys and student data out of the repository.
6. Run the checks below. In your pull request, give a learner-facing explanation, a way to reproduce the result, checks performed and any limits. Separate unrelated edits so a reviewer can verify each one.

~~~sh
npm ci
npm run check
npx playwright install chromium
npm run test:e2e -- --project=chromium
~~~

For a documentation-only correction, check the changed text and links. For a change to a proof, explain where its hypotheses enter the argument. For a simulation, include at least one parameter choice whose result can be calculated by hand.
