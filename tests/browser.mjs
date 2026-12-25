import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,join,sep} from 'node:path';
const root=resolve('.'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
const server=createServer(async(req,res)=>{try{let p=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(root+sep)&&p!==root){res.writeHead(403);return res.end()}if(!extname(p))p=join(p,'index.html');const data=await readFile(p);res.writeHead(200,{'content-type':types[extname(p)]||'application/octet-stream'});res.end(data)}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port;
const dirs=Object.keys(JSON.parse(await readFile('package.json')) .exports).map(x=>x.slice(2));
let b;try{b=await chromium.launch({headless:true});for(let width of [930,390,320])for(let reducedMotion of ['no-preference','reduce']){
 const p=await b.newPage({viewport:{width,height:900},reducedMotion}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(url,{waitUntil:'networkidle'});
 assert.equal(await p.evaluate(()=>[...document.querySelectorAll('.control>nimbus-wind-vane,.control>nimbus-temperature-threshold,.control>nimbus-rain-gauge')].filter(x=>x.shadowRoot).length),3);
 let v=p.locator('nimbus-wind-vane'),slider=v.getByRole('slider');await slider.press('End');assert.equal(await v.evaluate(e=>e.value),359);await slider.press('Home');assert.equal(await v.evaluate(e=>e.value),0);
 let bounds=await v.locator('.dial').boundingBox();await p.mouse.click(bounds.x+bounds.width*.9,bounds.y+bounds.height*.5);assert.ok(Math.abs(await v.evaluate(e=>e.value)-90)<=1);await p.mouse.click(bounds.x+bounds.width*.1,bounds.y+bounds.height*.5);assert.ok(Math.abs(await v.evaluate(e=>e.value)-270)<=1);
 let t=p.locator('nimbus-temperature-threshold');await t.getByRole('slider').press('End');await t.getByRole('spinbutton').fill('10');await t.getByRole('spinbutton').press('Tab');assert.deepEqual(await t.evaluate(e=>e.value),{threshold:40,sample:10});assert.equal(await t.locator('.delta').innerText(),'30 °C below reference');
 let r=p.locator('nimbus-rain-gauge');await r.getByRole('button',{name:'+0.1 mm',exact:true}).click();await r.getByRole('button',{name:'+5 mm',exact:true}).click();assert.equal(await r.evaluate(e=>e.value),5.1);await r.getByRole('button',{name:'Undo',exact:true}).click();assert.equal(await r.evaluate(e=>e.value),.1);await r.getByRole('button',{name:'Empty gauge'}).click();assert.equal(await r.evaluate(e=>e.value),0);
 assert.deepEqual(errors,[]);
 for(const d of dirs){await p.goto(url+'/'+d+'/',{waitUntil:'networkidle'});const c=p.locator('nimbus-'+d);assert.ok(await c.evaluate(e=>e.shadowRoot.querySelectorAll('img').length>0));assert.deepEqual(await c.evaluate(e=>[...e.shadowRoot.querySelectorAll('img')].filter(x=>!x.complete||!x.naturalWidth).map(x=>x.src)),[]);let data=await p.locator('form').evaluate(f=>new FormData(f).get(f.querySelector('[name]').getAttribute('name')));assert.notEqual(data,null);await p.getByRole('button',{name:'Reset instrument'}).click();assert.equal(await p.locator('form').evaluate(f=>new FormData(f).get(f.querySelector('[name]').getAttribute('name'))),data);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))}
 assert.deepEqual(errors,[]);console.log(width,reducedMotion,'gallery, keyboard/pointer, forms and all '+dirs.length+' standalone routes passed');await p.close()
 }}finally{if(b)await b.close();await new Promise(r=>server.close(r))}
