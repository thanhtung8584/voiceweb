import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';
import {readFile,writeFile,readdir} from 'node:fs/promises';
import {patchSpeaker} from './speaker-patch.mjs';
const entry=fileURLToPath(import.meta.resolve('@mintplex-labs/piper-tts-web'));
let count=0;
async function scan(dir){for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory()){if(e.name!=='node_modules')await scan(p);continue;}if(!/\.(?:mjs|js|cjs)$/.test(e.name))continue;const s=await readFile(p,'utf8');if(!s.includes('sid')||!s.includes('int64'))continue;const result=patchSpeaker(s);if(result.count){await writeFile(p,result.source);count+=result.count;console.log('Speaker input patched:',p,result.count);}}}
await scan(dirname(entry));if(!count)throw Error('Không tìm thấy đầu vào sid trong engine Piper đã cài; cần kiểm tra mã nguồn package.');
