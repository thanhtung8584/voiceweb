import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readdir,readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {dirname,join} from 'node:path';
const piperEntry=fileURLToPath(import.meta.resolve('@mintplex-labs/piper-tts-web'));
const piperRequire=createRequire(piperEntry);
const ortDir=dirname(piperRequire.resolve('onnxruntime-web'));
const files=(await readdir(ortDir)).filter(n=>/^ort.*\.(wasm|mjs|js)$/.test(n));
if(!files.some(n=>n.endsWith('.wasm'))||!files.includes('ort-wasm-simd-threaded.mjs')) throw Error('ONNX runtime assets missing in '+ortDir+'; inspect installed runtime version');
await mkdir('dist/ort',{recursive:true});
for(const f of files) await copyFile(join(ortDir,f),join('dist/ort',f));
let count=0;
async function patch(dir){for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory()){if(e.name!=='ort')await patch(p);continue;}if(!/\.m?js$/.test(e.name))continue;let s=await readFile(p,'utf8');s=s.replace(/(["'`])https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/onnxruntime-web\/[^/"'`]+\/([^"'`]*)\1/g,(_,q,suffix)=>{count++;return `(new URL(${JSON.stringify('../ort/'+suffix)},self.location.href).href)`;});await writeFile(p,s);}}
await patch('dist/assets');
if(!count)throw Error('Expected Piper CDN runtime URL not found; inspect bundle before deployment');
console.log(`Localized ${count} runtime URLs; copied ${files.length} runtime assets`);
let speakerPatches=0;
async function patchSpeaker(dir){for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory()){await patchSpeaker(p);continue;}if(!/\.m?js$/.test(e.name))continue;let s=await readFile(p,'utf8');s=s.replace(/(\bsid\s*:\s*new\s+[\w$.]+\s*\(\s*["']int64["']\s*,\s*\[)0(\s*\])/g,(_,a,b)=>{speakerPatches++;return a+'(self.__lttSpeakerId??0)'+b;});await writeFile(p,s);}}
await patchSpeaker('dist/assets');
if(!speakerPatches)throw Error('Không tìm thấy tensor sid của Piper; không phát hành bản đa giọng khi chưa xác minh bundle.');
console.log(`Patched ${speakerPatches} speaker tensor(s)`);
