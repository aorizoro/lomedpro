// node pack.mjs <course folder>: checks, builds, and makes <id>.zip with the course files only
// node pack.mjs <course folder> --draft: everything as it is now, private/ included, to continue in another chat
import fs from 'node:fs';import path from 'node:path';import{execFileSync}from'node:child_process';
const dir=path.resolve(process.argv[2]),here=import.meta.dirname,run=s=>execFileSync('node',[here+'/'+s,dir],{stdio:'inherit'});
const draft=process.argv.includes('--draft'),h=dir+'/HANDOFF.md';if(!draft&&(!fs.existsSync(h)||fs.readFileSync(h,'utf8').split('\n').filter(l=>/:\s*$/.test(l)).length)){console.error('HANDOFF.md is missing, or has lines that were not filled in');process.exit(1)}
if(!draft){run('guard.mjs');run('build.mjs')}
const id=path.basename(dir),keep=fs.readdirSync(dir).filter(f=>/\.(js|css|json|md)$/.test(f)&&!['blind.md','package.json','package-lock.json'].includes(f)).concat(draft&&fs.existsSync(dir+'/private')?fs.readdirSync(dir+'/private').map(f=>'private/'+f):[]),z=path.resolve(id+(draft?'-draft':'')+'.zip');fs.rmSync(z,{force:true});
execFileSync('python3',['-c','import sys,zipfile,os\nz=zipfile.ZipFile(sys.argv[1],"w",zipfile.ZIP_DEFLATED)\nfor f in sys.argv[4:]: z.write(os.path.join(sys.argv[2],f),sys.argv[3]+"/"+f)\nz.close()',z,dir,id,...keep]);console.log(z,(fs.statSync(z).size/1024|0)+' KB,',keep.length,'files');
