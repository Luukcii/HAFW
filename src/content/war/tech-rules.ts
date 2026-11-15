// The full rulebook: every number we have, in tables. Written for leaders, owners and staff.
// Built from Max's Hardset Register (BC-004 / HAFW-000), sections 2–3 and decisions through 177.
// The comment above each section lists the Register decisions it comes from, so staff can check it.
// If this file and the Register ever disagree, the Register wins.
import type { Rulebook } from "./types";

const TIERS = "Town Hall / Castle / Fortress";

export const techRules: Rulebook = {
  title: "Faction War: Full Rulebook",
  subtitle: "Every rule and number, for leaders, owners and staff. Tap any underlined word to see what it means.",
  asOf: "9 November 2026",
  sections: [
    {
      id: "about",
      title: "1. How this book works",
      lead: "This is every settled rule of the faction war, in one place.",
      blocks: [
        { type: "p", text: "New to the war? Start with the Player's Guide; it covers the basics in a few minutes. This book has the exact numbers." },
        { type: "p", text: "Three things hold everywhere. All amounts are whole numbers. Every trade, action, and Faith or Fame claim needs approval from Vaelith or a Server Tech; a leader saying yes isn't enough. And Vaelith has the final say on what's fair." },
        { type: "p", text: "These rules come from Max's [[hardset-register|Hardset Register]]. If this book and the Register ever disagree, the Register wins." },
      ],
    },
    // Register sections 2 and 3.2; decisions 76, 78, 106
    {
      id: "setup",
      title: "2. Setup",
      lead: "Three kingdoms fight for one month. Each starts with a capital, twelve territories and 75,000 Gold.",
      blocks: [
        {
          type: "table",
          head: ["Kingdom", "Members", "Heroes", "Capital", "Natural victory"],
          rows: [
            ["[[svaroth|Svaroth]]", "Crusaders", "Knights", "Holy City of Aurelia Sanctum", "[[faith-win|Faith]]"],
            ["[[kogahara|Kōgahara]]", "Samurai", "Samurai", "Jisei no Shiro", "[[fame-win|Fame]]"],
            ["[[valdyruus|Valdyruus]]", "Berserkrs", "Vikings", "Grand Hall of Valdrheim", "[[trade-win|Trade]]"],
            ["[[neutral|Neutral]]", "Mercenaries", "Any", "[[grimgarth|Grimgarth]], [[xibalba|Xibalba]]", "—"],
          ],
        },
        {
          type: "list",
          items: [
            "The war lasts one month: 30 [[war-day|war days]], split into four [[quarter|quarters]]. Each day resets at midnight UTC.",
            "Each kingdom starts with 75,000 [[gold|Gold]], held by its leader. The Bank holds 1,000,000,000.",
            "Each kingdom has a capital and 12 territories. Every territory starts as a [[town-hall|Town Hall]].",
            "Players pick any kingdom they like; there's no limit per kingdom. The server chooses the leaders and territory owners.",
            "Every war starts fresh.",
          ],
        },
        {
          type: "table",
          head: ["Resource sites", "Svaroth", "Kōgahara", "Valdyruus", "Total"],
          rows: [
            ["[[goldmine|Goldmines]]", "11", "7", "8", "26"],
            ["Stone", "5", "6", "6", "17"],
            ["Forest (Lumber)", "2", "8", "3", "13"],
            ["[[economic-goods|Economic]] and [[luxury-goods|Luxury]]", "38", "29", "45", "112"],
          ],
          note: "Grimgarth also has 1 Goldmine, 1 Stone, 1 Forest, and 1 Economic or Luxury site that the Mercenaries choose.",
        },
      ],
    },
    // Decisions 40, 49, 64, 125, 128, 150, 157
    {
      id: "roles",
      title: "3. Roles: who can do what",
      lead: "Leaders run the kingdom. Owners run territories. Members fight and spend their own Gold.",
      blocks: [
        {
          type: "table",
          head: ["Role", "What they can do"],
          rows: [
            ["[[faction-leader|Faction leader]]", "Spends the kingdom's [[ap|AP]] on Attack, Ambush, Proselytize, Tax, Harvest, Construct, and doubling an Envoy. Buys troops at the Store and trades troops with other leaders. Buys match upgrades. Hands out territories and can overrule owners. Pays for resource discovery anywhere in the kingdom. Can pledge the capital to Blood of the Land, and picks who sits out for Blood of the Saint."],
            ["[[territory-owner|Territory owner]]", "Builds and upgrades on their own land, and sells its Stone and Lumber. Sends Envoys, hires Mercenaries, and trades with any territory. Buys Black Market troops, goods, information, the Diamond, Sabotage and obstacles. Buys Banners, Roads and Wards for their land. Has no AP."],
            ["[[member|Member]]", "Gets daily pay. Buys contracts, Store characters for themselves, and bounties. Gifts Gold to their owner or leader, and offers Gold at shrines. Can join Blood of the Land at 1,125 Gold a day. Uses the Faith shop."],
            ["[[mercenary|Mercenary]]", "Gets hired one slot at a time. Raids, escorts and claims bounties. Buys Black Market goods and contracts, but not information or obstacles. Can join Blood of the Land at 1,125 Gold a day. Trades only with Grape, the Chief Server Tech and Vaelith."],
            ["[[vaelith|Vaelith]]", "Keeps the Black Market. Knows everything, and sets the price of information. Must accept any Blood of the Sacrifice."],
          ],
        },
      ],
    },
    // Register 3.2, 3.5, 3.10; decisions 45, 46, 55, 57, 63, 104, 144, 156
    {
      id: "income",
      title: "4. Income, upkeep, Tax and Harvest",
      lead: "Territories earn Gold and materials every day, and pay upkeep. The leader can pull half a day's income into the capital.",
      blocks: [
        {
          type: "table",
          head: ["Income", "Amount"],
          rows: [
            ["Territory Gold a day", "(1,125 + 275 per Goldmine) × 1.175 for every point. A capital starts from 2,250 instead of 1,125"],
            ["Points", "Town Hall +2, Castle +3, Fortress +4 (each replaces the one before). Goldmine +2, Gold Quarry +4"],
            ["Stone and Lumber a day", "Base amount × 1.175 for every tier and building point. Stone Mine 225, Stone Quarry 425 (+2, +3 points). Sawmill 350, Lumber Mill 575 (+2, +3 points)"],
            ["Gold Quarry", "500 Gold a day and +4 points. It replaces the Goldmine on its site"],
            ["Member pay", "50 Gold a day, plus 100 for each war game played, or 200 for a win. Mercenaries get the 50 a day; their games are paid through Hire"],
            ["New member", "575 Gold"],
          ],
          note: "Points never multiply troops or Faith. Example: a plain Town Hall with no Goldmine earns 1,125 × 1.175 × 1.175, about 1,553 Gold a day.",
        },
        {
          type: "table",
          head: ["Upkeep, per day", "Gold"],
          rows: [
            ["Town Hall / Castle / Fortress", "500 / 1,500 / 3,000 (a capital pays double)"],
            ["Goldmine / Gold Quarry", "100 / 450"],
            ["Stone Mine / Stone Quarry", "75 / 350"],
            ["Sawmill / Lumber Mill", "75 / 350"],
            ["Economic or Luxury building / upgraded", "50 / 225"],
            ["Faith building, level 1 / 2 / 3", "75 / 400 / 2,000"],
            ["Guild Hall / Barracks / Armory", "100 / 550 / 2,500"],
          ],
          note: "If a territory can't pay its upkeep, the capital pays the difference, and the territory produces only half until it pays the capital back. If the capital can't pay either, the territory stays at half. After three missed days in a row, the leader can give the territory to someone else.",
        },
        {
          type: "list",
          items: [
            "[[tax|Tax]] (leader, 4 AP): half of the kingdom's Gold income for that day moves from its territories to the capital. Savings are never taxed.",
            "[[harvest|Harvest]] (leader, 4 AP): half of the kingdom's Stone and Lumber income for that day moves to the capital.",
            "Each can be used once a day, or twice if the capital is a Fortress. Both only move what already exists; neither creates anything new.",
          ],
        },
      ],
    },
    // Register 3.13; decisions 28, 32, 36, 37, 59, 60, 104
    {
      id: "goods",
      title: "5. Goods and prices",
      lead: "\"Gold per unit\" is what the Black Market pays at normal prices. Vaelith sells for 17% more, and prices move every hour.",
      blocks: [
        {
          type: "table",
          head: ["Good", "Type", "Made per day", "Gold per unit", "Gold per day", "Sites (Svaroth / Kōgahara / Valdyruus)"],
          rows: [
            ["Fish", "Economic", "250", "2.25", "562.5", "5 / 6 / 11"],
            ["Grain", "Economic", "225", "2.7", "607.5", "1 / 0 / 0"],
            ["Rice", "Economic", "200", "2", "400", "0 / 3 / 0"],
            ["Cattle", "Economic", "3 head", "200", "600", "4 / 2 / 4"],
            ["Salt", "Economic", "125", "2.5", "312.5", "4 / 2 / 0"],
            ["Whales", "Economic", "2 whales", "750", "1,500", "1 / 1 / 3"],
            ["Iron", "Economic", "120", "3", "360", "3 / 2 / 6"],
            ["Pelts", "Economic", "1,200 (50 an hour)", "0.75", "900", "0 / 0 / 10"],
            ["Furs", "Economic", "240 (10 an hour)", "6", "1,440", "0 / 0 / 7"],
            ["Herbs", "Economic", "85", "2.75", "233.75", "0 / 4 / 0"],
            ["Sugar", "Economic", "80", "3.75", "300", "1 / 0 / 0"],
            ["Textiles", "Economic", "60", "8", "480", "1 / 1 / 0"],
            ["Oil", "Economic", "35", "7.5", "262.5", "0 / 0 / 2"],
            ["Copper", "Luxury", "95", "11", "1,045", "2 / 0 / 0"],
            ["Wine", "Luxury", "25", "25", "625", "2 / 0 / 0"],
            ["Obsidian", "Luxury", "40", "48", "1,920", "4 / 0 / 0"],
            ["Dyes", "Luxury", "30", "21", "630", "2 / 0 / 0"],
            ["Incense", "Luxury", "25", "14", "350", "2 / 1 / 0"],
            ["Silk", "Luxury", "30", "50", "1,500", "0 / 1 / 0"],
            ["Ivory", "Luxury", "15", "60", "900", "2 / 0 / 2"],
            ["Jade", "Luxury", "25", "55", "1,375", "0 / 3 / 0"],
            ["Pearls", "Luxury", "20", "90", "1,800", "0 / 2 / 0"],
            ["Ruby", "Luxury", "5", "310", "1,550", "3 / 0 / 0"],
            ["Emeralds", "Luxury", "3", "550", "1,650", "0 / 1 / 0"],
            ["Diamond", "Luxury", "1 roll (2% chance)", "19,000", "about 380", "1 / 0 / 0"],
          ],
          note: "Each site needs its own building. Its one upgrade triples the output (for the Diamond: 2 rolls a day at 6% each). Points don't apply to these goods.",
        },
        {
          type: "list",
          items: [
            "Economic and Luxury goods can only be traded at the [[black-market|Black Market]]. The Store only handles Stone and Lumber.",
            "The Black Market keeps its own stock of each good. Normal stock is two days of everything the map produces. For every 4% it holds above normal, the price drops 1%. For every 4% below, it rises 1%.",
            "Prices always stay between 75% and 150% of normal. Every unit you sell adds to stock, and every unit you buy takes from it, so the price moves as you go. A big sale slides toward the lowest price; a big buy climbs toward the highest. When it's sold out, it's sold out.",
            "Every hour, stock moves 5% of the way back toward normal, and the price drifts up or down by as much as 2%.",
          ],
        },
      ],
    },
    // Register 3.8; decisions 37, 48, 58, 101, 103, 105, 136, 137, 153, 154, 157, 163
    {
      id: "store",
      title: "6. The Store (paid in Gold)",
      lead: `The server's shop. Prices go by the tier of the territory paying (${TIERS}). Anything marked "Yes" under Trade counts toward the Trade victory.`,
      blocks: [
        {
          type: "table",
          head: ["Item", `Price (${TIERS})`, "Who can buy", "Trade"],
          rows: [
            ["[[stone-lumber|Stone and Lumber]]", "Buy: Lumber 4, Stone 5 a unit. Sell back: Lumber 2, Stone 2.5. Never runs out", "Leaders and owners buy. Only a territory's owner sells its own, up to one day's output a day", "No"],
            ["[[build|Buildings and upgrades]]", "See section 7", "Owners on their own land, and leaders", "No"],
            ["Cancel a build", "Get 50% back, any time", "Whoever paid", "No"],
            ["[[troops|Troops]], per 100", "1,000 / 2,500 / 5,000 (by the tier of the territory receiving them)", "Leaders only", "No"],
            ["[[hire|Hire a Mercenary]], per slot", "4,000 / 10,000 / 20,000 × their [[reputation|Reputation]]", "Leaders and owners. Capitals from the start, other territories once they're a Castle", "Yes"],
            ["[[escort|Escort]], per day of travel", "2,000 / 5,000 / 10,000 × the squad leader's Reputation", "Whoever sent the Envoy", "Yes"],
            ["[[match-upgrade|Match upgrade]], per step", "2,000 / 4,000 / 8,000 / 16,000 / 32,000 for each step up, ×2.5 at a Castle and ×5 at a Fortress. Downgrades cost half", "Leader", "Yes"],
            ["[[characters|Wu Lin / Outlander character]]", "Rent: 1,500 / 3,750 / 7,500 a war day. Buy: 15,000 / 37,500 / 75,000", "Anyone for themselves. Leaders and owners for a named player", "Yes"],
            ["[[bounty|Bounty]]", "Whatever the poster sets. The Store keeps 10%", "Anyone can post; anyone can claim", "Yes"],
            ["[[insurance|Envoy insurance]]", "20% of the cargo's value. Pays back half of what raids take (not Ambushes)", "Whoever sent the Envoy", "Yes"],
            ["[[banner|Banner]]", "5,000 / 12,500 / 25,000. Free after a capture or handover", "Owners, once per war per territory", "Yes"],
            ["[[road|Road]] (dirt / paved / royal)", "3,000 + 200 Stone / 9,000 + 600 Stone / 20,000 + 1,500 Stone. Takes 1 / 2 / 3 days to build", "Owners, on their own land", "Yes"],
            ["[[ward|Ward]]", "15% of the protected build's Gold cost. Blocks Sabotage for 24 hours", "The owner of the territory with the build", "Yes"],
            ["[[faction-swap|Faction swap]]", "600", "Any member", "No"],
            ["[[resource-discovery|Resource discovery]] (paid to Grape)", "Economic 15,000, Luxury 45,000", "Owners for their own land; leaders for any of the kingdom's", "No"],
          ],
          note: "Buyers without a territory (members, Mercenaries) pay Town Hall prices at the Store. Sending an Envoy costs 500 / 1,500 / 3,000 Gold (see section 9).",
        },
      ],
    },
    // Register 3.5, 3.14, 3.15; decisions 47, 48, 66, 72, 83, 138
    {
      id: "buildings",
      title: "7. Buildings: costs and build times",
      lead: "Each cost is written as Gold · Stone · Lumber. Times are real time at a Town Hall. Castles build 25% faster, Fortresses 50% faster.",
      blocks: [
        {
          type: "table",
          head: ["Building line", "Level 1", "Level 2", "Level 3"],
          rows: [
            ["Settlement: Town Hall → [[castle|Castle]] → [[fortress|Fortress]]", "(where you start)", "12,000 · 900 · 900; 36 hours", "25,000 · 1,500 · 1,650; 2 days"],
            ["[[goldmine|Goldmine]] → Gold Quarry", "4,000 · 300 · 300; 4 hours", "12,000 · 900 · 900; 2 days", "–"],
            ["Stone Mine → Stone Quarry", "3,000 · 150 · 250; 4 hours", "13,500 · 600 · 1,000; 4 days", "–"],
            ["Sawmill → Lumber Mill", "3,000 · 250 · 150; 4 hours", "13,500 · 1,000 · 600; 6 days", "–"],
            ["Economic or Luxury building → upgrade", "2,500 · 200 · 200; time depends on the good (below)", "9,000 · 700 · 700; 5 days", "–"],
            ["Faith: [[church|Church / Horgr / Jinja]] → [[cathedral|Cathedral / Hof / Taisha]] → [[monastery|Monastery]]", "4,000 · 300 · 300; 1 day", "18,000 · 1,350 · 1,350; 3 days", "90,000 · 6,750 · 6,750; 3 days"],
            ["Troops: [[guild-hall|Guild Hall]] → [[barracks|Barracks]] → [[armory|Armory]]", "5,000 · 400 · 400; 8 hours", "22,000 · 1,650 · 1,650; 3 days", "75,000 · 5,600 · 5,600; 4 days"],
          ],
        },
        {
          type: "table",
          head: ["Economic / Luxury building", "Build time"],
          rows: [
            ["Herbs, Oil", "2 hours"],
            ["Fish, Rice, Salt, Iron, Sugar, Textiles, Incense", "4 hours"],
            ["Grain", "6 hours"],
            ["Pelts, Dyes", "8 hours"],
            ["Cattle", "10 hours"],
            ["Furs, Copper", "12 hours"],
            ["Whales", "16 hours"],
            ["Wine, Ivory", "1 day"],
            ["Silk, Jade", "3 days"],
            ["Ruby", "5 days"],
            ["Pearls, Obsidian, Emeralds", "1 week"],
            ["Diamond", "10 days"],
          ],
        },
        {
          type: "table",
          head: ["Building", "What it gives you"],
          rows: [
            ["Guild Hall / Barracks / Armory", "100 / 200 / 400 troops a day. A new Guild Hall also comes with 250. A Guild Hall lets you Attack; a Barracks lets you Ambush"],
            ["Faith: level 1 / 2 / 3", "150 / 400 / 1,000 Faith to whoever built it, once it's finished. The kingdom's best one multiplies all its Faith by 1, 2 or 4"],
            ["Economic or Luxury building", "A fixed amount every day (see section 5). The upgrade triples it"],
          ],
          note: "A resource building needs a site of that resource. A territory can run several builds at once, but only one at a time on each building. The leader's Construct (2 AP) cuts a build's time in half. Capturing a Faith building doesn't pay out its Faith again.",
        },
      ],
    },
    // Register 3.1, 3.4, 3.7; decisions 48–54, 61, 62, 104, 117–120, 139, 162
    {
      id: "military",
      title: "8. AP, troops and Attacks",
      lead: "An Attack is one war game against an enemy territory next to yours. Wins add up until the territory falls.",
      blocks: [
        {
          type: "table",
          head: ["Action (leader only)", "Cost"],
          rows: [
            ["[[attack|Attack]]", "1 AP (free after a win on the same territory that day), plus troops: 500 for the day's 1st Attack, 750 for the 2nd, 1,000 for the 3rd, 1,500 for the 4th"],
            ["[[ambush|Ambush]]", "1 AP + 250 troops. No momentum"],
            ["[[proselytize|Proselytize]]", "2 AP + half the troops of an Attack. At most 5 a day"],
            ["Construct", "2 AP. Cuts a build's time in half"],
            ["[[tax|Tax]] / [[harvest|Harvest]]", "4 AP each"],
            ["Double an Envoy's load", "1 AP. The Envoy must leave from the capital"],
            ["Send an Envoy, Hire", "No AP"],
          ],
          note: "Each kingdom gets 4 AP a day and can save up to 12. AP can't be passed to anyone else. A capital that's a Fortress gives one free Attack, Ambush or Construct a day (troops are still paid).",
        },
        {
          type: "list",
          items: [
            "Troops are kept on territories. An Attack only uses the troops on the attacking territory, and can only target a neighbour (borders touch; corners count).",
            "Each win adds one to your kingdom's count on that territory. The count never resets until the territory changes hands. 3 wins capture a Town Hall or Castle. A Fortress takes 4, and its owner picks the mode of that 4th game.",
            "At a Castle or Fortress, the owner then fights a [[last-stand-duel|Last Stand Duel]] against the attacking kingdom's champion. If the owner wins, the attacker loses one win. If the owner loses, the territory falls.",
            "A win that doesn't capture gives back half the troops spent. A capture takes 15% of the troops stored there. The rest retreat to the defender's nearest connected territory; if there isn't one, half go to the winner.",
            "A loss costs every troop spent. The defender keeps 25% of them (75% on a Samurai home territory), and the attacker can't attack that territory again for 24 hours.",
            "[[momentum|Momentum]]: after a win, your next Attack on that territory that day costs no AP.",
            "Crossing water needs a Castle or better. Vikings are the exception: they can cross from a Town Hall.",
            "Attacks by sea: Vikings attacking from a Town Hall pay 2 AP and play Breach until they have 2 wins on that territory. From a Castle or Fortress they pay 1 AP and play Breach until their first win. Other kingdoms pay 2 AP. Against a Castle or Fortress they play Breach until their first win; against a Town Hall, normal games. A match downgrade from the Store can lower the Breach games.",
            "[[aegis|Aegis]] means one more win is needed while it lasts. [[hachiman-toll|Hachiman's Toll]] makes Attacks from that territory cost 50% more troops.",
            "When Svaroth captures a territory, its new owner gets 50 Faith. When a Kōgahara home territory holds off an Attack, Kōgahara gets 50 Fame (Bushido).",
          ],
        },
      ],
    },
    // Register 3.7; decisions 58, 74, 75, 98, 101, 103–105, 121, 122, 162–164
    {
      id: "envoys",
      title: "9. Envoys, Ambushes, raids and escorts",
      lead: "Envoys carry troops and goods across the map in real time. Enemies who find them can Ambush them, and Mercenaries can raid them.",
      blocks: [
        {
          type: "table",
          head: ["Sending territory", "Fee", "Troops", "Stone + Lumber", "Goods (Gold value)"],
          rows: [
            ["Town Hall", "500", "1,000–2,000", "2,000–4,000", "up to 7,500"],
            ["Castle", "1,500", "750–7,500", "1,500–15,000", "up to 37,500"],
            ["Fortress", "3,000", "500–12,500", "1,000–25,000", "up to 112,500"],
          ],
          note: "There's no limit on Gold. Anyone can send as many Envoys as they like, and it costs no AP. For an Envoy leaving the capital, the leader can spend 1 AP to double the maximum load.",
        },
        {
          type: "table",
          head: ["Territory crossed", "Time", "Samurai Envoys"],
          rows: [
            ["Town Hall", "24 hours", "12 hours"],
            ["Castle", "18 hours", "9 hours"],
            ["Fortress", "12 hours", "6 hours"],
          ],
          note: "Each territory on the route adds its own time. Roads cut that by 5%, 10% or 15%. Crossing the sea counts as one territory, and needs a Castle or better (Vikings can go from any tier). Envoys can travel to any territory.",
        },
        {
          type: "list",
          items: [
            "[[ambush|Ambush]]: leader only, and the kingdom needs a Barracks. It's one Skirmish, anywhere on the Envoy's route. Two wins destroy the Envoy and take its troops and goods. Each win also takes half its Gold. A loss means that kingdom can't Ambush that Envoy again for 12 hours. Wins add up for as long as the Envoy is travelling.",
            "Finding an Envoy is real spying. Buy what Vaelith knows, or pick it up by word of mouth. There's no dice roll for it.",
            "[[raid|Raids]] (Mercenaries): any Envoy, anywhere, as often as they like. A raid takes two game wins: Brawls, or Skirmishes for a party of 4. Each successful raid takes 15% of what's left. Roll a d100: 7 or under takes 65% instead. Loot is paid out in Gold, at the price the Store would buy it back for.",
            "[[escort|Escorts]]: a squad of 4 Mercenaries. The Envoy can't be Ambushed or raided, even if an obstacle slows it down. The squad gets 75% of the fee and the Store 25%. Each squad member gets +1 Reputation when the Envoy arrives.",
            "[[insurance|Insurance]] only covers raids. [[smuggling|Smuggling]] keeps the Envoy off the [[grimgarth-alert|Grimgarth alert]], but doesn't protect it.",
            "Void Spout: Envoys inside it are frozen for its 12 hours (they can still be Ambushed and raided). Envoys about to enter wait at the border. Bestial Summon: crossing takes 50% longer for 48 hours.",
          ],
        },
      ],
    },
    // Register 3.8 (Black Market); decisions 35–37, 59, 60, 80, 81, 88, 103, 104, 113, 128, 129, 136
    {
      id: "black-market",
      title: "10. The Black Market",
      lead: "Vaelith trades goods at prices that move every hour, and sells secrets, troops and dirty tricks.",
      blocks: [
        {
          type: "table",
          head: ["Item", "Price", "Who can buy", "Trade"],
          rows: [
            ["Economic and Luxury goods", "Changes hourly with stock. Vaelith sells for 17% more than he buys for. Always 75%–150% of the normal price", "Anyone who holds them. Can be traded between kingdoms and players", "No"],
            ["Information", "Whatever Vaelith asks, in Gold or in information", "Leaders and owners (not Mercenaries)", "Yes"],
            ["[[diamond|Diamond]]", "75,000. There's always one in stock; a new one arrives 3 days after a sale", "Leaders and owners", "No (the Trade victory needs it separately)"],
            ["[[offering|Offering]]", "A day's output of your kingdom's sacred good, for 100 Faith", "A territory that produces it, once a day", "No"],
            ["[[smuggling|Smuggling]]", "10% of the cargo's value", "Whoever sent the Envoy", "Yes"],
            ["[[sabotage|Sabotage]]", "25% of the target build's Gold cost. Delays it 12 hours. Once a day per building per kingdom", "Leaders and owners", "Yes"],
            ["[[troops|Troops]], per 100", "2,000 / 5,000 / 10,000 (double the Store)", "Any territory", "No"],
            ["[[contract|Contracts]], [[blood-pact|blood pacts]], [[obstacle|obstacles]]", "See sections 11–13", "See each one", "Yes"],
          ],
          note: "Vaelith knows everything in the war. What players bring him is mostly their own plans, and what any piece of information is worth is entirely up to him.",
        },
      ],
    },
    // Decisions 112–116, 123–125, 127, 131–135, 147, 153
    {
      id: "contracts",
      title: "11. Contracts",
      lead: "Eight contracts, each changing the rules of one war game. Anyone with Gold can buy them, and they all count toward the Trade victory.",
      blocks: [
        {
          type: "table",
          head: ["Contract", "What it does", "Works in", "Town Hall price"],
          rows: [
            ["Barred", "The other side can't play one named hero", "Any mode", "500 / 1,750 / 3,000, by hero tier"],
            ["Shadow", "No two players on the same hero", "Brawl (2v2) and bigger", "11,250"],
            ["Mirage", "No three players on the same hero", "4v4 only", "6,250"],
            ["Squad", "Not all four players on the same hero", "4v4 only", "3,750"],
            ["Moral", "Play a hero from the kingdom you're fighting", "Any mode", "1,500 / 1,750 / 2,000, by hero tier"],
            ["Ethical", "Play a Wu Lin or Outlander hero", "Any mode", "1,000 / 1,250 / 1,500, by hero tier"],
            ["Enslaved", "Play a hero from a kingdom you're not fighting", "Any mode", "1,000, or 1,500 for high-tier players"],
            ["[[forced-service|Forced Service]]", "Pull a player without a territory (from any kingdom), or a Mercenary, onto your side", "Any mode", "4,000, or 10,000 for high-tier players"],
          ],
        },
        {
          type: "list",
          items: [
            "Prices are ×2.5 at a Castle and ×5 at a Fortress. A territory owner pays by their own territory's tier. A buyer without a territory pays by the tier of the territory being fought over (for the Domination duel, the rival's capital; for an Ambush, wherever the Envoy is).",
            "Contracts work in every war match: Attacks, Proselytize, Ambushes, Last Stand Duels and the Domination duel. Not in the champion bracket or casual duels. A contract only works in a mode it fits.",
            "A contract covers everyone a side brings, including hired Mercenaries and players pulled in by Forced Service. If a mode change makes a contract useless, you get your Gold back. Same if the game is forfeited.",
            "Lobby order: contracts are bought, everyone joins, then bans (Barred, Shadow, Mirage, Squad), then hero contracts are declared, then the map, then Forced Service, then hero select. A ban beats a pick (the banned pick is refunded). A ban that's already in place can't be bought again.",
            "A player pulled in by Forced Service plays their own kingdom's heroes (a Mercenary can play any). They aren't paid and must not throw the game; staff judge each case. The Gold goes to Vaelith.",
            "High-tier players are those with the high-tier role from staff, plus chosen champions. Staff post the [[hero-tier|hero tier list]] at the start of each war.",
          ],
        },
      ],
    },
    // Decisions 112, 113, 130, 158–160, 162
    {
      id: "pacts",
      title: "12. Blood pacts",
      lead: "Three deals with Vaelith. Each trades something precious for a rare power, and all count toward the Trade victory.",
      blocks: [
        {
          type: "table",
          head: ["Pact", "You give", "And", "You get", "Limits"],
          rows: [
            ["Blood of the Land", "One territory's Gold for each day pledged, after its upkeep. Owners pledge their territory, leaders their capital; members and Mercenaries pay 1,125 a day", "—", "You choose the map: one game for each day pledged, up to 3. If several people hold it, they take turns, up to 2 calls each, and the last call stands", "Must be used within the pledged days"],
            ["Blood of the Sacrifice", "3,000 troops", "A willing member sits out one whole war day", "One level-2 build or upgrade finishes instantly", "Level-2 buildings only. Once per building. Vaelith must accept"],
            ["Blood of the Saint", "5,000 Faith", "A high-tier player of the leader's choice sits out 2 days, whether they agree or not", "Either a 24-hour holy truce on one territory (no Attacks of any kind), or one automatic win in any war game except the Domination duel", "Once per war per kingdom. Never on or for a capital"],
          ],
        },
      ],
    },
    // Decisions 150–153, 162, 163
    {
      id: "obstacles",
      title: "13. Obstacles",
      lead: "Seven kinds of magic that leaders and owners can drop on territories. The price depends on the tier of the territory they land on.",
      blocks: [
        {
          type: "table",
          head: ["Obstacle", "What it does", "Where it can go", "Lasts", `Price (${TIERS})`],
          rows: [
            ["Void Spout", "No Envoy can pass through, by land or sea", "Any territory", "12 hours", "3,000 / 7,500 / 15,000"],
            ["Bestial Summon", "Envoys take 50% longer to cross. During its first 24 hours, the owner can kill it for 1,000 / 2,500 / 5,000 troops", "Any territory", "48 hours", "3,000 / 7,500 / 15,000"],
            ["Plague", "The territory produces only half", "Enemy land only", "24 hours", "10,000 / 25,000 / 50,000"],
            ["[[hachiman-toll|Hachiman's Toll]]", "Attacks from this territory cost 50% more troops", "Enemy land only", "24 hours", "4,000 / 10,000 / 20,000"],
            ["[[loki-shroud|Loki's Shroud]]", "Envoys passing through don't set off the Grimgarth alert", "Any territory", "24 hours", "2,000 / 5,000 / 10,000"],
            ["[[aegis|Aegis]]", "Capturing it takes one extra win (2 of 3 becomes 2 of 4)", "Your own land only", "24 hours", "5,000 / 12,500 / 25,000"],
            ["God's Wrath", "Burns 25% of the troops stored there", "Enemy land only", "Instant", "8,000 / 20,000 / 40,000"],
          ],
        },
        {
          type: "list",
          items: [
            "A territory can only have one of each kind at a time. Once one ends, the same kind can't hit that territory again for 24 hours.",
            "Never on neutral ground (Grimgarth, Xibalba). Mercenaries can't buy them.",
            "The victim can see the obstacle, but not who placed it, unless they buy that from Vaelith.",
          ],
        },
      ],
    },
    // Register 3.3; decisions 61, 77, 83–89, 93, 103, 138, 146, 163
    {
      id: "faith",
      title: "14. Faith",
      lead: "Faith comes mostly from what members do, multiplied by the kingdom's best Faith building. Spending it puts the Faith victory further away.",
      blocks: [
        {
          type: "table",
          head: ["Faith building", "Svaroth", "Valdyruus", "Kōgahara", "Multiplier"],
          rows: [
            ["Level 1", "Church", "Horgr", "Jinja", "×1"],
            ["Level 2", "Cathedral", "Hof", "Taisha", "×2"],
            ["Level 3", "Monastery", "Monastery", "Monastery", "×4"],
          ],
          note: "Same costs, build times and Faith in every kingdom; only the names differ. Costs and times are in section 7.",
        },
        {
          type: "table",
          head: ["What you do", "Faith", "Limit"],
          rows: [
            ["Prayer (a genuine message of devotion to your god)", "1", "Once a day"],
            ["Bump the server", "50", "Every bump"],
            ["Ritual (boost the server)", "200", "Every boost, monthly while it lasts"],
            ["Mission (help someone: clips, media, info, training, good-fight messages)", "25", "3 a day"],
            ["Welcome a new member / play their first match with them", "10 / 25", "Each newcomer"],
            ["Defend a shrine (hold off a Proselytize)", "100, plus a special role", "—"],
            ["[[offering|Offering]] of your sacred good", "100", "Once a day per territory that produces it"],
            ["Build a level 1 / 2 / 3 Faith building", "150 / 400 / 1,000", "To whoever built it, once per building"],
          ],
        },
        {
          type: "list",
          items: [
            "The kingdom's best Faith building multiplies all the Faith it earns from deeds and captures: level 1 ×1, level 2 ×2, Monastery ×4. It doesn't multiply Faith from buildings or from Proselytize.",
            "Svaroth's Faith from deeds counts ×1.25 on top of that, and every territory it captures gives its new owner 50 Faith.",
            "Holy days (Faith ×2) fall in the second and last weeks of the month: Saturday for everyone, plus Sunday for Svaroth.",
            "Each [[proselytize|Proselytize]] win moves 1,000 Faith from the defending kingdom to the attacker. If the defender has less, they lose all they have.",
            "Faith can't be traded. It can only be given to the leader, or spent. Gold offered at shrines is worth whatever Faith Vaelith decides.",
          ],
        },
        {
          type: "table",
          head: ["Faith shop", "Faith", "What you get"],
          rows: [
            ["Low-tier title", "500", "A cosmetic role. Each kingdom's leader names it"],
            ["High-tier title", "5,000", "A cosmetic role. Only one holder per kingdom at a time"],
            ["Role colour", "500", "Your own name colour for the rest of the war"],
            ["Relic: Sanctuary", "2,000", "One Faith building can't be [[proselytize|Proselytized]] for 24 hours"],
            ["Relic: Absolution", "1,000", "Wipes out one day of one territory's upkeep"],
          ],
          note: "Spending Faith counts against the Faith victory, and against the 500 Faith each owner and the leader must hold. Nothing in the Faith shop counts toward the Trade victory.",
        },
      ],
    },
    // Decisions 76, 77, 84, 90–93, 136, 145
    {
      id: "fame",
      title: "15. Fame",
      lead: "Fame comes from promoting the server. It can't be spent or lost.",
      blocks: [
        {
          type: "table",
          head: ["What you do", "Fame", "Rules"],
          rows: [
            ["Propaganda (memes, posters, rally posts)", "25", "Counts toward the limit of 3 content posts a day"],
            ["Reel (a short public gameplay video, with the server tag and invite code)", "75", "Counts toward the 15 posts the Fame victory needs"],
            ["Server promo (a trailer, a “pick a side” clip)", "100", "Tag and invite code. Counts toward the 15"],
            ["Edit (cut to music, with effects and text)", "250", "Tag and invite code. Counts toward the 15"],
            ["View bonus at 1,000 / 10,000 views", "+250 / +3,000", "Once per post. Send a screenshot as proof"],
            ["Join a server event / rep the server at an outside event", "50 / 150", "Each event"],
            ["Host an event (4+ people besides you)", "300", "1 a day"],
            ["Recruit (they join with your invite and stay active for 7 days)", "150", "No limit"],
            ["Win a content contest", "500 / 250 / 100", "1st / 2nd / 3rd. About one a week, with 5+ entries"],
            ["Fan art or faction lore", "150", "1 a week, on top of the 3-a-day limit"],
            ["Champion bracket", "Winner 1,000, runner-up 400, +100 for every champion", "Once a war"],
            ["Win a Last Stand Duel", "100", "Either side"],
            ["Win a duel challenge", "5, or 10 against a high-tier player, or 15 against a champion", "10 a day"],
            ["Collab with another server or creator", "500", "Once a week per partner"],
          ],
          note: "Kōgahara's Fame from deeds counts ×1.25, plus 50 Fame (Bushido) every time one of its home territories holds off an Attack. Festival days (Fame ×2) fall in the second and last weeks: Saturday for everyone, plus Friday for Kōgahara. Each post counts once, as the highest-paying deed it fits.",
        },
      ],
    },
    // Register 3.9; decisions 52, 97–102, 117, 141–143, 163, 164
    {
      id: "mercenaries",
      title: "16. Mercenaries",
      lead: "Mercenaries fight for pay, raid Envoys and guard them. The better their Reputation, the more they cost.",
      blocks: [
        {
          type: "table",
          head: ["Reputation", "Rank", "Hire and escort price"],
          rows: [
            ["0–4", "Sellsword", "×1"],
            ["5–14", "Blade for Hire", "×1.25"],
            ["15–29", "Veteran", "×1.5"],
            ["30+", "Legend", "×2"],
          ],
          note: "Reputation goes up 2 for each hired match won, and down 1 for each one lost (never below 0). It goes up 1 for each safe escort, successful raid (2 for a 65% jackpot), claimed bounty or endorsement (each person can endorse a Mercenary once a day). A rank, once reached, is kept for the rest of the war. Each new war, every Mercenary drops one rank.",
        },
        {
          type: "list",
          items: [
            "Mercenaries are based at Grimgarth. They have no leader, and anyone can join. Grimgarth's buildings produce resources but can't be upgraded. Gold made there can be spent freely; anything else only counts once it's brought into the war.",
            "Hire: 4,000 / 10,000 / 20,000 per slot × Reputation, for duels, Attacks, defences, Ambushes or guarding an Envoy. The Mercenary keeps half. If there are extra slots, they find the players, or play a player short.",
            "Mercenaries trade only with Grape, the Chief Server Tech, Vaelith and each other (with no limit). Never with territories.",
            "Anyone who joins a kingdom mid-war starts playing for it at the next quarter (days 1–7, 8–14, 15–21, 22–30).",
            "Fortune: the Mercenary with the most Gold on day 30 gets a unique role until the next war ends, keeps their rank, and wins a real prize.",
          ],
        },
      ],
    },
    // Decisions 86, 106, 107, 109, 141, 142, 146, 147, 153, 161–163
    {
      id: "running",
      title: "17. How the war runs",
      lead: "A bot keeps the books, staff approve everything, and matches follow For Honor's own rules.",
      blocks: [
        {
          type: "list",
          items: [
            "Every day resets at midnight UTC (6 PM US Central in winter, 7 PM in summer). AP refills, daily limits and the Attack troop cost reset, income and upkeep are paid, and the bot posts a daily report. Weekly limits reset on Monday at midnight UTC.",
            "A game must start within 30 minutes of being called. If nobody from one side shows up, that side forfeits (and any contracts for the game are refunded). One player is enough to play short-handed. The Domination duel is the exception: it's scheduled within 48 hours instead.",
            "Each side picks its players by majority vote, counting hired, drafted and outside players too. On a tie, the attacking leader decides for Attacks, and the territory owner for defences. The defender picks the map, unless someone holds Blood of the Land.",
            "Players from the third kingdom can join either side of a game. Bans apply to them too, and they must not throw.",
            "A kingdom that loses every territory is out. Kingdoms can make alliances, but only one kingdom can win.",
            "After days 7, 14 and 21, and at day 30, everyone sees each kingdom's totals: progress toward each victory, Gold, Stone and Lumber combined, and the value of all Economic and Luxury goods together. Totals only, never the details.",
            "The war ends at the day-30 reset. Games already called can still finish, and they count.",
          ],
        },
      ],
    },
    // Register 3.11; decisions 79–81, 94–96, 107, 110, 111, 153, 161, 163, 165–169
    {
      id: "victory",
      title: "18. Victory",
      lead: "Four races run at the same time. The first kingdom to finish one wins the whole war. If nobody does, the most land on day 30 wins.",
      blocks: [
        {
          type: "table",
          head: ["Victory", "What it takes", "Gold to pay (natural kingdom pays half)"],
          rows: [
            ["[[faith-win|Faith]]", "Reach the Faith target: 11,000 + 700 per active member (25,000 with 20 members, 32,000 with 30, 39,000 with 40). Every territory owner and the leader hold 500+ Faith. A Monastery isn't needed", "300,000 (Svaroth 150,000)"],
            ["[[fame-win|Fame]]", "Reach the Fame target: 9,000 + 600 per active member (21,000 with 20, 27,000 with 30, 33,000 with 40). Make 15 pieces of public content (reels, promos or edits). Every territory owner hosts or joins an event with 4+ people who aren't owners", "125,000 (Kōgahara 62,500)"],
            ["[[trade-win|Trade]]", "Sell 425,000 Gold worth at the Black Market during the war. Trade every Economic and Luxury good in the game at least once. Buy one Store service and one Black Market service. Own a Diamond", "500,000 (Valdyruus 250,000)"],
            ["[[domination|Domination]]", "Capture a rival's capital plus 3 of its territories, then win the [[domination-duel|Domination duel]] (leader against leader, or a second or champion they choose). Breaking one rival wins the war", "200,000 for everyone"],
            ["Day 30, nobody has won", "The kingdom holding the most territory wins. On a tie, whoever is furthest along their best victory wins", "—"],
          ],
          note: "The bot counts active members when the war starts. The Gold is paid to the Store. If two kingdoms each complete a victory, whoever completed theirs first wins.",
        },
        { type: "p", text: "We tested the rules with 400 simulated wars for each strategy. With everyone playing sensibly, wins split almost evenly (about 34% Svaroth, 34% Kōgahara, 32% Valdyruus), usually around day 26. Rushing a victory backfired every time. The winners get a Victor role until the next war ends, and a spot in the hall of fame." },
      ],
    },
    {
      id: "to-come",
      title: "19. Still to be decided",
      lead: "A few small things Max will announce when he presents the war.",
      blocks: [
        {
          type: "list",
          items: [
            "The names of the shrine defender's role and the Mercenaries' Fortune role.",
            "Any extra prizes for the winners.",
          ],
        },
      ],
    },
  ],
};
