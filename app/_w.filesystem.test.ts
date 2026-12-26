import { expect, test } from 'bun:test'
import {
  mkdir,
  mkdtemp,
  readFile,
  rm,
  symlink,
  writeFile,
} from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

test('the CLI lists the published articles newest first', async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'writings-'))
  try {
    await mkdir(join(cwd, 'app'))
    await symlink(join(import.meta.dir, 't'), join(cwd, 'app/t'), 'dir')
    await Bun.$`bun ${join(import.meta.dir, '_w.generator.cli.ts')}`.cwd(cwd)
    const { ALL_WRITINGS } = await import(join(cwd, 'app/_w.ts'))
    expect(ALL_WRITINGS.map(({ slug }: { slug: string }) => slug)).toEqual([
      '/t/dev-tools-that-bring-me-joy',
      '/t/we-only-need-mcps-because-we-dont-trust-llms',
      '/t/no-handbook',
      '/t/to-think',
    ])
  } finally {
    await rm(cwd, { recursive: true, force: true })
  }
})

test('the CLI replaces stale output and skips unlisted posts and drafts', async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'writings-'))
  try {
    await mkdir(join(cwd, 'app'))
    await writeFile(join(cwd, 'app/_w.ts'), 'stale')
    for (const slug of ['unlisted', 'draft']) {
      const dir = join(cwd, 'app/t', slug)
      await mkdir(dir, { recursive: true })
      await writeFile(
        join(dir, slug === 'draft' ? 'page.draft.mdx' : 'page.mdx'),
        `export const metadata = {
  title: "${slug}",
  description: "Test",
  date: "03/12/2026",
};`,
      )
    }
    const cli = Bun.spawn(
      ['bun', join(import.meta.dir, '_w.generator.cli.ts')],
      {
        cwd,
      },
    )
    expect(await cli.exited).toBe(0)
    const output = await readFile(join(cwd, 'app/_w.ts'), 'utf8')
    expect(output).toContain('export const ALL_WRITINGS = []')
    expect(output).not.toContain('unlisted')
    expect(output).not.toContain('draft')
  } finally {
    await rm(cwd, { recursive: true, force: true })
  }
})
