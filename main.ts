// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name))
    writeFileSync(join('/output', basename(path, 'in') + 'out'), Array.from (readFileSync(path, 'utf8').split('\n').reverse().join('\n')).reverse().join('') + (readFileSync(path, 'utf8').split('\n').reverse().shift() && '\n'));
}