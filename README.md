# vic.so

## Development

Use Node 24 and Bun 1.4.4. From a fresh clone:

```sh
bun install --frozen-lockfile
bun run hooks
bun run check
```

`bun run hooks` installs a pre-commit hook that lints staged JS and TypeScript
with ESLint and Prettier. Check for existing local hooks before installing.
`bun run check` runs the same checks as PR CI: Next.js lint rules, formatting,
complexity, Knip, duplicate detection, Bun tests (including the generator CLI),
text and LCOV coverage, a production build and strict TypeScript.
The check uses a placeholder worker key only for the build because the Jamie
route validates it on import. Do not deploy that output.

Use `bun run dev` for local development. For a standalone `bun run build`,
set `JAMIE_WORKER_API_KEY` in your environment. Google Fonts requires network
access during the build.

Keep existing debt separate from new findings. When fixing old issues, prune
ESLint and Knip suppressions with `bunx eslint . --prune-suppressions` and
`bunx knip --prune-suppressions`. Review changes to `.jscpd-baseline.json`
after removing duplicates. Do not baseline new violations.

See [Contributing](CONTRIBUTING.md). The separate [vstack](https://github.com/cs50victor/vstack)
review workflow uses the repository Actions secret `OPENAI_API_KEY` and
variable `OPENAI_BASE_URL` (gateway base, without `/responses`). Use
`/vstack review` to rerun it without invoking the Claude assistant.


<!-- - **Framework**: [Next.js](https://nextjs.org/) -->
<!-- - **Deployment**: [Vercel](https://vercel.com) -->
<!-- - **Styling**: [Tailwind CSS](https://tailwindcss.com) -->
<!-- - **Analytics**: [Vercel Analytics](https://vercel.com/analytics) -->
<!--https://skiper-ui.com/components?sort=descending-->
<!-- ai-sdk.dev -->
<!-- kibo-ui.com -->

<!-- design inspo -->
<!-- https://tympanus.net/codrops/webzibition/ -->
<!-- https://godly.website/ -->

<!--some great reads -->
<!--https://www.seangoedecke.com/the-simplest-thing-that-could-possibly-work/-->
<!-- https://kunall.is/posts/not-art/ -->
<!-- https://kunall.is/posts/alone/ -->
<!-- https://www.kibo-ui.com/components/tree?utm_source=github&utm_medium=referral&utm_campaign=mrlightful/shadcn-tree-view -->
