import http from 'http'; import fs from 'fs'; import path from 'path';
import puppeteer from 'puppeteer-core';
const root=process.cwd(); const out=path.join(root,'qa-out'); fs.mkdirSync(out,{recursive:true});
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.json':'application/json'};
const server=http.createServer((req,res)=>{
  let u=decodeURIComponent(new URL(req.url,'http://x').pathname);
  let file;
  if(u.startsWith('/ips/')) file=path.join(root,'ips-site',u.slice(5)||'index.html');
  else file=path.join(root,u==='/'?'index.html':u.slice(1));
  if(!file.startsWith(root)||!fs.existsSync(file)||fs.statSync(file).isDirectory()){res.writeHead(404);return res.end('nf');}
  res.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream'}); fs.createReadStream(file).pipe(res);
});
await new Promise(r=>server.listen(0,r)); const port=server.address().port;
const exe=process.env.CHROME_BIN||'/usr/bin/google-chrome';
const browser=await puppeteer.launch({executablePath:exe,headless:'new',args:['--no-sandbox','--disable-gpu']});
const report={chrome:await browser.version(),pages:[],errors:[]};
const pages=[['group','/'],['smartcloud','/smartcloud.html'],['turbotechnik','/turbotechnik.html'],['ips','/ips/index.html']];
async function setup(page){
  page.on('console',m=>{if(m.type()==='error')report.errors.push(m.text().slice(0,300));});
  page.on('pageerror',e=>report.errors.push('pageerror:'+String(e).slice(0,300)));
  await page.setRequestInterception(true);
  page.on('request',req=>{
    const u=req.url();
    const m=u.match(/turbotechnikmt\.com\/((?:group-return|polish|i18n)\.js|site-polish\.css)/);
    if(m) return req.continue({url:`http://127.0.0.1:${port}/${m[1]}`});
    if(u.startsWith('http://127.0.0.1')) return req.continue();
    return req.abort();
  });
}
for(const [name,url] of pages){
  for(const w of [375,390,430,1280]){
    const page=await browser.newPage(); await setup(page);
    await page.setViewport({width:w,height:900,isMobile:w<600,hasTouch:w<600});
    await page.goto(`http://127.0.0.1:${port}${url}`,{waitUntil:'networkidle2',timeout:60000}).catch(e=>report.errors.push(name+w+':'+e.message));
    await new Promise(r=>setTimeout(r,1200));
    const closed=await page.evaluate(()=>{const t=document.querySelector('.lang-toggle'),g=document.querySelector('.group-return');
      return {toggle:!!t,toggleText:t?.textContent.trim(),group:!!g,overflow:document.documentElement.scrollWidth-innerWidth};});
    await page.screenshot({path:`${out}/${name}-${w}-closed.png`});
    await page.click('.lang-toggle'); await new Promise(r=>setTimeout(r,400));
    const open=await page.evaluate(()=>{
      const menu=document.querySelector('.lang-dropdown'),r=menu.getBoundingClientRect();
      const hits=[...menu.querySelectorAll('button')].map(b=>{const br=b.getBoundingClientRect();
        const el=document.elementFromPoint(br.left+br.width/2,br.top+br.height/2);
        return {code:b.dataset.langChoice,h:br.height,hit:el===b||b.contains(el)};});
      return {parent:menu.parentElement.tagName,hidden:menu.hidden,bounds:{l:r.left,t:r.top,r:r.right,b:r.bottom},inViewport:r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight,hits};
    });
    await page.screenshot({path:`${out}/${name}-${w}-open.png`});
    report.pages.push({name,w,closed,open});
    await page.close();
  }
}
// SmartCloud 375 EN/AR scroll + language cycle + token proof
{
  const page=await browser.newPage(); await setup(page);
  await page.setViewport({width:375,height:800,isMobile:true,hasTouch:true});
  await page.goto(`http://127.0.0.1:${port}/smartcloud.html`,{waitUntil:'networkidle2'}).catch(()=>{});
  await new Promise(r=>setTimeout(r,1000));
  const cycle=[];
  for(const code of ['ar','ru','zh','en']){
    await page.click('.lang-toggle'); await new Promise(r=>setTimeout(r,300));
    if(code==='ar'){ await page.evaluate(()=>{document.querySelector('.sc-nav').scrollLeft=300;window.scrollTo(0,600);});
      await new Promise(r=>setTimeout(r,300));
      report.scScroll=await page.evaluate(()=>{const m=document.querySelector('.lang-dropdown'),r=m.getBoundingClientRect();
        return {parent:m.parentElement.tagName,bounds:{l:r.left,t:r.top,r:r.right,b:r.bottom},inViewport:r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight,scrollY};});
      await page.screenshot({path:`${out}/smartcloud-375-scroll-open.png`});
    }
    await page.click(`[data-lang-choice="${code}"]`); await new Promise(r=>setTimeout(r,500));
    cycle.push(await page.evaluate(()=>({lang:document.documentElement.lang,dir:document.documentElement.dir,
      toggle:document.querySelector('.lang-toggle').textContent.trim(),group:document.querySelector('.group-return-label')?.textContent})));
  }
  report.cycle=cycle;
  report.dots=await page.evaluate(()=>{
    const read=()=>[...document.querySelectorAll('.pin-dot')].map(d=>getComputedStyle(d).fill);
    const before=read();
    document.documentElement.style.setProperty('--pin-ips','#ff0000');
    document.documentElement.style.setProperty('--pin-smartcloud','#00ff00');
    document.documentElement.style.setProperty('--pin-turbotechnik','#0000ff');
    const during=read();
    document.documentElement.style.removeProperty('--pin-ips');
    document.documentElement.style.removeProperty('--pin-smartcloud');
    document.documentElement.style.removeProperty('--pin-turbotechnik');
    return {before,during,after:read()};
  });
  await page.close();
}
{
  const page=await browser.newPage(); await setup(page);
  await page.setViewport({width:1280,height:900});
  await page.goto(`http://127.0.0.1:${port}/`,{waitUntil:'networkidle2'}).catch(()=>{});
  await new Promise(r=>setTimeout(r,1000));
  report.pinSurface=await page.evaluate(()=>{
    const read=()=>({
      tokens:['--pin-ips','--pin-ips-pin','--pin-ips-gradient','--pin-smartcloud','--pin-smartcloud-pin','--pin-turbotechnik']
        .map(v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim()),
      pinStops:[...document.querySelectorAll('.pinwrap .pin-stop-1')].map(s=>getComputedStyle(s).stopColor),
      ipsGradientStops:[...document.querySelectorAll('#ipsPinGradient stop')].map(s=>getComputedStyle(s).stopColor),
      pinSurfaceFill:[...document.querySelectorAll('.pinwrap .pin-surface')].map(s=>getComputedStyle(s).fill),
    });
    const before=read();
    document.documentElement.style.setProperty('--pin-ips','#ff0000');
    document.documentElement.style.setProperty('--pin-smartcloud','#00ff00');
    document.documentElement.style.setProperty('--pin-turbotechnik','#0000ff');
    const during=read();
    document.documentElement.style.removeProperty('--pin-ips');
    document.documentElement.style.removeProperty('--pin-smartcloud');
    document.documentElement.style.removeProperty('--pin-turbotechnik');
    return {before,during,after:read()};
  });
  await page.close();
}
fs.writeFileSync(`${out}/report.json`,JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
await browser.close(); server.close();
const bad=report.pages.filter(p=>!p.closed.toggle||p.open.parent!=='BODY'||!p.open.inViewport||p.open.hits.some(h=>!h.hit||h.h<44));
if(bad.length){console.error('FAIL pages',JSON.stringify(bad));process.exit(1);}
