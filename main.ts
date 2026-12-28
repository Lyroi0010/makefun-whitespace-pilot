import * as fs from 'node:fs';
const b = fs.readFileSync(process.argv[2]);
let w = 0, line = false, space = false;
for (let r = 0; r < b.length; r++) {
  const c = b[r];
  if (c === 32 || c === 9) {
    space = line;
  } else if (c === 10) {
    b[w++] = 10;
    line = false;
    space = false;
  } else {
    if (space) b[w++] = 32;
    b[w++] = c;
    line = true;
    space = false;
  }
}
let p = 0;
while (p < w) p += fs.writeSync(1, b, p, w - p);
