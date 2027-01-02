// the real dgu-mail code on a made-up database + a made-up locked /starter-kit. node live-srv.mjs <live folder> <server file> <port> ; the secret in this test is 'test-kit-secret'
import {DatabaseSync} from 'node:sqlite'; import fs from 'fs'; import http from 'http'; import os from 'os'; import path from 'path'; import {createHash} from 'crypto';
const [,,DIR,SRC,PORT]=process.argv,O='http://127.0.0.1:'+PORT,tmp=path.join(os.tmpdir(),'kit-m-'+PORT+'.mjs');
fs.writeFileSync(tmp,fs.readFileSync(SRC,'utf8').replace(/import .*cloudflare:workers';/,'class WorkerEntrypoint{constructor(c,e){this.env=e}}'));
const X=await import(tmp),db=new DatabaseSync(':memory:');
const run=(q,a)=>{const n=[...q.matchAll(/\?(\d+)/g)];const s=db.prepare(q);if(!n.length)return[s,a];const o={};n.forEach(m=>o['?'+m[1]]=a[m[1]-1]);return[s,[o]]};
const P=(q,a=[])=>({bind:(...b)=>P(q,b),all:async()=>{const[s,b]=run(q,a);return{results:s.all(...b)}},first:async()=>{const[s,b]=run(q,a);return s.get(...b)??null},run:async()=>{const[s,b]=run(q,a);return s.run(...b)}});
db.exec(`CREATE TABLE scores (day TEXT, board TEXT, nkey TEXT, name TEXT, dev TEXT, score INTEGER, ts INTEGER, takes INTEGER DEFAULT 1, loc TEXT, PRIMARY KEY(day,board,nkey)); CREATE TABLE profiles (email TEXT PRIMARY KEY, data TEXT, updated TEXT)`);
const env={DB:{prepare:q=>P(q),batch:async l=>{for(const x of l)await x.run()}},RESEND_KEY:'k',LIVE:'yes',KIT_HASH:createHash('sha256').update('test-kit-secret').digest('hex')},mails=[],log=[];
globalThis.fetch=async(u,o)=>{mails.push(JSON.parse(o.body));return new Response('{}')};
const B='https://raw.githubusercontent.com/jamesrobbins43/dojo-audio/claude/starter-kit/diamonds/starter-kit/live/',HEAD=fs.readFileSync(new URL('../live/page-header-code.html',import.meta.url),'utf8').replace(B,'/L/').replace('PUT THE SECRET TEXT HERE','test-kit-secret').replace("DGU_KIT_PDF=''","DGU_KIT_PDF='https://www.dontgiveup.pro/s/kit-test.pdf'");
const KEEP=fs.readFileSync(new URL('../live/keep-link.html',import.meta.url),'utf8');
const fix=t=>t.replaceAll('https://dgu-mail.corban-robbe.workers.dev',O+'/M').replaceAll('https://dgu-board.corban-robbe.workers.dev',O);
http.createServer(async(q,r)=>{const u=new URL(q.url,O),p=u.pathname,ck=Object.fromEntries((q.headers.cookie||'').split('; ').filter(Boolean).map(c=>c.split('='))),out=(s,b,t='application/json')=>{r.writeHead(s,{'content-type':t+';charset=utf-8','access-control-allow-origin':'*','access-control-allow-headers':'*'});r.end(typeof b==='string'?b:JSON.stringify(b))};
 let body='';for await(const c of q)body+=c;try{
 if(q.method==='OPTIONS')return out(200,'');
 if(p==='/code')return out(200,{code:(mails.filter(m=>[].concat(m.to)[0]===u.searchParams.get('e')&&/^\d{6}/.test(m.subject)).at(-1)||{subject:''}).subject.slice(0,6),n:mails.length});
 if(p==='/log')return out(200,log.splice(0));
 if(p==='/sql')return out(200,(()=>{const s=db.prepare(body);return /^select/i.test(body)?s.all():s.run()})());
 if(p.startsWith('/M/')){log.push(q.method+' '+p.slice(2)+' '+Object.keys(body?JSON.parse(body):{}));const x=await X.default.fetch(new Request('https://dgu-mail.corban-robbe.workers.dev'+p.slice(2)+u.search,{method:q.method,headers:{...(q.headers.authorization?{Authorization:q.headers.authorization}:{}),'CF-Connecting-IP':String(Math.random())},body:q.method==='POST'?body:undefined}),env);return out(x.status,await x.text())}
 if(p==='/profile'){if(q.method==='POST'){const b=JSON.parse(body);db.prepare('INSERT INTO profiles (email,data) VALUES (?1,?2) ON CONFLICT(email) DO UPDATE SET data=?2').run({'?1':b.email,'?2':JSON.stringify(b.data)});return out(200,{ok:1})}const d=db.prepare('SELECT data FROM profiles WHERE email=?').get(u.searchParams.get('email'));return d?out(200,{ok:1,data:JSON.parse(d.data)}):out(404,{})}
 if(p.startsWith('/L/'))return out(200,fix(fs.readFileSync(path.join(DIR,p.slice(3)),'utf8')),'text/plain');
 if(p==='/api/site-users/account/profile')return ck.site?out(200,{email:decodeURIComponent(ck.site)}):out(401,{});
 if(p==='/account/frame')return out(200,'<script id="bootstrap-data">{}</script>','text/html');
 if(p==='/starter-kit'&&ck.locked)return out(401,`<!doctype html><html><body><div id="sqs-paywall-page-root"><button>Log In</button></div>${KEEP}</body></html>`,'text/html');
 if(p==='/starter-kit')return out(200,`<!doctype html><html><head><meta name=viewport content="width=device-width">${HEAD}</head><body style="margin:0"><header style="height:70px;background:#222;color:#fff">SITE HEADER</header>${KEEP}</body></html>`,'text/html');
 out(200,'<h1>'+p+'</h1>','text/html')}catch(e){console.log(p,e.stack);out(500,{error:String(e)})}}).listen(+PORT,()=>console.log('up'));
