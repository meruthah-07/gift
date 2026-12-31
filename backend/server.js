const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const FRONT=path.join(__dirname,'../frontend'),DB=path.join(__dirname,'wishes.json');
const FILES={'/':['index.html','text/html'],'/app.js':['app.js','text/javascript'],'/style.css':['style.css','text/css']};
let wishes=[];try{wishes=JSON.parse(fs.readFileSync(DB))}catch{}
const json=(res,code,data)=>{res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify(data))};
http.createServer((req,res)=>{
  const url=new URL(req.url,'http://x');
  if(url.pathname==='/api/wishes'&&req.method==='POST'){
    let body='';
    req.on('data',d=>{body+=d;if(body.length>2000)req.destroy()});
    req.on('end',()=>{
      try{
        const text=String(JSON.parse(body).text||'').trim().slice(0,80);
        if(!text)return json(res,400,{error:'Empty wish'});
        const wish={id:crypto.randomBytes(5).toString('hex'),text};
        wishes=[...wishes,wish].slice(-500);
        fs.writeFile(DB,JSON.stringify(wishes),()=>{});
        json(res,201,wish);
      }catch{json(res,400,{error:'Bad request'})}
    });return;
  }
  if(url.pathname.startsWith('/api/wishes/')){
    const w=wishes.find(w=>w.id===url.pathname.split('/')[3]);
    return w?json(res,200,w):json(res,404,{error:'Not found'});
  }
  const f=FILES[url.pathname];
  if(!f){res.writeHead(404);return res.end('Not found')}
  res.writeHead(200,{'Content-Type':f[1]+'; charset=utf-8'});
  fs.createReadStream(path.join(FRONT,f[0])).pipe(res);
}).listen(process.env.PORT||3000,()=>console.log('Open http://localhost:'+(process.env.PORT||3000)));
