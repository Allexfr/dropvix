const http=require('node:http'),fs=require('node:fs'),{Worker}=require('node:worker_threads')
process.chdir(__dirname)
const host='127.0.0.1:4173'
let busy=false
http.createServer(async(req,res)=>{
 const send=(code,msg)=>{res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify(msg))}
 if(req.headers.host!==host)return send(403,'Local access only')
 const file=req.url==='/'?'index.html':req.url.slice(1)
 if(/^plans\/[0-9]{1,2}\.js$/.test(file)||/^tiles\/[12]-[0-4]-[0-4]\.webp$/.test(file)||/^routes\/[A-Z]{2,5}[1-3]-[0-9]{1,2}\.js$/.test(file)||['study-data.js','rotations-data.js','results-data.js','plan-index.js','heatmaps.js','spots.js','archive.js','index.html','app.js','style.css','config.js','island.png'].includes(file)){
 if(!fs.existsSync(file))return send(404,'Route unavailable')
 res.setHeader('Content-Type',({'js':'text/javascript',css:'text/css',html:'text/html',png:'image/png',webp:'image/webp'})[file.split('.')[1]])
 return fs.createReadStream(file).pipe(res)}
 if(req.url!='/parse'||req.method!='POST'||req.headers.origin!=='http://'+host)return send(404,'Unknown request')
 if(busy)return send(429,'Another replay is loading.')
 busy=true
 try{
 let chunks=[],size=0
 for await(const part of req){if((size+=part.length)>256*1024*1024)return send(413,'Replay exceeds 256 MB.');chunks.push(part)}
 const data=Buffer.concat(chunks)
 if(size<32||data.readUInt32LE()!==0x1ca2e27f)return send(400,'Invalid replay header.')
 const worker=new Worker('./reader.js',{workerData:data,transferList:[data.buffer],resourceLimits:{maxOldGenerationSizeMb:1024}})
 const timer=setTimeout(()=>worker.terminate(),120000)
 try{const players=await new Promise((resolve,reject)=>{worker.once('message',resolve);worker.once('error',reject);worker.once('exit',reject)})
 if(!players.length)throw Error()
 send(200,players)}finally{clearTimeout(timer);await worker.terminate()}
 }catch{send(422,'Unable to decode player tracks. This build may be unsupported or the replay incomplete.')}finally{busy=false}
}).listen(4173,'127.0.0.1',()=>{console.log('http://'+host);if(process.argv.includes('--open'))require('node:child_process').execFile('explorer.exe',['http://'+host])})


