// node scripts/artifact.mjs <out.html>: the front page as it is published on claude.ai, until everyone has moved to the site
import fs from 'node:fs';import path from 'node:path';import makeFront from './front.mjs';
const R=path.resolve(import.meta.dirname,'..'),list=fs.readdirSync(R+'/courses').filter(d=>fs.existsSync(`${R}/courses/${d}/course.json`)).map(d=>JSON.parse(fs.readFileSync(`${R}/courses/${d}/course.json`,'utf8')));
fs.writeFileSync(process.argv[2],makeFront(R,list,{infi:'https://claude.ai/artifact/DRJfhnRcSB4Fmvx1qtg6fQ',madmah:'https://claude.ai/artifact/YAU6rW7WEc5k7H9vdpR7TK'}));
