const {workerData,parentPort}=require('node:worker_threads')
async function decode(){
 const result=require('node:child_process').spawnSync('dotnet',['decoder/FortniteReplayReader.dll'],{
 input:workerData,windowsHide:true,timeout:95000,maxBuffer:64*1024*1024
 })
 if(result.status===0){
 const list=JSON.parse(result.stdout.toString())
 if(list.length)return require('./analyze.cjs')(list)
 }
 throw Error('Unsupported replay format')
}
if(parentPort)decode().then(players=>parentPort.postMessage(players))

