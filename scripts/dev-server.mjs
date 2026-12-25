import fs from 'node:fs';
import http from 'node:http';
import {testDb} from './test-db.mjs';
const worker=(await import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync('dist/server/index.js')).toString('base64'))).default;
const DB=testDb();
const host='127.0.0.1';const portIndex=process.argv.indexOf('--port');const port=Number(portIndex>=0?process.argv[portIndex+1]:process.env.PORT)||4173;
const server=http.createServer(async (incoming,res)=>{try{const chunks=[];for await(const chunk of incoming)chunks.push(chunk);const headers=new Headers();for(const [k,v] of Object.entries(incoming.headers))if(v)headers.set(k,Array.isArray(v)?v.join(','):v);headers.set('oai-authenticated-user-id','synthetic-test-owner');const base='http://'+incoming.headers.host;const request=new Request(base+incoming.url,{method:incoming.method,headers,body:incoming.method==='GET'||incoming.method==='HEAD'?undefined:Buffer.concat(chunks)});const r=await worker.fetch(request,{DB});res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()));}catch(e){res.writeHead(500);res.end('Preview error');}});server.listen(port,host,()=>console.log('MenuMint synthetic preview only on '+host+':'+port));
