import {spawnSync} from 'node:child_process';
const checks = [
  ['ffmpeg',['-version']], ['ffprobe',['-version']], ['blender',['--version']],
  ['rhubarb',['--version']], ['piper',['--help']], ['npm',['--version']],
];
let missing=0;
for (const [bin,args] of checks) {
  const r=spawnSync(bin,args,{encoding:'utf8',stdio:'pipe'});
  const ok=!r.error && r.status===0;
  console.log(`${ok?'OK':'PENDIENTE'} ${bin}`);
  if(!ok) missing++;
}
console.log(`\nHerramientas disponibles: ${checks.length-missing}/${checks.length}`);
if(missing) process.exitCode=1;
