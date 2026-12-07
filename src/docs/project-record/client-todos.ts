/**
 * Every `TODO(client)` note in the source, read at build time, so the list on
 * Start Here › Process & roadmap is always what the code says today.
 *
 * Only data and component files are scanned (not the generated service list,
 * which is large and has no notes), and their text is bundled only into the
 * page that shows this list.
 */
const sources = import.meta.glob<string>(['../../v2/**/*.{ts,tsx}', '../../data/*.ts', '../../marketing/**/*.{ts,tsx}', '!../../data/services.generated.ts', '!../../**/*.stories.tsx'], {
  query: '?raw',
  import: 'default',
  eager: true,
});

export interface ClientTodo {
  file: string;
  line: number;
  text: string;
}

const MARK = 'TODO(client):';
/** Strips the comment syntax from the start of a line. */
const clean = (line: string) => line.replace(/^\s*(\/\/|\/\*+|\*)\s?/, '').replace(/\*\/\s*$/, '').trim();

export const clientTodos: ClientTodo[] = Object.entries(sources)
  .flatMap(([path, text]) => {
    const lines = text.split('\n');
    const file = path.replace(/^(\.\.\/)+/, 'src/');
    return lines.flatMap((raw, i) => {
      const at = raw.indexOf(MARK);
      if (at < 0) return [];
      const parts = [raw.slice(at + MARK.length).replace(/\*\/\s*$/, '').trim()];
      // A note often wraps onto the next comment lines: join them until the comment ends or another note starts.
      for (let j = i + 1; j < lines.length && j < i + 6; j++) {
        const next = lines[j];
        if (!/^\s*(\/\/|\*)/.test(next) || /^\s*\*\//.test(next) || next.includes('TODO(') || clean(next) === '') break;
        parts.push(clean(next));
      }
      return [{ file, line: i + 1, text: parts.join(' ') }];
    });
  })
  .sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);

/** Notes grouped by file, in file order. */
export const todosByFile = (): [file: string, items: ClientTodo[]][] => {
  const groups = new Map<string, ClientTodo[]>();
  for (const todo of clientTodos) groups.set(todo.file, [...(groups.get(todo.file) ?? []), todo]);
  return [...groups.entries()];
};
