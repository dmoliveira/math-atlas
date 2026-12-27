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
npm run book:pdf
npm run test:e2e -- --project=chromium
~~~

For a documentation-only correction, check the changed text and links. For a change to a proof, explain where its hypotheses enter the argument. For a simulation, include at least one parameter choice whose result can be calculated by hand.

## Follow one lesson across the site

The [fractions lesson](https://dmoliveira.github.io/math-atlas/#/lesson/fractions) is a complete example. Search for `fractions` in the linked source files. Existing IDs also identify private study records.

| Change | Check the related material |
| --- | --- |
| [Lesson text and questions](src/content/numbers.ts) | The two [wrong-answer explanations](src/feedback/numbers.ts) use the actual choice text. Keep units, hints and displayed precision consistent across variations. |
| [Expanded lesson](src/lessons/numbers.ts) | Start with a recall question, develop the rule through a comparison and check the worked example a second way. Include three problems with hints and solutions. Check numerical answers independently in [lesson-answers.test.ts](tests/lesson-answers.test.ts) and try the lesson in a [practice session](https://dmoliveira.github.io/math-atlas/#/practice/numbers). |
| [Figure, reasoning and stretch problem](src/guides/numbers.tsx) | Check every slider position, including the ends. Compare the three [narrated stops](src/tours/numbers.json) and the [3D view](src/spatial/foundations.tsx), where present. A camera change must preserve the mathematical value. |
| [Formula reading](src/notation/quantity.ts) | Choose two complete, unique TeX fragments in the original formula. Explain each in plain language and give one small example. Check the activated form at phone width, with print styles and against the original MathML. |
| [Figure challenge](src/challenges/quantity.ts) | State the target in terms of the mathematics. Include all valid dial positions and test them against a separate [calculation](tests/challenges.test.ts). The initial position should leave the task unsolved. |
| [Applied problem](src/applications/numbers.ts) | Solve it from the supplied data. Open it in both the lesson and the [chapter project](https://dmoliveira.github.io/math-atlas/#/project/numbers). |
| [Guided investigation](src/investigations/numbers.ts) | Make each step understandable on its own. Give a reason for each method choice, a calculation with a hint and a worked check. End with a changed assumption. Verify the results in [the investigation tests](tests/investigations.test.ts) and open the [same step in the project](https://dmoliveira.github.io/math-atlas/#/project/numbers/fractions). |
| [Lab](src/labs) | Compare the readings with the [JavaScript example](src/examples/numbers.js), [comparison settings](src/content/comparisons.ts) and [film script](src/content/films.ts). |
| [Topic map](src/content/routes.ts) | For each prerequisite, explain [how the next chapter uses it](src/content/connections.ts). Check the suggested order, saved route, arrows and printed checklist with the [route tests](tests/routes.test.ts). |
| Print and offline content | Check [the book layout](src/book) at phone and A4 sizes. Rebuild the standalone chapter and complete PDF. Review long lines, the answer key and internal links. Commit the source and leave generated book files out of Git. |

To add material, keep the first explanation concrete and reserve harder extensions for later in the lesson. Show how an equation follows from the diagram. If there is a limit to the model, give a specific case where the conclusion fails. Keep answers in the text as well as the graphic so the argument survives printing and screen readers.
