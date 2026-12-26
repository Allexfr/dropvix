using Unreal.Core.Attributes;
using Unreal.Core.Contracts;
using Unreal.Core.Models;
using Unreal.Core.Models.Enums;
namespace FortniteReplayReader.Models.NetFieldExports;
[NetFieldExportClassNetCache("FortRootItemizationInventory_ClassNetCache")]
public class RootCache {
 [NetFieldExportRPC("ItemEntryData","/Script/ItemizationCoreRuntime.Inventory")]
 public Entry Data {get;set;}
}
[NetFieldExportClassNetCache("Inventory_ClassNetCache")]
public class EntryCache {
 [NetFieldExportRPC("ItemEntryData","/Script/ItemizationCoreRuntime.Inventory")]
 public Entry Data {get;set;}
}
[NetFieldExportGroup("/Script/FortniteGame.FortRootItemizationInventory")]
public class RootInv:INetFieldExportGroup {
 [NetFieldExport("ReplayPawn", RepLayoutCmdType.PropertyObject)]
 public uint? Pawn {get;set;}
}
[NetFieldExportGroup("/Script/ItemizationCoreRuntime.InventoryReplicator")]
public class Replicator:INetFieldExportGroup {}
[NetFieldExportGroup("/Script/ItemizationCoreRuntime.Inventory")]
public class Entry:INetFieldExportGroup {
 [NetFieldExport("ItemDefinition",RepLayoutCmdType.Property)]

 public ItemDefinition Item {get;set;}
 public int? Quantity {get;set;}
}



