# Dropvix

Launch Start.cmd on Windows and keep its window open. The site runs at http://127.0.0.1:4173. Change brand in config.js to rename it. The archived map, calculator and leaderboard also work from index.html. Importing another file requires the local server, Node.js and .NET 11 with ASP.NET Core 11.

## Finals archive

The Tournaments tab covers both December 2026 Round 2 Trios Cash Cups for EU, NAE, NAW, BR, ASIA, ME and OCE, plus the first three December Round 2 Performance Evaluations for EU and NAE. The NA West Cash Cups are grouped under December 13 and 20 by local event date even where UTC displays the next day.

Open a player or team from a leaderboard to see its routes. Use the game and player selectors to switch recordings. If a display name has changed or a player is missing, check the selected replay name. The matched team is based on the replay team index and name matches within that specific leaderboard. The game count reflects matches played. The player names in a replay may differ from those in the standings.

Each table links to the Epic Games standings and Fortnite Tracker event. The link below each route opens the corresponding Tracker match. Raw server files are in Server Replays, organized by event and game number. The website loads processed routes locally. The raw files are not served to browsers.

## Drop spot stats

Open Finals Analysis for 14 named POIs in purple and 24 estimated splits in turquoise. Select a ranking, narrow it to POIs or splits, and click a marker or row. Prize and Evaluation win links open the relevant player and game.

The first walking position after a high-altitude dive goes to the nearest named label within 200 m. Other confirmed landings can belong to the nearest qualifying cluster within 90 m. Split names are descriptive map labels. Candidate centers required 40 landings within 75 m, separated by 155 m from earlier centers. Within 90 m they needed 30 games, six finals sessions, ten different trios and a median of six or more pickup events within 100 m of touchdown in the first 90 seconds. Pickups are a proxy for local loot availability.

Popularity measures the fraction of 108 finals games with a landing. Distinct trios use sorted leaderboard names and can be affected by name changes. The analysis covers published teams. Any teammate landing counts the trio once per location per game, so wins and placements can appear at multiple spots. Missing or conflicting placements are skipped. Each metric shows its own sample size.

Cash Cup PPG uses the official session score when a trio visited the spot every game. For partial visits, only sessions whose replay placements and eliminations reproduce the published points and elimination totals are included. The scoring inferred from standings awards two points per elimination and 65, 54, 48, 44, 40, 36, 33, 30, 27, 24, 21, 18, 15, 12, 9, 6, 3 for first through seventeenth. Evaluations are excluded from PPG.

Estimated earnings divide Cash Cup team prizes equally among members and games. Evaluation winners receive $400 per member for each win. Each member's share is assigned only once. Unconfirmed and outlying drops remain unassigned. These are estimated allocations of published prize tiers.

## Route coverage

The green L marks the first recorded walking sample after a high-altitude dive. S means only the first observable position was available. Long gaps break the route. Pickup events use the nearest player movement sample within two seconds. Nearby events group when zoomed out. The archive retains pickup positions and simplifies travel segments.

Loot counts recorded non-material pickups, not stack quantities. Peak metal is the largest decoded metal stack. For archived games, cyan marks gains linked to strikes. Personal imports have no object records and use a fallback of at least three small increases of up to 15 within ten seconds, excluding nearby pickups. Missing values are shown as a dash.

The map fits world X east and Y south to 14 matching POI labels from https://gfortnite.azurewebsites.net/locationdropper on the supplied image. The calibration is approximate.

## Sources and implementation

Results are a December 2026 snapshot. Sources are linked per event and match in the interface. The server replay downloader is https://github.com/yuyutti/Fortnite_ServerReplay_Downloader. The archive uses a Fortnite 44.10 decoder based on https://github.com/Shiqan/FortniteReplayDecompressor at 6dab3257ed354752431da8efd6fde0622b9644f4. See decoder/LICENSE and integration.patch. The archive adds team, eliminations and placement fields and samples movement while retaining state transitions. The separate local upload decoder processes the supplied file in memory. It has a 256 MB limit.

The points calculator uses opening-round presets with a manually entered target. Its scoring is separate from the Round 2 event results.

## Loot and heatmaps

Finals Analysis has two views. Drop spots ranks the 14 named locations and 24 repeat landing clusters. Heatmaps aggregates all 108 archived finals games. Personal replay imports only affect the Map page.

Loot consistency is the fraction of eligible player landings where a recognizable rare-or-better firearm or crossbow and a shield item were picked up within 125 m during the first 120 seconds or before leaving, whichever came first. Tracks ending or breaking before that window closes are excluded. The quality map uses the same observations. It scores weapons at 30 points, rare or better at 60, shield items at 30 and medical items at 10. Each category counts once. This measures recorded pickups, not guaranteed spawns or final inventory.

Looting time measures landing to the last nearby non-ammo, non-material pickup before a sustained departure outside 125 m for at least 15 seconds. It uses completed departures within four minutes, skips broken observations and requires at least one timed pickup. A location may have a different denominator for each measure.

The heatmaps use replay coordinates in cells about 9.4 m wide. Each layer has a separate color range and smoothing radius. The five highlighted areas are separated by roughly 177 m or more. Numbers describe neighborhoods around peaks. They may overlap and should not be summed.

- Earnings weight recorded landing positions by the same player shares used in drop spot stats.
- Metal maps strike-linked metal at the contact point with repeat observations in at least three games in the cell or adjacent cells.
- Loot shows a distance-weighted mean of the opening scores with at least ten weighted observations. Sparse edges fade.
- Rotations count a player once per cell per match after the first minute outside 125 m from landing, with interpolation between consecutive samples. Gaps and jumps over 150 m are skipped.
- Surge estimates use player-versus-player damage cues between the first announced circle and the announcement of a circle of 50 m radius or less. The decoder matches attacker and target to opposing teams and requires an attacker movement sample within two seconds. The data cannot establish whether damage contributed to an official surge threshold.
- Endgame uses the recorded next centers of announced circles with radius 50 m or smaller, including final closure. Hotspot values count distinct games with at least one center nearby.

## Route planner

Open Map and choose Route planner, or use the link from a drop spot in Finals Analysis. All route suggestions use archived finals and represent best recorded candidates under these criteria. The planner retains a shortlist of diverse runs and high scorers. Select a player to inspect the replay.

- Full loot routes use the opening three minutes before sustained departure or a path gap. Require at least 30 seconds, five distinct pickups, a weapon and shields. Fast openings use ten seconds and three pickups. Loot points per minute count distinct item IDs. The comparison view also scores items collected while following a metal route.
- Fastest to 500 measures time since landing to the first recorded full inventory in the first six minutes. At least 350 metal must be linked to object strikes. Other sources may contribute and spending metal can raise cumulative yield beyond 500. Where no qualifying run exists, alternatives rank by traced metal per second.
- Efficiency ranks material gains inside each drop radius divided by player-seconds for complete two-minute observations. Loot rankings use total value divided by recorded looting minutes. Backup routes change starting points by at least 35 m and avoid high overlap with the primary pickup sequence. Where no independent alternative qualifies, use a neighboring area.
- Route success compares recorded starts within 32 m sharing an early path segment within 18 m. Fewer than three observations are suppressed. Exit choices balance distance from the finish with continued movement tracking 60 seconds after the last pickup. They do not predict the next storm circle.
- Trio planning ranks combinations of openings by loot efficiency, observed success and low pickup overlap, with starts at least 22 m apart. Small locations may require neighboring splits. Split plans combine three locations with weapons and shields and favor nearby finishes. These are proposed combinations, not guaranteed simultaneous spawns.

### Farming evidence

For each match the reader joins a nearby 50 or 100 damage cue on a likely map object to one material inventory change of 1–25 units. It requires contact within 6.5 m, a timing difference of -0.08 to 0.68 seconds and no recorded pickup of that material within the pickup exclusion window. Object IDs are local to one game. Object observations aggregate matched gains, including multiple players hitting the same actor. Partial observations, capacity limits and delayed inventory updates can understate yields. This is an estimate rather than an item catalog. The database groups objects by closest mapped location and exports original map pixel coordinates and per-game IDs to CSV.

The finals archive has 411,829 linked metal increases. The repeat-location filter retains 411,379 for the heatmap. Personal imports never enter the tournament totals.

## Tournament analytics

Open Finals Analysis and select Analytics, or choose Drop map next to a tournament leaderboard. Select one game or all games. A numbered marker is one recorded landing for that team, with dots for teammates. Select a team for player-level replay links. The archive covers 652 published entries and 10,250 confirmed landings across 108 games. Team ranks are specific to each leaderboard. A tournament champion is the published first-place entry, while a game winner is the winning trio from that game.

Regional comparison counts a team once per game per location when at least one teammate landed there. Average placement excludes missing and conflicting results. The player leaderboard uses recorded display names normalized for case and Unicode. Name changes and anonymous players can split or combine records. Earnings are the player's attributed share. Earnings concentration groups trios by the three published names in any order and shows the top roster's fraction of all credited prizes there.

Contest history groups damage between each pair of published teams once per game. The two involved players must have landed within 250 m, both must be within their first 120 seconds and 200 m of their respective landings, and the hit must span at most 200 m. A one-sided attack qualifies. The marker shows the first recorded qualifying attacker position. Damage totals are limited to qualifying hits and do not establish a fight winner. Location filters use the participating players' drops.

Trends compare session occupancy within one tournament series. Occupancy is the fraction of games with a confirmed landing. Each session also shows the number of distinct published rosters. The change is measured in percentage points, first session to last. These are finals samples and do not predict open-round popularity.

## Rotations

Open Map and choose Rotations. The archive uses all 108 games. It contains 20,085 observed trips on 506 directed connections and 11 positive-radius circle snapshots per game. Distances use calibrated world coordinates. All times shown as minutes and seconds are on the replay clock unless marked as elapsed.

- The planner identifies trips between successive locations within 110 m of their centers. It rejects discontinuous travel, trips shorter than four seconds or longer than six minutes, and transitions under 25 m. Each connection has a representative recording chosen for travel time, ascent and cost, preferring players tracked alive afterward. Suggested multi-leg paths can combine different matches. Dashed gaps have an assumed 5.5 m/s walking speed without terrain or spending evidence.
- Route search minimizes a weighted score over recorded connections with the preceding endpoint included in the search state. Priorities change the weights for time, estimated risk, climb, sharp height changes and estimated materials. Survival is an observed rate per directed connection, conditional on reaching the next location. Deaths in the following 60 seconds count as failures. Continuous observations to 60 seconds count as successes. Missing outcomes are excluded. Small samples are smoothed for route selection. These are historical associations.
- Recorded climb sums upward changes of at least 3 m. Sharp changes exceed 6 m vertically in a sample spanning under 20 horizontal meters. Player altitude can include buildings and movement abilities. Inventory losses in multiples of ten up to 100 per update approximate spending. The planner adds the median known cost of each connection. Transfers, concurrent gains and inventory gaps affect this estimate.
- Refresh points show average strike-linked gains in roughly 24 m cells with farming in at least four games, within 45 m of a recorded segment. The denominator includes games with observed farming in the cell. Each recommendation is separated by at least 55 m from others.
- Deadside counts players near the reveal timestamp by compass sector around the announced center. Team counts are distinct within each sector. Favorability and storm distance use each drop's center and the observed next radius, with zero travel required from inside. The 90th percentile describes longer pulls.
- Rotation timing compares medians for players on teams finishing in the top five and other teams with known placement. Departure means staying more than 125 m from landing for 15 seconds.
- Dangerous areas use player visits and elimination records after the first minute from landing, deduplicated per player per cell per match. Knockdowns, resets, reboots and missing positions are excluded. Chokepoints require at least three distinct moving teams in the same 30-second interval. Neither measure proves route safety.
- Surge positions summarize opponent hits from 50 to 450 m between the first circle announcement and the first announcement of a 50 m or smaller circle. This is a long-range damage proxy, not confirmed Storm Surge credit.

## Player study

Open Player study on the map or select Study this player while watching a tournament route. The searchable list groups 10,250 confirmed player landings across 108 matches under 1,260 exact replay names. Display names and professional status are not independently verified. Searches allow partial names and selected look-alike characters, but the underlying names are kept separate.

- Loot routes show the first two minutes with a pickup timeline. Compare overlays two players at the same named location or split. The history view links every confirmed landing, including outside mapped drops.
- Tendencies reports first weapons, item category frequencies, loadout indicators, departures and common next locations. Two-minute inventory metrics use continuous observations. These describe pickups rather than quantities held or decisions to trade items.
- Off-spawn analysis uses direct damage between opponents who landed within 250 m of each other during their first 120 seconds. It compares early fights with quiet openings. Both sides can have other opponents. The player view uses landing proximity, whereas the contest history additionally limits displacement at the hit.
- The trio view compares pickups and strike-linked material yields. Rotation sequences record up to five subsequent mapped areas within 110 m along a continuous path. Full paths break at gaps. The gameplan library covers all 108 game winners with opening and full-match views.
- Import a personal recording to compare the selected player's opening with qualifying finalist games. Windows include 15, 30, 60, 90 and 120 seconds, depending on recording coverage. The first pickup average excludes games with no eligible pickup. Personal games do not contribute to the reference group.
