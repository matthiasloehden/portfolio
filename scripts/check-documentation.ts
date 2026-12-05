import { access, readFile, readdir } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
async function markdownFiles(directory: string): Promise<string[]> {
  const files: string[] = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await markdownFiles(path)));
    else if (entry.name.endsWith('.md')) files.push(path);
  }
  return files;
}

const errors: string[] = [];
for (const file of [join(root, 'README.md'), ...(await markdownFiles(join(root, 'docs')))]) {
  const content = await readFile(file, 'utf8');
  const references = [...content.matchAll(/\[[^\]]*\]\(<?([^\s)>]+)>?\)/g)].map((match) => ({
    target: match[1] ?? '',
    offset: match.index,
    base: dirname(file),
  }));
  // Only concrete source paths are checked. Code identifiers and illustrative globs are not links.
  for (const match of content.matchAll(/`((?:app|scripts|tests|i18n|docs)\/[\w./-]+\.[\w]+)`/g)) {
    references.push({ target: match[1] ?? '', offset: match.index, base: root });
  }
  for (const { target, offset, base } of references) {
    if (!target || target.startsWith('#') || /^[a-z][\w+.-]*:/i.test(target)) continue;
    const path = target.split('#', 1)[0]?.split('?', 1)[0] ?? '';
    try {
      await access(resolve(base, decodeURIComponent(path)));
    } catch {
      errors.push(`${relative(root, file)}:${content.slice(0, offset).split('\n').length}: missing ${target}`);
    }
  }
}
if (errors.length) {
  process.stderr.write(errors.join('\n') + '\n');
  process.exitCode = 1;
} else process.stdout.write('Local documentation references are valid.\n');
