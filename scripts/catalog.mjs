import { readdir, readFile, writeFile } from 'node:fs/promises';

const data = new URL('../src/data/', import.meta.url);
const units = new URL('units/', data);
const parse = async (url) => JSON.parse((await readFile(url, 'utf8')).replace(/^\uFEFF/, ''));
const [first] = await parse(new URL('course.json', data));
const entries = [
  {
    number: 1,
    id: first.id,
    title: first.title,
    intro: first.intro,
    image: first.image,
    place: first.place,
  },
];
for (const name of (await readdir(units)).filter((name) => /^unit-\d+\.json$/.test(name)).sort()) {
  const { number, title, intro, image, place } = await parse(new URL(name, units));
  if (Number(name.slice(5, -5)) !== number || !title || !intro)
    throw Error('Некоректний запис каталогу: ' + name);
  entries.push({ number, id: 'unit-' + number, title, intro, image, place });
}
await writeFile(new URL('catalog.json', data), JSON.stringify(entries, null, 2) + '\n');
