'use strict'
// Times use the same replay frame clock for movement, pickups and item entries.
function analyze(players){
 const sky=p=>p[5]===1&&p[2]>30000
 const jumps=players.map(t=>t.path.find(sky)?.[3]).filter(Number.isFinite)
 const begin=jumps.length?Math.min(...jumps):0
 const output=[]
 for(const t of players){
 const dive=t.path.find(sky)
 const start=dive?.[3]??begin
 const ground=t.path.find(p=>p[3]>=start&&p[4]===1&&p[2]<25000)
 const first=ground??t.path.find(p=>p[3]>=start&&p[2]<15000)
 if(!first)continue
 const path=[]
 let distance=0,prev
 for(const p of t.path){
 if(p[3]<first[3])continue
 const dt=prev?p[3]-prev[3]:0
 const d=prev?Math.hypot(p[0]-prev[0],p[1]-prev[1]):0
 const gap=dt>4||d>Math.max(3000,dt*9000)
 if(!gap)distance+=d
 prev=p
 const last=path.at(-1)
 if(last&&!gap&&p[3]-last[2]<0.65&&Math.hypot(p[0]-last[0],p[1]-last[1])<170)continue
 path.push([p[0],p[1],p[3],gap?1:0])
 }
 if(!path.length)continue
 function at(time){
 let lo=0,hi=path.length
 while(lo<hi){const mid=(lo+hi)>>1;if(path[mid][2]<time)lo=mid+1;else hi=mid}
 if(lo&&(!path[lo]||time-path[lo-1][2]<path[lo][2]-time))lo--
 return Math.abs(time-path[lo][2])<=2?lo:-1
 }
 const events=[]
 let loot=0
 for(const e of t.events){
 if(e.time<start||/^(Wood|Stone|Metal)ItemData$/i.test(e.label))continue
 loot++
 const index=at(e.time)
 if(index>=0)events.push({index,label:e.label,type:0,time:e.time})
 }
 const metal=t.inventory.filter(e=>e.time>=start&&e.id==='MetalItemData'&&Number.isInteger(e.count)&&e.count>=0&&e.count<=500)
 // Compare to the last known stack at the start of the trailing minute.
 // First snapshot is a baseline. Imported files lack object hits. Require repeated small gains away from pickups.
 let peak=null,gains=[]
 for(let i=1;i<metal.length;i++){
 const end=metal[i],before=metal[i-1],gain=end.count-before.count
 if(gain<=0)continue
 let j=i-1
 while(j>0&&metal[j].time>end.time-60)j--
 const base=metal[j],net=end.count-base.count
 if(peak===null||net>peak)peak=Math.max(0,net)
 const point={time:end.time,index:at(end.time),gain,from:before.count,to:end.count}
 gains.push(point)
 }
 const eligible=gains.filter(g=>g.index>=0&&g.gain<=15&&!t.events.some(e=>e.label==='MetalItemData'&&e.time>=g.time-1.5&&e.time<=g.time+.25))
 for(const g of eligible){
 if(eligible.filter(h=>Math.abs(g.time-h.time)<=10).length>=3)events.push({...g,type:1,label:'Possible farming'+' · '+g.from+' → '+g.to+' metal'})
 }
 output.push({name:t.name,owner:t.owner,landed:!!(dive&&ground),path,distance:Math.round(distance/100),loot,events:events.sort((a,b)=>a.index-b.index),peak,stack:metal.length?Math.max(...metal.map(m=>m.count)):null})
 }
 return output.sort((a,b)=>Number(b.owner)-Number(a.owner)||b.loot-a.loot||b.path.length-a.path.length)
}
module.exports=analyze
