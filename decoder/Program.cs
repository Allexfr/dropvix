using FortniteReplayReader;
using FortniteReplayReader.Models;
using Unreal.Core.Models.Enums;
using FortniteReplayReader.Models.NetFieldExports;
using Unreal.Core.Models;
using Unreal.Core.Contracts;
using System.Text.Json;
using var input=new MemoryStream();
Console.OpenStandardInput().CopyTo(input);
input.Position=0;
var reader=new Collector();
var replay=reader.ReadReplay(input);
var result=replay.PlayerData.Where(p=>p.Locations.Count>=2).Select((p,i)=>{
 var path=p.Locations.Select(m=>{
 var v=m.ReplicatedMovement!.Value.Location;
 return new[]{Math.Round(v.X),Math.Round(v.Y),Math.Round(v.Z),Math.Round(m.Seconds,2),m.MoveMode??-1,m.bIsSkydiving==true?1:m.bIsSkydiving==false?0:-1,m.bIsParachuteOpen==true?1:m.bIsParachuteOpen==false?0:-1};
 }).ToArray();
 return new {name=string.IsNullOrWhiteSpace(p.PlayerName)?$"Player {i+1}":p.PlayerName,path,events=reader.Events.GetValueOrDefault(p)??new(),inventory=reader.Inv.GetValueOrDefault(p)??new(),owner=p.IsReplayOwner};
});
Console.Write(JsonSerializer.Serialize(result));
class Collector():ReplayReader(null,ParseMode.Full){
 public Dictionary<PlayerData,List<object>> Events=new(),Inv=new();
 readonly Dictionary<uint,string> items=new();
 readonly Dictionary<uint,uint> pawns=new();
 protected override void OnItemBytes(INetFieldExportGroup e,byte[] b){
 if(e is Entry item){
 // Itemization quantity payload, two observed tag widths in 44.10.
 int offset=b.Length>=14 && b[1]==2 && b[2]==54 ? b[3] switch {162=>6,146=>5,_=>0}:0;
 ulong value=offset>0?BitConverter.ToUInt64(b,offset)>>1:ulong.MaxValue;
 item.Quantity=value<=100000?(int)value:null;
 }
 }
 protected override void OnNetDeltaRead(uint ch,NetDeltaUpdate u){
 base.OnNetDeltaRead(ch,u);
 if(!pawns.TryGetValue(ch,out var guid)||!Builder.TryGetPlayerDataFromActor(guid,out var p))return;
 if(u.Export is Entry item && item.Item?.Name is string id){
 
 if(!Inv.ContainsKey(p))Inv[p]=new();
 Inv[p].Add(new {time=Math.Round(CurrentTimeSeconds,2),id,count=item.Quantity,slot=u.ElementIndex});
 }
 }
 protected override void OnChannelClosed(uint ch,NetworkGUID? actor){
 items.Remove(ch);pawns.Remove(ch);
 base.OnChannelClosed(ch,actor);
 }
 protected override void OnExportRead(uint ch,INetFieldExportGroup? e){
 Builder.Seconds=CurrentTimeSeconds;
 base.OnExportRead(ch,e);
 if(e is RootInv root && root.Pawn is uint guid0)pawns[ch]=guid0;
 if(e is not FortPickup f)return;
 if(f.ItemDefinition?.Name is string id)items[ch]=id;
 if(f.bPickedUp!=true || !items.Remove(ch,out var label))return;
 if((f.PickupTarget??f.ItemOwner) is not uint guid || !Builder.TryGetPlayerDataFromActor(guid,out var p))return;
 if(!Events.ContainsKey(p))Events[p]=new();
 Events[p].Add(new {time=Math.Round(CurrentTimeSeconds,2),label});
 }
}


