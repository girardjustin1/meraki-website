/**
 * Renders Markdown pipe tables in MDX docs.
 *
 * MDX 3 does not parse GFM tables on its own, and the usual plugin (remark-gfm)
 * is not a dependency of this repo. Without it a table arrives here as one
 * paragraph of text with pipes in it. This plugin finds those paragraphs and
 * rebuilds them as mdast `table` nodes, which MDX already knows how to render.
 *
 * Supported: a header row, a delimiter row (`| --- | :-: |`), body rows, and
 * inline formatting, links, code and JSX inside cells. A pipe inside inline
 * code is safe. Not supported: an escaped pipe (`\|`) in plain cell text.
 */
type Node = { type: string; value?: string; children?: Node[]; [key: string]: unknown };

const DELIMITER = /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?$/;

/** The paragraph's text with every non-text child replaced by a placeholder. */
const flatten = (paragraph: Node) => (paragraph.children ?? []).map((c) => (c.type === 'text' ? (c.value ?? '') : '\u0000')).join('');

const isTable = (paragraph: Node) => {
  const lines = flatten(paragraph).split('\n');
  return lines.length >= 2 && lines[0].trimStart().startsWith('|') && DELIMITER.test(lines[1].trim());
};

const trimCell = (cell: Node[]) => {
  const out = cell.filter((n) => !(n.type === 'text' && n.value === ''));
  const first = out[0];
  const last = out[out.length - 1];
  if (first?.type === 'text') first.value = (first.value ?? '').trimStart();
  if (last?.type === 'text') last.value = (last.value ?? '').trimEnd();
  return out.filter((n) => !(n.type === 'text' && n.value === ''));
};

const toTable = (paragraph: Node): Node => {
  const rows: Node[][][] = [[[]]];
  const row = () => rows[rows.length - 1];
  const cell = () => row()[row().length - 1];

  for (const child of paragraph.children ?? []) {
    if (child.type !== 'text') {
      cell().push(child);
      continue;
    }
    (child.value ?? '').split('\n').forEach((line, lineIndex) => {
      if (lineIndex > 0) rows.push([[]]);
      line.split('|').forEach((piece, pieceIndex) => {
        if (pieceIndex > 0) row().push([]);
        if (piece) cell().push({ type: 'text', value: piece });
      });
    });
  }

  // Leading and trailing pipes leave an empty first and last cell on each row.
  const cleaned = rows.map((r) => {
    const cells = r.map(trimCell);
    if (cells.length && cells[0].length === 0) cells.shift();
    if (cells.length && cells[cells.length - 1].length === 0) cells.pop();
    return cells;
  });

  const [head, delimiter, ...body] = cleaned;
  const align = delimiter.map((c) => {
    const mark = c.map((n) => n.value ?? '').join('');
    if (mark.startsWith(':') && mark.endsWith(':')) return 'center';
    if (mark.endsWith(':')) return 'right';
    return mark.startsWith(':') ? 'left' : null;
  });
  const width = head.length;
  const toRow = (cells: Node[][]): Node => ({
    type: 'tableRow',
    children: Array.from({ length: width }, (_, i) => ({ type: 'tableCell', children: cells[i] ?? [] })),
  });

  return { type: 'table', align, children: [toRow(head), ...body.filter((r) => r.length).map(toRow)] };
};

const walk = (node: Node) => {
  if (!node.children) return;
  node.children = node.children.map((child) => (child.type === 'paragraph' && isTable(child) ? toTable(child) : child));
  node.children.forEach(walk);
};

export default function remarkPipeTables() {
  return (tree: Node) => walk(tree);
}
