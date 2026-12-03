// Run with:  npm run check
// Lists everything that still needs your personal details before launch.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const PATTERNS = [
  [/TODO/g, 'TODO marker'],
  [/approved:\s*false/g, "testimonial still a draft (needs the person's OK)"],
  [/your-domain\.vercel\.app/g, 'placeholder domain'],
];

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const files = walk('src');
let total = 0;
for (const file of files) {
  if (!/\.(js|jsx|html)$/.test(file)) continue;
  const text = readFileSync(file, 'utf8');
  const hits = [];
  for (const [re, label] of PATTERNS) {
    const n = (text.match(re) || []).length;
    if (n) hits.push(`${n} x ${label}`);
    total += n;
  }
  if (hits.length) console.log(`${file}\n   ${hits.join(', ')}`);
}
console.log(total ? `\n${total} placeholder(s) left to replace.` : '\nNo placeholders found. Ready to launch.');
console.log('Also consider a real photo (siteConfig.photo) and real photos or screenshots in public/images/.');