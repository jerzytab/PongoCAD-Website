// Writes src/data/help.json from the help of PongoCAD, so that the website says what F1 says.
// Usage: node scripts/read-help.mjs <folder of the PongoCAD repository> [branch or tag]
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const [repository, version = 'origin/main'] = process.argv.slice(2);
if (!repository) throw new Error('Give the folder of the PongoCAD repository.');
const git = (...args) => execFileSync('git', ['-C', repository, ...args], { encoding: 'utf8', maxBuffer: 1 << 26 });

/** The rows of a table in C++ ("{...}, {...}") as nested arrays; texts written in pieces are joined. */
function rows(source, from = '') {
  const start = source.indexOf(from);
  if (start < 0) throw new Error(`There is no ${from}`);
  const all = [];
  const open = [];
  let joined = false;
  for (const [token, text] of source.slice(start).matchAll(/\/\/.*|"((?:[^"\\]|\\.)*)"|\}\)?;|[{},]/g)) {
    if (token.startsWith('//')) continue;
    if (token.endsWith(';')) break;
    if (token === '{') open.push([]);
    else if (token === '}') {
      const row = open.pop();
      if (row) (open.at(-1) ?? all).push(row);
    } else if (token === ',') joined = false;
    else if (open.length) {
      const value = JSON.parse(`"${text}"`);
      if (joined) open.at(-1).push(open.at(-1).pop() + value);
      else open.at(-1).push(value);
      joined = true;
    }
    if (token === '{' || token === '}') joined = false;
  }
  // The brace of the table itself is never closed by "}" alone.
  return open.length ? open[0] : all;
}
const table = (file, from, at = version) => rows(git('show', `${at}:${file}`), from);

const polish = new Map();
for (const file of git('ls-tree', '-r', '--name-only', version, 'src/core/text/src').split('\n').filter((f) => /\/Polish\w*\.cpp$/.test(f))) {
  for (const [en, pl] of table(file, 'to_array<Translation>(')) polish.set(en, pl);
}
const both = (en) => {
  if (en && !polish.has(en)) throw new Error(`No Polish text for: ${en}`);
  return { pl: polish.get(en) ?? '', en };
};

const help = 'src/tools/src/CommandHelp.cpp';
const names = new Map(table('src/tools/src/CommandCatalog.cpp', 'to_array<CommandInfo>(').map((row) => [row[0], row]));
/** Which version brought a command, and which last changed it: from the tags of released versions, such as v0.1.0. */
const minor = (text) => text.match(/(\d+\.\d+)\.\d+/)[1];
const older = (a, b) => a.localeCompare(b, 'en', { numeric: true }) < 0;
const number = minor(git('show', `${version}:CMakeLists.txt`).match(/^\s*VERSION (\S+)/m)[1]);
const released = git('tag', '--list', 'v*', '--sort=version:refname').split('\n').filter(Boolean)
  .filter((tag) => older(minor(tag), number))
  .map((tag) => ({ number: minor(tag), helps: new Map(table(help, 'to_array<CommandHelp>(', tag).map((row) => [row[0], row])) }));
const age = (row) => {
  const first = released.find((r) => r.helps.has(row[0]));
  if (!first) return { since: number };
  const before = released.at(-1).helps.get(row[0]);
  const same = before && [2, 3].every((i) => before[i] === row[i]);
  return { since: first.number, ...(same ? {} : { changed: number }) };
};

const commands = table(help, 'to_array<CommandHelp>(').map(([id, group, about, steps, example]) => {
  const [, short, name, shortName, others = []] = names.get(id) ?? [];
  if (!name) throw new Error(`${id} is not in the catalog`);
  return {
    id, ...age([id, group, about, steps, example]),
    name: { pl: name, en: id },
    short: { pl: shortName, en: short },
    others: { pl: others.filter((o) => !o.startsWith('_')), en: others.filter((o) => o.startsWith('_')).map((o) => o.slice(1)) },
    group: both(group), about: both(about), steps: both(steps), example: both(example),
  };
});
const topics = table(help, 'to_array<HelpTopic>(').map(([id, title, about, items]) => ({ id, title: both(title), about: both(about), items: both(items) }));

const shortcuts = 'src/ui/src/Shortcuts.cpp';
const actions = new Map(table(shortcuts, 'kKeyActions{'));
const keys = table(shortcuts, 'kDefaults{').map(([action, combinations]) => ({
  keys: combinations.split('; '),
  ...(actions.has(action) ? { label: both(actions.get(action)) } : { command: action }),
}));

writeFileSync('src/data/help.json', `${JSON.stringify({ topics, commands, keys }, null, 1)}\n`);
console.log(`${topics.length} topics, ${commands.length} commands, ${keys.length} shortcuts`);
